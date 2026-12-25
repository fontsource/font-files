# Fontsource Commissioner

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/commissioner)](https://www.npmjs.com/package/@fontsource-variable/commissioner) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fcommissioner&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/commissioner) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fcommissioner&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/commissioner)

Self-host [Commissioner](https://fontsource.org/fonts/commissioner) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/commissioner
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/commissioner';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/commissioner/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Commissioner Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: normal, oblique 0deg 12deg
- Subsets: cyrillic, cyrillic-ext, extra, greek, latin, latin-ext, vietnamese
- Axes: FLAR, wght, VOLM, slnt

See [all available variants](https://fontsource.org/fonts/commissioner) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2019 The Commissioner Project Authors (https://github.com/kosbarts/Commissioner)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
