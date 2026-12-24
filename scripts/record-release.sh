#!/usr/bin/env bash
set -euo pipefail

root="$RUNNER_TEMP/release"
manifest="$root/manifest.json"
tooling=.fontsource/tooling/packages/publish/src
out="$RUNNER_TEMP/confirmed"
node "$tooling/package-tree.ts" --font-files "$PWD" --release "$root" \
  --approve-selection "$SELECTION" --approve-release "$RELEASE" --out "$out"

# Confirmation may retain either sibling. Never remove a package just because
# it was prepared, or stage files from the tooling checkout.
jq -er '.scopes[] | select(.status == "ready") | [.destination, .kind, .id] | @tsv' \
  "$manifest" > "$RUNNER_TEMP/planned"
while IFS=$'\t' read -r target kind id; do
  if [[ ! -f "$out/$target/package.json" ]]; then
    echo 'partial=true' >> "$GITHUB_OUTPUT"
    continue
  fi
  echo "$target"
  echo "metadata/artifacts/$kind/$id.json"
done < "$RUNNER_TEMP/planned" > "$RUNNER_TEMP/targets"
test -s "$RUNNER_TEMP/targets"

node "$tooling/replaced-paths.ts" "$manifest" "$out" > "$RUNNER_TEMP/replaced"
if [[ -s "$RUNNER_TEMP/replaced" ]]; then
  git rm -qr --sparse --pathspec-from-file="$RUNNER_TEMP/replaced"
fi
cp -R "$out/"* .
git add --sparse -f --pathspec-from-file="$RUNNER_TEMP/targets"
git add --sparse -- FONTLIST.json metadata/published.json
git -c user.name='fontsource-release[bot]' -c user.email='306564713+fontsource-release[bot]@users.noreply.github.com' \
  commit -q -m 'chore(fonts): record confirmed packages' -m "Release: $RELEASE"
