# Fontsource Foldit

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/foldit)](https://www.npmjs.com/package/@fontsource-variable/foldit) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffoldit&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/foldit) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffoldit&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/foldit)

Self-host [Foldit](https://fontsource.org/fonts/foldit) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/foldit
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/foldit';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/foldit/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Foldit Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: normal
- Subsets: extra, latin, latin-ext, vietnamese
- Axes: wght

See [all available variants](https://fontsource.org/fonts/foldit) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2021-2022 The Foldit Font Project Authors (https://www.github.com/sophiadesign/GF-Foldit)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
