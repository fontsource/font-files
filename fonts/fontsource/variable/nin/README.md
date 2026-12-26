# Fontsource Nin

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/nin)](https://www.npmjs.com/package/@fontsource-variable/nin) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fnin&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/nin) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fnin&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/nin)

Self-host [Nin](https://fontsource.org/fonts/nin) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/nin
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/nin';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/nin/wght.css';
import '@fontsource-variable/nin/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Nin Variable";
}
```

## Supported variants

- Weights: 100–900
- Styles: italic, normal
- Subsets: armenian, extra, latin
- Axes: wght

See [all available variants](https://fontsource.org/fonts/nin) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright 2026 The Nin Project Authors (https://github.com/b4rb13/nin) (Armenian additions). Copyright 2022 The Instrument Serif Project Authors (https://github.com/Instrument/instrument-serif)

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
