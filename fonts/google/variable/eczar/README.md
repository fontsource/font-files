# Fontsource Eczar

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/eczar)](https://www.npmjs.com/package/@fontsource-variable/eczar) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Feczar&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/eczar) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Feczar&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/eczar)

Self-host [Eczar](https://fontsource.org/fonts/eczar) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/eczar
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/eczar';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/eczar/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Eczar Variable";
}
```

## Supported variants

- Weights: 400–800
- Styles: normal
- Subsets: devanagari, extra, greek, greek-ext, latin, latin-ext
- Axes: wght

See [all available variants](https://fontsource.org/fonts/eczar) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2014 The Eczar Project Authors (https://github.com/rosettatype/eczar)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
