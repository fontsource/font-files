# Contributing to Fontsource

For a custom font, submit **the registry source and the installable webfont package in the same PR**. The registry reads `sources/`; existing npm users install packages built from `fonts/`. Adding only one leaves the family unavailable through the other path. For a correction to an existing family, change only the parts affected.

By participating, you agree to the [Contributor Code of Conduct](https://github.com/fontsource/fontsource/blob/main/CODE_OF_CONDUCT.md).

For a task-by-task checklist, see the repository’s [font-onboarding skill](.agents/skills/font-onboarding/SKILL.md). It can also be followed manually.

## Before you package a font

1. **Check what already exists.** Search the [Fontsource catalog](https://fontsource.org/fonts), [Google Fonts](https://fonts.google.com/), and open and closed [issues and PRs here](https://github.com/fontsource/font-files/issues?q=). Check the exact family, not just its name: a request for a variable font, another script or a new subset may be an update. If Google Fonts already distributes it, investigate the Google Fonts import rather than adding a second custom package. An [open Google Fonts request](https://github.com/google/fonts/issues) is useful context, not evidence that the font has shipped.
2. **Pick an identifiable upstream release.** Use the designer’s or foundry’s public repository, not a download mirror. Prefer the latest stable release; record the tag, immutable revision and, for separately hosted binaries, the exact release asset. Check the internal font version and faces against the release. If no release is tagged, pin the source commit and explain the choice. Use that same revision for both formats below.
3. **Check the rights for those files.** Accepted licenses are SIL OFL 1.1 (`OFL-1.1`), Apache 2.0 (`Apache-2.0`), Ubuntu Font License (`UFL-1.0`) and MIT. Read the license **bundled with the release**, not just the repository badge or the issue description. Preserve copyright, attribution and required notices, including those for parent fonts and imported glyphs. If the grant is unclear or outside this list (including CC0 or mixed-license icon sets), ask a maintainer before adding binaries. An existing package is not a policy exception for a new one.

For OFL fonts, look for **Reserved Font Names** in the copyright declarations, not the license’s generic definition. An RFN is not a ban on distributing the original. Prefer official webfonts or official subsets when available. If you plan to alter outlines, generate instances, convert formats or subset the font, check the applicable naming conditions before distributing the result under the upstream name.

## Add the two representations

Use one stable lowercase, hyphen-separated ID per upstream family (for example, `pretendard-jp`). Keep independently named families separate even if they share a repository. Use these merged examples as the starting point:

| Path | What belongs there | Example |
| --- | --- | --- |
| `sources/<id>/` | Registry metadata, desktop sources, description and license | [0xProto](sources/0xproto/) · [Pretendard JP](sources/pretendard-jp/) |
| `fonts/other/<id>/` | Static CSS and webfonts for `@fontsource/<id>` | [0xProto](fonts/other/0xproto/) |
| `fonts/variable/<id>/` | Variable CSS and webfonts for `@fontsource-variable/<id>`, when shipping a variable package | [Pretendard JP](fonts/variable/pretendard-jp/) |

### Registry source

- Put the released **TTF or OTF** files in `files/`. In `metadata.json`, list every file exactly once in `sourceFiles`, using paths relative to the family directory. Match `id` to the directory name and `family` to the upstream family. Record its classification, primary script, designer, license ID, license URL, attribution and upstream project/revision. See the [registry schema](https://github.com/fontsource/fontsource/blob/main/registry/scripts/schema.ts) for field names and allowed values.
- For static faces, record the actual weight and style; do not infer a full set from the lightest and heaviest weights. For variable faces, keep the upstream variable binaries and their axes intact. Do not add webfonts, generated instances or compatibility aliases as if they were additional upstream designs.
- Put the release license and required notices in `license.txt`. Write the English catalog copy in `description.en-US.md`. Start with the upstream README or specimen: explain what the face was drawn for and one or two features a reader can recognize. Give related families distinct descriptions. A short paragraph in your own words is more useful than an install guide or a list of file formats.
- The registry generator inspects these sources and initializes the distribution for a new family. Do not hand-edit generated catalog data to make a new ID appear.

### Legacy webfont package

From the repository root, install the locked tools with `bun install --frozen-lockfile`. For a new static package, run `bun run fontsource create`, follow its prompts, supply the actual font assets and move the resulting package to `fonts/other/<id>/`. For a variable package, follow the linked variable example; the static creation tool is not a variable-package generator.

- Static files are named `<id>-<subset>-<weight>-<style>.woff` and `.woff2`. Variable CSS should reference the corresponding variable WOFF2 and declare its real axis range. Keep CSS, package and family metadata, and on-disk filenames in agreement. Include the license as `LICENSE` in **each** installable package.
- The current static verifier expects both formats for every declared subset × weight × style. If upstream lacks a combination, do not invent a design. [0xProto](fonts/other/0xproto/) demonstrates a maintainer-approved legacy fallback: its 700 italic assets are byte-for-byte copies of 700 upright, its package README says they render upright, and the registry lists only genuine faces. Propose and document a fallback explicitly rather than silently labeling an upright file italic.
- Check the character coverage of the file the CSS actually loads. A desktop source may cover more than the designer’s web subset. When using upstream Unicode-range slices, preserve the matching ranges and binaries and resolve every CSS URL locally.

## Verify and submit

This repository is large. A partial clone with `--filter=blob:none` avoids downloading unused blobs. A shallow clone is fine for package work, but **not for the registry history check**. Work on a branch from `main` in your fork.

```sh
# From the font-files root; replace 0xproto with your static package ID.
bun install --frozen-lockfile
bun run fontsource create-verify --ci --cwd fonts/other -i 0xproto
```

For the full legacy checks, CI runs `bun run test` and `bun test scripts/published.test.ts scripts/algolia.test.ts`. In a sparse checkout the package verifier can only see the packages you checked out. A passing filename check does not prove the files contain the intended designs: open the fonts, compare versions, character coverage and variable axes, and check the CSS paths. For official unchanged assets, compare bytes against the release.

The separate [registry workflow](https://github.com/fontsource/fontsource/blob/main/.github/workflows/registry-check.yml) uses the tooling in `fontsource/fontsource`. To reproduce it locally, commit your source changes, use a **non-shallow** `font-files` checkout with a clean `sources/`, then run the following from a `fontsource/fontsource` checkout with its toolchain installed:

```sh
pnpm install --frozen-lockfile
pnpm --filter '@fontsource-utils/registry' check:font-files /absolute/path/to/font-files
```

Open a PR against `fontsource/font-files:main`. Link the request, the pinned upstream source and license. Note any choice a reviewer needs to understand, such as a legacy fallback, an omitted variant or a separately licensed component. Group close companions from one release when they can be reviewed together. Check both `build` and `registry / check` on the PR head; absent checks are not a pass.
