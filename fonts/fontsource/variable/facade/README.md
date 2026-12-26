# Fontsource Facade

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/facade)](https://www.npmjs.com/package/@fontsource-variable/facade) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffacade&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/facade) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffacade&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/facade)

Self-host [Facade](https://fontsource.org/fonts/facade) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/facade
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/facade';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/facade/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Facade Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: normal
- Subsets: extra, latin
- Axes: ctst, wght

See [all available variants](https://fontsource.org/fonts/facade) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright © 2020 by Éléonore Fines.

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
