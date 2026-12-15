# Fontsource Estrada

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource-variable/estrada?color=brightgreen)](https://www.npmjs.com/package/@fontsource-variable/estrada) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource-variable/estrada)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource-variable/estrada)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Estrada” variable font. Please visit the main [Fontsource website](https://fontsource.org/fonts/estrada) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource-variable/estrada
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource-variable/estrada"; // Defaults to wght axis
import "@fontsource-variable/estrada/wght.css"; // Specify axis
import "@fontsource-variable/estrada/wght-italic.css"; // Specify axis and style
```

Supported variables:
- Weights: `[300,400,500,600,700]`
- Styles: `[normal]`
- Subsets: `[latin]`
- Axes: `[wght,CRSB,wdth]`

> Note: `italic` may not be supported by all fonts. To learn more about what axes and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/estrada).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Estrada Variable";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

The Estrada Project Authors (https://estradafont.com)
[OFL-1.1](https://raw.githubusercontent.com/finniansturdy/estrada/06288d5946781578199276e2dba6ba28e8d19507/OFL.txt)

## Other Notes
Font version (provided by source): `1.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).