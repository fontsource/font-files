# Fontsource Ortica Angular

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/ortica-angular?color=brightgreen)](https://www.npmjs.com/package/@fontsource/ortica-angular) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/ortica-angular)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/ortica-angular)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Ortica Angular” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/ortica-angular) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/ortica-angular
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/ortica-angular"; // Defaults to weight 400
import "@fontsource/ortica-angular/400.css"; // Specify weight
import "@fontsource/ortica-angular/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[700]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/ortica-angular).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Ortica Angular";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

© 2021, Benedetta Bovani & Colllettivo; Copyright © 2023, Collletttivo (https://www.collletttivo.it/ | collletttivo@gmail.com)
[OFL-1.1](https://raw.githubusercontent.com/collletttivo/ortica/27bf44d3ea5057b7abcd09a8922d43d0b37a4f06/LICENSE.txt)

## Other Notes
Font version (provided by source): `2.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).