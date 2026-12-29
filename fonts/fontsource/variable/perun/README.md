# Fontsource Perun

[![npm version](https://img.shields.io/npm/v/@fontsource-variable/perun)](https://www.npmjs.com/package/@fontsource-variable/perun) [![Fontsource](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fperun&query=%24.variable.npmDownloadMonthly&label=downloads&suffix=%2Fmonth&color=brightgreen)](https://api.fontsource.org/v1/stats/perun) [![Total downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.fontsource.org%2Fv1%2Fstats%2Fperun&query=%24.variable.npmDownloadTotal&label=total%20downloads&color=brightgreen)](https://api.fontsource.org/v1/stats/perun)

Self-host [Perun](https://fontsource.org/fonts/perun) with the CSS and WOFF2 files in this package.

## Quick Installation

```sh
npm install @fontsource-variable/perun
```

Import the font in your app’s entry file (default: wght normal):

```js
import '@fontsource-variable/perun';
```

To choose a specific axis bundle or style instead, import the stylesheet you need:

```js
import '@fontsource-variable/perun/wght.css';
import '@fontsource-variable/perun/wght-italic.css';
```

Then use the font in your CSS:

```css
body {
  font-family: "Perun Variable";
}
```

## Supported variants

- Weights: 100–700
- Styles: italic, normal
- Subsets: cyrillic, extra, greek, latin
- Axes: wght

See [all available variants](https://fontsource.org/fonts/perun) or read the [installation guide](https://fontsource.org/docs/getting-started/install).

## Licensing

[License](./LICENSE): OFL-1.1

    Copyright Stefan Peev, 2016. All rights reserved. Copyright 2016-2025 by Stefan Peev. All rights reserved. Free Universal: Copyright (c) Stephen Wilson 2009. SIL Sophia: Copyright (c) SIL International, 1994-2008. All rights reserved. Designers: Walt Agee, Victor Gaultney, Lorna Priest. Copyright 2016-2021 The Perun Project Authors

## Other Notes

Found a problem? [Open an issue](https://github.com/fontsource/font-files/issues) on GitHub.
