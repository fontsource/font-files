---
name: font-onboarding
description: Triage font requests and prepare or update custom Fontsource families in both the registry and legacy packages. Use for checking Google Fonts status, upstream releases and licenses, writing catalog descriptions, and validating onboarding PRs.
---

# Font onboarding

Read [CONTRIBUTING.md](../../../CONTRIBUTING.md) for the supported licenses, package examples and commands. Use this workflow for a single request or a batch. For an audit, stop after triage; for a descriptions-only request, go straight to the editorial pass. Keep the checklist in working notes, not in the catalog copy.

## 1. Triage the exact request

- [ ] Identify the upstream family, requested styles, static or variable format, scripts and subsets. Search Fontsource’s live catalog, the published npm package and open **and closed** `fontsource/font-files` PRs. A static package does not fulfill a request for a variable face or a missing script.
- [ ] Check the live Google Fonts catalog separately from open `google/fonts` issues **and PRs**. Search by family, aliases and upstream repository. Record links; say “no match found” rather than “none exists.” If GF has shipped it, check the import before duplicating it. If there is only a request, compare release targets and decide whether Fontsource should go first.
- [ ] Find the latest stable upstream release, then pin the source revision and identify the actual distributed asset. Compare its internal family, version and faces with the request. If using a newer untagged build, explain why the release is insufficient.
- [ ] Read the license and notices from **that release**, including its archive if applicable. Record any declared RFNs and whose names they protect. Check derivatives, imported glyphs and optional icon editions separately. A license on `main`, an issue label or “free for commercial use” is not evidence for a different binary. Hold unclear or unlisted terms for maintainer review.
- [ ] Choose an action: fulfilled, update existing, onboard, coordinate with GF, or hold. For a batch, use one row per family: **request | Fontsource | GF catalog | GF ticket | release | license/RFNs | action**. If popularity was requested, add a dated signal such as upstream stars; distinguish a shared repository’s stars from family-specific demand. Do not use popularity as a gate.

## 2. Prepare the change

- [ ] Prefer the existing PR if one covers the request. Confirm its current head and edit permission before changing a contributor’s branch; never force-push to it. Otherwise start from current `main`. Group companion families from one upstream release when useful, but keep separate family IDs.
- [ ] Follow the layout in the contribution guide. Match registry and legacy assets to the pinned upstream. Inspect the actual static weight/style pairs and variable axes, including defaults and ranges. Do not infer bold italic from the existence of bold and italic.
- [ ] Prefer the author’s webfonts and subsets, especially for RFNs. Where a legacy fallback is approved, document what renders and verify it is an exact copy of the intended face. Keep it out of the registry source list. Avoid changing tool versions or regenerating unrelated packages to make one family pass.

## 3. Write the catalog description

- [ ] Read the upstream README, specimen or release notes for the pinned design. If the repository hosts multiple families, find the section for **this** one. Compare a nearby `sources/<id>/description.en-US.md` or a Google Fonts specimen for tone, not facts.
- [ ] Write a connected paragraph in your own words. Explain why the designer drew it, then show how that decision appears in a letter, a line of text or an intended use. For a companion, explain what it shares and what changes. For example, a six-row grid explains *why* an italic steps sideways; “a display face with italic styles” does not.
- [ ] Read it aloud once. Keep the source’s useful detail; don’t pad a sparse README with invented design history. Remove installation instructions, license boilerplate, unsupported performance claims and features belonging only to another edition.

## 4. Verify and hand off

- [ ] Compare the source manifest with the files on disk. Open the binaries and check names, versions, weights, styles, axes and character coverage. Compare bytes for assets described as unchanged. Check license and attribution in both formats.
- [ ] Resolve each CSS font URL. For sliced fonts, verify that every declared Unicode range loads its matching file. Run the targeted legacy verifier and check the registry separately using the contribution guide; neither check substitutes for the other.
- [ ] Review the changed paths against the request. State what was checked, what is blocked and what was not run. On an authorized PR, inspect checks on the **latest head** and distinguish a failed job from a fork with no checks. Only close a request when the requested variant and coverage are actually published and issue triage was requested.
