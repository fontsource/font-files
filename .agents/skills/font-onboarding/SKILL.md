---
name: font-onboarding
description: Review font requests, draft Reserved Font Name (RFN) requests, package custom fonts for Fontsource, write or review catalog descriptions, and check onboarding PRs.
---

# Font onboarding

Use only the steps the request needs. For a font request audit, stop after step 1. For a description-only review or edit, use step 3. [CONTRIBUTING.md](../../../CONTRIBUTING.md) has the accepted licenses, directory examples and commands.

## 1. Decide what to do

- [ ] Check the exact family, styles and character coverage in Fontsource and on npm. Search open and closed issues and PRs, including alternate family names.
- [ ] Check the Google Fonts catalog, then search `google/fonts` for open issues and PRs. Link what you found. A request there doesn’t mean the font is available; compare releases before deciding whether to package it here first.
- [ ] Identify the official release, commit and download. Read the license inside that release. Note any Reserved Font Names, borrowed glyphs or edition-specific terms. Stop if you cannot establish permission to distribute the files.
- [ ] Check the designer’s release notes and any correspondence for successors and distribution preferences. Respect requests to skip older families. If the current variable font covers the requested styles, prefer its axes over separate width or weight families. Add an unrequested companion only if you can explain what distinct need it meets.
- [ ] Prefer an official GitHub release ZIP when it contains the intended originals. Check whether its tag resolves to the source commit and whether a [release recipe](../../../CONTRIBUTING.md#track-an-existing-github-release) already covers the family or ZIP. A missing recipe does not block a submission.
- [ ] Recommend an action: already fulfilled, update, add, coordinate with Google Fonts, or hold. For a batch, give one row per family with the catalog results, relevant tickets, release, license and next step. Report popularity only if asked; repository stars are not a condition for inclusion.

### Reserved Font Name requests

- [ ] Separate declarations from use. Compare each reserved name with the
  names users see in the distributed family, CSS and embedded family names
  across the intended faces and locales. Count a distinct component such as
  “Russo” in Russo One, not a coincidental substring. Keep inherited notices
  intact but don’t request “Prata” for Suranna or “Artifika” for Tienne
  merely because the license mentions them. Hold uncertain matches.
- [ ] Verify who controls each name in the relevant release using its notice,
  upstream rights information and private evidence. A repository owner,
  designer credit, public address or prior grant for other families is only
  a lead. Hold unclear cases; group families only with a verified common
  holder. The registry audit screens metadata, not embedded names or authority.
- [ ] Check the license, [RFN records](../../../rfn/README.md) and original
  issue or PR for written permission covering the names and changes we need.
  Only `approved` records count. A request, email address or draft is not
  permission.
- [ ] For written approval, use the reply date for `granted`. If the user
  supplies an undated approval, use the local date when they asked to
  record it without asking them for the date.
- [ ] When asked for outreach, prepare private drafts only. Use the
  [email template](../../../rfn/README.md#email-template) and adapt the
  greeting and family list. Include only the reserved names actually used.
- [ ] Check Sent and Drafts for the standalone `Reference: RFN-####` line,
  including each alias listed on the request. Skip matches. For a related
  request, review the thread for uncovered families before following up.
  Check the same ID in `rfn/` and update its status rather than assigning
  another ID. Keep unsent requests out of Git. Record sent requests as
  `pending`, including the original send date when known. Flag any mailbox
  checks you couldn’t perform.

## 2. Package the family

- [ ] For onboarding, updates and recipe migrations, adopt the latest stable upstream release without asking the maintainer for approval, even if it changes or removes glyphs, coverage, metrics, styles or axes. Report breaking changes rather than blocking on them. [Fontsource’s patch policy](https://github.com/fontsource/fontsource/blob/main/CHANGELOG.md#patch-00x) allows upstream changes in patch releases. Users who need identical behavior can pin an exact npm version.
- [ ] If a new release adds a copyright line without changing the license terms, verify it, preserve all applicable credits and regenerate the lock yourself. Don’t ask for approval just because the binary or notice changed. The checks below still apply. This policy doesn’t authorize breaking changes introduced by Fontsource.

- [ ] Verify the designer’s release independently and download the originals from there, not from issue attachments. Companion families from one release can share a PR but need distinct IDs.
- [ ] Keep the family under `sources/<id>/` with the original license and notices intact.
- [ ] Review routine OFL 1.1 credits yourself. An extra notice doesn’t automatically rule out a recipe. Compare the tagged license, release notices and selected fonts with `sources/<id>/license.txt`. Keep the complete OFL and all applicable credits.
  - For one credit file beside the license, include its full text verbatim before or after the OFL. Set `credits` to its actual filename, as in [Mozole Grotesk](../../../recipes/mozole-grotesk.toml) (`AUTHORS.txt`) or [Tidegrid Mono](../../../recipes/tidegrid-mono.toml) (`NOTICE.md`).
  - For verified credits already preserved locally without a matching sidecar, use `credits = "local"` (see [Amiri Typewriter](../../../recipes/amiri-typewriter.toml)). Never use it to bypass an upstream notice.
- [ ] Compare each family’s displayed supplement during `recipes lock` and confirm it yourself. Don’t ask the maintainer to repeat that review. Never script a blanket confirmation, copy a pilot lock or edit a lock to bypass a failed check. Keep the generated `reviewedNotice`; changes require fresh review.
- [ ] Stop for missing or conflicting attribution, additional license terms or unresolved Reserved Font Names. A successful replay of an older tag doesn’t mean GitHub Latest passed.
- [ ] Follow the [build steps](../../../CONTRIBUTING.md#check-and-submit) to check the originals and generated webfonts with OTS and keep the preview outside the checkout. If OTS fails or can’t run, stop and report the error. Don’t rewrite the originals. Note any warnings in the PR.
- [ ] For eligible families, follow the [recipe instructions](../../../CONTRIBUTING.md#track-an-existing-github-release). Verify the originals and OFL notices, include the recipe and generated lock together, and run `pnpm exec fontsource recipes check <name>`. Report failures or sanitizer warnings for review rather than changing sources to make a recipe pass.
- [ ] Record only the faces present in the originals. Report unexpected differences from the designer’s webfonts in the PR. Don’t flag optional features such as stylistic sets removed by webfont subsetting unless requested for the web. The ZIP keeps the originals in `desktop/`.

### Check the family name

- [ ] Verify spelling and capitalization in the designer’s specimen or README. A Reserved Font Name may refer to a parent family. Flag conflicting evidence rather than guessing.
- [ ] If the styling differs from `family`, set `displayName` in `sources/<id>/metadata.json` (for example, `"family": "Undefined Medium", "displayName": "undefined medium"`). Use it in descriptions, even at the start of a sentence. Keep existing IDs, package names and CSS family names unchanged.

### Record the family website

- [ ] Look for the designer’s official typeface page or interactive specimen in the upstream README, repository website and designer’s release notes. Open the link and verify that it still describes the family and edition being added. For a shared site, check each family separately.
- [ ] Set `project.homepage` in `sources/<id>/metadata.json` to the verified HTTPS page, keeping `project.repository` and `project.revision` for the source. For example, Hibana and Hibana SC share [one specimen](https://pygmalion.xyz/typefaces/hibana).
- [ ] Omit the field if there is no distinct, verified site. Don’t use a generic profile, catalog listing, download or repository URL. Recheck the destination on updates.

### Check for a donation link

- [ ] On additions and updates, check the official family page, upstream README and repository Sponsor links, even if the request doesn't mention donations. Treat submitted links as leads, not proof.
- [ ] Verify that the designer, foundry or maintainer invites voluntary support for this project. Skip membership-only pages. Don't infer a recipient from a shared credit, a fork or a generic profile.
- [ ] Prefer the creator’s donation page or a direct link to the support section of the official project page or README. If there’s no usable support page, use a verified link the creator supplied, such as their GitHub Sponsors page. Don’t preselect a provider, amount, currency, tier or payment frequency.
- [ ] Open the HTTPS link and check that it lands on a clear invitation to donate. Verify the recipient and payment destination against first-party evidence without sending money. Avoid generic homepages and links that bury the donation options.
- [ ] For each verified family, set `project.donation` in `sources/<id>/metadata.json` beside `project.homepage`: `{ "name": "Recipient", "url": "https://example.org/support" }`. Include first-party evidence in the PR. Keep payment links out of descriptions.
- [ ] Remove stale links. If `project.repository` changes, remove the previous donation and review the new source before restoring it. If nothing is verified, skip the link, not the font.

## 3. Describe the design

Start with the designer’s account of **this family and edition**. Look for an official description on the designer’s site, in the upstream README or in a specimen. Check the Google Fonts description for the same family if available. Compare the text with the release we package, especially when several editions share a page.

If the original already reads well, keep it with as little editing as possible. Before copying or adapting prose, including a translation, check that its terms permit that use and retain required credits. Don’t assume the font’s OFL covers the writing. If permission is unclear, explain the verified facts in your own words.

Preserve what the designer emphasizes: the reason for the design, where it came from, or how the letters look and work together. Translate faithfully, switch to third person where useful, and cut sales pitches, installation instructions and feature lists that repeat the catalog. Let the source determine the length. If there’s little to go on, describe what you can verify in the specimen without inventing a story or recommending unsupported uses.

Write an opening sentence that works on its own. Fontsource uses the first sentence of `description.en-US.md` in search and social metadata if it fits in 140 characters. Name the family and give readers something they can see in the type. For a companion edition, lead with what changes.

For example: “Shichao Yang’s Hibana is a broad sans serif with an even rhythm across Latin, Greek and Cyrillic.” Then tell [Yang’s story](https://github.com/pygmalion-y/hibana/blob/7d77052721ae0d83eb209922bd868ff9b0b003d1/README.md) about the hush before the last firework burst over Victoria Harbour and explain where the name came from. For Hibana SC, explain how typing lowercase letters produces small capitals even without a small caps setting.

Keep a short story in the description. If it needs more room, continue in `article.en-US.md` without repeating the introduction. Sometimes one detail tells the whole story: Sixrow’s italic steps sideways because each row shifts a little farther than the one above.

Before finishing, compare `description.en-US.md` with the source. Does it still tell the same story? For a batch, read neighboring entries together and remove repeated formulas. Link the source for each family in the PR or review notes and flag any uncertainty about reuse.

## 4. Check the result

- [ ] Match the source list to the files. Check internal names, versions, weights, styles, variable axes and character coverage. Compare bytes when claiming files are unchanged. For CC BY or mixed licenses, check the component credits, links and change notices in the packed npm tarball against the upstream release and registry license. Verify the public notices after publishing; don’t mark them checked before release.
- [ ] Pack each changed npm package separately using the [tarball size check](../../../CONTRIBUTING.md#check-and-submit). Record compressed bytes, not the unpacked size or the largest webfont. Hold compressed tarballs at or above 150 MB (150,000,000 bytes) for maintainer review. Flag smaller tarballs too if the estimated npm request reaches 150 MB after base64 encoding and metadata. For large batches, measure a pilot first. Do not test by publishing.
- [ ] Follow the CSS URLs, including links to Unicode-range subsets. Run the package and registry checks in the contribution guide. Report failures and anything you couldn’t run; missing CI results are not a pass.
- [ ] For each new family, give the recipe name in the PR and say whether it’s new or existing. Otherwise explain why the family is ineligible or what still needs review.
- [ ] Review the diff for unrelated files. Close a request only when its requested styles and coverage are published and issue cleanup was requested.
