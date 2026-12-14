# Fontsource Barzel

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/barzel?color=brightgreen)](https://www.npmjs.com/package/@fontsource/barzel) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/barzel)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/barzel)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Barzel” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/barzel) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/barzel
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/barzel"; // Defaults to weight 400
import "@fontsource/barzel/400.css"; // Specify weight
import "@fontsource/barzel/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal]`
- Subsets: `[hebrew]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/barzel).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Barzel";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2013 The Barzel Project Authors (https://github.com/myranistudio-byte/barzel) Latin glyphs: Copyright 2018 The Goldman Project Authors (https://github.com/magictype/goldman)
[OFL-1.1](https://raw.githubusercontent.com/myranistudio-byte/barzel/027c5e0ac0499bdd6f46a18f21866f20e5aac163/OFL.txt)

## Other Notes
Font version (provided by source): `2.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).