# Fontsource D2Coding ligature

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/d2coding-ligature?color=brightgreen)](https://www.npmjs.com/package/@fontsource/d2coding-ligature) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/d2coding-ligature)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/d2coding-ligature)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “D2Coding ligature” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/d2coding-ligature) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/d2coding-ligature
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/d2coding-ligature"; // Defaults to weight 400
import "@fontsource/d2coding-ligature/400.css"; // Specify weight
import "@fontsource/d2coding-ligature/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,700]`
- Styles: `[normal]`
- Subsets: `[korean]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/d2coding-ligature).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "D2Coding ligature";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

NAVER Corporation
[OFL-1.1](https://raw.githubusercontent.com/naver/d2-coding-font/b0dc372e28d7abdba7f3cba854855ceffbd490a8/OFL.txt)

## Other Notes
Font version (provided by source): `1.4.0`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).