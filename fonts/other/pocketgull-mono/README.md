# Fontsource PocketGull Mono

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/pocketgull-mono?color=brightgreen)](https://www.npmjs.com/package/@fontsource/pocketgull-mono) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/pocketgull-mono)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/pocketgull-mono)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “PocketGull Mono” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/pocketgull-mono) to view more details on this package.

**Italic fallback:** This package serves the upright 700 face for 700 italic because upstream does not supply that italic. It is a byte-for-byte copy, not a slanted design.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/pocketgull-mono
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/pocketgull-mono"; // Defaults to weight 400
import "@fontsource/pocketgull-mono/400.css"; // Specify weight
import "@fontsource/pocketgull-mono/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,700]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/pocketgull-mono).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "PocketGull Mono";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2026 The PocketGull Project Authors (https://github.com/pocketgull-app/pocketgull-font)
[OFL-1.1](https://raw.githubusercontent.com/pocketgull-app/pocketgull-font/6ecf410fb1823ee682f8374a6313434283861e9c/OFL.txt)

## Other Notes
Font version (provided by source): `v4.0.0`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).