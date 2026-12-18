# Material Symbols 2.989

The [Google Fonts download manifest](https://fonts.google.com/download/list?family=Material%20Symbols) supplies the [original five-axis TTF (v118)](https://fonts.gstatic.com/s/materialsymbols/v118/d6lTkb-sS9m3-i1LgQNcsFOOuLQXpmVbPS7ihsk.ttf) and Apache 2.0 license. The separate Outlined, Rounded and Sharp fonts do not have the ROND axis.

To refresh `icons.codepoints`, enumerate the font’s GSUB ligature names and shape each at the default coordinates. Map the resulting glyph to its Unicode codepoint. Where several codepoints share a glyph, prefer the matching entry from [Google’s Outlined mapping](https://github.com/google/material-design-icons/tree/10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7/variablefont) if it maps to that glyph, otherwise use the lowest codepoint. Verify each name and codepoint shape to the same glyph at all seven weights.
