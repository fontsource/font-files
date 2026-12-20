# Fontsource Linefont

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/linefont)](https://www.npmjs.com/package/@fontsource-variable/linefont) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flinefont&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/linefont) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flinefont&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/linefont)

Self-host [Linefont](https://fontsource.org/fonts/linefont) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/linefont
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/linefont';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/linefont/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Linefont Variable";
}
```

## Supported variants

- Weights: 4–1000
- Styles: normal
- Subsets: symbols
- Axes: wdth, wght

See [all available variants](https://fontsource.org/fonts/linefont) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2022 The Linefont Project Authors (https://github.com/dy/linefont)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
