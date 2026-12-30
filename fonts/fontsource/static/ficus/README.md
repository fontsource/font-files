# Fontsource Ficus

[![npm version](https://img.shields.io/npm/v/@fontsource/ficus)](https://www.npmjs.com/package/@fontsource/ficus) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fficus&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/ficus) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fficus&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/ficus)

Self-host [Ficus](https://fontsource.org/fonts/ficus) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/ficus
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/ficus';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/ficus/400.css';
import '@fontsource/ficus/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Ficus";
}
```

## Supported variants

- Weights: 300, 400, 500, 600, 700, 800, 900
- Styles: italic, normal
- Subsets: cyrillic, extra, latin

See [all available variants](https://fontsource.org/fonts/ficus) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2022 The Figtree Project Authors (https://github.com/erikdkennedy/figtree), with Cyrillic glyphs contributed by drawcard (https://github.com/erikdkennedy/figtree/pull/15). Ficus modifications 2026.

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
