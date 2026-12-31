# Fontsource Bergoom

[![npm version](https://img.shields.io/npm/v/@fontsource/bergoom)](https://www.npmjs.com/package/@fontsource/bergoom) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fbergoom&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/bergoom) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fbergoom&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/bergoom)

Self-host [Bergoom](https://fontsource.org/fonts/bergoom) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/bergoom
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/bergoom';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/bergoom/400.css';
import '@fontsource/bergoom/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Bergoom";
}
```

## Supported variants

- Weights: 400, 600, 700
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin

See [all available variants](https://fontsource.org/fonts/bergoom) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2010-2024 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. All Rights Reserved. Source is a trademark of Adobe in the United States and/or other countries.
    
    Copyright 2025 Dmitry Chestnykh, with Reserved Font Name 'Bergoom'.

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
