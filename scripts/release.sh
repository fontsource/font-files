#!/usr/bin/env bash
set -euo pipefail

# The publisher commits verified packages even when other uploads fail.
status=0
fontsource-publish publish "$@" --yes --provenance || status=$?
if (( status == 0 )); then
  bun run published --pending --out metadata/published.json
  bun run fontlist
  bun run gfm-metadata
  bun run metadata
  paths=(FONTLIST.json FONTLIST.md metadata fonts/other)
else
  # An accepted upload can outlive a failed version commit.
  bun run published --out metadata/published.json
  paths=(metadata/published.json)
fi

if ! git diff --quiet HEAD -- "${paths[@]}"; then
  git commit --only -m 'chore: update release indexes' -- "${paths[@]}"
  git push origin HEAD:main
fi
exit "$status"
