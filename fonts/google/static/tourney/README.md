# Fontsource Tourney

[![npm version](https://img.shields.io/npm/v/@fontsource/tourney)](https://www.npmjs.com/package/@fontsource/tourney) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftourney&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/tourney) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftourney&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/tourney)

Self-host [Tourney](https://fontsource.org/fonts/tourney) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/tourney
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/tourney';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/tourney/400.css';
import '@fontsource/tourney/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Tourney";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800, 900
- Styles: italic, normal
- Subsets: extra, latin, latin-ext, vietnamese

See [all available variants](https://fontsource.org/fonts/tourney) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2020 The Tourney Project Authors (https://github.com/Etcetera-Type-Co/Tourney)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
