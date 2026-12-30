# Fontsource Parleytum

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/parleytum)](https://www.npmjs.com/package/@fontsource-variable/parleytum) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fparleytum&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/parleytum) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fparleytum&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/parleytum)

Self-host [Parleytum](https://fontsource.org/fonts/parleytum) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/parleytum
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/parleytum';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/parleytum/wght.css';
import '@fontsource-variable/parleytum/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Parleytum Variable";
}
```

## Supported variants

- Weights: 100–800
- Styles: italic, normal
- Subsets: extra, latin
- Axes: wght

See [all available variants](https://fontsource.org/fonts/parleytum) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2026 The Parleytum Project Authors (https://github.com/ParleyNeuro/parleytum)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
