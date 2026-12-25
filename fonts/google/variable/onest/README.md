# Fontsource Onest

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/onest)](https://www.npmjs.com/package/@fontsource-variable/onest) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fonest&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/onest) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fonest&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/onest)

Self-host [Onest](https://fontsource.org/fonts/onest) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/onest
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/onest';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/onest/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Onest Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: normal
- Subsets: cyrillic, cyrillic-ext, extra, latin, latin-ext, math, symbols, vietnamese
- Axes: wght

See [all available variants](https://fontsource.org/fonts/onest) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2021 The Onest Project Authors (https://github.com/simpals/onest)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
