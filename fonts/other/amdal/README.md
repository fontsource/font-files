# Fontsource AMDAL

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/amdal?color=brightgreen)](https://www.npmjs.com/package/@fontsource/amdal) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/amdal)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/amdal)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “AMDAL” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/amdal) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/amdal
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/amdal"; // Defaults to weight 400
import "@fontsource/amdal/400.css"; // Specify weight
import "@fontsource/amdal/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[700]`
- Styles: `[normal]`
- Subsets: `[tifinagh]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/amdal).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "AMDAL";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

2022, Walid Bouchouchi — Akakir Studio
[OFL-1.1](https://gitlab.com/velvetyne/amdal/-/blob/4896d186680c62d002702f4c17ac741038b3d905/LICENSE.txt)

## Other Notes
Font version (provided by source): `Version 1.000;hotconv 1.0.109;makeotfexe 2.5.65596`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).