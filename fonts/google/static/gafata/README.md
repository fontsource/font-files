# Fontsource Gafata

[![npm version](https://img.shields.io/npm/v/@fontsource/gafata)](https://www.npmjs.com/package/@fontsource/gafata) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fgafata&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/gafata) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fgafata&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/gafata)

Self-host [Gafata](https://fontsource.org/fonts/gafata) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/gafata
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/gafata';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/gafata/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Gafata";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: extra, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/gafata) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2010-2012, Lautaro Hourcade (lautaro.uy@gmail.com), with Reserved Font Name 'Gafata'

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
