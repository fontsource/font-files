# Fontsource Amstelvar

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/amstelvar)](https://www.npmjs.com/package/@fontsource-variable/amstelvar) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Famstelvar&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/amstelvar) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Famstelvar&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/amstelvar)

Self-host [Amstelvar](https://fontsource.org/fonts/amstelvar) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/amstelvar
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/amstelvar';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/amstelvar/wght.css';
import '@fontsource-variable/amstelvar/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Amstelvar Variable";
}
```

## Supported variants

- Weights: 100–900, 100–1000
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin
- Axes: GRAD, YOPQ, YTAS, YTDE, YTLC, YTUC, opsz, wdth, wght, XOPQ, XTRA, YTFI

See [all available variants](https://fontsource.org/fonts/amstelvar) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2016 The Amstelvar Project Authors (info@fontbureau.com)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
