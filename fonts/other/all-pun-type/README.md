# Fontsource AllPunType

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/all-pun-type?color=brightgreen)](https://www.npmjs.com/package/@fontsource/all-pun-type) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/all-pun-type)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/all-pun-type)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “AllPunType” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/all-pun-type) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/all-pun-type
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/all-pun-type"; // Defaults to weight 400
import "@fontsource/all-pun-type/400.css"; // Specify weight
import "@fontsource/all-pun-type/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[280,300,400,600,700,900]`
- Styles: `[normal]`
- Subsets: `[chinese-traditional]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/all-pun-type).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "AllPunType";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2014-2019 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. Source is a trademark of Adobe in the United States and/or other countries. AllPunType by justfont, based on GenRyuMin by But Ko (https://github.com/ButTaiwan/genryu-font), derived from Adobe and Google’s Source Han Serif / Noto Serif CJK.; Copyright 2018 The Noto Project Authors (github.com/googlei18n/noto-fonts)
[OFL-1.1](https://raw.githubusercontent.com/justfont/AllPunType/d7f90ba843e6d6c0fce871fff65c96400b288187/LICENSE.txt)

## Other Notes
Font version (provided by source): `1.0`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).