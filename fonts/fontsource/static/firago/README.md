# Fontsource FiraGO

[![npm version](https://img.shields.io/npm/v/@fontsource/firago)](https://www.npmjs.com/package/@fontsource/firago) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffirago&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/firago) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ffirago&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/firago)

Self-host [FiraGO](https://fontsource.org/fonts/firago) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/firago
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/firago';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/firago/400.css';
import '@fontsource/firago/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "FiraGO";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800, 900
- Styles: italic, normal
- Subsets: arabic, cyrillic, devanagari, extra, georgian, greek, hebrew, latin, thai

See [all available variants](https://fontsource.org/fonts/firago) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Carrois Corporate GbR and HERE Europe B.V.

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
