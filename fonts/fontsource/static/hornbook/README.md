# Fontsource Hornbook

[![npm version](https://img.shields.io/npm/v/@fontsource/hornbook)](https://www.npmjs.com/package/@fontsource/hornbook) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fhornbook&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/hornbook) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fhornbook&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/hornbook)

Self-host [Hornbook](https://fontsource.org/fonts/hornbook) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/hornbook
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/hornbook';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/hornbook/400.css';
import '@fontsource/hornbook/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Hornbook";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin

See [all available variants](https://fontsource.org/fonts/hornbook) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2022 The Gelasio Project Authors (https://github.com/SorkinType/Gelasio); Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic); Copyright 2022 The Noto Project Authors (https://github.com/notofonts); Copyright 2026 The Open Metric Fonts Authors

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
