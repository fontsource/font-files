# Fontsource Multa Pecunia

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/multa-pecunia?color=brightgreen)](https://www.npmjs.com/package/@fontsource/multa-pecunia) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/multa-pecunia)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/multa-pecunia)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Multa Pecunia” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/multa-pecunia) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/multa-pecunia
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/multa-pecunia"; // Defaults to weight 400
import "@fontsource/multa-pecunia/400.css"; // Specify weight
import "@fontsource/multa-pecunia/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900,950]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/multa-pecunia).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Multa Pecunia";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Titillium/Titillium Pro: Copyright (c) 2009-2024 Accademia di Belle Arti di Urbino, others and Chialab. All rights reserved.

Titillium Pro Display: Copyright (c) 2024 PagoPA, Alessio D'Ellena. All rights reserved.

Multa Pecunia: Additions and modifications copyright (c) 2024-2025 Michele Casanova.
[OFL-1.1](https://codeberg.org/m-casanova/MultaPecunia/raw/commit/de32d30be1a986ca00a4d0741ddcd19b0faa0fd1/OFL.txt)

## Other Notes
Font version (provided by source): `Version 1.545`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).