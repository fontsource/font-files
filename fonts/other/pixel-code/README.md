# Fontsource Pixel Code

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/pixel-code?color=brightgreen)](https://www.npmjs.com/package/@fontsource/pixel-code) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/pixel-code)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/pixel-code)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Pixel Code” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/pixel-code) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/pixel-code
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/pixel-code"; // Defaults to weight 400
import "@fontsource/pixel-code/400.css"; // Specify weight
import "@fontsource/pixel-code/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900,950]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/pixel-code).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Pixel Code";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright (c) 2022, Qwerasd; Copyright (c) Qwerasd 2024
[OFL-1.1](https://raw.githubusercontent.com/qwerasd205/PixelCode/c76d751bf0fe8a992f97ea2a3447b6ce25926406/LICENSE)

## Other Notes
Font version (provided by source): `2.2`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).