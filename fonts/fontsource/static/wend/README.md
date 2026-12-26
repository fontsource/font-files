# Fontsource Wend

[![npm version](https://img.shields.io/npm/v/@fontsource/wend)](https://www.npmjs.com/package/@fontsource/wend) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fwend&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/wend) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fwend&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/wend)

Self-host [Wend](https://fontsource.org/fonts/wend) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/wend
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/wend';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/wend/400.css';
import '@fontsource/wend/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Wend";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800, 900
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin

See [all available variants](https://fontsource.org/fonts/wend) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)
    Copyright (c) 2026 Wend Authors (https://github.com/mrk-us/wend)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
