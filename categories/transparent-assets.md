# 🧩 透明底素材与贴纸图标（Transparent PNG & Assets）

> 原生真 Alpha 透明通道 PNG 贴纸、磨砂玻璃 UI 图标与免抠合成素材，告别伪棋盘格。
> True alpha-channel transparent PNG stickers, glassmorphism UI icons, and compositing-ready cutouts generated natively without checkerboard artifacts.

[← 返回简体中文主页](../README.md) · [English](../README_en.md) · [**🌐 在线体验画廊**](https://www.zisuda.com/tools/nano-banana-3-prompts) · [JSON 数据源](../data/prompts.json) · [magiccodelab/awesome-nano-banana-3-prompts](https://github.com/magiccodelab/awesome-nano-banana-3-prompts)

本分类当前共收录实测提示词：**2** 条

---

<a id="prompt-001-transparent-3d-clay-sticker-sheet"></a>
### 001. 3x3 程序员柴犬 3D 黏土模切贴纸套组（真透明 PNG）

一次直出 9 格形象一致的 3D 哑光黏土柴犬程序员表情贴纸，自带白色模切描边、清晰英文热词标签与原生 RGBA 真透明通道。

**分类**：🧩 透明底素材与贴纸图标 · **画幅**：`3:4` · **格式**：✅ 原生真透明 PNG (srgba) · **原图尺寸**：`1752x2336`（展示版 `1050x1400` · `1884.4 KB`） · **标签**：`透明PNG` `贴纸素材` `3D黏土风` `程序员IP` `角色一致性`

<p align="center">
  <img src="../assets/showcase/transparent-3d-clay-sticker-sheet.png" alt="Nano Banana 3 实测生成的 3x3 程序员柴犬 3D 黏土贴纸透明 PNG 套组效果图" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
A 3x3 grid die-cut sticker sheet of nine adorable 3D matte clay developer mascot stickers featuring the same round-headed Shiba Inu wearing oversized tortoiseshell glasses and a sage-green hoodie, isolated on a completely transparent background with true alpha transparency, no solid backdrop, no checkerboard pattern, no white rectangle background. Each sticker has a crisp thick white die-cut outline and a neat bold rounded English caption below: "SHIP IT", "LGTM", "COFFEE", "BUG?!", "DEPLOY", "ON CALL", "MERGED", "BRB", "FIXED". Pixar-inspired tactile clay shader, soft studio rim lighting, clean isolated alpha edges, consistent character proportions across all 9 stickers, ultra sharp typography.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{MASCOT_CHARACTER}}` | `round-headed Shiba Inu wearing oversized tortoiseshell glasses and a sage-green hoodie` | 9 格贴纸中保持一致的吉祥物主体与服饰特征。 |
| `{{CAPTIONS_LIST}}` | `"SHIP IT", "LGTM", "COFFEE", "BUG?!", "DEPLOY", "ON CALL", "MERGED", "BRB", "FIXED"` | 9 个贴纸下方的短文案列表。 |
| `{{MATERIAL_STYLE}}` | `Pixar-inspired tactile clay shader, soft studio rim lighting` | 3D 表面材质与影棚打光质感。 |

**参数化复用模板**

```text
A 3x3 grid die-cut sticker sheet of nine adorable 3D matte clay developer mascot stickers featuring the same {{MASCOT_CHARACTER}}, isolated on a completely transparent background with true alpha transparency, no solid backdrop, no checkerboard pattern, no white rectangle background. Each sticker has a crisp thick white die-cut outline and a neat bold rounded English caption below: {{CAPTIONS_LIST}}. {{MATERIAL_STYLE}}, clean isolated alpha edges, consistent character proportions across all 9 stickers, ultra sharp typography.
```

**中文语义提示词参考**

```text
3x3 网格模切贴纸套图，包含九枚可爱的 3D 哑光黏土风程序员吉祥物贴纸，主角统一为戴着超大玳瑁框眼镜、身穿鼠尾草绿连帽卫衣的圆脸柴犬，整体置于完全透明的真 Alpha 通道背景上，无纯色底色、无假棋盘格、无白色矩形底框。每枚贴纸边缘带有干净利落的加粗白色模切描边，底部配有圆润粗体英文标签："SHIP IT"、"LGTM"、"COFFEE"、"BUG?!"、"DEPLOY"、"ON CALL"、"MERGED"、"BRB"、"FIXED"。皮克斯级细腻黏土材质与柔和棚拍轮廓光，边缘抠图干净，9 格角色比例高度一致，文字锐利零错字。
```

**实测要点**: 实测在 Gemini 网页端可直接返回 srgba 真透明通道（透明区约 45%），9 个英文开发热词零错字；注意必须使用页面自带的下载原图功能保存，不能直接网页截屏。

</details>

---

<a id="prompt-002-transparent-frosted-glass-3d-icons"></a>
### 002. 2x2 空间磨砂玻璃 3D SaaS 图标套件（真透明 PNG）

生成 4 枚具有空间磨砂玻璃折射质感的 3D SaaS UI 图标（云同步、盾牌锁、闪电、AI 星芒），原生真透明通道可直接拖入设计稿合成。

**分类**：🧩 透明底素材与贴纸图标 · **画幅**：`1:1` · **格式**：✅ 原生真透明 PNG (srgba) · **原图尺寸**：`2048x2048`（展示版 `1400x1400` · `1442 KB`） · **标签**：`透明PNG` `磨砂玻璃` `3D图标` `SaaS界面` `空间设计`

<p align="center">
  <img src="../assets/showcase/transparent-frosted-glass-3d-icons.png" alt="Nano Banana 3 实测生成的 2x2 空间磨砂玻璃 3D 图标透明 PNG 效果图" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
A clean 2x2 grid set of four 3D frosted glass UI app icons floating with even spacing, isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard. Top-left: translucent cobalt blue cloud sync icon with cyan core. Top-right: frosted emerald shield lock icon with silver metallic ring. Bottom-left: amber-orange lightning bolt icon inside a rounded glass squircle. Bottom-right: violet four-point sparkle magic star icon with soft luminous core. Spatial glassmorphism material, smooth specular highlights, clean crisp edges for UI compositing.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{ICON_TOP_LEFT}}` | `translucent cobalt blue cloud sync icon with glowing cyan core` | 左上角象限图标主体描述。 |
| `{{ICON_TOP_RIGHT}}` | `frosted emerald shield lock icon with silver metallic ring` | 右上角象限图标主体描述。 |
| `{{ICON_BOTTOM_LEFT}}` | `amber-orange lightning bolt icon inside a rounded glass squircle` | 左下角象限图标主体描述。 |
| `{{ICON_BOTTOM_RIGHT}}` | `violet four-point sparkle magic star icon with soft luminous core` | 右下角象限图标主体描述。 |

