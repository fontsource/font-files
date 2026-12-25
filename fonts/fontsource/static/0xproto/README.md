# Fontsource 0xProto

[![npm version](https://img.shields.io/npm/v/@fontsource/0xproto)](https://www.npmjs.com/package/@fontsource/0xproto) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2F0xproto&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/0xproto) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2F0xproto&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/0xproto)

Self-host [0xProto](https://fontsource.org/fonts/0xproto) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/0xproto
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/0xproto';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/0xproto/400.css';
import '@fontsource/0xproto/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "0xProto";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/0xproto) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    0xType (https://0xtype.dev/)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
