# Fontsource Haskoy

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/haskoy)](https://www.npmjs.com/package/@fontsource-variable/haskoy) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fhaskoy&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/haskoy) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fhaskoy&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/haskoy)

Self-host [Haskoy](https://fontsource.org/fonts/haskoy) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/haskoy
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/haskoy';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/haskoy/wght.css';
import '@fontsource-variable/haskoy/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Haskoy Variable";
}
```

## Supported variants

- Weights: 100–800
- Styles: italic, normal
- Subsets: extra, latin
- Axes: wght

See [all available variants](https://fontsource.org/fonts/haskoy) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2021 The Haskoy Project Authors (https://github.com/ertekinno/haskoy)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
