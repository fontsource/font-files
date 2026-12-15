# Fontsource Loci

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/loci?color=brightgreen)](https://www.npmjs.com/package/@fontsource/loci) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/loci)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/loci)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Loci” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/loci) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/loci
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/loci"; // Defaults to weight 400
import "@fontsource/loci/400.css"; // Specify weight
import "@fontsource/loci/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/loci).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Loci";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2023 The Tektur Project Authors (https://www.github.com/hyvyys/Tektur)
Copyright 2026 Yibin Yang; Copyright 2023 The Tektur Project Authors (https://www.github.com/hyvyys/Tektur); Copyright 2026 Yibin Yang
[OFL-1.1](https://raw.githubusercontent.com/yang-yibinn/loci-font/f9cfedafa7444d5a10d9809f984616c2dc31f6ae/OFL.txt)

## Other Notes
Font version (provided by source): `1.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).