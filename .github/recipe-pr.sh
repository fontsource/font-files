#!/usr/bin/env bash
# Only the write job runs this script. Never check out a PR or execute artifact contents.
set -euo pipefail
branch=automation/font-recipes
title='chore(fonts): update recipes'
# Keep the bot commit subject stable: it identifies existing automation branches.
subject='chore(fonts): update tracked font releases'
dir="$RUNNER_TEMP/recipe-review"
report="$dir/report.md"
run="$GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID"
api="repos/$GITHUB_REPOSITORY"

# Query the dedicated branch directly, not GitHub Search or a similarly named fork.
pr=$(gh api "$api/pulls?state=open&head=$GITHUB_REPOSITORY_OWNER:$branch" \
  --jq '.[] | select(.head.repo.full_name == .base.repo.full_name)')
number=$(jq -r .number <<< "$pr")
previous=$(git ls-remote --heads origin "refs/heads/$branch" | cut -f1)
# A maintainer can take over during the scan. Recheck before each write;
# unlike a Git push, a PR edit does not support a head SHA lease.
expected=$previous
check_pr() {
  [[ $(git ls-remote --heads origin "refs/heads/$branch" | cut -f1) == "$expected" ]]
  if [[ -z "$number" ]]; then return; fi
  gh api "$api/pulls/$number" | jq -e --arg sha "$expected" '
    .state == "open" and .base.ref == "main" and .draft == false and
    .user.login == "fontsource-release[bot]" and .head.sha == $sha and
    (.body | contains("<!-- recipe-health -->"))' >/dev/null || {
    echo '::error::The recipe PR changed ownership, was converted to draft or has moved.'
    exit 1
  }
}

previous_tree=
if [[ -n "$previous" ]]; then
  # A maintainer may have added commits to the PR since our last run.
  previous_tree=$(gh api "$api/commits/$previous" |
    jq -er --arg subject "$subject" 'select(.author.login == "fontsource-release[bot]" and .commit.message == $subject) | .commit.tree.sha')
fi

# Never present stale results from a run queued before another merge.
[[ $(git ls-remote origin refs/heads/main | cut -f1) == "$GITHUB_SHA" ]] || {
  echo '::error::Main changed during the scan. Run Recipe health again.'
  exit 1
}

if [[ ! -s "$dir/updates.patch" && ! -f "$dir/failed" ]]; then
  if [[ -n "$number" ]]; then
    check_pr
    gh api --silent -X PATCH "$api/pulls/$number" -f state=closed
  fi
  exit 0
fi

body="$RUNNER_TEMP/recipe-body.md"
{
  echo '## Overview'
  echo
  echo '<!-- recipe-health -->'
  echo "[Recipe health]($run) checked upstream releases against the accepted fonts."
  echo
  if [[ ! -s "$dir/updates.patch" ]]; then
    echo '**Do not merge. No updates verified this run. The previous diff is retained for investigation.**'
    echo
  fi
  cat "$report"
} > "$body"

if [[ -s "$dir/updates.patch" ]]; then
  git apply --cached "$dir/updates.patch"
  # Source fonts can be added or removed. Locks and metadata stay regular files.
  git diff --cached --no-renames --raw -z > "$dir/paths"
  while IFS= read -r -d '' change && IFS= read -r -d '' file; do
    if [[ "$file" =~ ^sources/[a-z0-9-]+/files/[^/]+\.[oOtT][tT][fF]$ ]]; then
      [[ "$change" =~ ^:(100644\ 100644|000000\ 100644|100644\ 000000)\  ]] || exit 1
    elif [[ "$file" =~ ^recipes/[a-z0-9-]+\.lock$ || "$file" =~ ^sources/[a-z0-9-]+/metadata\.json$ ]]; then
      [[ "$change" == ":100644 100644 "* ]] || exit 1
    else
      echo '::error::Unexpected path in recipe update'
      exit 1
    fi
  done < "$dir/paths"

  if [[ $(git write-tree) != "$previous_tree" ]]; then
    git -c user.name='fontsource-release[bot]' -c user.email='306564713+fontsource-release[bot]@users.noreply.github.com' commit -qm "$subject"
    check_pr
    git push --force-with-lease="refs/heads/$branch:$previous" origin "HEAD:refs/heads/$branch"
    expected=$(git rev-parse HEAD)
  fi
  if [[ -z "$number" ]]; then
    check_pr
    gh api "$api/pulls" -f title="$title" -f head="$branch" -f base=main -F draft=false -F body=@"$body" --jq .html_url
    exit 0
  fi
fi

if [[ -n "$number" ]]; then
  check_pr
  gh api -X PATCH "$api/pulls/$number" -F body=@"$body" --jq .html_url
fi
