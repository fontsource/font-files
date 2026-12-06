# Contributing to Fontsource

A new custom font needs two things in the same PR: the original font files for the registry and a webfont package that people can install from npm. When updating a family, change only the parts that need it.

## Before you start

1. **Check whether the request is already covered.** Search the [Fontsource catalog](https://fontsource.org/fonts), [Google Fonts](https://fonts.google.com/) and this repository’s [issues and PRs](https://github.com/fontsource/font-files/issues?q=). Check the requested styles and characters, not just the family name. If Google Fonts already ships the font, check the import before adding a custom package. An [open request](https://github.com/google/fonts/issues) is not a published font.
2. **Choose the release.** Use the designer’s latest stable release, not a download mirror. Record the tag, commit and exact download. If there is no tagged release, use a specific commit and explain why. Use the same version for the registry and the webfont package.
3. **Read the license that comes with the files.** Fontsource accepts SIL Open Font License 1.1, Apache 2.0, Ubuntu Font License 1.0, MIT and [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). This does not extend to other Creative Commons licenses. Keep the copyright and attribution notices, including those for borrowed letters or icons. Ask a maintainer before packaging anything with unclear, mixed or unlisted terms, including CC0.

An OFL **Reserved Font Name** does not stop you distributing the original font. Look for names reserved in the copyright notice. Before changing the font, converting it or removing characters, check whether you may keep its name. Prefer the designer’s own webfonts and subsets when available.

For CC BY 4.0 material, identify the covered font or glyphs, credit the creators and other attribution parties as requested, retain supplied notices and disclaimers, and link the source and license. Preserve notices of earlier changes and say what Fontsource changed (for example, conversion or subsetting). For mixed material, check each component and whether its terms permit distributing the combined binary. One accepted license does not clear the whole font.

## Where the files go

Choose one lowercase ID per family, with hyphens between words. Use it in both directories:

| Directory | Contents | Example |
| --- | --- | --- |
| `sources/<id>/` | Original fonts and catalog entry | [0xProto](sources/0xproto/) |
| `fonts/other/<id>/` | Static webfonts and CSS for `@fontsource/<id>` | [0xProto](fonts/other/0xproto/) |
| `fonts/variable/<id>/` | Variable webfonts and CSS for `@fontsource-variable/<id>`, if offered | [Pretendard JP](fonts/variable/pretendard-jp/) |

### Registry entry

- **`files/`** — add the released TTF or OTF files. Keep variable fonts intact.
- **`metadata.json`** — record the family ID and name, classification, primary script, designer, source commit and license details. List each font once under `sourceFiles`, using a relative path such as `files/Example-Bold.ttf`. Record only the weights and styles the designer actually drew. See the [registry schema](https://github.com/fontsource/fontsource/blob/main/registry/scripts/schema.ts) for allowed values.
- **`license.txt`** — include the release license and required notices.
- **`description.en-US.md`** — use the designer’s README or specimen to explain what the font was made for and what gives it its character. Write in your own words. The [onboarding checklist](.agents/skills/font-onboarding/SKILL.md) has an example.

The registry generates its catalog data from these files; don’t edit generated indexes by hand.

### Webfont package

From the repository root, run `bun install --frozen-lockfile`. For a static package, run `bun run fontsource create`, follow the prompts, add the font files and move the package to `fonts/other/<id>/`. For a variable package, follow the Pretendard JP example above instead. Include `LICENSE` in each package.

The static verifier expects `<id>-<subset>-<weight>-<style>.woff` and `.woff2` for every combination listed in the package. If a face is missing, discuss the fallback rather than inventing one. For example, 0xProto’s legacy 700 italic files are exact copies of 700 upright. Its README tells users that they render upright, and its registry entry lists only the original faces.

## Check and submit

Work on a branch from `main`. This repository is large; cloning with `--filter=blob:none` keeps the initial download small without discarding history.

**Check the package** from the `font-files` root. Replace `0xproto` with your static package ID:

```sh
bun run fontsource create-verify --ci --cwd fonts/other -i 0xproto
```

Open the webfonts too. Check their version, characters and styles, and make sure each CSS URL loads the right file. For variable fonts, check the axis ranges; for subsets, check the Unicode ranges. CI runs `bun run test` and `bun test scripts/published.test.ts scripts/algolia.test.ts`. A sparse checkout only verifies packages present locally.

**Measure the npm tarball** for every new or updated webfont package. From each static and variable package directory, run:

```sh
out=$(mktemp -d)
npm pack --ignore-scripts --pack-destination "$out"
wc -c "$out"/*.tgz
```

Record the package name and compressed byte count in the PR. At **100 MB (100,000,000 bytes) or more**, pause for size review before merging. This is a conservative Fontsource review threshold, not a guarantee that npm accepts smaller uploads or a claim about npm’s exact limit. npm [rejected both Sarasa packages with HTTP 413](https://github.com/fontsource/font-files/actions/runs/47636701973/job/146041449880) at 210.7 MB and 226.9 MB. For a large collection, pack one representative edition before building the rest. Splitting webfonts into smaller files can help browsers, but if they all ship in one npm package, measure that whole tarball again.

**Check the registry** separately. The [registry check](https://github.com/fontsource/fontsource/blob/main/.github/workflows/registry-check.yml) needs a `font-files` checkout with full history and all source changes committed. To run it locally, use a checkout of **`fontsource/fontsource`** with its toolchain installed:

```sh
pnpm install --frozen-lockfile
pnpm --filter '@fontsource-utils/registry' check:font-files /absolute/path/to/font-files
```

For CC BY or mixed-license packages, inspect `package/LICENSE` inside the same tarball (`tar -xzOf "$out"/*.tgz package/LICENSE`). Compare it with the release notices and registry `license.txt`; a `package.json` license field alone is not attribution. Keep test tarballs outside the checkout. After publication, check the actual npm or CDN license file and the family’s **About → License** page for the same credits, source links and modification notices.

Open your PR against `fontsource/font-files:main`. Link the request, release and license, and explain any fallback or omitted style. Check `build` and `registry / check` on the latest commit. Contributors agree to the [Code of Conduct](https://github.com/fontsource/fontsource/blob/main/CODE_OF_CONDUCT.md).
