"""Plan disjoint sparse checkouts for the installed CLI's recipes update --all."""

import json
import re
import sys
import tomllib
from collections import Counter
from pathlib import Path


def batches(tree, limit=10):
    if tree["truncated"]:
        raise ValueError("Incomplete sources tree")
    weights = Counter()
    for entry in tree["tree"]:
        family, _, path = entry["path"].partition("/")
        if path.startswith("files/") and entry["type"] == "blob":
            weights[family] += entry["size"]

    # Include orphaned locks and recipes so the CLI can report them.
    recipes = Path("recipes")
    keys = {p.stem for p in recipes.iterdir() if p.suffix in {".toml", ".lock"}}
    if not keys:
        raise ValueError("No recipes found")

    sizes = {}
    owners = {}
    paths = {}
    for key in sorted(keys):
        if not re.fullmatch("[a-z0-9-]+", key):
            raise ValueError(f"Invalid recipe name: {key}")
        sizes[key] = 1
        paths[key] = [f"/recipes/{key}.toml", f"/recipes/{key}.lock"]
        recipe = recipes / f"{key}.toml"
        if not recipe.exists():
            continue
        try:
            with recipe.open("rb") as file:
                fonts = tomllib.load(file).get("fonts", {})
        except tomllib.TOMLDecodeError:
            # Let the CLI report invalid TOML alongside the other results.
            continue
        if not isinstance(fonts, dict):
            continue
        for family in fonts:
            if not re.fullmatch("[a-z0-9-]+", family):
                raise ValueError(f"Invalid family name: {family}")
            if family in owners:
                raise ValueError(f"{family} belongs to both {owners[family]} and {key}")
            owners[family] = key
            paths[key].append(f"/sources/{family}/")
            # Allow for a package build per family as well as the cost of large CJK fonts.
            sizes[key] += 4 * 1024**2 + weights[family]

    # Longest jobs first. Keep all families sharing a lock in the same checkout.
    loads = [0] * min(limit, len(keys))
    groups = [[] for _ in loads]
    for key in sorted(sizes, key=sizes.get, reverse=True):
        index = loads.index(min(loads))
        loads[index] += sizes[key]
        groups[index].extend(paths[key])
    return [{"id": i, "paths": "\n".join(group)} for i, group in enumerate(groups, 1)]


if __name__ == "__main__":
    print(json.dumps(batches(json.load(sys.stdin))))
