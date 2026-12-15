# Fontsource Oare Sans

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/oare-sans?color=brightgreen)](https://www.npmjs.com/package/@fontsource/oare-sans) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/oare-sans)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/oare-sans)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Oare Sans” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/oare-sans) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/oare-sans
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/oare-sans"; // Defaults to weight 400
import "@fontsource/oare-sans/400.css"; // Specify weight
import "@fontsource/oare-sans/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/oare-sans).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Oare Sans";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright (c) 2026 Eana Hufwe, 1A23 Studio (https://1A23.studio); Copyright 2026 The Oare Sans Project Authors (https://github.com/blueset/oare-sans)
[OFL-1.1](https://raw.githubusercontent.com/blueset/oare-sans/3a7909a58cf588eb97dcf174df4724b62a2599ea/OFL.txt)

## Other Notes
Font version (provided by source): `1.001`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).