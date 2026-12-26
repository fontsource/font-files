# Fontsource Inrond

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/inrond)](https://www.npmjs.com/package/@fontsource-variable/inrond) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Finrond&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/inrond) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Finrond&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/inrond)

Self-host [Inrond](https://fontsource.org/fonts/inrond) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/inrond
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/inrond';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/inrond/wght.css';
import '@fontsource-variable/inrond/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Inrond Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin
- Axes: ROND, opsz, wght

See [all available variants](https://fontsource.org/fonts/inrond) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2026 The Inrond Project Authors
    Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
