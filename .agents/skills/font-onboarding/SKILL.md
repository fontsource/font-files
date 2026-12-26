---
name: font-onboarding
description: Review font requests, package fonts for Fontsource, write catalog descriptions and check maintainer PRs.
---

# Font onboarding

Contributors open issues. Maintainers prepare PRs. For an audit, stop after step 1. For a description edit, use step 3.

## 1. Review the request

- Check Fontsource, npm and Google Fonts for the requested styles and characters. Search issues and PRs here and in `google/fonts`, including alternate names. Link your findings.
- Verify the designer’s project independently of the issue. Record the latest stable release, commit and download URL. Check the [license](../../../CONTRIBUTING.md#check-the-license) for this edition. Stop if the source or redistribution rights are unclear.
- Say whether the request is already covered or needs an addition, update, follow-up with Google Fonts or more information. For batches, give one row per family with evidence, license and next step.

## 2. Package the family

- Download originals from the verified release. Never use issue attachments. Keep the files and notices intact.
- Follow the [build steps](../../../CONTRIBUTING.md#check-and-submit) in order. Run `mise run check-ots` on the source directory before inspecting or verifying any originals. Check the entire build directory the same way before verifying or previewing the WOFF2 files.
- If OTS fails or can’t run, stop and report the file and error. Don’t repair the font. Include warnings in the PR.
- Use a lowercase, hyphenated ID per family. Companion families from one release can share a PR. Commit only their source directories.

## 3. Describe the design

Read the designer’s notes or specimen for this edition. Write one paragraph connecting the designer’s aim to a detail readers can see. For example, Sixrow’s italic steps sideways because each row shifts a little farther than the one above. Don’t invent a backstory.

## 4. Check the result

- Match names, versions, weights, styles, axes and coverage to the originals. Compare bytes before claiming files are unchanged. Note differences from the designer’s webfonts.
- Test the CSS URLs, subsets and ligatures. For CC BY or mixed licenses, compare the credits, links and change notices in `package/LICENSE` with the release and catalog. Check public notices after publication.
- [Measure each tarball](../../../CONTRIBUTING.md#check-and-submit) in bytes. Hold packages of 150,000,000 bytes or more for review. Flag smaller ones if the base64 upload plus metadata and provenance could reach that limit. For large collections, try one edition first. Never publish to test.
- Run the [local checks](../../../CONTRIBUTING.md#local-checks). Report failures and skipped checks. Close an issue only when asked and after the requested styles and coverage are published.
