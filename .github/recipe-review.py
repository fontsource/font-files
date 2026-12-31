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


SEE_REPORT = "See the full report for details."


def failure_reasons(report, failed):
    # The CLI lists failed keys in JSON but only describes them in the report.
    # Never copy arbitrary upstream text or runner diagnostics into a PR.
    reasons = {key: set() for key in failed}
    for line in report.splitlines():
        match = re.fullmatch(r"- `([a-z0-9-]+)(?:/[a-z0-9-]+)?`: `([^`]+)`", line)
        if not match or match[1] not in reasons:
            continue
        key, message = match.groups()
        if message.startswith("Locked release ") and " changed" in message:
            reasons[key].add("The release no longer matches the lock. Check the upstream tag and files.")
        elif message == "fetch failed":
            reasons[key].add("Could not fetch the upstream release.")
        elif "license or attribution changed" in message:
            reasons[key].add("The license or credits changed and need review.")
        else:
            reasons[key].add(SEE_REPORT)
    return reasons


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
        lines.extend(["", "### Checks that need attention", ""])
        for key, reasons in sorted(failed.items()):
            reason = " ".join(sorted(reasons)) or SEE_REPORT
            lines.append(f"- `{key}`: {reason}")
    return "\n".join(lines).strip() + "\n"


def combine(plan, temp, attempt):
    review = temp / "recipe-review"
    review.mkdir()
    inputs = plan["inputs"]
    updates = []
    failed = {}
    checked = 0
    for batch in plan["batches"]:
        directory = temp / "batches" / f"recipe-batch-{attempt}-{batch['id']}"
        report = (directory / "report.md").read_text()
        result = json.loads((directory / "review.json").read_text())
        patch = directory / "updates.patch"
        if (not report or sorted(result["keys"]) != sorted(batch["recipes"])
                or not set(result["failed"]).issubset(batch["recipes"])
                or bool(result["updates"]) != patch.exists()):
            raise ValueError("Incomplete recipe review")
        checked += len(result["keys"])
        updates.extend(result["updates"])
        failed.update(failure_reasons(report, result["failed"]))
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
