# Fontsource Artifika

[![npm version](https://img.shields.io/npm/v/@fontsource/artifika)](https://www.npmjs.com/package/@fontsource/artifika) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fartifika&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/artifika) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fartifika&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/artifika)

Self-host [Artifika](https://fontsource.org/fonts/artifika) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/artifika
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/artifika';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/artifika/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Artifika";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/artifika) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2010 The Artifika Project Authors (https://github.com/cyrealtype/Artifika)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
