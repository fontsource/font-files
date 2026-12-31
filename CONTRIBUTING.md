# Contributing to Fontsource

Thanks for helping bring a font to Fontsource. If you’d like to request one, [open an issue](https://github.com/fontsource/font-files/issues/new/choose) with the family name, the styles you want, and links to the designer’s download and license. Please don’t attach font files or open a pull request. Maintainers download the originals directly from the designer.

## For maintainers

If you use a coding agent, ask it to use this repository’s [font-onboarding skill](.agents/skills/font-onboarding/SKILL.md). For example: “Help me package this font using the font-onboarding skill,” followed by the designer’s release link.

Search [Fontsource](https://fontsource.org/fonts) and the [open requests](https://github.com/fontsource/font-files/issues). If the family is already there, check whether it’s missing a particular style or language. If [Google Fonts](https://fonts.google.com/) already distributes it, let us know what’s missing rather than adding a second copy here.

Use the designer’s latest stable release. Keep a link to the exact download and commit so someone else can find the same files later.

## Check the license

We accept OFL 1.1, Apache 2.0, Ubuntu Font License 1.0, MIT, and CC BY 4.0. Read the license **in the download** and keep its notices, including credits for borrowed letters or icons. If the font combines licenses or uses one not listed here (including CC0), ask before packaging it.

- **OFL:** If the license reserves a font name, [check existing permissions](rfn/README.md) before converting the font or removing characters. Follow the same guide to request and record permission.
- **CC BY 4.0:** Say which parts it covers, credit the creators, and link to the source and license. Keep the supplied notices and disclaimers, including notes about earlier changes, and say what Fontsource changed.

## Add the files

Submit the originals under `sources/<id>/` using a lowercase, hyphenated ID.
Follow [0xProto](sources/0xproto/): put the TTF or OTF originals in `files/`
alongside `metadata.json`, `license.txt` and `description.en-US.md` in the family directory.
Don't commit generated webfonts, CSS, packages or index changes. Catalog Update
checks merged changes. Once Font Release is enabled, eligible changes publish
automatically to npm `latest`. Finish licensing, coverage and size review before merge.

In the catalog entry, list only the weights and styles the designer released. In the description, tell readers what distinguishes the font: a detail from the designer’s notes or specimen is more useful than a list of weights.

Check the designer’s site, README and Sponsor links for an invitation to support this font. Share the creator’s donation page or the support section of the project README rather than picking a payment method. If verified, set `project.donation` in `metadata.json` with the recipient’s `name` and HTTPS `url`. Include the official evidence in the PR. A donation link is never required.

Prefer an official GitHub release ZIP if it contains the intended originals
and matching OFL notice. [Add a recipe](#track-an-existing-github-release)
when the release passes the checks below. A recipe isn’t required to submit
a font. If the designer only publishes loose files, for example, say so in the PR.

## Track an existing GitHub release

From this checkout, run `mise install` and set `FONTSOURCE_TOOLING` to the
absolute path of a Fontsource checkout at `865fcb861ae04d4003afd31352c7e5f07d662b88`,
the revision used by Recipe health until the CLI migration. In that checkout, run
`pnpm install --frozen-lockfile` and `pnpm --filter '@fontsource-utils/cli...' build`.
The task uses the private recipes workspace and that CLI build. Before a scan,
refresh only the policy files in that dedicated tooling checkout:

```sh
git fetch --depth=1 origin main
git restore --source=FETCH_HEAD -- registry/data packages/registry/src/font-check.json
```

Look in `recipes/` for the family ID and repository first. Replay an existing
recipe for the family, or [extend a shared recipe](#extend-a-shared-recipe)
if it tracks the same ZIP.

For a new recipe, add `recipes/<name>.toml` listing the repository
and family IDs sharing one release ZIP. For example, for `recipes/0xproto.toml`:

```toml
repository = "0xType/0xProto"
families = ["0xproto"]
license = "LICENSE"
```

```sh
mise run update-fonts 0xproto           # establish or replay the accepted tag
mise run update-fonts 0xproto --update  # check the latest release
```

Use the `asset` glob to select exactly one ZIP (default `"*.zip"`)
and `license` to name its OFL 1.1 notice (default `"OFL.txt"`). The notice must
match both the repository root at the tagged commit and the accepted notice.
Comparison ignores CRLF versus LF, trailing spaces and tabs on each line,
and final blank lines. The accepted file stays unchanged.
Each filename in `metadata.json` must occur exactly once under the bundled
notice's directory. Other editions are not imported. Check additional
license notices manually rather than stripping them to make a recipe work.

The first run requires the accepted revision and byte-identical originals.
Use `--tag <tag>` if that release is not the latest. The generated
`recipes/<name>.lock` pins the tag, commit, ZIP checksum and each original’s SHA-256.

The task runs OTS before building each family and again before verifying the
generated packages. It prints a temporary review directory with the proposed
lock and sources, never edits this checkout, and produces no candidate for an
unchanged `--update`. Review the diff, notices, coverage, styles, axes and
package sizes before accepting an update. Copy only reviewed files and the
matching lock together. Remove the temporary directory after review.

Run `mise run update-fonts --check <name>` with the reviewed lock in place.
Commit the recipe and lock together.

### Extend a shared recipe

Verify the existing lock first. In a separate checkout, stage the expanded
family list without a lock using `--tag` with the locked tag. Check that the
only change to the generated lock is the new family’s originals. Never
discard a failing pin or change a source revision to qualify.

### Check recipe health

Updates recheck the accepted originals and locked release. A moved tag or
replaced ZIP fails even if a newer release exists. A later tag for the same
commit and identical ZIP produces no update.

`mise run update-fonts --check` replays every locked recipe, then checks the
latest release for each one. It reports available updates, discards all
temporary results and exits unsuccessfully if any check fails. A missing
recipe or lock also fails. Set `FONTSOURCE_GITHUB_TOKEN` to a read-only
GitHub token for a full run to avoid the anonymous API limit.

### Review automated updates

**Recipe health** runs weekly from `main`. The first Wednesday of the month
and manual runs replay every lock. Other Wednesdays use `--check --discover`
to compare the latest release, tag commit, publication time and ZIP digest
in GraphQL batches of up to 25 repositories. Changed or incomplete results
still require a full replay. Matching metadata does not verify the actual
bytes or local files; those checks wait for the next audit.

The Release App uses separate tokens for read-only discovery and for the
branch and PR. It opens one ready-for-review PR titled `chore(fonts): update recipes`
on `automation/font-recipes` with verified updates, links to the releases
and a list of failed checks. A failed check still fails the workflow. If
nothing verified, check the run summary: an existing PR keeps its old diff
with a warning, but no empty PR is opened. A clean scan with no updates
closes the PR.

Review the files and notices as for a manual update. Convert the PR to a
draft or push your own changes to take over:
automation won't refresh or close it then. Nothing merges automatically.

For a local preview, add `--report <new-directory>` to `--check`. Review
`report.md` and the verified originals, metadata and locks under `updates/`.
An interrupted or rate-limited scan must not be used: it leaves the PR
untouched. Wait for the reset in the log before rerunning. The scan queries
GitHub directly by repository and tag, not through Search.

To retry one recipe,
run `mise run update-fonts --check 0xproto`. If the pinned release changed
or the notice no longer matches, review the upstream change rather than
regenerating the lock. Use `--update` separately to keep a candidate for review.

## Check and submit

Report OTS warnings in the PR. If OTS discards a table, ask upstream for a
fixed release rather than replacing the original with sanitized output.
Only unchanged binaries with the same reviewed errors can pass that check.

Run `mise install` to install OpenType Sanitizer (OTS) and use the [v6-compatible CLI](https://github.com/fontsource/fontsource/tree/main/packages/cli#working-from-the-repository). Replace `0xproto` with your ID. Use a new output directory outside the checkout:

```sh
export FONTSOURCE_TOOLING=/absolute/path/to/fontsource
out=$(mktemp -d) &&
mise run check-ots ./sources/0xproto &&
fontsource verify ./sources/0xproto &&
fontsource build ./sources/0xproto --out "$out/preview" &&
mise run check-ots "$out/preview" &&
fontsource verify "$out/preview"
```

Try the generated CSS in a browser. Check the styles, languages and any ligatures you are adding. From each generated package directory (`$out/preview/static/<id>` or `$out/preview/variable/<id>`), pack it and measure the compressed file:

```sh
out=$(mktemp -d)
npm pack --ignore-scripts --pack-destination "$out"
wc -c "$out"/*.tgz
```

Include each package’s name and byte count in the PR. **Ask for a size review at 150 MB (150,000,000 bytes) or more.** This is a project guideline, not a guarantee of npm acceptance. Flag smaller tarballs too if the estimated upload reaches 150 MB: npm sends `4 × ceil(compressed bytes / 3)` bytes of base64 data plus metadata and any provenance. For a large collection, try one edition first. For CC BY or mixed licenses, check that `package/LICENSE` inside the archive has the same notices as the catalog copy.

In the PR, list each new family’s recipe name (new or existing), or explain
why it is ineligible or needs review.

Open your PR against `main`. Link the request, release, and license, mention any missing styles, and wait for the package and registry checks. Please follow our [Code of Conduct](https://github.com/fontsource/fontsource/blob/main/CODE_OF_CONDUCT.md).

## Local checks

CI uses Arbitre’s pedantic profile and the action allowlist in `.github/arbitre.yaml`. The registry check follows Fontsource main; publisher tools are built separately at one pinned commit per run.

Keep publication credentials in the `npm` environment and GitHub App credentials in `release`. Restrict both environments to the `main` branch, not tags or other branches.

From a full checkout, run:

```sh
mise install
pnpm install --frozen-lockfile
mise run check
```

In a sparse checkout, `mise run test` exercises inventory and reconciliation with local fixtures. Use `mise run lint-workflows` or `mise run check-packages` separately for a focused check. Set `FONTSOURCE_TOOLING` to the absolute path of a built Fontsource main checkout to verify packages with inventories. CI separately checks committed submissions against the registry. To reproduce that check, run `mise run check-font-files /absolute/path/to/font-files` from an installed Fontsource main checkout.
