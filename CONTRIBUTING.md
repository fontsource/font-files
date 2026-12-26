# Request a font

Check [Fontsource](https://fontsource.org/fonts) and [existing requests](https://github.com/fontsource/font-files/issues) first. To request a font or an update, [open an issue](https://github.com/fontsource/font-files/issues/new/choose) with the family name, the styles you need and links to the designer’s release and license.

Please don’t attach files or open a pull request. We download fonts directly from the designer.

## For maintainers

Review the request with the [font-onboarding skill](.agents/skills/font-onboarding/SKILL.md). Find the designer’s official site or repository and download the latest stable release.

### Check the license

Read the license that ships with the font. We accept OFL 1.1, Apache 2.0, Ubuntu Font License 1.0, MIT and CC BY 4.0. Ask before packaging a font with mixed or unlisted licenses.

Keep all notices and credits, including those for borrowed glyphs. For OFL, check whether you can keep the font’s name after conversion or subsetting. For CC BY, identify the parts covered, link to the source and license, and document any changes.

### Check and submit

Use [0xProto](sources/0xproto/) as a template. Put the original TTF or OTF files in `sources/<id>/files/` and the metadata, license and description in `sources/<id>/`.

Run `mise install` to install Node.js, pnpm and OpenType Sanitizer (OTS). Set up the [Fontsource CLI](https://github.com/fontsource/fontsource/tree/main/packages/cli#working-from-the-repository), then replace `0xproto` with your family ID below.

```sh
out=$(mktemp -d) &&
mise run check-ots ./sources/0xproto &&
fontsource verify ./sources/0xproto &&
fontsource build ./sources/0xproto --out "$out/preview" &&
mise run check-ots "$out/preview" &&
fontsource verify "$out/preview"
```

Try the CSS in a browser. From each package directory under `$out/preview`, measure the compressed size:

```sh
dest=$(mktemp -d)
npm pack --ignore-scripts --pack-destination "$dest"
wc -c "$dest"/*.tgz
```

Ask for review if a package or its upload could reach 150 MB. Commit only `sources/<id>/`. In the PR, link the request, release and license. Include the compressed sizes, missing styles and OTS warnings.

Merging can publish to npm automatically. Wait for the package and registry checks to pass.

### Local checks

Run `pnpm install --frozen-lockfile`, then choose the check for your checkout:

- **Full:** Set `FONTSOURCE_TOOLING` to the absolute path of a built Fontsource checkout and run `mise run check`.
- **Sparse:** Run `mise run test`.

To check the registry, run `mise run check-font-files /absolute/path/to/font-files` from the Fontsource checkout.
