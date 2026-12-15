# Fontsource Interop

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/interop?color=brightgreen)](https://www.npmjs.com/package/@fontsource/interop) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/interop)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/interop)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Interop” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/interop) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/interop
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/interop"; // Defaults to weight 400
import "@fontsource/interop/400.css"; // Specify weight
import "@fontsource/interop/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800]`
- Styles: `[normal]`
- Subsets: `[korean]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/interop).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Interop";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright © 2021 Jang Haemin Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter) Noto Sans KR: Google Inc.; Copyright (c) 2019-2024 Jang Haemin (jhaemin.com)
[OFL-1.1](https://raw.githubusercontent.com/jhaemin/Interop/0e74707e9a4a1fc3378a9829addcb215bccb5fe4/LICENSE)

## Other Notes
Font version (provided by source): `1.008`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).