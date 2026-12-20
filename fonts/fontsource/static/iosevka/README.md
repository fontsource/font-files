# Fontsource Iosevka

[![npm version](https://img.shields.io/npm/v/@fontsource/iosevka)](https://www.npmjs.com/package/@fontsource/iosevka) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fiosevka&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/iosevka) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fiosevka&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/iosevka)

Self-host [Iosevka](https://fontsource.org/fonts/iosevka) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/iosevka
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/iosevka';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/iosevka/400.css';
import '@fontsource/iosevka/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Iosevka";
}
```

## Supported variants

- Weights: 100, 200, 300, 400, 500, 600, 700, 800, 900
- Styles: italic, normal
- Subsets: armenian, cyrillic, extra, greek, latin

See [all available variants](https://fontsource.org/fonts/iosevka) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Renzhi Li (Belleve Invis)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
