# Fontsource Printline

[![npm version](https://img.shields.io/npm/v/@fontsource/printline)](https://www.npmjs.com/package/@fontsource/printline) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fprintline&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/printline) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fprintline&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/printline)

Self-host [Printline](https://fontsource.org/fonts/printline) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/printline
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/printline';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/printline/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Printline";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800, 900
- Styles: normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/printline) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2025 The Printline Sans Project Authors (https://github.com/ArchitType/Printline); Copyright (c) 2024, Authors of The Printline Project (https://github.com/ArchitType/Printline).

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
