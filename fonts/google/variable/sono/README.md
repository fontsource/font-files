# Fontsource Sono

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/sono)](https://www.npmjs.com/package/@fontsource-variable/sono) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsono&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/sono) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsono&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/sono)

Self-host [Sono](https://fontsource.org/fonts/sono) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/sono
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/sono';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/sono/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Sono Variable";
}
```

## Supported variants

- Weights: 200–800
- Styles: normal
- Subsets: extra, latin, latin-ext, vietnamese
- Axes: MONO, wght

See [all available variants](https://fontsource.org/fonts/sono) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2020 The Sono Project Authors (https://github.com/sursly/sono)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
