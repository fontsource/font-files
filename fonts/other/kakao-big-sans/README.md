# Fontsource Kakao Big Sans

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/kakao-big-sans?color=brightgreen)](https://www.npmjs.com/package/@fontsource/kakao-big-sans) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/kakao-big-sans)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/kakao-big-sans)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Kakao Big Sans” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/kakao-big-sans) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/kakao-big-sans
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/kakao-big-sans"; // Defaults to weight 400
import "@fontsource/kakao-big-sans/400.css"; // Specify weight
import "@fontsource/kakao-big-sans/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,700,800]`
- Styles: `[normal]`
- Subsets: `[korean]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/kakao-big-sans).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Kakao Big Sans";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

FONTRIX, Park Young-rak, Lee Sang-min, Kim Jung-jin, Min Bon, Park Min-gyu
[OFL-1.1](https://raw.githubusercontent.com/kakao/kakao-font/a1786bb0b7b21a8273e42fdd94d94eed09b34fce/Kakao-Big-Sans/OFL.txt)

## Other Notes
Font version (provided by source): `2.002`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).