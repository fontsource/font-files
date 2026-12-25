# Fontsource Monda

[![npm version](https://img.shields.io/npm/v/@fontsource/monda)](https://www.npmjs.com/package/@fontsource/monda) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fmonda&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/monda) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fmonda&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/monda)

Self-host [Monda](https://fontsource.org/fonts/monda) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/monda
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/monda';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/monda/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Monda";
}
```

## Supported variants

- Weights: 400, 500, 600, 700
- Styles: normal
- Subsets: extra, latin, latin-ext, vietnamese

See [all available variants](https://fontsource.org/fonts/monda) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2021 The Monda Project Authors (https://github.com/googlefonts/mondaFont)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
