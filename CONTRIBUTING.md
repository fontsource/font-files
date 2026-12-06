# Contributing to Fontsource

Thanks for helping bring a font to Fontsource. If you’d like to request one, [open an issue](https://github.com/fontsource/font-files/issues/new/choose) with the family name, the styles you want, and links to the designer’s download and license. You don’t need to package it yourself.

If you use a coding agent, ask it to use this repository’s [font-onboarding skill](.agents/skills/font-onboarding/SKILL.md). For example: “Help me package this font using the font-onboarding skill,” followed by the designer’s release link.

## Before you start

Search [Fontsource](https://fontsource.org/fonts) and the [open requests](https://github.com/fontsource/font-files/issues). If the family is already there, check whether it’s missing a particular style or language. If [Google Fonts](https://fonts.google.com/) already distributes it, let us know what’s missing rather than adding a second copy here.

Use the designer’s latest stable release. Keep a link to the exact download and commit so someone else can find the same files later. Prefer the designer’s own webfonts when available.

## Check the license

We accept OFL 1.1, Apache 2.0, Ubuntu Font License 1.0, MIT, and CC BY 4.0. Read the license **in the download** and keep its notices, including credits for borrowed letters or icons. If the font combines licenses or uses one not listed here (including CC0), ask before packaging it.

- **OFL:** If the license reserves a font name, check whether you can keep that name when converting the font or removing characters.
- **CC BY 4.0:** Say which parts it covers, credit the creators, and link to the source and license. Keep the supplied notices and disclaimers, including notes about earlier changes, and say what Fontsource changed.

## Add the files

A new family needs both its original fonts for the catalog and webfonts people can install from npm. Use the same release and lowercase, hyphenated ID for both. [0xProto](sources/0xproto/) is a small example.

| Location | What to add |
| --- | --- |
| `sources/<id>/` | Original TTF or OTF files in `files/`, `metadata.json`, `license.txt`, and `description.en-US.md` |
| `fonts/other/<id>/` | Static webfonts, CSS, and `LICENSE` ([example](fonts/other/0xproto/)) |
| `fonts/variable/<id>/` | Variable webfonts, CSS, and `LICENSE` if the family has a variable edition ([example](fonts/variable/pretendard-jp/)) |

In the catalog entry, list only the weights and styles the designer released. In the description, tell readers what distinguishes the font: a detail from the designer’s notes or specimen is more useful than a list of weights.

To start a static package, run `bun install --frozen-lockfile` and `bun run fontsource create` from the repository root. Follow the prompts, add the webfonts, and move the package to `fonts/other/<id>/`. For a variable package, follow the example above. Leave generated indexes and package READMEs to the build tools.

## Check and submit

Try the font in a browser. Make sure the CSS loads the right files and the styles and characters you’re adding actually render. For a static package, also run this from the repository root with your family’s ID:

```sh
bun run fontsource create-verify --ci --cwd fonts/other -i 0xproto
```

From each new or updated npm package directory, pack it and measure the compressed file:

```sh
out=$(mktemp -d)
npm pack --ignore-scripts --pack-destination "$out"
wc -c "$out"/*.tgz
```

Include each package’s name and byte count in the PR. **At 100 MB (100,000,000 bytes) or more, ask for a size review.** For a large collection, try one edition first. For CC BY or mixed licenses, check that `package/LICENSE` inside the archive has the same notices as the catalog copy.

Open your PR against `main`. Link the request, release, and license, mention any missing styles, and wait for the package and registry checks. Please follow our [Code of Conduct](https://github.com/fontsource/fontsource/blob/main/CODE_OF_CONDUCT.md).
