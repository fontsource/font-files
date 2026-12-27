# Fontsource Fervojo

[![npm version](https://img.shields.io/npm/v/@fontsource/fervojo)](https://www.npmjs.com/package/@fontsource/fervojo) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffervojo&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/fervojo) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffervojo&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/fervojo)

Self-host [Fervojo](https://fontsource.org/fonts/fervojo) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/fervojo
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/fervojo';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/fervojo/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Fervojo";
}
```

## Supported variants

- Weights: 100, 300, 400, 500, 600, 700
- Styles: normal
- Subsets: extra, greek, latin

See [all available variants](https://fontsource.org/fonts/fervojo) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2023 kohakuno (https://twitter.com/Amber_layer01)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
