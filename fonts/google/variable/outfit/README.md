# Fontsource Outfit

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/outfit)](https://www.npmjs.com/package/@fontsource-variable/outfit) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Foutfit&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/outfit) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Foutfit&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/outfit)

Self-host [Outfit](https://fontsource.org/fonts/outfit) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/outfit
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/outfit';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/outfit/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Outfit Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: normal
- Subsets: extra, latin, latin-ext
- Axes: wght

See [all available variants](https://fontsource.org/fonts/outfit) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
