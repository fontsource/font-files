# Fontsource Lato

[![npm version](https://img.shields.io/npm/v/@fontsource/lato)](https://www.npmjs.com/package/@fontsource/lato) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flato&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/lato) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flato&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/lato)

Self-host [Lato](https://fontsource.org/fonts/lato) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/lato
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/lato';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/lato/400.css';
import '@fontsource/lato/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Lato";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800, 900
- Styles: italic, normal
- Subsets: cyrillic, cyrillic-ext, extra, greek, greek-ext, latin, latin-ext, vietnamese

See [all available variants](https://fontsource.org/fonts/lato) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2011-2015 by tyPoland Lukasz Dziedzic (http://www.typoland.com/) with Reserved Font Name "Lato". Licensed under the SIL Open Font License, Version 1.1 (http://scripts.sil.org/OFL).

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
