# Fontsource Peachtree

[![npm version](https://img.shields.io/npm/v/@fontsource/peachtree)](https://www.npmjs.com/package/@fontsource/peachtree) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpeachtree&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/peachtree) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fpeachtree&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/peachtree)

Self-host [Peachtree](https://fontsource.org/fonts/peachtree) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/peachtree
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/peachtree';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/peachtree/400.css';
import '@fontsource/peachtree/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Peachtree";
}
```

## Supported variants

- Weights: 300, 400, 600, 700, 900
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin

See [all available variants](https://fontsource.org/fonts/peachtree) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2022 The Gelasio Project Authors (https://github.com/SorkinType/Gelasio); Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic); Copyright 2022 The Noto Project Authors (https://github.com/notofonts); Copyright 2026 The Open Metric Fonts Authors

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
