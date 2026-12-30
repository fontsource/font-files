# Fontsource Tidewater

[![npm version](https://img.shields.io/npm/v/@fontsource/tidewater)](https://www.npmjs.com/package/@fontsource/tidewater) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftidewater&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/tidewater) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftidewater&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/tidewater)

Self-host [Tidewater](https://fontsource.org/fonts/tidewater) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/tidewater
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/tidewater';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/tidewater/400.css';
import '@fontsource/tidewater/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Tidewater";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/tidewater) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2016 The Mulish Project Authors (https://github.com/googlefonts/mulish); Copyright 2026 The Open Metric Fonts Authors

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
