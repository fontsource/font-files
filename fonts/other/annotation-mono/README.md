# Fontsource Annotation Mono

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/annotation-mono?color=brightgreen)](https://www.npmjs.com/package/@fontsource/annotation-mono) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/annotation-mono)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/annotation-mono)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Annotation Mono” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/annotation-mono) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/annotation-mono
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/annotation-mono"; // Defaults to weight 400
import "@fontsource/annotation-mono/400.css"; // Specify weight
import "@fontsource/annotation-mono/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900,1000]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/annotation-mono).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Annotation Mono";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright (c) 2025, Qwerasd (Qwerasd.org); copyright (c) 2025, Qwerasd
[OFL-1.1](https://raw.githubusercontent.com/qwerasd205/AnnotationMono/0493d5c9bdf5bc65d0369b6b515998504d0f77cc/LICENSE)

## Other Notes
Font version (provided by source): `0.004`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).