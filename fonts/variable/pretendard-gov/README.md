# Fontsource Pretendard GOV

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource-variable/pretendard-gov?color=brightgreen)](https://www.npmjs.com/package/@fontsource-variable/pretendard-gov) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource-variable/pretendard-gov)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource-variable/pretendard-gov)](https://github.com/fontsource/fontsource) [![GitHub stars](https://img.shields.io/github/stars/fontsource/fontsource.svg?style=social&label=Star)](https://github.com/fontsource/fontsource/stargazers)

The CSS and web font files to easily self-host the “Pretendard GOV” variable font. Please visit the main [Fontsource website](https://fontsource.org/fonts/pretendard-gov) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource-variable/pretendard-gov
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource-variable/pretendard-gov"; // Defaults to wght axis
import "@fontsource-variable/pretendard-gov/wght.css"; // Specify axis
import "@fontsource-variable/pretendard-gov/wght-italic.css"; // Specify axis and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal]`
- Subsets: `[latin]`
- Axes: `[wght]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/pretendard-gov).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Pretendard GOV Variable";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

2021 Kil Hyung-jin, 2014-2021 Adobe, 2016 The Inter Project Authors, 2021 The M+ FONTS Project Authors
[OFL-1.1](https://github.com/orioncactus/pretendard/blob/main/LICENSE)

## Other Notes
Font version (provided by source): `v1.3.9`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).
## On-demand character ranges

Import `@fontsource-variable/pretendard-gov/dynamic-subset.css` instead of the default stylesheet to load the official v1.3.9 WOFF2 subsets by Unicode range. The font binaries are unmodified.
