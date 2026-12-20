# Fontsource Sora

[![npm version](https://img.shields.io/npm/v/@fontsource/sora)](https://www.npmjs.com/package/@fontsource/sora) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsora&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/sora) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsora&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/sora)

Self-host [Sora](https://fontsource.org/fonts/sora) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/sora
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/sora';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/sora/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Sora";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800
- Styles: normal
- Subsets: extra, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/sora) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2019 The Sora Project Authors (https://github.com/sora-xor/sora-font)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
