# Fontsource Lineal

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/lineal?color=brightgreen)](https://www.npmjs.com/package/@fontsource/lineal) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/lineal)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/lineal)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Lineal” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/lineal) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/lineal
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/lineal"; // Defaults to weight 400
import "@fontsource/lineal/400.css"; // Specify weight
import "@fontsource/lineal/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[200,300,400,600,700,800,900]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/lineal).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Lineal";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

© Frank Adebiaye, 2010 - 2023
Licence OFL 1.1
[OFL-1.1](https://gitlab.com/velvetyne/lineal/-/blob/8dfea6601fdb5022ec38fc6d83de3cc44cb1bffa/LICENSE.txt)

## Other Notes
Font version (provided by source): `Version 2.000;Glyphs 3.2 (3227)`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).