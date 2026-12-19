# Fontsource Tektur

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/tektur)](https://www.npmjs.com/package/@fontsource-variable/tektur) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftektur&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/tektur) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftektur&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/tektur)

Self-host [Tektur](https://fontsource.org/fonts/tektur) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/tektur
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/tektur';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/tektur/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Tektur Variable";
}
```

## Supported variants

- Weights: 400–900
- Styles: normal
- Subsets: cyrillic, cyrillic-ext, extra, greek, latin, latin-ext, vietnamese
- Axes: wdth, wght

See [all available variants](https://fontsource.org/fonts/tektur) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2023 The Tektur Project Authors (https://www.github.com/hyvyys/Tektur)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
