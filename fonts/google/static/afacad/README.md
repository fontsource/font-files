# Fontsource Afacad

[![npm version](https://img.shields.io/npm/v/@fontsource/afacad)](https://www.npmjs.com/package/@fontsource/afacad) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fafacad&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/afacad) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fafacad&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/afacad)

Self-host [Afacad](https://fontsource.org/fonts/afacad) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/afacad
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/afacad';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/afacad/400.css';
import '@fontsource/afacad/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Afacad";
}
```

## Supported variants

- Weights: 400, 500, 600, 700
- Styles: italic, normal
- Subsets: cyrillic-ext, extra, latin, latin-ext, math, symbols, vietnamese

See [all available variants](https://fontsource.org/fonts/afacad) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2023 The Afacad Project Authors (https://github.com/Dicotype/Afacad)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
