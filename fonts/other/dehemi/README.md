# Fontsource Dehemi

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/dehemi?color=brightgreen)](https://www.npmjs.com/package/@fontsource/dehemi) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/dehemi)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/dehemi)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Dehemi” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/dehemi) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/dehemi
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/dehemi"; // Defaults to weight 400
import "@fontsource/dehemi/400.css"; // Specify weight
import "@fontsource/dehemi/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal,italic]`
- Subsets: `[sinhala]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/dehemi).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Dehemi";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2026 The Dehemi Project Authors (https://github.com/anushannga/UF-Dehemi). Copyright 2015-2023 The Maname Project Authors (https://github.com/mooniak/maname-font). Dehemi modifications by Pasan Anushanga. Release prepared for ANUSHANGA K P.
[OFL-1.1](https://raw.githubusercontent.com/anushannga/UF-Dehemi/96e65eb420e8f2430c8fbc206479b96e630d3d9f/OFL.txt)

## Other Notes
Font version (provided by source): `2.441`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).