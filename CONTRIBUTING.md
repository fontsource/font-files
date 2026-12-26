# Request a font

Search [Fontsource](https://fontsource.org/fonts) and [existing requests](https://github.com/fontsource/font-files/issues) first. If a family is missing or needs an update, [open an issue](https://github.com/fontsource/font-files/issues/new/choose) with:

- The family name and the styles or languages you need.
- Links to the designer’s release and license.

Please don’t attach font files or open a pull request. Maintainers download the originals directly from the designer. Please follow our [Code of Conduct](https://github.com/fontsource/fontsource/blob/main/CODE_OF_CONDUCT.md).

## For maintainers

Use the [font-onboarding skill](.agents/skills/font-onboarding/SKILL.md) to review the request. Check whether [Google Fonts](https://fonts.google.com/) already covers the request. Confirm the designer’s official project independently, then record the latest stable release, commit and download URL.

### Check the license

We accept OFL 1.1, Apache 2.0, Ubuntu Font License 1.0, MIT, and CC BY 4.0. Read the license **in the download** and keep its notices, including credits for borrowed letters or icons. If the font combines licenses or uses one not listed here (including CC0), ask before packaging it.

- **OFL:** If the license reserves a font name, check whether you can keep that name when converting the font or removing characters.
- **CC BY 4.0:** Say which parts it covers, credit the creators, and link to the source and license. Keep the supplied notices and disclaimers, including notes about earlier changes, and say what Fontsource changed.

### Add the files

Follow [0xProto](sources/0xproto/). Use a lowercase, hyphenated ID. Put the original TTF or OTF files in `sources/<id>/files/` and keep `metadata.json`, `license.txt` and `description.en-US.md` in `sources/<id>/`.

Commit only the source family. Catalog Update processes merged changes, and Font Release can publish eligible packages to npm `latest` automatically. Finish licensing, coverage and size review before merging.

In the catalog entry, list only the weights and styles the designer released. In the description, tell readers what distinguishes the font: a detail from the designer’s notes or specimen is more useful than a list of weights.

### Check and submit

Use the Node.js version pinned in `mise.toml` and the [v6-compatible CLI](https://github.com/fontsource/fontsource/tree/main/packages/cli#working-from-the-repository), not the legacy verifier installed here. Replace `0xproto` with the family ID.

`mise run check-ots` installs [OpenType Sanitizer](https://github.com/khaledhosny/ots) on first use and checks each file without rewriting it. Check all originals before inspection and all generated webfonts before preview. Stop on failure and report the file and diagnostic.

```sh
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

Open a maintainer PR against `main`. Link the request, release and license. Note any OTS warnings or missing styles and wait for the package and registry checks.

### Local checks

Package text lives under `fonts/<provider>/<static|variable>/<id>/`, with file inventories in `metadata/artifacts/`. A dry run can add a preview alongside a flat legacy package. Check [the publication index](metadata/published.json) for confirmed versions.

CI uses Arbitre’s pedantic profile and the action allowlist in `.github/arbitre.yaml`. The registry check follows Fontsource main; publisher tools are built separately at one pinned commit per run.

Keep publication credentials in the `npm` environment and GitHub App credentials in `release`. Restrict both environments to the `main` branch, not tags or other branches.

From a full checkout, run:

```sh
mise install
pnpm install --frozen-lockfile
mise run check
```

In a sparse checkout, `mise run test` exercises inventory and reconciliation with local fixtures. Use `mise run lint-workflows` or `mise run check-packages` separately for a focused check. Set `FONTSOURCE_TOOLING` to the absolute path of a built Fontsource main checkout to verify packages with inventories. CI separately checks committed submissions against the registry. To reproduce that check, run `mise run check-font-files /absolute/path/to/font-files` from an installed Fontsource main checkout.
