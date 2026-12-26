# Fontsource Tunel

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/tunel)](https://www.npmjs.com/package/@fontsource-variable/tunel) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftunel&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/tunel) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftunel&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/tunel)

Self-host [Tunel](https://fontsource.org/fonts/tunel) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/tunel
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/tunel';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/tunel/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Tunel Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: normal
- Subsets: extra, latin
- Axes: ROND, wght

See [all available variants](https://fontsource.org/fonts/tunel) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2026 The Tunel Project Authors (https://github.com/iuzn/tunel)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
