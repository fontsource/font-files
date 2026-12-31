"""Turn the CLI plan and Git tree into disjoint, size-balanced checkouts."""

import datetime
import hashlib
import json
import math
import re
import sys
from collections import Counter
from pathlib import Path


def batches(tree, plan, previous, limit=10):
    today = datetime.datetime.now(datetime.UTC).date()
    # A delayed or missed Wednesday must not postpone the audit indefinitely.
    first = today.replace(day=1)
    due = first + datetime.timedelta(days=(2 - first.weekday()) % 7)
    if due <= today and previous.get("audit", "") < due.isoformat():
        previous = {}
    audit = previous.get("audit", today.isoformat())
    if tree["truncated"]:
        raise ValueError("Incomplete sources tree")
    weights = Counter()
    trees = {}
    for entry in tree["tree"]:
        family, _, path = entry["path"].partition("/")
        if not path and entry["type"] == "tree":
            trees[family] = entry["sha"]
        if path.startswith("files/") and entry["type"] == "blob":
            weights[family] += entry["size"]

    # Never skip an orphaned recipe or lock, even if the CLI output is incomplete.
    recipes = Path("recipes")
    keys = {p.stem for p in recipes.iterdir() if p.suffix in {".toml", ".lock"}}
    if not keys or len(plan) != len(keys) or {r["key"] for r in plan} != keys:
        raise ValueError("Plan does not cover the checkout")

    # A fingerprint describes local inputs, never upstream bytes or a proposed update.
    tooling = hashlib.sha256()
    for path in ("package.json", "pnpm-lock.yaml", "pnpm-workspace.yaml", "mise.toml"):
        tooling.update(Path(path).read_bytes())

    inputs = {}
    owners = set()
    work = []
    for item in plan:
        key, families = item["key"], item["families"]
        if not all(re.fullmatch("[a-z0-9-]+", name) for name in [key, *families]):
            raise ValueError(f"Invalid checkout selection: {key}")
        for family in families:
            if family in owners:
                raise ValueError(f"Duplicate recipe for {family}")
            owners.add(family)

        pair = [recipes / f"{key}.{ext}" for ext in ("toml", "lock")]
        active = item["active"]
        if not set(active).issubset(families):
            raise ValueError(f"Invalid active families: {key}")
        if item["status"] == "paused":
            continue
        if active and all(f in trees for f in active) and all(p.is_file() for p in pair):
            fingerprint = tooling.copy()
            for path in pair:
                fingerprint.update(hashlib.sha256(path.read_bytes()).digest())
            fingerprint.update(json.dumps([(f, trees[f]) for f in active]).encode())
            inputs[key] = fingerprint.hexdigest()
        same = key in inputs and inputs[key] == previous.get("inputs", {}).get(key)
        if same and item["status"] == "current":
            continue
        paths = [f"/{path}" for path in pair] + [f"/sources/{f}/" for f in active]
        size = sum(4 * 1024**2 + weights[f] for f in active)
        work.append((max(1, size), key, paths, {"active": active, "incremental": same}))

    # Longest jobs first. Don't reserve ten runners for a few small releases.
    capacity = max(math.ceil(len(work) / 32),
                   math.ceil(sum(row[0] for row in work) / (512 * 1024**2)))
    loads = [0] * min(limit, len(work), capacity)
    groups = [{"id": i + 1, "paths": [], "recipes": {}} for i in range(len(loads))]
    for size, key, paths, settings in sorted(work, reverse=True):
        index = loads.index(min(loads))
        loads[index] += size
        groups[index]["paths"].extend(paths)
        groups[index]["recipes"][key] = settings
    for group in groups:
        group["paths"] = "\n".join(group["paths"])

    return {"batches": groups, "inputs": inputs, "audit": audit,
            "total": len(keys), "selected": len(work)}


if __name__ == "__main__":
    baseline = Path(sys.argv[2])
    previous = json.loads(baseline.read_text()) if baseline.exists() else {}
    plan = json.loads(Path(sys.argv[1]).read_text())
    print(json.dumps(batches(json.load(sys.stdin), plan, previous), separators=(",", ":")))
