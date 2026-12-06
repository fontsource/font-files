# Fontsource BackOut

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/backout?color=brightgreen)](https://www.npmjs.com/package/@fontsource/backout) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/backout)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/backout)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “BackOut” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/backout) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/backout
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/backout"; // Defaults to weight 400
import "@fontsource/backout/400.css"; // Specify weight
import "@fontsource/backout/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[500]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/backout).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "BackOut";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Created by Frank ADEBIAYE with FontForge 2.0 (http://fontforge.sf.net). Edited by Ariel Martín Pérez.
[OFL-1.1](https://gitlab.com/velvetyne/backout/-/blob/4f894ca0bf7d46e12a1e818d24a1234660e5848b/LICENSE.txt)

## Other Notes
Font version (provided by source): `Version 2.001;Glyphs 3.1.1 (3139)`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).