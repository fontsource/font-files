# Fontsource Marmelad

[![npm version](https://img.shields.io/npm/v/@fontsource/marmelad)](https://www.npmjs.com/package/@fontsource/marmelad) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fmarmelad&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/marmelad) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fmarmelad&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/marmelad)

Self-host [Marmelad](https://fontsource.org/fonts/marmelad) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/marmelad
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/marmelad';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/marmelad/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Marmelad";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: cyrillic, cyrillic-ext, extra, latin, latin-ext, vietnamese

See [all available variants](https://fontsource.org/fonts/marmelad) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2016 The Marmelad Project Authors (https://github.com/cyrealtype/Marmelad-Cyrillic)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
