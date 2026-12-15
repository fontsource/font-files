# Fontsource Remedy Sans UI

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/remedy-sans-ui?color=brightgreen)](https://www.npmjs.com/package/@fontsource/remedy-sans-ui) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/remedy-sans-ui)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/remedy-sans-ui)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Remedy Sans UI” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/remedy-sans-ui) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/remedy-sans-ui
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/remedy-sans-ui"; // Defaults to weight 400
import "@fontsource/remedy-sans-ui/400.css"; // Specify weight
import "@fontsource/remedy-sans-ui/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[300,350,400,600,700]`
- Styles: `[normal]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/remedy-sans-ui).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Remedy Sans UI";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2026 Ahmi Darrow; Copyright (c) 2026 Ahmi Darrow
[OFL-1.1](https://raw.githubusercontent.com/AhmiDarrow/RemedySansUI/50d038e63fb8863ae92c41a521669339fb82896a/LICENSE)

## Other Notes
Font version (provided by source): `1.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).