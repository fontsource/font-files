# Fontsource Karumbi

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/karumbi?color=brightgreen)](https://www.npmjs.com/package/@fontsource/karumbi) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/karumbi)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/karumbi)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Karumbi” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/karumbi) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/karumbi
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/karumbi"; // Defaults to weight 400
import "@fontsource/karumbi/400.css"; // Specify weight
import "@fontsource/karumbi/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400]`
- Styles: `[normal]`
- Subsets: `[malayalam]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/karumbi).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Karumbi";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Digitized data copyright (c) 2005-2016 Kevin & Siji
                         (c) 2016 Santhosh Thottingal
                         (c) 2015-2016 Swathanthra Malayalam Computing(http://smc.org.in)
[OFL-1.1](https://raw.githubusercontent.com/smc/Karumbi/3fd416e6aa0f55a1db00d2c973f04943a398e67f/LICENSE.txt)

## Other Notes
Font version (provided by source): `1.0`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).