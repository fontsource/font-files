# Reserved Font Name requests and agreements

Track each request in one `rfn/RFN-####.toml` file. **Only an approved
agreement grants permission.** Keep contact details, messages and written
permission in the shared inbox at `hello@fontsource.org`, not in Git.

## Track a request

Check this directory and the shared mailbox before taking the next unused
number. Never reuse a reference, even if a draft was discarded. Use one ID
for all families in a request. Start with the proposed provider/family IDs:

```toml
status = "draft"
families = ["fontsource/example-sans", "fontsource/example-mono"]
```

Update the same file when the request changes:

| Status | When to use it |
| --- | --- |
| `review` | An earlier ID needs reconciliation. Check the mailbox and scope before taking action. |
| `draft` | Request prepared. This does not confirm a Gmail draft exists or that mail was sent. |
| `pending` | Confirmed in Sent. Add the original send date, e.g. `sent = "2026-06-01"`. |
| `approved` | Written permission covers the requested use. Complete [the approval fields](_example.toml). |
| `declined` or `closed` | Permission was refused or follow-up has ended. Keep the ID reserved. |
| `merged` | Another request covers this ID. Replace the family list with `into = "RFN-0042"` pointing to that request. |

Keep `sent` if known when moving from pending to approved, declined or
closed. Only approvals have `holder`, `granted` and `reservedNames`.
A proposed family ID is not a commitment to distribute the font.

From an installed [Fontsource](https://github.com/fontsource/fontsource)
checkout, list committed requests, including families not yet in the catalog:

```sh
mise run audit-rfn /absolute/path/to/font-files --requests
```

To review outstanding requests oldest first, pipe the output through
`awk -F '\t' '$2 == "pending"' | sort -k3,3`. Check the shared inbox for
replies before following up. The report reads Git, not Gmail.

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

After confirming written approval, update the request to match
[the example](_example.toml). Record the public holder name, reply date,
exact reserved names and only the approved provider/family IDs. For a
backfill, use the reference from the original request.

Only record permissions that cover the standard request above. If a reply
limits permission to a particular release or omits requested rights, confirm
the terms with the holder before marking the request approved.

Commit the record before auditing. Review any `recheck` or `unlisted` result
against the written permission. An audit is not a substitute for that review.

From an installed [Fontsource](https://github.com/fontsource/fontsource)
checkout, run:

```sh
mise run audit-rfn /absolute/path/to/font-files
mise run audit-rfn /absolute/path/to/font-files google/abel
mise run audit-rfn /absolute/path/to/font-files --source 0xproto
```
