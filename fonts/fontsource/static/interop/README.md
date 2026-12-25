# Fontsource Interop

[![npm version](https://img.shields.io/npm/v/@fontsource/interop)](https://www.npmjs.com/package/@fontsource/interop) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Finterop&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/interop) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Finterop&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/interop)

Self-host [Interop](https://fontsource.org/fonts/interop) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/interop
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/interop';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/interop/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Interop";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800
- Styles: normal
- Subsets: cyrillic, extra, greek, korean, latin

See [all available variants](https://fontsource.org/fonts/interop) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright © 2021 Jang Haemin Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter) Noto Sans KR: Google Inc.; Copyright (c) 2019-2024 Jang Haemin (jhaemin.com)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
