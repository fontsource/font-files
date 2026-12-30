# Fontsource Ursa

[![npm version](https://img.shields.io/npm/v/@fontsource/ursa)](https://www.npmjs.com/package/@fontsource/ursa) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fursa&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/ursa) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fursa&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/ursa)

Self-host [Ursa](https://fontsource.org/fonts/ursa) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/ursa
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/ursa';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/ursa/400.css';
import '@fontsource/ursa/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Ursa";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/ursa) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2018 The Crimson Pro Project Authors (https://github.com/Fonthausen/CrimsonPro); Copyright 2026 The Open Metric Fonts Authors

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
