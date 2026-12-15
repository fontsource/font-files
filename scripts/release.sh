#!/usr/bin/env bash
set -euo pipefail

# The pinned publisher predates v6 plans. Never forward arbitrary version bumps.
if [[ ! ${1-} =~ ^(patch|minor)$ || $# -gt 2 || ( $# -eq 2 && $2 != --force ) ]]; then
  echo 'Usage: npm run release -- <patch|minor> [--force]' >&2
  exit 1
fi

# Check descriptors and the index even if a partial checkout omitted inventories.
bun run scripts/verify.ts --require-v5

# The publisher commits verified packages even when other uploads fail.
report_dir=$(mktemp -d)
trap 'rm -rf "$report_dir"' EXIT
report="$report_dir/publication.json"
status=0
fontsource-publish publish "$@" --yes --provenance --report "$report" || status=$?
if (( status == 0 )); then
  bun run gfm-metadata
  bun run metadata
  bun run published --pending --report "$report" --out metadata/published.json
  paths=(FONTLIST.json metadata fonts/other)
else
  # An accepted upload can outlive a failed version commit.
  echo 'If verification is incomplete, repeat the full audit without --pending (see V6.md).' >&2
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
