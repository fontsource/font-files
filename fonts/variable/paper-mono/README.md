# Fontsource Paper Mono

[![npm (scoped)](https://img.shields.io/npm/v/@fontsource-variable/paper-mono?color=brightgreen)](https://www.npmjs.com/package/@fontsource-variable/paper-mono) [![Generic badge](https://img.shields.io/badge/fontsource-passing-brightgreen)](https://github.com/fontsource/fontsource) [![Monthly downloads](https://badgen.net/npm/dm/@fontsource-variable/paper-mono)](https://github.com/fontsource/fontsource) [![Total downloads](https://badgen.net/npm/dt/@fontsource-variable/paper-mono)](https://github.com/fontsource/fontsource)

The CSS and web font files to easily self-host the “Paper Mono” variable font. Please visit the main [Fontsource website](https://fontsource.org/fonts/paper-mono) to view more details on this package.

## Quick Installation

Fontsource offers multiple methods to import the CSS, including using a bundler like Vite or using SASS. You can find full documentation [here](https://fontsource.org/docs/getting-started/introduction).

```javascript
npm install @fontsource-variable/paper-mono
```

Within your app entry file or site component, import it in.

```javascript
import "@fontsource-variable/paper-mono"; // Defaults to wght axis
import "@fontsource-variable/paper-mono/wght.css"; // Specify axis
import "@fontsource-variable/paper-mono/wght-italic.css"; // Specify axis and style
```

Supported variables:
- Weights: `[100,200,300,400,500,600,700,800]`
- Styles: `[normal]`
- Subsets: `[latin]`
- Axes: `[wght]`

> Note: `italic` may not be supported by all fonts. To learn more about what axes and styles are supported, please visit the [Fontsource website](https://fontsource.org/fonts/paper-mono).

Finally, you can reference the font name in a CSS stylesheet, CSS Module, or CSS-in-JS.

```css
body {
  font-family: "Paper Mono Variable";
}
```

## Licensing
Always make sure to read the license for each font you use. Most of the fonts in the collection use the SIL Open Font License, v1.1. Some fonts use the Apache 2 license. The Ubuntu fonts use the Ubuntu Font License v1.0.

Copyright 2025 The Paper-Mono.Git Project Authors (https://github.com/paper-design/paper-mono.git); Copyright (c) 2025 Lost Coast Labs, Inc. (Paper Design); based on Geist Mono, Copyright (c) 2023 Vercel, in collaboration with basement.studio
[OFL-1.1](https://raw.githubusercontent.com/paper-design/paper-mono/e6eaeceaef02e77e3db997711e07a16378de2bd7/OFL.txt)

## Other Notes
Font version (provided by source): `1.000`.

If you have any suggestions or ideas to improve the performance of font loading or expand the existing library, feel free to star and contribute to this repository. You can share your suggestions or ideas by creating an [issue](https://github.com/fontsource/fontsource/issues).