# Fontsource Sistype

[![npm version](https://img.shields.io/npm/v/@fontsource/sistype)](https://www.npmjs.com/package/@fontsource/sistype) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsistype&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/sistype) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsistype&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/sistype)

Self-host [Sistype](https://fontsource.org/fonts/sistype) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/sistype
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/sistype';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/sistype/400.css';
import '@fontsource/sistype/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Sistype";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: extra, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/sistype) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2014 The Sistype Project Authors (https://github.com/googlefonts/sistype)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
