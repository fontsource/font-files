# Fontsource Imprima

[![npm version](https://img.shields.io/npm/v/@fontsource/imprima)](https://www.npmjs.com/package/@fontsource/imprima) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fimprima&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/imprima) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fimprima&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/imprima)

Self-host [Imprima](https://fontsource.org/fonts/imprima) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/imprima
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/imprima';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/imprima/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Imprima";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: extra, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/imprima) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2012 The Imprima Project Authors (https://github.com/etunni/imprima), with Reserved Font Name "Imprima"

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
