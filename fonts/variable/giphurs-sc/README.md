# Fontsource Giphurs SC

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource-variable/giphurs-sc?color=brightgreen)](https://www.npmjs.com/package/@fontsource-variable/giphurs-sc) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource-variable/giphurs-sc)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource-variable/giphurs-sc)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Giphurs SC” variable font. Please visit the main [Fontsource website](https://fontsource.org/fonts/giphurs-sc) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource-variable/giphurs-sc
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource-variable/giphurs-sc"; // Defaults to wght axis
import "@fontsource-variable/giphurs-sc/wght.css"; // Specify axis
import "@fontsource-variable/giphurs-sc/wght-italic.css"; // Specify axis and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900,1000]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`
- Axes: `[wght]`

> Note: `italic` may not be supported by all fonts. To learn more about what axes and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/giphurs-sc).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Giphurs SC Variable";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Fraktur glyphs U+210C, U+2111, U+211C, U+2128 and U+212D from Noto Sans Math. Copyright 2022 The Noto Project Authors (https://github.com/notofonts/math); Copyright 2026 The Giphurs Project Authors (https://github.com/Corne2Plum3/Giphurs)
[OFL-1.1](https://raw.githubusercontent.com/Corne2Plum3/Giphurs/5b5e517c76e9cb80b1a9b389031eac2c4d032ded/OFL.txt)

## Other Notes
Font version (provided by source): `3.110`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).