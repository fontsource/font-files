# Fontsource LCD

[![npm version](https://img.shields.io/npm/v/@fontsource/lcd)](https://www.npmjs.com/package/@fontsource/lcd) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flcd&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/lcd) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flcd&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/lcd)

Self-host [LCD](https://fontsource.org/fonts/lcd) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/lcd
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/lcd';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/lcd/400.css';
import '@fontsource/lcd/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "LCD";
}
```

## Supported variants

- Weights: 400
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, hebrew, latin, runic

See [all available variants](https://fontsource.org/fonts/lcd) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2015 Fredrick Brennan (http://8type.net)
    Copyright (c) 2015 Fredrick Brennan <copypaste@kittens.ph>

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
