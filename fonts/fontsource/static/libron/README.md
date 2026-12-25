# Fontsource Libron

[![npm version](https://img.shields.io/npm/v/@fontsource/libron)](https://www.npmjs.com/package/@fontsource/libron) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flibron&query=%24.static.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/libron) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Flibron&query=%24.static.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/libron)

Self-host [Libron](https://fontsource.org/fonts/libron) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource/libron
```

Import the font in your app’s entry file (default: 400 normal):

```js
import '@fontsource/libron';
```

To choose a specific weight or style instead, import the stylesheet you need:

```js
import '@fontsource/libron/400.css';
import '@fontsource/libron/400-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Libron";
}
```

## Supported variants

- Weights: 400, 700
- Styles: italic, normal
- Subsets: extra, latin

See [all available variants](https://fontsource.org/fonts/libron) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Newsreader (c) 2020 The Newsreader Project Authors (http://github.com/productiontype/Newsreader)
    Readerly (c) 2026 Nico Verbruggen (https://github.com/nicoverbruggen/readerly)
    Libron (c) 2026 Nico Verbruggen (https://github.com/nicoverbruggen/libron)
    with Reserved Font Name Libron.
    
    Libron is a modified version of Readerly with reduced serifs.

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
