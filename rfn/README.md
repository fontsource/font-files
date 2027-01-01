# Reserved Font Names

Keep correspondence and written permission in the shared inbox, not in Git.
Check the inbox, record IDs and aliases before contacting anyone.

Use one `RFN-####.toml` per request. Keep old IDs as `aliases`; never reuse them.

- `pending`: Record the families after sending. Include `sent` if known.
- `approved`: Only after written permission covers the full request, update
  the same record with the holder, reply date and exact names and families.
  If a maintainer supplies an undated approval, use the local date they
  asked to record it. See [the example](_example.toml).

## Email template

Send as Ayu at Fontsource using
`hello@fontsource.org` for From and Reply-To. Copy the reserved name from
the license and use the same reference for follow-ups.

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

## Audit

From the Fontsource checkout, run `mise run audit-rfn /path/to/font-files`
against committed records. Add `--requests` to list requests.
