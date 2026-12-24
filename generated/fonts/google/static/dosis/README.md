# Fontsource Dosis

[![npm version](https://img.shields.io/npm/v/@fontsource/dosis)](https://www.npmjs.com/package/@fontsource/dosis) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fdosis&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/dosis) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fdosis&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/dosis)

Self-host [Dosis](https://fontsource.org/fonts/dosis) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/dosis
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/dosis';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/dosis/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Dosis";
}
```

## Supported variants

- Weights: 200, 300, 400, 500, 600, 700, 800
- Styles: normal
- Subsets: extra, latin, latin-ext, vietnamese

See [all available variants](https://fontsource.org/fonts/dosis) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2011 The Dosis Project Authors (https://github.com/googlefonts/dosis-vf)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
