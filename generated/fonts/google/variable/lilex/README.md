# Fontsource Lilex

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/lilex)](https://www.npmjs.com/package/@fontsource-variable/lilex) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flilex&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/lilex) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flilex&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/lilex)

Self-host [Lilex](https://fontsource.org/fonts/lilex) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/lilex
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/lilex';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/lilex/wght.css';
import '@fontsource-variable/lilex/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Lilex Variable";
}
```

## Supported variants

- Weights: 100–700
- Styles: italic, normal
- Subsets: cyrillic, cyrillic-ext, extra, greek, latin, latin-ext, symbols2, vietnamese
- Axes: wght

See [all available variants](https://fontsource.org/fonts/lilex) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2019 The Lilex Project Authors (https://github.com/mishamyrt/Lilex)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
