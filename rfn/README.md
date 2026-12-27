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

Search the shared mailbox for the project and holder first. For new requests
use a unique reference like `RFN-0042` in the subject. List the actual family
and reserved names, and replace the placeholders below.

> Subject: [RFN-0042] May Fontsource keep the name [name] for webfonts?
>
> Hi [name],
>
> Fontsource helps people self-host open-source fonts. We'd like to offer
> [families and upstream links] under their original names. We make smaller
> webfonts for different languages and browsers.
>
> If you're authorized to give permission on behalf of [copyright holder]
> and agree to the following, please reply with this confirmation:
>
> I authorize the Fontsource project and its maintainers to retain the
> Reserved Font Names [names] for current and future releases of [families],
> including their styles and weights, when converting to webfonts, subsetting,
> optimizing and generating static instances or variable axis ranges.
> This ongoing permission covers distribution through Fontsource's packages,
> website, APIs and CDNs, and redistribution and self-hosting of the resulting
> files unchanged by downstream users.
>
> We keep correspondence private. We record the public copyright holder,
> names, families, approval date and reference in our public repository.
> Thank you!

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
