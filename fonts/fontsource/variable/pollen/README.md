# Fontsource Pollen

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/pollen)](https://www.npmjs.com/package/@fontsource-variable/pollen) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpollen&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/pollen) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpollen&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/pollen)

Self-host [Pollen](https://fontsource.org/fonts/pollen) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/pollen
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/pollen';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/pollen/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Pollen Variable";
}
```

## Supported variants

- Weights: 400–700
- Styles: normal
- Subsets: cyrillic, extra, greek, latin
- Axes: ROND, wght

See [all available variants](https://fontsource.org/fonts/pollen) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter) Copyright (c) 2023 Laurids Kern (https://github.com/lauridskern/open-runde) Copyright (c) 2026 Nidheesh Vakharia

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
