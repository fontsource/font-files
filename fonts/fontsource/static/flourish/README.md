# Fontsource Flourish

[![npm version](https://img.shields.io/npm/v/@fontsource/flourish)](https://www.npmjs.com/package/@fontsource/flourish) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fflourish&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/flourish) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fflourish&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/flourish)

Self-host [Flourish](https://fontsource.org/fonts/flourish) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/flourish
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/flourish';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/flourish/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Flourish";
}
```

## Supported variants

- Weights: 400, 700
- Styles: normal
- Subsets: cyrillic, extra, greek, latin

See [all available variants](https://fontsource.org/fonts/flourish) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2014 The Caveat Project Authors (https://github.com/googlefonts/caveat); Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic); Copyright 2022 The Noto Project Authors (https://github.com/notofonts); Copyright 2026 The Open Metric Fonts Authors

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
