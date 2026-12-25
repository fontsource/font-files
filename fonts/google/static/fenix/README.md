# Fontsource Fenix

[![npm version](https://img.shields.io/npm/v/@fontsource/fenix)](https://www.npmjs.com/package/@fontsource/fenix) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffenix&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/fenix) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffenix&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/fenix)

Self-host [Fenix](https://fontsource.org/fonts/fenix) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/fenix
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/fenix';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/fenix/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Fenix";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: extra, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/fenix) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2012, Fernando Diaz (www.ferfolio.com fer@ferfolio.com) with Reserved Font Name 'Fenix'

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
