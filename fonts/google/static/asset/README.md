# Fontsource Asset

[![npm version](https://img.shields.io/npm/v/@fontsource/asset)](https://www.npmjs.com/package/@fontsource/asset) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fasset&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/asset) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fasset&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/asset)

Self-host [Asset](https://fontsource.org/fonts/asset) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/asset
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/asset';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/asset/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Asset";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: cyrillic-ext, extra, latin, latin-ext, math, symbols

See [all available variants](https://fontsource.org/fonts/asset) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2023 The Asset Project Authors (https://github.com/SorkinType/Asset)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
