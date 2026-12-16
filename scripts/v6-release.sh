#!/usr/bin/env bash
set -euo pipefail

root="$RUNNER_TEMP/release"
manifest="$root/manifest.json"
tooling=.fontsource/tooling/packages/publish/src
approval=(--approve-selection "$SELECTION" --approve-release "$RELEASE")

[[ $(git ls-remote --exit-code origin refs/heads/main | cut -f1) == "$GITHUB_SHA" ]] || {
  echo 'main changed; start a new run on the current baseline.' >&2
  exit 1
}

case "$OPERATION" in
  rc|stable)
    [[ -z "$RECEIPT" ]]
    baseline=$(node --input-type=module -e '
      import { loadBaseline } from "./.fontsource/tooling/packages/publish/src/baseline.ts";
      console.log((await loadBaseline(process.cwd(), { index: "required" })).fingerprint);')
    revision=$(curl -fsS --retry 3 https://api.fontsource.org/v1/registry/revision | jq -er .revision)
    jq -e --arg baseline "$baseline" --arg revision "$revision" '
      .baseline == $baseline and .registry.registryRevision == $revision and any(.scopes[]; .status == "ready")
    ' "$manifest" >/dev/null || { echo 'Stale or empty release; prepare again.' >&2; exit 1; }

    if [[ "$OPERATION" == stable ]]; then approval+=(--allow-stable); fi
    export NPM_CONFIG_USERCONFIG="$RUNNER_TEMP/npmrc"
    trap 'rm -f "$NPM_CONFIG_USERCONFIG"' EXIT
    # npm interpolates the token; keep the actual credential out of the file.
    # shellcheck disable=SC2016
    echo '//registry.npmjs.org/:_authToken=${NPM_TOKEN}' > "$NPM_CONFIG_USERCONFIG"
    node "$tooling/cli.ts" --from "$root" --channel "$OPERATION" "${approval[@]}"
    exit 0
    ;;
  confirm)
    [[ "$RECEIPT" =~ ^[0-9]+:[0-9]+$ ]]
    run=${RECEIPT%:*}
    attempt=${RECEIPT#*:}
    gh api "repos/$GITHUB_REPOSITORY/actions/runs/$run/attempts/$attempt" | jq -e '
      .head_branch == "main" and .event == "workflow_dispatch" and
      .path == ".github/workflows/font-release.yml" and .conclusion == "success"'
    gh run download "$run" -n "publication-$attempt" -D "$RUNNER_TEMP/receipt"
    mv "$RUNNER_TEMP/receipt/publication.json" "$root/publication.json"
    ;;
  *) exit 1 ;;
esac

out="$RUNNER_TEMP/confirmed"
node "$tooling/package-tree.ts" --font-files "$PWD" --release "$root" "${approval[@]}" --out "$out"
# The exporter permits partial recovery. Automated adoption waits for every scope.
jq -er '.scopes[] | select(.status == "ready") | .destination' "$manifest" > "$RUNNER_TEMP/targets"
while read -r target; do
  test -f "$out/$target/package.json" || { echo "Still waiting for $target" >&2; exit 1; }
done < "$RUNNER_TEMP/targets"
node "$tooling/replaced-paths.ts" "$manifest" > "$RUNNER_TEMP/replaced"
if [[ -s "$RUNNER_TEMP/replaced" ]]; then
  git rm -qr --sparse --pathspec-from-file="$RUNNER_TEMP/replaced"
fi
cp -R "$out/"* .
jq -r '.scopes[] | select(.status == "ready") | "metadata/artifacts/\(.kind)/\(.id).json"' "$manifest" >> "$RUNNER_TEMP/targets"
git add --sparse -f --pathspec-from-file="$RUNNER_TEMP/targets"
git add --sparse -- FONTLIST.json metadata/published.json
git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit -q -m 'chore(fonts): adopt confirmed v6 packages'
git branch confirmed HEAD
git bundle create "$RUNNER_TEMP/confirmed.bundle" confirmed "^$GITHUB_SHA"
