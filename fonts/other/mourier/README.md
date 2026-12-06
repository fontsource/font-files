# Fontsource Mourier

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/mourier?color=brightgreen)](https://www.npmjs.com/package/@fontsource/mourier) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/mourier)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/mourier)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Mourier” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/mourier) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/mourier
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/mourier"; // Defaults to weight 400
import "@fontsource/mourier/400.css"; // Specify weight
import "@fontsource/mourier/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/mourier).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Mourier";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Created by Eric Mourier in 1973. Digitalized in Nov. 2011 by Sebastien Hayez. Contributed by Alexander Kondratenko and Ariel Martín Pérez in 2020.
[OFL-1.1](https://gitlab.com/velvetyne/mourier/-/blob/02c6e2d3aa23b3b8b625f50b7a912baa02e055f5/LICENSE.txt)

## Other Notes
Font version (provided by source): `Version 2.000;hotconv 1.0.109;makeotfexe 2.5.65596`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).