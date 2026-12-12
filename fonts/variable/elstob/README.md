# Fontsource Elstob

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource-variable/elstob?color=brightgreen)](https://www.npmjs.com/package/@fontsource-variable/elstob) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource-variable/elstob)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource-variable/elstob)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Elstob” variable font. Please visit the main [Fontsource website](https://fontsource.org/fonts/elstob) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource-variable/elstob
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource-variable/elstob"; // Defaults to wght axis
import "@fontsource-variable/elstob/wght.css"; // Specify axis
import "@fontsource-variable/elstob/wght-italic.css"; // Specify axis and style
```

Supported variables:
- Weights: `[200,300,400,500,600,700,800]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`
- Axes: `[wght,opsz,GRAD,slnt,SPAC]`

> Note: `italic` may not be supported by all fonts. To learn more about what axes and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/elstob).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Elstob Variable";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Peter S. Baker
[OFL-1.1](https://raw.githubusercontent.com/psb1558/Elstob-font/9958a72321e3f474b5d2da4924574937f64cb696/OFL.txt)

## Other Notes
Font version (provided by source): `3.003`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).