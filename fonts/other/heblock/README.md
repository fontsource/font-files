# Fontsource Heblock

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/heblock?color=brightgreen)](https://www.npmjs.com/package/@fontsource/heblock) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/heblock)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/heblock)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Heblock” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/heblock) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/heblock
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/heblock"; // Defaults to weight 400
import "@fontsource/heblock/400.css"; // Specify weight
import "@fontsource/heblock/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal]`
- Subsets: `[hebrew]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/heblock).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Heblock";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2026 The Heblock Project Authors (https://github.com/tamirpomerantz/heblock-font); Copyright 2014 The DM Sans Project Authors (https://github.com/googlefonts/dm-fonts)
[OFL-1.1](https://raw.githubusercontent.com/tamirpomerantz/heblock-font/1f8e5daad6d722c48d9a3675dc75d7b3b70ed310/OFL.txt)

## Other Notes
Font version (provided by source): `1.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).