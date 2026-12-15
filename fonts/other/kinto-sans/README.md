# Fontsource Kinto Sans

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/kinto-sans?color=brightgreen)](https://www.npmjs.com/package/@fontsource/kinto-sans) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/kinto-sans)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/kinto-sans)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Kinto Sans” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/kinto-sans) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/kinto-sans
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/kinto-sans"; // Defaults to weight 400
import "@fontsource/kinto-sans/400.css"; // Specify weight
import "@fontsource/kinto-sans/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[100,300,400,500,700,900]`
- Styles: `[normal]`
- Subsets: `[japanese]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/kinto-sans).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Kinto Sans";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright © 2019 The Kinto Project Authors at ookami Inc. Copyright © 2014-2019 The Noto Project Authors (github.com/googlei18n/noto-fonts). Noto is a trademark of Google Inc. Copyright © 2014-2019 Adobe Systems Incorporated (http://www.adobe.com/), with Reserved Font Name 'Source'. Source is a trademark of Adobe in the United States and/or other countries.
[OFL-1.1](https://raw.githubusercontent.com/ookamiinc/kinto/6886bb27d5c4de48d66ee87d7a5143220e4b88dd/LICENSE.txt)

## Other Notes
Font version (provided by source): `0.001`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).