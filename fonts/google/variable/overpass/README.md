# Fontsource Overpass

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/overpass)](https://www.npmjs.com/package/@fontsource-variable/overpass) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Foverpass&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/overpass) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Foverpass&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/overpass)

Self-host [Overpass](https://fontsource.org/fonts/overpass) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/overpass
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/overpass';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/overpass/wght.css';
import '@fontsource-variable/overpass/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Overpass Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: italic, normal
- Subsets: cyrillic, cyrillic-ext, extra, latin, latin-ext, vietnamese
- Axes: wght

See [all available variants](https://fontsource.org/fonts/overpass) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2021 The Overpass Project Authors (https://github.com/RedHatOfficial/Overpass)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
