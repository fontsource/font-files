# Fontsource Raveo

[![npm version](https://img.shields.io/npm/v/@fontsource/raveo)](https://www.npmjs.com/package/@fontsource/raveo) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fraveo&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/raveo) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fraveo&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/raveo)

Self-host [Raveo](https://fontsource.org/fonts/raveo) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/raveo
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/raveo';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/raveo/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Raveo";
}
```

## Supported variants

- Weights: 300, 400, 500, 600, 700, 800, 900
- Styles: normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/raveo) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2024-2026 Jakub Foglar (https://jakubfoglar.com). Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
