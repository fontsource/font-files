# Fontsource XITS

[![npm version](https://img.shields.io/npm/v/@fontsource/xits)](https://www.npmjs.com/package/@fontsource/xits) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fxits&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/xits) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fxits&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/xits)

Self-host [XITS](https://fontsource.org/fonts/xits) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/xits
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/xits';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/xits/400.css';
import '@fontsource/xits/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "XITS";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin

See [all available variants](https://fontsource.org/fonts/xits) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2001-2010, STI Pub Companies, consisting of the American Institute of Physics, the American Chemical Society, the American Mathematical Society, the American Physical Society, Elsevier, Inc., and The Institute of Electrical and Electronic Engineers, Inc. (www.stixfonts.org), with Reserved Font Name STIX Fonts, STIX Fonts (TM) is a trademark of The Institute of Electrical and Electronics Engineers, Inc. Copyright (c) 1998-2003, MicroPress, Inc. (www.micropress-inc.com), with Reserved Font Name TM Math. Copyright (c) 1990, Elsevier, Inc. Copyright (c) 2014, 2015, (URW)++ Design & Development. Copyright (c) 2009-2019, Khaled Hosny. Copyright (c) 2019, Daniel Benjamin Miller.

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
