# Fontsource Tishte Sans

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/tishte-sans?color=brightgreen)](https://www.npmjs.com/package/@fontsource/tishte-sans) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/tishte-sans)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/tishte-sans)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Tishte Sans” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/tishte-sans) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/tishte-sans
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/tishte-sans"; // Defaults to weight 400
import "@fontsource/tishte-sans/400.css"; // Specify weight
import "@fontsource/tishte-sans/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,500,600,700,800]`
- Styles: `[normal,italic]`
- Subsets: `[cyrillic]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/tishte-sans).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Tishte Sans";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Tishte Project contributors, Arimo and Tinos Project Authors
[OFL-1.1](https://raw.githubusercontent.com/yasg1988/tishte-fonts/f9fad4159d0ebe2a2d4666d3ded1ca6951bbe28d/LICENSE.txt)

## Other Notes
Font version (provided by source): `1.200`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).