# Fontsource Planetaire Mono Text

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource/planetaire-mono-text?color=brightgreen)](https://www.npmjs.com/package/@fontsource/planetaire-mono-text) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource/planetaire-mono-text)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource/planetaire-mono-text)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Planetaire Mono Text” font. Please visit the main [Fontsource website](https://fontsource.org/fonts/planetaire-mono-text) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource/planetaire-mono-text
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource/planetaire-mono-text"; // Defaults to weight 400
import "@fontsource/planetaire-mono-text/400.css"; // Specify weight
import "@fontsource/planetaire-mono-text/400-italic.css"; // Specify weight and style
```

Supported variables:
- Weights: `[400,500,600,700,800]`
- Styles: `[normal,italic]`
- Subsets: `[latin]`

> Note: `italic` may not be supported by all fonts. To learn more about what weights and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/planetaire-mono-text).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Planetaire Mono Text";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2026 Joshua Levy (https://github.com/jlevy/planetaire). Portions copyright 2012 The B612 Project Authors (https://github.com/polarsys/b612). Portions copyright 2018 Source Foundry Authors / 2003 Bitstream, Inc. (https://github.com/source-foundry/Hack). Portions copyright 2014 Ryan L McIntyre (https://github.com/ryanoasis/nerd-fonts).
[OFL-1.1](https://raw.githubusercontent.com/jlevy/planetaire/28589deb5e7df5c5f77ed23d83b784a85ef8484b/LICENSE)

## Other Notes
Font version (provided by source): `v0.2.0`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).
## Edition

This package contains **Planetaire Mono Text** from the [v0.2.0 release](https://github.com/jlevy/planetaire/releases/tag/v0.2.0), not the icon-bearing Extended edition. Use `font-family: "Planetaire Mono Text", monospace`. The `LICENSE` includes the upstream component notices.
