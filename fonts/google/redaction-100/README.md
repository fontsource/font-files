# Fontsource Redaction 100

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/redaction-100?color=brightgreen)](https://www.npmjs.com/package/@fontsource/redaction-100) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/redaction-100)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/redaction-100)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Redaction 100” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/redaction-100) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/redaction-100
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/redaction-100"; // Defaults to weight 400
import "@fontsource/redaction-100/400.css"; // Specify weight
import "@fontsource/redaction-100/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,700]`
- Styles: `[italic,normal]`
- Subsets: `[latin,latin-ext]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/redaction-100).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Redaction 100";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2019 The Redaction Project Authors (https://github.com/jeremymickel/Redaction) Redaction100-Italic.ttf: Copyright 2019 The Redaction Project Authors (https://github.com/jeremymickel/Redaction) Redaction100-Bold.ttf: Copyright 2019 The Redaction Project Authors (https://github.com/jeremymickel/Redaction)
[OFL-1.1](https://openfontlicense.org)

## Other Notes
Font version (provided by source): `v1`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).