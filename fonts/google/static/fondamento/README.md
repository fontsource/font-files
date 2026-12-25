# Fontsource Fondamento

[![npm version](https://img.shields.io/npm/v/@fontsource/fondamento)](https://www.npmjs.com/package/@fontsource/fondamento) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffondamento&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/fondamento) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffondamento&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/fondamento)

Self-host [Fondamento](https://fontsource.org/fonts/fondamento) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/fondamento
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/fondamento';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/fondamento/400.css';
import '@fontsource/fondamento/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Fondamento";
}
```

## Supported variants

- Weights: 400
- Styles: italic, normal
- Subsets: extra, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/fondamento) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2011 by Brian J. Bonislawsky DBA Astigmatic (AOETI) (astigma@astigmatic.com), with Reserved Font Name "Fondamento Italic"
    Copyright (c) 2011 by Brian J. Bonislawsky DBA Astigmatic (AOETI) (astigma@astigmatic.com), with Reserved Font Name "Fondamento"

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
