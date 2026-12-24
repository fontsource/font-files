# Fontsource Freehand

[![npm version](https://img.shields.io/npm/v/@fontsource/freehand)](https://www.npmjs.com/package/@fontsource/freehand) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffreehand&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/freehand) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffreehand&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/freehand)

Self-host [Freehand](https://fontsource.org/fonts/freehand) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/freehand
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/freehand';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/freehand/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Freehand";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: khmer, latin

See [all available variants](https://fontsource.org/fonts/freehand) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2020 The Freehand Project Authors (https://github.com/danhhong/Freehand)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
