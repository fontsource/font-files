# Fontsource Boon

[![npm version](https://img.shields.io/npm/v/@fontsource/boon)](https://www.npmjs.com/package/@fontsource/boon) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fboon&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/boon) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fboon&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/boon)

Self-host [Boon](https://fontsource.org/fonts/boon) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/boon
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/boon';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/boon/400.css';
import '@fontsource/boon/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Boon";
}
```

## Supported variants

- Weights: 300, 400, 500, 600, 700
- Styles: italic, normal
- Subsets: extra, latin, thai

See [all available variants](https://fontsource.org/fonts/boon) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2013-2017, Sungsit Sawaiwan (https://fontuni.com | uni@fontuni.com).

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
