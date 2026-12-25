# Fontsource Libre Bodoni

[![npm version](https://img.shields.io/npm/v/@fontsource/libre-bodoni)](https://www.npmjs.com/package/@fontsource/libre-bodoni) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flibre-bodoni&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/libre-bodoni) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flibre-bodoni&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/libre-bodoni)

Self-host [Libre Bodoni](https://fontsource.org/fonts/libre-bodoni) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/libre-bodoni
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/libre-bodoni';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/libre-bodoni/400.css';
import '@fontsource/libre-bodoni/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Libre Bodoni";
}
```

## Supported variants

- Weights: 400, 500, 600, 700
- Styles: italic, normal
- Subsets: extra, latin, latin-ext, vietnamese

See [all available variants](https://fontsource.org/fonts/libre-bodoni) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2012 The Libre Bodoni Project Authors (https://github.com/googlefonts/Libre-Bodoni/)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
