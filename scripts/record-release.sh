#!/usr/bin/env bash
set -euo pipefail

out="$RUNNER_TEMP/confirmed"
node .fontsource/tooling/packages/publish/src/package-tree.ts
test -s "$RUNNER_TEMP/targets"
if [[ -s "$RUNNER_TEMP/replaced" ]]; then
  git rm -qr --sparse --pathspec-from-file="$RUNNER_TEMP/replaced"
fi
cp -R "$out/"* .
git add --sparse -f --pathspec-from-file="$RUNNER_TEMP/targets"
git add --sparse -- FONTLIST.json metadata/published.json
git -c user.name='fontsource-release[bot]' -c user.email='306564713+fontsource-release[bot]@users.noreply.github.com' \
  commit -q -m 'chore(fonts): record confirmed packages' -m "Release: $RELEASE"
