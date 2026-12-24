# Fontsource Signika

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/signika)](https://www.npmjs.com/package/@fontsource-variable/signika) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsignika&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/signika) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsignika&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/signika)

Self-host [Signika](https://fontsource.org/fonts/signika) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/signika
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/signika';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/signika/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Signika Variable";
}
```

## Supported variants

- Weights: 300–700
- Styles: normal
- Subsets: extra, latin, latin-ext, vietnamese
- Axes: GRAD, wght

See [all available variants](https://fontsource.org/fonts/signika) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2018 The Signika Project Authors (https://github.com/googlefonts/Signika).

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
