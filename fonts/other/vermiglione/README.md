# Fontsource Vermiglione

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/vermiglione?color=brightgreen)](https://www.npmjs.com/package/@fontsource/vermiglione) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/vermiglione)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/vermiglione)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Vermiglione” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/vermiglione) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/vermiglione
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/vermiglione"; // Defaults to weight 400
import "@fontsource/vermiglione/400.css"; // Specify weight
import "@fontsource/vermiglione/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,450,500,600,700]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/vermiglione).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Vermiglione";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright (c) 2010, Sebastian Kosch (sebastian@aldusleaf.org),
with Reserved Font Name Crimson.
Additions and modifications copyright (c) 2015--23, Michael Sharpe (msharpe@ucsd.edu)
Additions and modifications copyright (c) 2023, Michele Casanova

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is available with a FAQ at: http://scripts.sil.org/OFL
[OFL-1.1](https://codeberg.org/m-casanova/Vermiglione/raw/commit/bb5afe78c0c0b67db1273a92db4a7f60fe9d85e3/OFL.txt)

## Other Notes
Font version (provided by source): `Version 1.507`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).