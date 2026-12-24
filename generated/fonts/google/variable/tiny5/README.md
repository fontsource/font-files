# Fontsource Tiny5

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/tiny5)](https://www.npmjs.com/package/@fontsource-variable/tiny5) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftiny5&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/tiny5) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftiny5&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/tiny5)

Self-host [Tiny5](https://fontsource.org/fonts/tiny5) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/tiny5
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/tiny5';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/tiny5/wght.css';
import '@fontsource-variable/tiny5/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Tiny5 Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: italic, normal
- Subsets: armenian, cyrillic, cyrillic-ext, extra, greek, greek-ext, latin, latin-ext, vietnamese
- Axes: BLED, wght, JITT, ROND, wdth

See [all available variants](https://fontsource.org/fonts/tiny5) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2026 The Tiny5 Project Authors (https://github.com/Gissio/font_tiny5)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
