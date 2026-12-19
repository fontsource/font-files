# Fontsource Unifont

[![npm version](https://img.shields.io/npm/v/@fontsource/unifont)](https://www.npmjs.com/package/@fontsource/unifont) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Funifont&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/unifont) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Funifont&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/unifont)

Self-host [Unifont](https://fontsource.org/fonts/unifont) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/unifont
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/unifont';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/unifont/400.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Unifont";
}
```

## Supported variants

- Weights: 400
- Styles: normal
- Subsets: arabic, armenian, bengali, coptic, cyrillic, devanagari, extra, georgian, greek, gujarati, gurmukhi, hebrew, kannada, khmer, korean, latin, malayalam, runic, sinhala, tamil, telugu, thaana, thai, tifinagh

See [all available variants](https://fontsource.org/fonts/unifont) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    GNU Unifont contributors

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
