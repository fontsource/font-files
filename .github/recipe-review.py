"""Combine completed scans. Keep diagnostics in Actions and changes in the PR."""

import json
import os
import re
import shutil
from collections import defaultdict
from pathlib import Path


def count(n, singular, plural=None):
    return f"{n} {singular if n == 1 else plural or singular + 's'}"


def family_names(rows):
    # Metadata is not trusted Markdown.
    names = sorted(re.sub(r"[^\w .+()-]", "?", r["name"])[:80] for r in rows)
    if len(names) <= 3:
        return ", ".join(names)
    common = os.path.commonprefix(names).strip().split()
    while common and not all(n.split()[:len(common)] == common for n in names):
        common.pop()
    if common:
        return f"{' '.join(common)} ({len(names)} families)"
    return f"{names[0]} and {len(names)-1} others"


def overview(updates, failed):
    lines = []
    if updates:
        groups = defaultdict(list)
        for row in updates:
            groups[row["key"], row["from"], row["to"]].append(row)
        families = count(len(updates), "family", "families")
        lines.append(f"Updates {families} across {count(len(groups), 'release')}." if len(groups) > 1
                     else f"Updates {families}.")
        lines.extend(["", "| Family | From | To | Font files |", "| --- | --- | --- | --- |"])
        for (_, before, after), rows in sorted(groups.items(), key=lambda g: family_names(g[1]).casefold()):
            added = sum(r["added"] for r in rows)
            removed = sum(r["removed"] for r in rows)
            changed = sum(r["modified"] for r in rows)
            changes = ", ".join(f"{n} {verb}" for n, verb in (
                (added, "added"), (removed, "removed"), (changed, "updated")
            ) if n)
            lines.append(f"| {family_names(rows)} | {before} | {after} | {changes or 'Unchanged'} |")
    if failed:
        lines.extend(["", f"Checks failed for {count(len(failed), 'recipe')}. Only verified changes are included."])
    return "\n".join(lines).strip() + "\n"


def combine(plan, temp, attempt):
    review = temp / "recipe-review"
    review.mkdir()
    inputs = plan["inputs"]
    updates = []
    failed = set()
    checked = 0
    for batch in plan["batches"]:
        directory = temp / "batches" / f"recipe-batch-{attempt}-{batch['id']}"
        report = (directory / "report.md").read_text()
        result = json.loads((directory / "review.json").read_text())
        patch = directory / "updates.patch"
        if not report or sorted(result["keys"]) != sorted(batch["recipes"]) or bool(result["updates"]) != patch.exists():
            raise ValueError("Incomplete recipe review")
        checked += len(result["keys"])
        updates.extend(result["updates"])
        failed.update(result["failed"])
        print(report)
        if patch.exists():
            if not patch.stat().st_size:
                raise ValueError("Empty recipe patch")
            with patch.open("rb") as source, (review / "updates.patch").open("ab") as target:
                shutil.copyfileobj(source, target)
    if checked != plan["selected"]:
        raise ValueError("Not all planned recipes were checked")
    if failed:
        (review / "failed").touch()
        for key in failed:
            inputs.pop(key, None)
    (review / "report.md").write_text(overview(updates, failed))
    (temp / "inputs.json").write_text(json.dumps({"inputs": inputs, "audit": plan["audit"]}))
    print(f"Replayed {checked} of {plan['total']} recipes.")


if __name__ == "__main__":
    combine(json.loads(os.environ["PLAN"]), Path(os.environ["RUNNER_TEMP"]),
            os.environ["GITHUB_RUN_ATTEMPT"])
