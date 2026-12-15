# Fontsource Nafile

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource-variable/nafile?color=brightgreen)](https://www.npmjs.com/package/@fontsource-variable/nafile) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource-variable/nafile)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource-variable/nafile)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Nafile” variable font. Please visit the main [Fontsource website](https://fontsource.org/fonts/nafile) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource-variable/nafile
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource-variable/nafile"; // Defaults to wght axis
import "@fontsource-variable/nafile/wght.css"; // Specify axis
import "@fontsource-variable/nafile/wght-italic.css"; // Specify axis and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal]`
- Subsets: `[latin]`
- Axes: `[wght,wdth]`

> Note: `italic` may not be supported by all fonts. To learn more about what axes and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/nafile).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Nafile Variable";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2024 The Nafile Project Authors (https://github.com/ertekinno/nafile)
[OFL-1.1](https://raw.githubusercontent.com/ertekinno/nafile/991a35d44a0e5b8e4ffeb08b8e8f1a8c0905064c/OFL.txt)

## Other Notes
Font version (provided by source): `1.100`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).