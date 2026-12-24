# Fontsource Tuffy

[![npm version](https://img.shields.io/npm/v/@fontsource/tuffy)](https://www.npmjs.com/package/@fontsource/tuffy) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftuffy&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/tuffy) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Ftuffy&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/tuffy)

Self-host [Tuffy](https://fontsource.org/fonts/tuffy) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/tuffy
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/tuffy';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/tuffy/400.css';
import '@fontsource/tuffy/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Tuffy";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: cyrillic, cyrillic-ext, extra, greek, greek-ext, latin, latin-ext, phoenician

See [all available variants](https://fontsource.org/fonts/tuffy) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright (c) 2011, Thatcher Ulrich (http://tulrich.com tu@tulrich.com), Karoly Barta (brtkr@freemail.hu), Michael Everson (http://www.evertype.com everson@evertype.com), with Reserved Font Name "Tuffy"

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
