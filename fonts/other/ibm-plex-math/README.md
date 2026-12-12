# Fontsource IBM Plex Math

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/ibm-plex-math?color=brightgreen)](https://www.npmjs.com/package/@fontsource/ibm-plex-math) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/ibm-plex-math)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/ibm-plex-math)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “IBM Plex Math” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/ibm-plex-math) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/ibm-plex-math
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/ibm-plex-math"; // Defaults to weight 400
import "@fontsource/ibm-plex-math/400.css"; // Specify weight
import "@fontsource/ibm-plex-math/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal]`
- Subsets: `[math]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/ibm-plex-math).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "IBM Plex Math";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

IBM Corp.
[OFL-1.1](https://raw.githubusercontent.com/IBM/plex/1da12f02587b630c07e92692d21492d722f53614/packages/plex-math/LICENSE.txt)

## Other Notes
Font version (provided by source): `1.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).