# Fontsource DINish

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/dinish)](https://www.npmjs.com/package/@fontsource-variable/dinish) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fdinish&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/dinish) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fdinish&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/dinish)

Self-host [DINish](https://fontsource.org/fonts/dinish) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/dinish
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/dinish';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/dinish/wght.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "DINish Variable";
}
```

## Supported variants

- Weights: 300–900
- Styles: normal, oblique 0deg 12deg
- Subsets: cyrillic, extra, latin
- Axes: slnt, wght, wdth

See [all available variants](https://fontsource.org/fonts/dinish) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Bert Driehuis

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
