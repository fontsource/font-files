# Fontsource Dongle

[![npm version](https://img.shields.io/npm/v/@fontsource/dongle)](https://www.npmjs.com/package/@fontsource/dongle) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fdongle&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/dongle) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fdongle&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/dongle)

Self-host [Dongle](https://fontsource.org/fonts/dongle) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/dongle
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/dongle';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/dongle/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Dongle";
}
```

## Supported variants

- Weights: 300, 400, 700
- Styles: normal
- Subsets: extra, korean, latin, latin-ext, vietnamese

See [all available variants](https://fontsource.org/fonts/dongle) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2021 The Dongle Project Authors (https://github.com/yangheeryu/Dongle)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
