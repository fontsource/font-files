#!/usr/bin/env bash
set -euo pipefail

# The publisher commits verified packages even when other uploads fail.
report_dir=$(mktemp -d)
trap 'rm -rf "$report_dir"' EXIT
report="$report_dir/publication.json"
status=0
fontsource-publish publish "$@" --yes --provenance --report "$report" || status=$?
if (( status == 0 )); then
  bun run published --pending --report "$report" --out metadata/published.json
  bun run gfm-metadata
  bun run metadata
  paths=(FONTLIST.json metadata fonts/other)
else
  # An accepted upload can outlive a failed version commit.
  audit=(--out metadata/published.json)
  if [[ -f "$report" ]]; then
    audit+=(--report "$report")
  fi
  bun run published "${audit[@]}"
  paths=(metadata/published.json)
fi

if ! git diff --quiet HEAD -- "${paths[@]}"; then
  git commit --only -m 'chore: update release indexes' -- "${paths[@]}"
  git push origin HEAD:main
fi
exit "$status"
