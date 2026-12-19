# Fontsource Pliant

[![npm version](https://img.shields.io/npm/v/@fontsource/pliant)](https://www.npmjs.com/package/@fontsource/pliant) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpliant&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/pliant) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpliant&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/pliant)

Self-host [Pliant](https://fontsource.org/fonts/pliant) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/pliant
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/pliant';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/pliant/400.css';
import '@fontsource/pliant/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Pliant";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800, 900
- Styles: italic, normal
- Subsets: cyrillic, cyrillic-ext, extra, greek, greek-ext, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/pliant) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2025 The Pliant Project Authors (https://github.com/TheJonassss/Pliant)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
