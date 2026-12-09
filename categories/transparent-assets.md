# 🧩 Transparent PNG & Assets (透明底素材与贴纸图标)

> True alpha-channel transparent PNG stickers, glassmorphism UI icons, and compositing-ready cutouts generated natively without checkerboard artifacts.
> 原生真 Alpha 透明通道 PNG 贴纸、磨砂玻璃 UI 图标与免抠合成素材，告别伪棋盘格。

[← Back to Main Gallery](../README.md) · [简体中文主页](../README_zh.md) · [JSON Feed](../data/prompts.json) · [magiccodelab/awesome-nano-banana-3-prompts](https://github.com/magiccodelab/awesome-nano-banana-3-prompts)

Total verified prompts in this category: **2**

---

<a id="prompt-001-transparent-3d-clay-sticker-sheet"></a>
### 001. 3x3 Die-Cut 3D Clay Developer Mascot Sticker Sheet (True Alpha PNG)

Generates a 3x3 grid of 9 consistent 3D matte clay Shiba Inu developer mascot stickers with die-cut white borders, crisp English captions, and true RGBA alpha transparency.

**Category**: 🧩 Transparent PNG & Assets · **Ratio**: `3:4` · **Output**: ✅ True Alpha PNG (srgba) · **Native**: `1752x2336` (Preview `1050x1400` · `1884.4 KB`) · **Tags**: `transparent-png` `sticker-sheet` `3d-clay` `developer-mascot` `character-consistency` `nano-banana-3`

<p align="center">
  <img src="../assets/showcase/transparent-3d-clay-sticker-sheet.png" alt="3x3 transparent PNG sticker sheet of 3D matte clay Shiba Inu developer mascot with SHIP IT, LGTM, COFFEE, BUG?!, DEPLOY, ON CALL, MERGED, BRB, FIXED captions" width="720" />
</p>

**Copy Verified Prompt**

```text
A 3x3 grid die-cut sticker sheet of nine adorable 3D matte clay developer mascot stickers featuring the same round-headed Shiba Inu wearing oversized tortoiseshell glasses and a sage-green hoodie, isolated on a completely transparent background with true alpha transparency, no solid backdrop, no checkerboard pattern, no white rectangle background. Each sticker has a crisp thick white die-cut outline and a neat bold rounded English caption below: "SHIP IT", "LGTM", "COFFEE", "BUG?!", "DEPLOY", "ON CALL", "MERGED", "BRB", "FIXED". Pixar-inspired tactile clay shader, soft studio rim lighting, clean isolated alpha edges, consistent character proportions across all 9 stickers, ultra sharp typography.
```

<details>
<summary>Expand customizable template, variables, Chinese translation & verification notes</summary>

**Customizable Variables**

| Placeholder | Default Value | Description |
|---|---|---|
| `{{MASCOT_CHARACTER}}` | `round-headed Shiba Inu wearing oversized tortoiseshell glasses and a sage-green hoodie` | Consistent mascot appearance and outfit across all 9 stickers. |
| `{{CAPTIONS_LIST}}` | `"SHIP IT", "LGTM", "COFFEE", "BUG?!", "DEPLOY", "ON CALL", "MERGED", "BRB", "FIXED"` | Nine short captions rendered beneath each die-cut sticker. |
| `{{MATERIAL_STYLE}}` | `Pixar-inspired tactile clay shader, soft studio rim lighting` | 3D surface shader and lighting aesthetic. |

**Parameterized Template**

```text
A 3x3 grid die-cut sticker sheet of nine adorable 3D matte clay developer mascot stickers featuring the same {{MASCOT_CHARACTER}}, isolated on a completely transparent background with true alpha transparency, no solid backdrop, no checkerboard pattern, no white rectangle background. Each sticker has a crisp thick white die-cut outline and a neat bold rounded English caption below: {{CAPTIONS_LIST}}. {{MATERIAL_STYLE}}, clean isolated alpha edges, consistent character proportions across all 9 stickers, ultra sharp typography.
```

**Chinese Prompt Reference**

```text
3x3 网格模切贴纸套图，包含九枚可爱的 3D 哑光黏土风程序员吉祥物贴纸，主角统一为戴着超大玳瑁框眼镜、身穿鼠尾草绿连帽卫衣的圆脸柴犬，整体置于完全透明的真 Alpha 通道背景上，无纯色底色、无假棋盘格、无白色矩形底框。每枚贴纸边缘带有干净利落的加粗白色模切描边，底部配有圆润粗体英文标签："SHIP IT"、"LGTM"、"COFFEE"、"BUG?!"、"DEPLOY"、"ON CALL"、"MERGED"、"BRB"、"FIXED"。皮克斯级细腻黏土材质与柔和棚拍轮廓光，边缘抠图干净，9 格角色比例高度一致，文字锐利零错字。
```

**Verification Notes**: Verified on Gemini Web with native srgba alpha output (mean alpha ~0.55). Always download the full-resolution asset instead of taking a browser screenshot so the alpha channel stays intact.

</details>

---

<a id="prompt-002-transparent-frosted-glass-3d-icons"></a>
### 002. 2x2 Spatial Frosted Glass 3D SaaS UI Icons (True Alpha PNG)

Creates a 2x2 set of four Apple VisionOS-inspired 3D frosted glassmorphism SaaS UI icons floating on a genuine alpha-transparent background ready for direct UI compositing.

**Category**: 🧩 Transparent PNG & Assets · **Ratio**: `1:1` · **Output**: ✅ True Alpha PNG (srgba) · **Native**: `2048x2048` (Preview `1400x1400` · `1442 KB`) · **Tags**: `transparent-png` `glassmorphism` `3d-icons` `saas-ui` `spatial-design` `nano-banana-3`

<p align="center">
  <img src="../assets/showcase/transparent-frosted-glass-3d-icons.png" alt="2x2 set of four transparent PNG 3D frosted glass UI icons: cloud sync, shield lock, lightning squircle, and violet AI sparkle" width="720" />
</p>

**Copy Verified Prompt**

```text
A clean 2x2 grid set of four 3D frosted glass UI app icons floating with even spacing, isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard. Top-left: translucent cobalt blue cloud sync icon with cyan core. Top-right: frosted emerald shield lock icon with silver metallic ring. Bottom-left: amber-orange lightning bolt icon inside a rounded glass squircle. Bottom-right: violet four-point sparkle magic star icon with soft luminous core. Spatial glassmorphism material, smooth specular highlights, clean crisp edges for UI compositing.
```

<details>
<summary>Expand customizable template, variables, Chinese translation & verification notes</summary>

**Customizable Variables**

| Placeholder | Default Value | Description |
|---|---|---|
| `{{ICON_TOP_LEFT}}` | `translucent cobalt blue cloud sync icon with glowing cyan core` | Icon placed in the top-left quadrant. |
| `{{ICON_TOP_RIGHT}}` | `frosted emerald shield lock icon with silver metallic ring` | Icon placed in the top-right quadrant. |
| `{{ICON_BOTTOM_LEFT}}` | `amber-orange lightning bolt icon inside a rounded glass squircle` | Icon placed in the bottom-left quadrant. |
| `{{ICON_BOTTOM_RIGHT}}` | `violet four-point sparkle magic star icon with soft luminous core` | Icon placed in the bottom-right quadrant. |

**Parameterized Template**

```text
A clean 2x2 grid set of four 3D frosted glass UI app icons floating with even spacing, isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard. Top-left: {{ICON_TOP_LEFT}}. Top-right: {{ICON_TOP_RIGHT}}. Bottom-left: {{ICON_BOTTOM_LEFT}}. Bottom-right: {{ICON_BOTTOM_RIGHT}}. Spatial glassmorphism material, smooth specular highlights, clean crisp edges for UI compositing.
```

**Chinese Prompt Reference**

```text
干净整齐的 2x2 网格四枚 3D 磨砂玻璃 UI 应用图标套装，间距均匀悬浮于完全透明的 Alpha 背景之上，无纯色背景、无棋盘格底纹。左上角：带发光青色内核的半透明钴蓝云同步图标；右上角：带拉丝银金属环的磨砂翡翠绿盾牌安全锁图标；左下角：包裹在圆角超椭圆玻璃块中的琥珀橙闪电加速图标；右下角：带柔和发光核心的紫罗兰四角星芒 AI 魔法图标。空间玻璃拟态材质，高光折射通透，边缘干净利落，可直接用于界面合成。
```

**Verification Notes**: Avoid over-stacking negative phrasing or brand names in transparent prompts; concise 'isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard' consistently yields clean srgba PNGs (mean alpha 0.19 at 2048x2048).

</details>
