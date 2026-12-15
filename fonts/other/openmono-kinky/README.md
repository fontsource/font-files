# Fontsource OpenMono Kinky

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/openmono-kinky?color=brightgreen)](https://www.npmjs.com/package/@fontsource/openmono-kinky) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/openmono-kinky)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/openmono-kinky)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “OpenMono Kinky” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/openmono-kinky) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/openmono-kinky
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/openmono-kinky"; // Defaults to weight 400
import "@fontsource/openmono-kinky/400.css"; // Specify weight
import "@fontsource/openmono-kinky/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800,900]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/openmono-kinky).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "OpenMono Kinky";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright (c) 2015-2026, Renzhi Li (aka. Belleve Invis, belleve@typeof.net); Copyright (c) 2025, Ahmed Hatem (https://github.com/ahatem).; Copyright (c) 2026, Anomaly.; Copyright 2015-2026, Renzhi Li (aka. Belleve Invis, belleve@typeof.net). Copyright 2025, Ahmed Hatem (https://github.com/ahatem). Copyright 2026, Anomaly.
[OFL-1.1](https://raw.githubusercontent.com/anomalyco/openmono/fc80ae333f947c83fb524d782c55c9726b004726/OFL.txt)

## Other Notes
Font version (provided by source): `1.002`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).