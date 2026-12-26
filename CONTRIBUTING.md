# Contributing to Fontsource

Thanks for helping bring a font to Fontsource. If you’d like to request one, [open an issue](https://github.com/fontsource/font-files/issues/new/choose) with the family name, the styles you want, and links to the designer’s download and license. Please don’t attach font files or open a pull request. Maintainers download the originals directly from the designer.

## For maintainers

If you use a coding agent, ask it to use this repository’s [font-onboarding skill](.agents/skills/font-onboarding/SKILL.md). For example: “Help me package this font using the font-onboarding skill,” followed by the designer’s release link.

Search [Fontsource](https://fontsource.org/fonts) and the [open requests](https://github.com/fontsource/font-files/issues). If the family is already there, check whether it’s missing a particular style or language. If [Google Fonts](https://fonts.google.com/) already distributes it, let us know what’s missing rather than adding a second copy here.

Use the designer’s latest stable release. Keep a link to the exact download and commit so someone else can find the same files later.

## Check the license

We accept OFL 1.1, Apache 2.0, Ubuntu Font License 1.0, MIT, and CC BY 4.0. Read the license **in the download** and keep its notices, including credits for borrowed letters or icons. If the font combines licenses or uses one not listed here (including CC0), ask before packaging it.

- **OFL:** If the license reserves a font name, check whether you can keep that name when converting the font or removing characters.
- **CC BY 4.0:** Say which parts it covers, credit the creators, and link to the source and license. Keep the supplied notices and disclaimers, including notes about earlier changes, and say what Fontsource changed.

## Add the files

Submit the originals under `sources/<id>/` using a lowercase, hyphenated ID.
Follow [0xProto](sources/0xproto/): put the TTF or OTF originals in `files/`
alongside `metadata.json`, `license.txt` and `description.en-US.md` in the family directory.
Don't commit generated webfonts, CSS, packages or index changes. Catalog Update
checks merged changes. Once Font Release is enabled, eligible changes publish
automatically to npm `latest`. Finish licensing, coverage and size review before merge.

In the catalog entry, list only the weights and styles the designer released. In the description, tell readers what distinguishes the font: a detail from the designer’s notes or specimen is more useful than a list of weights.

## Check and submit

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
