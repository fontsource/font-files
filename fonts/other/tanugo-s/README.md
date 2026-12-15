# Fontsource Tanugo-S

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/tanugo-s?color=brightgreen)](https://www.npmjs.com/package/@fontsource/tanugo-s) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/tanugo-s)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/tanugo-s)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Tanugo-S” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/tanugo-s) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/tanugo-s
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/tanugo-s"; // Defaults to weight 400
import "@fontsource/tanugo-s/400.css"; // Specify weight
import "@fontsource/tanugo-s/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[200,300,400,700]`
- Styles: `[normal]`
- Subsets: `[japanese]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/tanugo-s).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Tanugo-S";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2020 The Tanugo Project Authors (https://github.com/tanukifont/Tanugo) Copyright 2020 The Yusei Magic Project Authors (https://github.com/tanukifont/YuseiMagic); Copyright (c) 2020, Tanugo Project Authors (https://github.com/tanukifont/Tanugo)
[OFL-1.1](https://raw.githubusercontent.com/tanukifont/Tanugo/5e4d9d7ca537d3f1b38a788a42208a860b7d0775/OFL.txt)

## Other Notes
Font version (provided by source): `1.100`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).