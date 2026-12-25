# Fontsource Amaranth

[![npm version](https://img.shields.io/npm/v/@fontsource/amaranth)](https://www.npmjs.com/package/@fontsource/amaranth) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Famaranth&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/amaranth) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Famaranth&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/amaranth)

Self-host [Amaranth](https://fontsource.org/fonts/amaranth) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/amaranth
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/amaranth';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/amaranth/400.css';
import '@fontsource/amaranth/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Amaranth";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/amaranth) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2016 The Amaranth Project Authors (https://github.com/googlefonts/amaranth)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
