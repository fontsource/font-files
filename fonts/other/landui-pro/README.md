# Fontsource LandUI Pro

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/landui-pro?color=brightgreen)](https://www.npmjs.com/package/@fontsource/landui-pro) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/landui-pro)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/landui-pro)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “LandUI Pro” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/landui-pro) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/landui-pro
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/landui-pro"; // Defaults to weight 400
import "@fontsource/landui-pro/400.css"; // Specify weight
import "@fontsource/landui-pro/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/landui-pro).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "LandUI Pro";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2026 Multiport MLTM (LandUI Pro). Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)
[OFL-1.1](https://raw.githubusercontent.com/multiporttm/landui-pro-repo/6a29e65f5c1aaa5569fc22b4dc72593a72e970c0/OFL.txt)

## Other Notes
Font version (provided by source): `Version 1.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).