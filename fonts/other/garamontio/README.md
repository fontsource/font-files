# Fontsource Garamontio

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/garamontio?color=brightgreen)](https://www.npmjs.com/package/@fontsource/garamontio) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/garamontio)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/garamontio)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Garamontio” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/garamontio) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/garamontio
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/garamontio"; // Defaults to weight 400
import "@fontsource/garamontio/400.css"; // Specify weight
import "@fontsource/garamontio/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,450,500,600,700,800]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/garamontio).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Garamontio";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

"EB Garamond": Copyright © 2017 The EB Garamond Project Authors (https://github.com/octaviopardo/EBGaramond12).
"Garamond Math": Copyleft © 2018, 2019 Yuansheng Zhao and Xiangdong Zeng
"Garamontio": Additions and modifications © 2024-2026 Michele Casanova
[OFL-1.1](https://codeberg.org/m-casanova/Garamontio/raw/commit/fed1133aa485feb8bfdf48a466735382a84c5200/OFL.txt)

## Other Notes
Font version (provided by source): `v1.337`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).