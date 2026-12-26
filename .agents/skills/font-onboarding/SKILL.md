---
name: font-onboarding
description: Review font requests, package fonts for Fontsource with OTS checks, write catalog descriptions, and review maintainer PRs.
---

# Font onboarding

Contributors request fonts through issues. Only maintainers package fonts and open PRs. For an audit, stop after step 1. For a description edit, use step 3.

## 1. Decide what to do

- [ ] Check the exact family, styles and character coverage in Fontsource and on npm. Search open and closed issues and PRs, including alternate family names.
- [ ] Check the Google Fonts catalog, then search `google/fonts` for open issues and PRs. Link what you found. A request there doesn’t mean the font is available; compare releases before deciding whether to package it here first.
- [ ] Confirm the designer’s official project independently of the issue. Record the latest stable release, commit and download URL. Read the license in the release and check [redistribution terms](../../../CONTRIBUTING.md#check-the-license), including reserved names and borrowed glyphs. Hold the request if the source or permission is unclear.
- [ ] Recommend an action: already fulfilled, update, add, coordinate with Google Fonts, or hold. For a batch, give one row per family with the catalog results, relevant tickets, release, license and next step. Report popularity only if asked; repository stars are not a condition for inclusion.

## 2. Package the family

- [ ] Download the originals from the verified release. Never use issue attachments or contributor-provided binaries. Keep the originals and license notices intact under `sources/<id>/`.
- [ ] Follow [the verification and build commands](../../../CONTRIBUTING.md#check-and-submit) in order. Run `mise run check-ots` on every TTF and OTF before inspection or verification, then on every generated WOFF2 before verifying or previewing the build.
- [ ] If OTS fails or cannot run, stop. Report the file and diagnostic. Don’t repair or replace the originals. Include warnings in the PR even when OTS succeeds.
- [ ] Commit only the requested families. Companion families can share a PR but need distinct IDs. List only the faces in the originals and note differences from the designer’s webfonts.

## 3. Describe the design

Read the upstream README or specimen for **this family and edition**. Use nearby Fontsource descriptions or Google Fonts specimens as a guide to tone, not as a source of facts about a different face.

Write a paragraph that connects the designer’s aim to a detail the reader can see. For example, Sixrow’s italic steps sideways because each of its six rows shifts a little farther than the row above. That explains more than “a display face with italics.” Give the story room when the source has one; don’t invent a backstory when it doesn’t. Leave installation and licensing to the package docs.

## 4. Check the result

- [ ] Match the source list to the files. Check internal names, versions, weights, styles, variable axes and character coverage. Compare bytes when claiming files are unchanged. For CC BY or mixed licenses, check the component credits, links and change notices in the packed npm tarball against the upstream release and registry license. Verify the public notices after publishing; don’t mark them checked before release.
- [ ] Pack each changed npm package separately using the [tarball size check](../../../CONTRIBUTING.md#check-and-submit). Record compressed bytes, not the unpacked size or the largest webfont. Hold compressed tarballs at or above 150 MB (150,000,000 bytes) for maintainer review. Flag smaller tarballs too if the estimated npm request reaches 150 MB after base64 encoding and metadata. For large batches, measure a pilot first. Do not test by publishing.
- [ ] Follow the CSS URLs, including links to Unicode-range subsets. Run the package and registry checks in the contribution guide. Report failures and anything you couldn’t run; missing CI results are not a pass.
- [ ] Review the diff for unrelated files. Close a request only when its requested styles and coverage are published and issue cleanup was requested.
