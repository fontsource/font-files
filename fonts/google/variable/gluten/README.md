# Fontsource Gluten

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/gluten)](https://www.npmjs.com/package/@fontsource-variable/gluten) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fgluten&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/gluten) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fgluten&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/gluten)

Self-host [Gluten](https://fontsource.org/fonts/gluten) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/gluten
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/gluten';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/gluten/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Gluten Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: normal, oblique -13deg 13deg
- Subsets: extra, latin, latin-ext, vietnamese
- Axes: slnt, wght

See [all available variants](https://fontsource.org/fonts/gluten) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2020 The Gluten Project Authors (https://github.com/Etcetera-Type-Co/Gluten)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
