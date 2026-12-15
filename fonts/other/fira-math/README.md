# Fontsource Fira Math

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/fira-math?color=brightgreen)](https://www.npmjs.com/package/@fontsource/fira-math) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/fira-math)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/fira-math)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Fira Math” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/fira-math) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/fira-math
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/fira-math"; // Defaults to weight 400
import "@fontsource/fira-math/400.css"; // Specify weight
import "@fontsource/fira-math/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal]`
- Subsets: `[math]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/fira-math).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Fira Math";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright (C) 2018--2020 by Xiangdong Zeng <xdzeng96@gmail.com>; Digitized data copyright 2012-2018 for FiraGO: Carrois Corporate GbR and HERE Europe B.V. All rights reserved. ; Digitized data copyright 2012-2018 for Fira Sans up to version 4.3: The Mozilla Foundation, Telefonica S.A., Carrois Corporate GbR and bBox Type GmbH.; Copyright (C) 2018–2020 Xiangdong Zeng
[OFL-1.1](https://raw.githubusercontent.com/firamath/firamath/9c566d5afa8380b83c5321d136b161d9deeef0d4/LICENSE)

## Other Notes
Font version (provided by source): `0.3.4`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).