# Published packages

`metadata/published.json` lists verified npm versions for each static and
variable package. A source directory or registry entry alone is not proof of
publication.

## Verify versions

[Font Release](../.github/workflows/font-release.yml) checks npm's latest
version against the exact CDN package (V5) or the package-output API (V6).

| Command | When to use it |
| --- | --- |
| `bun run published --pending` | After a successful release. Check only missing or changed versions. |
| `bun run published` | After a failed release. Check every package because npm may have accepted versions Git didn't record. |

Both commands write to a temporary file unless you pass
`--out metadata/published.json`. Neither publishes fonts. Restore the committed
index from Git if it's missing or empty.

Failed checks keep the last verified version. New packages that return 404
stay out of the index. If a full audit reports deferred checks, rerun
`bun run published` without `--pending`, even if the command succeeded.

Font Release commits verified changes even after a partial failure. The
no-deploy build shares the release queue but never updates this index.

## Update the catalog

[Notify Catalog](../.github/workflows/notify-catalog.yml) starts
[Catalog Update](https://github.com/fontsource/fontsource/actions/workflows/catalog.yml)
on `main`:

- `font-files` for source changes, including pushes that also change the indexes.
- `search` for index-only changes and completed releases, including partial failures.

Release commits use `GITHUB_TOKEN`, so they don't trigger push workflows.
The completion event covers those commits.

Set `CATALOG_DISPATCH_TOKEN` with Actions write access to `fontsource/fontsource`
only. If notification fails, retry it or run the matching update manually.
Neither option republishes packages.
