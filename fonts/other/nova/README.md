# Fontsource Nova

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/nova?color=brightgreen)](https://www.npmjs.com/package/@fontsource/nova) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/nova)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/nova)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Nova” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/nova) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/nova
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/nova"; // Defaults to weight 400
import "@fontsource/nova/400.css"; // Specify weight
import "@fontsource/nova/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/nova).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Nova";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2015-2023, Renzhi Li (aka. Belleve Invis, belleve@typeof.net).; Copyright (c) 2015-2023, Renzhi Li (aka. Belleve Invis, belleve@typeof.net)
[OFL-1.1](https://raw.githubusercontent.com/icarusgk/nova-font/aefc552aef41b9b2a98513bc33011a8b9880dc51/LICENSE.md)

## Other Notes
Font version (provided by source): `24.1.4`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).