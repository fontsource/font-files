---
name: font-onboarding
description: Review font requests, package custom fonts for Fontsource, write catalog descriptions, and check onboarding PRs.
---

# Font onboarding

Use only the steps the request needs. For an audit, stop after step 1. For a description change, start at step 3. [CONTRIBUTING.md](../../../CONTRIBUTING.md) has the accepted licenses, directory examples and commands.

## 1. Decide what to do

- [ ] Check the exact family, styles and character coverage in Fontsource and on npm. Search open and closed issues and PRs, including alternate family names.
- [ ] Check the Google Fonts catalog, then search `google/fonts` for open issues and PRs. Link what you found. A request there doesn’t mean the font is available; compare releases before deciding whether to package it here first.
- [ ] Identify the official release, commit and download. Read the license inside that release. Note any Reserved Font Names, borrowed glyphs or edition-specific terms. Stop if you cannot establish permission to distribute the files.
- [ ] Prefer an official GitHub release ZIP when it contains the intended originals. Check whether its tag resolves to the source commit and whether a [release recipe](../../../CONTRIBUTING.md#track-an-existing-github-release) already covers the family or ZIP. A missing recipe does not block a submission.
- [ ] Recommend an action: already fulfilled, update, add, coordinate with Google Fonts, or hold. For a batch, give one row per family with the catalog results, relevant tickets, release, license and next step. Report popularity only if asked; repository stars are not a condition for inclusion.

## 2. Package the family

- [ ] Verify the designer’s release independently and download the originals from there, not from issue attachments. Companion families from one release can share a PR but need distinct IDs.
- [ ] Follow the [build steps](../../../CONTRIBUTING.md#check-and-submit). Run `mise run check-ots` before inspecting the originals and again before verifying or previewing the generated webfonts. If OTS fails or can’t run, stop and report the error. Don’t rewrite the originals. Note any warnings in the PR.
- [ ] Keep the family under `sources/<id>/`. Build its static and variable packages outside the checkout with the CLI in the contribution guide. Keep the original license and notices intact.
- [ ] For eligible families, follow the [recipe instructions](../../../CONTRIBUTING.md#track-an-existing-github-release). Verify the originals and OFL notices, include the recipe and generated lock together, and run `mise run update-fonts --check <name>`. Report failures or sanitizer warnings for review rather than changing sources to make a recipe pass.
- [ ] Record only the faces present in the originals. Report any differences from the designer’s webfonts in the PR.

## 3. Describe the design

Read the upstream README or specimen for **this family and edition**. Use nearby Fontsource descriptions or Google Fonts specimens as a guide to tone, not as a source of facts about a different face.

Write a paragraph that connects the designer’s aim to a detail the reader can see. For example, Sixrow’s italic steps sideways because each of its six rows shifts a little farther than the row above. That explains more than “a display face with italics.” Give the story room when the source has one; don’t invent a backstory when it doesn’t. Leave installation and licensing to the package docs.

## 4. Check the result

- [ ] Match the source list to the files. Check internal names, versions, weights, styles, variable axes and character coverage. Compare bytes when claiming files are unchanged. For CC BY or mixed licenses, check the component credits, links and change notices in the packed npm tarball against the upstream release and registry license. Verify the public notices after publishing; don’t mark them checked before release.
- [ ] Pack each changed npm package separately using the [tarball size check](../../../CONTRIBUTING.md#check-and-submit). Record compressed bytes, not the unpacked size or the largest webfont. Hold compressed tarballs at or above 150 MB (150,000,000 bytes) for maintainer review. Flag smaller tarballs too if the estimated npm request reaches 150 MB after base64 encoding and metadata. For large batches, measure a pilot first. Do not test by publishing.
- [ ] Follow the CSS URLs, including links to Unicode-range subsets. Run the package and registry checks in the contribution guide. Report failures and anything you couldn’t run; missing CI results are not a pass.
- [ ] For each new family, give the recipe name in the PR and say whether it’s new or existing. Otherwise explain why the family is ineligible or what still needs review.
- [ ] Review the diff for unrelated files. Close a request only when its requested styles and coverage are published and issue cleanup was requested.
