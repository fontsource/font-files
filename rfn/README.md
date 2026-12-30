# Reserved Font Name agreements

This is a public record of approved RFNs for the fonts we distribute in this project.

Keep written permission in the shared inbox at `hello@fontsource.org`.
Publish only the approved details, not the correspondence or contact addresses.

## Email template

Send as **Ayu at Fontsource** using the shared inbox for both From and Reply-To.
Check the inbox, Sent and Drafts before preparing a request.
Assign one unused `RFN-####` to each new request, not each family. Replace
`RFN-0000` below. Keep that reference on its own line and reuse it when
following up on the same request.

Address the person or team by name. Use the family name in the subject and
copy the reserved name exactly from the license. They can differ. If the
recipient holds the rights personally, use “If you are happy to grant this
permission and are authorized to do so” and start the reply with “I authorize”.

```text
Subject: Fontsource: Reserved Font Name Request for [Family]

Hi [name],

I’m Ayu, the maintainer of Fontsource (https://fontsource.org).
We are an open-source project that helps developers self-host fonts on their
own websites instead of loading them from a third-party service.

We would love to host [family] on our platform. However, we would like to
request permission to keep the Reserved Font Name your project uses to keep
the font identifiable to our community.

To keep downloads small, we convert fonts to web formats and subset them
into smaller files by writing system or style. Because this modifies the
font and the license reserves the name, we are asking for your written
permission to keep using that name. Is that something you would be
comfortable with? Do you have any concerns you would like us to address?

If you are happy to grant permission on behalf of [copyright holder] and
are authorized to do so, it would be really appreciated if you could reply
with the two paragraphs below:

---

On behalf of [copyright holder], I authorize Fontsource and its maintainers
to retain the Reserved Font Name “[reserved name]” for current and future
releases of [family], including all styles and weights, when converting to
webfonts, subsetting, optimizing and generating static instances or variable
axis ranges.

This ongoing permission covers distribution through Fontsource’s packages,
website, APIs and CDNs. It also allows others to redistribute and self-host
the resulting webfont files unchanged.

---

On a more personal note, how could Fontsource better support your work?
I’d love to hear any ideas you have for the wider typography community, too.

Thank you for your time and for making [family] available to everyone.

Best wishes,
Ayu

Reference: RFN-0000
```

## Backfill or review a family

After confirming written approval, copy [the example](_example.toml) to
`rfn/RFN-####.toml` using the request reference. Record the public holder
name, reply date, exact reserved names and only the approved provider/family
IDs. Use one record per agreement, not per family or holder.

Only record permissions that cover the standard request above. If a reply
limits permission to a particular release or omits requested rights, confirm
the terms with the holder before adding a record.

Commit the record before auditing. Review any `recheck` or `unlisted` result
against the written permission. An audit is not a substitute for that review.

From an installed [Fontsource](https://github.com/fontsource/fontsource)
checkout, run:

```sh
mise run audit-rfn /absolute/path/to/font-files
mise run audit-rfn /absolute/path/to/font-files google/abel
mise run audit-rfn /absolute/path/to/font-files --source 0xproto
```
