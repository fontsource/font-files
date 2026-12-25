# Fontsource Garamontio

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/garamontio)](https://www.npmjs.com/package/@fontsource-variable/garamontio) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fgaramontio&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/garamontio) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fgaramontio&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/garamontio)

Self-host [Garamontio](https://fontsource.org/fonts/garamontio) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/garamontio
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/garamontio';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/garamontio/wght.css';
import '@fontsource-variable/garamontio/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Garamontio Variable";
}
```

## Supported variants

- Weights: 400–800
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin
- Axes: wght

See [all available variants](https://fontsource.org/fonts/garamontio) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    "EB Garamond": Copyright © 2017 The EB Garamond Project Authors (https://github.com/octaviopardo/EBGaramond12).
    "Garamond Math": Copyleft © 2018, 2019 Yuansheng Zhao and Xiangdong Zeng
    "Garamontio": Additions and modifications © 2024-2026 Michele Casanova

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
