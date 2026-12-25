# Fontsource Heuristica

[![npm version](https://img.shields.io/npm/v/@fontsource/heuristica)](https://www.npmjs.com/package/@fontsource/heuristica) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fheuristica&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/heuristica) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fheuristica&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/heuristica)

Self-host [Heuristica](https://fontsource.org/fonts/heuristica) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/heuristica
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/heuristica';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/heuristica/400.css';
import '@fontsource/heuristica/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Heuristica";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: cyrillic, extra, latin

See [all available variants](https://fontsource.org/fonts/heuristica) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 1989, 1991 Adobe Systems Incorporated.  All Rights Reserved. Utopia is either a registered trademark or trademark of Adobe Systems Incorporated in the United States and/or other countries. Used under license. The Utopia fonts are freely available; see http://tug.org/fonts/utopia.
    
    Copyright (c) 2008-2012 Andrey V. Panov (panov@canopus.iacp.dvo.ru).

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
