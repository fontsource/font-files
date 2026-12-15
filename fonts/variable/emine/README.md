# Fontsource Emine

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource-variable/emine?color=brightgreen)](https://www.npmjs.com/package/@fontsource-variable/emine) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource-variable/emine)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource-variable/emine)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Emine” variable font. Please visit the main [Fontsource website](https://fontsource.org/fonts/emine) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource-variable/emine
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource-variable/emine"; // Defaults to wght axis
import "@fontsource-variable/emine/wght.css"; // Specify axis
import "@fontsource-variable/emine/wght-italic.css"; // Specify axis and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal]`
- Subsets: `[cyrillic]`
- Axes: `[wght]`

> Note: `italic` may not be supported by all fonts. To learn more about what axes and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/emine).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Emine Variable";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2026 The Emine Project Authors (https://github.com/StefanPeev/Emine) Copyright 2021 The M+ FONTS Project Authors (https://github.com/coz-m/MPLUS_FONTS); Copyright 2026 Emine Project Authors
[OFL-1.1](https://raw.githubusercontent.com/StefanPeev/Emine/ad853d47ee625c10e004821a0d81e4706cf44a56/documentation/OFL.txt)

## Other Notes
Font version (provided by source): `1.018`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).