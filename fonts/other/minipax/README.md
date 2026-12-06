# Fontsource Minipax

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/minipax?color=brightgreen)](https://www.npmjs.com/package/@fontsource/minipax) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/minipax)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/minipax)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Minipax” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/minipax) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/minipax
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/minipax"; // Defaults to weight 400
import "@fontsource/minipax/400.css"; // Specify weight
import "@fontsource/minipax/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,500,600,700]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/minipax).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Minipax";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright © 2019 by Raphaël Ronot. All rights reserved.
[OFL-1.1](https://github.com/ronotypo/Minipax/blob/5d03c3b8171e760b21e399ae24af64f0d937f4ec/LICENSE.txt)

## Other Notes
Font version (provided by source): `Version 1.000;hotconv 1.0.109;makeotfexe 2.5.65596`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).