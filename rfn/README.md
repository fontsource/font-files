# Reserved Font Name agreements

This is a public record of approved RFNs for the fonts we distribute in this project.

We have a shared email inbox for `permission@fontsource.org` that holds the agreement.

## Email Template

```md
Subject: Fontsource: Reserved Font Name Request for [Family]

Hi [name],

I’m Ayu, the maintainer of Fontsource (https://fontsource.org).
We are an open-source project that helps developers self-host fonts on their
own websites instead of loading them from a third-party service.

We would love to host [family] on our platform, however, we would like to
request permission to keep the Reserved Font Name your project uses to keep
the font identifiable to our community.

To keep downloads small, we convert fonts to web formats and subset them
into smaller files by writing system or style. Because this modifies the
font and the license reserves the name, we are asking for your written 
permission to keep using that name.

If you are authorized to grant permission on behalf of [copyright holder]
and are happy to do so, please reply with the two paragraphs below:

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

On a more personal note, I would also love to hear your thoughts on how 
Fontsource could better support type designers like yourself. I would love
to find new ways to benefit the wider typography community. 

Thank you for your time and for making [family] available to everyone.

Best wishes,
Ayu

Reference: [RFN-0000]
```

## Backfill or review a family

From an installed [Fontsource](https://github.com/fontsource/fontsource)
checkout, run:

```sh
mise run audit-rfn /absolute/path/to/font-files
mise run audit-rfn /absolute/path/to/font-files google/abel
mise run audit-rfn /absolute/path/to/font-files --source 0xproto
```
