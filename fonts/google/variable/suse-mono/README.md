# Fontsource SUSE Mono

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/suse-mono)](https://www.npmjs.com/package/@fontsource-variable/suse-mono) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsuse-mono&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/suse-mono) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fsuse-mono&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/suse-mono)

Self-host [SUSE Mono](https://fontsource.org/fonts/suse-mono) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/suse-mono
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/suse-mono';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/suse-mono/wght.css';
import '@fontsource-variable/suse-mono/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "SUSE Mono Variable";
}
```

## Supported variants

- Weights: 100–800
- Styles: italic, normal
- Subsets: extra, latin, latin-ext, vietnamese
- Axes: wght

See [all available variants](https://fontsource.org/fonts/suse-mono) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2025 The SUSE Project Authors (https://github.com/SUSE/suse-font)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
