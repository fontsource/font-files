# Fontsource Ubuntu Mono

[![npm version](https://img.shields.io/npm/v/@fontsource/ubuntu-mono)](https://www.npmjs.com/package/@fontsource/ubuntu-mono) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fubuntu-mono&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/ubuntu-mono) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fubuntu-mono&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/ubuntu-mono)

Self-host [Ubuntu Mono](https://fontsource.org/fonts/ubuntu-mono) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/ubuntu-mono
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/ubuntu-mono';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/ubuntu-mono/400.css';
import '@fontsource/ubuntu-mono/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Ubuntu Mono";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: cyrillic, cyrillic-ext, extra, greek, greek-ext, latin, latin-ext

See [all available variants](https://fontsource.org/fonts/ubuntu-mono) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): UFL-1.0

    Copyright 2011 Canonical Ltd. Licensed under the Ubuntu Font Licence 1.0

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
