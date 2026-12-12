# Fontsource Xiaolai Mono

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/xiaolai-mono?color=brightgreen)](https://www.npmjs.com/package/@fontsource/xiaolai-mono) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/xiaolai-mono)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/xiaolai-mono)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Xiaolai Mono” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/xiaolai-mono) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/xiaolai-mono
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/xiaolai-mono"; // Defaults to weight 400
import "@fontsource/xiaolai-mono/400.css"; // Specify weight
import "@fontsource/xiaolai-mono/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal]`
- Subsets: `[chinese-simplified]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/xiaolai-mono).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Xiaolai Mono";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

LXGW, Nozomi Seto
[OFL-1.1](https://raw.githubusercontent.com/lxgw/kose-font/58beef8eceeab3ed51d5da173e016842dd5681fd/OFL.txt)

## Other Notes
Font version (provided by source): `3.126`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).