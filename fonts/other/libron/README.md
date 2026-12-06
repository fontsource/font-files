# Fontsource Libron

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/libron?color=brightgreen)](https://www.npmjs.com/package/@fontsource/libron) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/libron)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/libron)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Libron” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/libron) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/libron
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/libron"; // Defaults to weight 400
import "@fontsource/libron/400.css"; // Specify weight
import "@fontsource/libron/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,700]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/libron).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Libron";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Newsreader (c) 2020 The Newsreader Project Authors (http://github.com/productiontype/Newsreader)
Readerly (c) 2026 Nico Verbruggen (https://github.com/nicoverbruggen/readerly)
Libron (c) 2026 Nico Verbruggen (https://github.com/nicoverbruggen/libron)
with Reserved Font Name Libron.

Libron is a modified version of Readerly with reduced serifs.
[OFL-1.1](https://raw.githubusercontent.com/nicoverbruggen/libron/840ea9f6e8bcfeb4bf945b8b190cb88df68d6f21/LICENSE)

## Other Notes
Font version (provided by source): `v0.33`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).