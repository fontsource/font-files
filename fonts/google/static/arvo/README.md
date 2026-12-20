# Fontsource Arvo

[![npm version](https://img.shields.io/npm/v/@fontsource/arvo)](https://www.npmjs.com/package/@fontsource/arvo) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Farvo&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/arvo) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Farvo&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/arvo)

Self-host [Arvo](https://fontsource.org/fonts/arvo) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/arvo
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/arvo';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/arvo/400.css';
import '@fontsource/arvo/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Arvo";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/arvo) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2010 by Anton Koovit.
    Copyright 2010 Anton Koovit, Yassin Baggar.
    Copyright 2010 Anton Koovit.

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
