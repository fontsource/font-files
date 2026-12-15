# Fontsource Pennstander Math

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/pennstander-math?color=brightgreen)](https://www.npmjs.com/package/@fontsource/pennstander-math) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/pennstander-math)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/pennstander-math)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Pennstander Math” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/pennstander-math) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/pennstander-math
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/pennstander-math"; // Defaults to weight 400
import "@fontsource/pennstander-math/400.css"; // Specify weight
import "@fontsource/pennstander-math/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal]`
- Subsets: `[math]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/pennstander-math).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Pennstander Math";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2020 The Grandstander Project Authors (https://github.com/Etcetera-Type-Co/Grandstander) Copyright 2024 Julius Ross
[OFL-1.1](https://raw.githubusercontent.com/juliusross1/Pennstander/b4b5da8bd76e76cd640092f11f9e8564aba609e2/OFL.txt)

## Other Notes
Font version (provided by source): `0.001`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).