**参数化复用模板**

```text
A clean 2x2 grid set of four 3D frosted glass UI app icons floating with even spacing, isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard. Top-left: {{ICON_TOP_LEFT}}. Top-right: {{ICON_TOP_RIGHT}}. Bottom-left: {{ICON_BOTTOM_LEFT}}. Bottom-right: {{ICON_BOTTOM_RIGHT}}. Spatial glassmorphism material, smooth specular highlights, clean crisp edges for UI compositing.
```

**中文语义提示词参考**

```text
干净整齐的 2x2 网格四枚 3D 磨砂玻璃 UI 应用图标套装，间距均匀悬浮于完全透明的 Alpha 背景之上，无纯色背景、无棋盘格底纹。左上角：带发光青色内核的半透明钴蓝云同步图标；右上角：带拉丝银金属环的磨砂翡翠绿盾牌安全锁图标；左下角：包裹在圆角超椭圆玻璃块中的琥珀橙闪电加速图标；右下角：带柔和发光核心的紫罗兰四角星芒 AI 魔法图标。空间玻璃拟态材质，高光折射通透，边缘干净利落，可直接用于界面合成。
```

**实测要点**: 编写透明玻璃图标提示词时应避免堆砌过多否定词或具体品牌名；保持简洁明确的透底约束，实测在 2048x2048 分辨率下原生返回约 81% 透明区域的干净 srgba 通道。

</details>
