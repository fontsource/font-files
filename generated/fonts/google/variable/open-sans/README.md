# Fontsource Open Sans

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/open-sans)](https://www.npmjs.com/package/@fontsource-variable/open-sans) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fopen-sans&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/open-sans) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fopen-sans&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/open-sans)

Self-host [Open Sans](https://fontsource.org/fonts/open-sans) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/open-sans
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/open-sans';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/open-sans/wght.css';
import '@fontsource-variable/open-sans/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Open Sans Variable";
}
```

## Supported variants

- Weights: 300–800
- Styles: italic, normal
- Subsets: cyrillic, cyrillic-ext, extra, greek, greek-ext, hebrew, latin, latin-ext, math, symbols, vietnamese
- Axes: wdth, wght

See [all available variants](https://fontsource.org/fonts/open-sans) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2020 The Open Sans Project Authors (https://github.com/googlefonts/opensans)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
