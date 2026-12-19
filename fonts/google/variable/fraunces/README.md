# Fontsource Fraunces

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/fraunces)](https://www.npmjs.com/package/@fontsource-variable/fraunces) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffraunces&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/fraunces) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffraunces&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/fraunces)

Self-host [Fraunces](https://fontsource.org/fonts/fraunces) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/fraunces
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/fraunces';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Fraunces Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: italic, normal
- Subsets: extra, latin, latin-ext, vietnamese
- Axes: SOFT, WONK, opsz, wght

See [all available variants](https://fontsource.org/fonts/fraunces) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2020 The Fraunces Project Authors (github.com/undercasetype/Fraunces)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
