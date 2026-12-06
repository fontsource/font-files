# Fontsource Smiley Sans

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/smiley-sans?color=brightgreen)](https://www.npmjs.com/package/@fontsource/smiley-sans) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/smiley-sans)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/smiley-sans)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Smiley Sans” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/smiley-sans) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/smiley-sans
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/smiley-sans"; // Defaults to weight 400
import "@fontsource/smiley-sans/400.css"; // Specify weight
import "@fontsource/smiley-sans/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[italic]`
- Subsets: `[chinese-simplified]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/smiley-sans).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Smiley Sans";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright © 2022–2024 atelierAnchor. All rights reserved.
[OFL-1.1](https://raw.githubusercontent.com/atelier-anchor/smiley-sans/67e3821f4b06cbd7155fa6fa69daff4b6f311b76/LICENSE)

## Other Notes
Font version (provided by source): `v2.0.1`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).