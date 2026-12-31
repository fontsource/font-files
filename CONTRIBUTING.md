# Contributing to Fontsource

Thanks for helping bring a font to Fontsource. If you’d like to request one, [open an issue](https://github.com/fontsource/font-files/issues/new/choose) with the family name, the styles you want, and links to the designer’s download and license. Please don’t attach font files or open a pull request. Maintainers download the originals directly from the designer.

## For maintainers

If you use a coding agent, ask it to use this repository’s [font-onboarding skill](.agents/skills/font-onboarding/SKILL.md). For example: “Help me package this font using the font-onboarding skill,” followed by the designer’s release link.

Search [Fontsource](https://fontsource.org/fonts) and the [open requests](https://github.com/fontsource/font-files/issues). If the family is already there, check whether it’s missing a particular style or language. If [Google Fonts](https://fonts.google.com/) already distributes it, let us know what’s missing rather than adding a second copy here.

Use the designer’s latest stable release. Keep a link to the exact download and commit so someone else can find the same files later.

## Check the license

We accept OFL 1.1, Apache 2.0, Ubuntu Font License 1.0, and MIT. Read the license **in the download** and keep its notices, including credits for borrowed letters or icons. Check that every component uses an accepted license. Ask before packaging a font that combines licenses.

- **OFL:** If the license reserves a font name, [check existing permissions](rfn/README.md) before converting the font or removing characters. Follow the same guide to request and record permission.
- **Existing CC BY 4.0 material:** Preserve the notices and disclaimers, creator credits, source and license links, and notes about earlier changes. Identify the parts covered and say what Fontsource changed.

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
a font. If there’s no compatible release, say so in the PR.

## Set up the tooling

Install the pinned CLI and OpenType Sanitizer from the root of this repository:

```sh
mise install
pnpm install --frozen-lockfile --ignore-scripts
```

## Track an existing GitHub release

[Set up the tooling](#set-up-the-tooling) before running the checks below.

Use one recipe per upstream repository. Search `recipes/` first and
[extend the existing recipe](#extend-a-shared-recipe) if one exists.
For example, `recipes/0xproto.toml` tracks new styles in `fonts/` without
including the no-ligature edition in `fonts/No-Ligatures/`:

```toml
repository = "0xType/0xProto"

[fonts.0xproto]
license = "LICENSE"
files = ["fonts/0xProto-*.ttf"]
```

```sh
pnpm exec fontsource recipes lock 0xproto    # establish or replay the accepted tag
pnpm exec fontsource recipes check 0xproto   # check for updates without keeping files
pnpm exec fontsource recipes update 0xproto  # stage an update for review
```

Use `asset` to select one release ZIP (default `"*.zip"`). Set it once for a
shared ZIP or inside each family section for separate ZIPs. For individual
release files or prebuilt fonts in the tagged repository, use
[`source` instead](https://github.com/fontsource/fontsource/tree/main/packages/recipes#sources).

Each `[fonts.<id>]` needs two fields:

- `license`: path to the OFL 1.1 notice in the repository. If the release
  uses a different filename, name both:
  `license = { repository = "LICENSE", release = "OFL.txt" }`.
- `files`: prefer a pattern with a directory, family name and extension.
  For example, `"ttf/Example-*.ttf"` includes `Example-Bold.ttf` but not
  `ExampleDisplay-Bold.ttf`. Keep exact names if editions overlap.
  Bare names match anywhere under the notice. Paths containing `/` are
  relative to its directory. Names without `*` or `?` are literal,
  including variable font brackets.

The first run checks GitHub Latest against the accepted originals and OFL
notice. The generated `recipes/<name>.lock` pins the tag, commit, original
checksums and, for ZIPs, the asset and its checksum. The accepted notice
stays unchanged. [Review supplementary credits](https://github.com/fontsource/fontsource/tree/main/packages/recipes#attribution-review)
before adopting a family with additional attribution.

The CLI checks both originals and generated packages with OTS. It never
edits accepted files. `lock` prints a temporary directory with the proposed
lock and sources. Copy the reviewed lock into `recipes/` before checking for updates.

`update` prints a review directory. Read `report.md` and review any changes
under `updates/`, including notices, coverage, styles, axes and package sizes.
Replace each reviewed family’s `files/` directory (including deletions) and
copy its metadata and the matching lock together. If a family fails,
the command exits unsuccessfully but still stages verified siblings.
Remove the temporary directory after review.

Run `pnpm exec fontsource recipes check <name>` with the reviewed lock in place.
Commit the recipe and lock together.

### Extend a shared recipe

Verify the existing lock first. In a temporary checkout, stage only the new
family without a lock against GitHub Latest. Add its recipe
section and generated lock section to the existing pair, preserving the
other families’ pins. Run `recipes check` on the combined recipe.

### Check recipe health

Updates recheck the accepted originals and locked release. A moved tag or
replaced ZIP fails even if a newer release exists. A later tag for the same
commit and unchanged ZIP name and contents produces no update.

`pnpm exec fontsource recipes check` replays every locked recipe, then checks the
latest release for each one. It reports available updates, discards all
temporary results and exits unsuccessfully if any check fails. A missing
recipe or lock also fails. Set `FONTSOURCE_GITHUB_TOKEN` to a read-only
GitHub token for a full run to avoid the anonymous API limit.

### Review automated updates

**Recipe health** checks GitHub weekly. A manual run also looks for changes
by default. Select **Replay every accepted release and rebuild all packages**
for a full audit, which also runs on the first Wednesday of each month.

Use `pnpm exec fontsource recipes plan` with a read-only `FONTSOURCE_GITHUB_TOKEN`
to see which releases match the locks without downloading fonts. The plan
compares release tags, dates and commits. It also checks ZIP digests or the
set of selected individual files and their digests. For repository fonts the
tag commit identifies the tree. Missing or ambiguous evidence requires replay.

Before checking out fonts, the workflow compares the recipes, locks, source
trees, eligible families and build tools with the previous completed scan.
New or changed inputs, failed checks and missing history get a full check.
Otherwise we can skip matching releases. When replay is needed we still check
accepted files and notices, but build only proposed packages. The workflow
retains input fingerprints for 14 days, not font downloads or built packages.

Each batch gets its own read-only token. A timeout or incomplete report leaves
the PR untouched. Rerun **all jobs** so every report comes from the same attempt.

The Release App uses a separate token to open or refresh one PR on
`automation/font-recipes`. The PR lists verified families, release links and
file changes. The linked Actions report includes upstream inventories and
failed checks. Failed families keep their pins and the workflow reports a
failure. If nothing verified, an existing PR keeps its old diff with a warning.
A clean scan with no updates closes the PR.

Review the files and notices as for a manual update. Convert the PR to a
draft or push your own changes to take over:
automation won't refresh or close it then. Nothing merges automatically.

For a local preview, run `pnpm exec fontsource recipes update --all --out review`. Review
`report.md` and the verified originals, metadata and locks under `updates/`.
An interrupted or rate-limited scan must not be used: it leaves the PR
untouched. Wait for the reset in the log before rerunning. The scan queries
GitHub directly by repository and tag, not through Search.

To retry one recipe,
run `pnpm exec fontsource recipes check 0xproto`. If the pinned release changed
or the notice no longer matches, review the upstream change rather than
regenerating the lock. Use `recipes update` separately to stage a candidate for review.

## Check and submit

Report OTS warnings in the PR. If OTS discards a table, ask upstream for a
fixed release rather than replacing the original with sanitized output.
Only unchanged binaries with the same reviewed errors can pass that check.

[Set up the tooling](#set-up-the-tooling), then replace `0xproto` with your ID. Use a new output directory outside the checkout:

```sh
out=$(mktemp -d) &&
pnpm exec fontsource verify ./sources/0xproto --build "$out/preview"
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

For a sparse checkout, run `mise run test` for inventory and reconciliation
fixtures or `mise run lint-workflows` for GitHub Actions. Neither recipe checks
nor submission previews need a Fontsource checkout.

Only full publication checks need the private publisher. From a full checkout,
[set up the tooling](#set-up-the-tooling), then run:

```sh
git clone --depth 1 https://github.com/fontsource/fontsource.git .fontsource/tooling
pnpm --dir .fontsource/tooling --filter '@fontsource-utils/publish...' install --frozen-lockfile --ignore-scripts
pnpm --dir .fontsource/tooling --filter '@fontsource-utils/core' build
mise run check
```

CI also checks committed sources against the registry. To reproduce that
check, run `mise run check-font-files /absolute/path/to/font-files` from
an installed Fontsource main checkout.
