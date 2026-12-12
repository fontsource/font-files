# Fontsource Ioskeley Mono

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/ioskeley-mono?color=brightgreen)](https://www.npmjs.com/package/@fontsource/ioskeley-mono) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/ioskeley-mono)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/ioskeley-mono)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Ioskeley Mono” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/ioskeley-mono) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/ioskeley-mono
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/ioskeley-mono"; // Defaults to weight 400
import "@fontsource/ioskeley-mono/400.css"; // Specify weight
import "@fontsource/ioskeley-mono/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,350,400,500,600,700,800,900]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/ioskeley-mono).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Ioskeley Mono";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Ahmed Hatem, Renzhi Li and Iosevka contributors
[OFL-1.1](https://raw.githubusercontent.com/ahatem/IoskeleyMono/d674587a32439ec04f8a70076466a24b8be6d4d7/LICENSE)

## Other Notes
Font version (provided by source): `2.2.0`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).