# Fontsource Pass A38

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/pass-a38?color=brightgreen)](https://www.npmjs.com/package/@fontsource/pass-a38) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/pass-a38)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/pass-a38)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Pass A38” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/pass-a38) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/pass-a38
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/pass-a38"; // Defaults to weight 400
import "@fontsource/pass-a38/400.css"; // Specify weight
import "@fontsource/pass-a38/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/pass-a38).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Pass A38";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

"Titillium" font (Open Font License):
- Copyright (c) 2009-2011 Accademia di Belle Arti di Urbino and students of MA course of Visual design. Some rights reserved
Icons from UI Kit Italia v. 3.5.0 (Creative Commons Attribution 4.0 International):
- Copyright (c) 2018-2019 Team per la Trasformazione Digitale - Presidenza del Consiglio dei Ministri
- Copyright (c) 2019-2024 Dipartimento per la trasformazione digitale - Presidenza del Consiglio dei Ministri
"Pass A38" font (Open Font License):
- Additions and modifications copyright (c) 2023-2025 Michele Casanova
[OFL-1.1 AND CC-BY-4.0](https://codeberg.org/m-casanova/PassA38/src/commit/52e8698cd1cfd5a85f5b25008cb168f1fb22ffce/AUTHORS.md)

## Other Notes
Font version (provided by source): `3.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).
The text is licensed under OFL-1.1 and the adapted UI Kit Italia icons under CC BY 4.0. Keep the attribution and modification notices from [LICENSE](./LICENSE) with redistributed font files.
