# Reserved Font Name agreements

Keep one TOML file per agreement in `rfn/`. Name it after the copyright
holder, e.g. `example-foundry.toml`. For another agreement with the same
holder, add a descriptive suffix, e.g. `example-foundry-mono.toml`.
Keep the request ID inside the file.

The shared inbox holds the agreement. This directory is public: **never
commit mail, contact details, signatures or private terms.** Use only the
holder name from a public notice.

## Backfill or review a family

From an installed [Fontsource](https://github.com/fontsource/fontsource)
checkout, run:

```sh
mise run audit-rfn /absolute/path/to/font-files
mise run audit-rfn /absolute/path/to/font-files google/abel
mise run audit-rfn /absolute/path/to/font-files --source 0xproto
```

The audit reads the local registry snapshot and this directory, including
uncommitted records. For a new or updated submission, use `--source <id>`
to inspect `sources/<id>/` in this checkout instead. The audit does not
contact authors or change publication.

- **candidate**: an OFL notice or attribution mentions RFNs. Check the actual
  license, font names and intended modifications. A name may belong to an
  ancestor or a different edition. A provider's permission isn't ours.
- **no-signal** (explicit lookups only): no candidate found, not a clearance.
- **recorded**: the family matches the reviewed notice for the listed grants.
  Consult each record for the covered names. This is not a legal determination.
- **recheck**: a reviewed name, project or notice changed. Read the original
  agreement first. If it still applies, replace the fingerprint after review;
  don't automatically request permission again.
- **unlisted**: check the spelling, provider and snapshot. Retain historical
  records. For a move, confirm the new identity before adding its key.

## Get permission

Search the shared mailbox for the project and holder first. Replace the
bracketed text and give each request a unique reference in the signature.
If you’re writing about several families, list each one with its upstream
link and reserved names, and adjust the subject and wording to match.
Where possible, mention something you appreciate about the typeface or
why someone requested it.

```md
Subject: May we share [family] on Fontsource under its original name?

Hi [first name],

I’m [your name], a maintainer of Fontsource (https://fontsource.org).
We’re an open-source project that helps developers host fonts on their
own websites instead of loading them from a third-party service.

Thank you for sharing [family] under the SIL Open Font License. We’d love
to keep the name you chose so people who find the font on Fontsource can
easily recognize your work and find your original project: [upstream link]

To keep downloads small, we convert fonts to web formats and split them
into smaller files by writing system or style. Because this modifies the
font and the license reserves the name “[reserved name]”, we’re asking
for your written permission to keep using that name.

If you’re authorized to grant permission on behalf of [copyright holder]
and are happy to do so, please reply with the two paragraphs below:

On behalf of [copyright holder], I authorize Fontsource and its maintainers
to retain the Reserved Font Name “[reserved name]” for current and future
releases of [family], including all styles and weights, when converting to
webfonts, subsetting, optimizing and generating static instances or variable
axis ranges.

This ongoing permission covers distribution through Fontsource’s packages,
website, APIs and CDNs. It also allows others to redistribute and self-host
the resulting webfont files unchanged.

We’ll keep our correspondence private. Our public record will list the
copyright holder, the family and reserved names, the approval date and
the request reference.

Thank you for your time and for making [family] available to everyone.

Best wishes,
[your name]
Fontsource
Reference: [RFN-0000]
```

## Record an agreement

Verify the sender's authority and that the reply covers the full request,
including future releases. Keep the complete thread and a private backup
under the same reference. If the reply adds conditions or leaves anything
unclear, don't create a record.

Copy [`_example.toml`](./_example.toml) and replace the example values.
The audit ignores the template itself.

```sh
cp rfn/_example.toml rfn/example-foundry.toml
```

List all families covered by this agreement, even across providers. Copy
each fingerprint from the audit after checking its family. It identifies
the reviewed public notice, not the correspondence. Do not add a family
just because the same holder owns it.

Rerun the audit and review the change by PR. Check every name and family
against the written reply. Do not put the reply in the PR. A new version
alone doesn't require a new record. Revisit the agreement if processing,
rights or terms change, even when the fingerprint stays the same.
