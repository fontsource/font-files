# Source Han Sans VF

Install `@fontsource-variable/source-han-sans-vf` and import `@fontsource-variable/source-han-sans-vf/wght.css`. Use `font-family: "Source Han Sans VF Variable"` with `font-weight` from 250 through 900. The Japanese-default WOFF2 includes the full upstream pan-CJK coverage.

[Adobe release](https://github.com/adobe-fonts/source-han-sans/releases/tag/2.005R) · [License](./LICENSE)

# Verify Adobe’s single-font variable web release

From the repository root, run the following with Python, fontTools and Brotli installed. This checks the released assets rather than inferring collection support from the `.ttf.woff2` filename.

```python
from fontTools.ttLib import TTFont
from pathlib import Path
from hashlib import sha256

desktop = Path("sources/source-han-sans-vf/files/SourceHanSans-VF.ttf")
web = Path("fonts/variable/source-han-sans-vf/files/source-han-sans-vf-japanese-wght-normal.woff2")
assert sha256(desktop.read_bytes()).hexdigest() == "23b20a0139e03981496b6e66bcb14263a517fd94624918289b8b988789a34a01"
assert sha256(web.read_bytes()).hexdigest() == "4a5c1b4f583e2c060ae9be79912eee48ee07fa74c899341ba6cf78926d7ec10b"
assert web.read_bytes()[:8] == b"wOF2\x00\x01\x00\x00"  # sfnt, not ttcf
a, b = TTFont(desktop), TTFont(web)
assert a.getBestCmap() == b.getBestCmap() and len(b.getBestCmap()) == 44853
assert a.getTableData("gvar") == b.getTableData("gvar")
for font in (a, b):
    assert [(x.axisTag, x.minValue, x.defaultValue, x.maxValue) for x in font["fvar"].axes] == [("wght", 250, 250, 900)]
```
