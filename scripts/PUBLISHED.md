# Published packages

`metadata/published.json` records verified npm versions independently for each
scope. Registry membership describes source availability; it does not prove a
package has been published.

```text
local package names -> npm latest -> exact CDN/API verification -> published.json
```

Local package directories supply candidate names, not proof of publication. V5
checks the exact CDN package identity. V6 asks the package-output API to validate
the exact manifest and packaged metadata. Only successful checks advance the
index. Failed checks leave the last verified version in place.

## Running reconciliation

- `bun run published --pending` checks only local versions missing from or
  different from the index. Successful releases use this mode.
- `bun run published` audits every package. Failed releases use this mode
  because npm may have accepted a version that Git did not record. If that
  check also fails, repeat the full audit to discover the unrecorded version.

Both commands write to a temporary file unless you pass
`--out metadata/published.json`. Neither publishes fonts. The committed index must already exist and be
nonempty; restore it from Git if it is missing. New packages returning npm 404
are omitted, while previously verified entries remain available.

Publishing workflows reconcile after npm publication, including partial failures,
and commit only the index. No-deploy builds do not reconcile publication state.
The build workflows share one non-cancelling concurrency group so their Git
updates cannot overlap.

## Catalog updates

[Notify Catalog](../.github/workflows/notify-catalog.yml) requests a
[Catalog Update](https://github.com/fontsource/fontsource/actions/workflows/catalog.yml)
after changes on main. Source changes request `font-files`; index-only changes
and completed releases request `search` without fetching source history. Release
commits use `GITHUB_TOKEN`, so they don't trigger push workflows. A failed
release can still advance the verified index.

Set `CATALOG_DISPATCH_TOKEN` with Actions write access to
`fontsource/fontsource` only. If notification fails, retry it or run Catalog
Update with `font-files`. Neither operation republishes packages.
