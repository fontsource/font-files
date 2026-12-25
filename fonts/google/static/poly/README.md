# Fontsource Poly

[![npm version](https://img.shields.io/npm/v/@fontsource/poly)](https://www.npmjs.com/package/@fontsource/poly) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpoly&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/poly) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpoly&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/poly)

Self-host [Poly](https://fontsource.org/fonts/poly) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/poly
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/poly';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/poly/400.css';
import '@fontsource/poly/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Poly";
}
```

## Supported variants

- Weights: 400
- Styles: italic, normal
- Subsets: extra, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/poly) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2010 by Jos Nicols Silva Schwarzenberg.<info@nsilva.com>, with Reserved Font Names "Poly".

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
