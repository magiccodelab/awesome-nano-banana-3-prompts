<div align="center">

# 🍌 Google Nano Banana 3 精选提示词与实测效果图库

**经过实机出图验收的 Google Nano Banana 3（gemini-nano-banana-3）高价值提示词开源库：原生透明 PNG、Bento 信息图、3D 剖面、商业静物、UI 样机与结构化 JSON/llms.txt 接口。**

![模型](https://img.shields.io/badge/Model-Google_Nano_Banana_3-4285F4?style=flat-square&logo=google) ![API ID](https://img.shields.io/badge/API-gemini--nano--banana--3-0EA5E9?style=flat-square) ![已验收](https://img.shields.io/badge/Verified_Prompts-10-10B981?style=flat-square) ![真透明](https://img.shields.io/badge/Native_Alpha_PNG-2-8B5CF6?style=flat-square) ![协议](https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square)

[简体中文](./README.md) · [English](./README_en.md) · [JSON 数据源](./data/prompts.json) · [Schema 规范](./schema/prompt.schema.json) · [llms.txt](./llms.txt) · [参与贡献](./CONTRIBUTING.md)

🌐 [**在线体验：Nano Banana 3 在线实测画廊与变量定制工具（资速达） →**](https://www.zisuda.com/tools/nano-banana-3-prompts)

</div>

---

## 这个仓库解决什么问题？

Google 于 **2026-12-08** 正式发布 **Nano Banana 3**（API 模型 ID：`gemini-nano-banana-3`），将 AI 生图从“抽卡出扁平图”推进到**原生 RGBA 真透明 PNG、对象级局部改图、图层拆解/SVG 与高密度精准排版**阶段。

本仓库拒绝空洞凑数的简单提示词，收录的每一条案例都经过 **Google Gemini 网页端（Nano Banana 3）实机出图验收**，提供可一键复制的英文原版提示词、中文语义对照、`{{VARIABLE}}` 参数化模板与实测高清效果图。

## 精选扩展资源与生态链接

- **[Nano Banana 3 在线实测画廊与变量定制工具（资速达）](https://www.zisuda.com/tools/nano-banana-3-prompts)** `Web Gallery` — 免费在线浏览全部实测成品，支持按分类、画幅与真透明通道筛选、透明棋盘格预览、模板变量实时替换及一键复制中英文提示词。

---

## Nano Banana 3 模型核心能力速查

| 维度 | 实测与官方规格 |
|---|---|
| **模型名称 / API ID** | Google Nano Banana 3（`gemini-nano-banana-3`） |
| **发布日期** | 2026-12-08（本库最近实测校验：2026-12-09） |
| **核心新特性** | 原生真 Alpha 透明通道 PNG 直出（srgba）；对象级局部修改与多轮编辑高度抗漂移；高密度中英双语与精密数字排版零错字渲染；支持 3–6 层图层拆解与活文字分层 SVG（Google Flow / 付费 API）；支持多画幅比例及高分辨率输出 |
| **官方可用入口** | [Google Gemini 网页端](https://gemini.google.com/app) · [Google Flow（图层拆解 / SVG）](https://flow.google.com) · [Google AI Studio 开发者平台](https://aistudio.google.com) · [Google 官方发布博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) |
| **开发者数据接口** | [`data/prompts.json`](./data/prompts.json) · [`data/prompts.min.json`](./data/prompts.min.json) · [`llms.txt`](./llms.txt) |

## 分类导航与全部提示词速览

| 分类 | 数量 | 适用场景 | 跳转入口 |
|---|---:|---|---|
| 🧩 **透明底素材与贴纸图标** | 2 | 原生真 Alpha 透明通道 PNG 贴纸、磨砂玻璃 UI 图标与免抠合成素材，告别伪棋盘格。 | [直达画廊](#-category-transparent-assets) · [独立分类页](./categories/transparent-assets.md) |
| 📐 **信息图表与工程拆解** | 2 | 高信息密度 Bento 网格、工业级爆炸拆解图谱与精准引线标注科普图。 | [直达画廊](#-category-infographics) · [独立分类页](./categories/infographics.md) |
| 🏙️ **3D 等距微缩场景** | 1 | 45 度等距视角建筑剖面与高细节手工微缩景观模型。 | [直达画廊](#-category-3d-isometric) · [独立分类页](./categories/3d-isometric.md) |
| 📦 **商业产品摄影与创意包装** | 2 | 中画幅棚拍商业静物、真实玻璃焦散光影与摄影插画融合创意包装。 | [直达画廊](#-category-product-photography) · [独立分类页](./categories/product-photography.md) |
| 🖥️ **界面样机与设计系统** | 1 | 现代暗色 SaaS 数据看板、可观测性控制台与高可读性产品界面演示样机。 | [直达画廊](#-category-ui-design) · [独立分类页](./categories/ui-design.md) |
| 📰 **字体排版与杂志海报** | 2 | 瑞士现代主义建筑杂志封面与中英双语高审美展览海报。 | [直达画廊](#-category-typography-editorial) · [独立分类页](./categories/typography-editorial.md) |

### 全部 10 条实测提示词总表

| 编号 | 提示词标题 | 所属分类 | 画幅 | 格式 | 原图分辨率 |
|---|---|---|---|---|---|
| `001` | [3x3 程序员柴犬 3D 黏土模切贴纸套组（真透明 PNG）](#prompt-001-transparent-3d-clay-sticker-sheet) | 🧩 透明底素材与贴纸图标 | `3:4` | `PNG · 真透明` | `1752x2336` |
| `002` | [2x2 空间磨砂玻璃 3D SaaS 图标套件（真透明 PNG）](#prompt-002-transparent-frosted-glass-3d-icons) | 🧩 透明底素材与贴纸图标 | `1:1` | `PNG · 真透明` | `2048x2048` |
| `003` | [8 模块 Apple 液态玻璃 Bento 网格科普信息图](#prompt-003-liquid-glass-bento-infographic) | 📐 信息图表与工程拆解 | `16:9` | `WebP` | `2720x1530` |
| `004` | [瑞士陀飞轮机械腕表轴向爆炸工程蓝图](#prompt-004-mechanical-watch-exploded-blueprint) | 📐 信息图表与工程拆解 | `16:9` | `WebP` | `2720x1530` |
| `005` | [45° 等距剖面微缩东京深夜拉面馆景观模型](#prompt-005-isometric-cyber-ramen-diorama) | 🏙️ 3D 等距微缩场景 | `1:1` | `WebP` | `2048x2048` |
| `006` | [高奢植物调香水商业棚拍静物摄影（焦散光影）](#prompt-006-luxury-botanical-perfume-studio) | 📦 商业产品摄影与创意包装 | `3:4` | `WebP` | `1752x2336` |
| `007` | [写实美食摄影与牛皮纸袋线描插画无缝融合创意包装](#prompt-007-minimalist-packaging-lineart-blend) | 📦 商业产品摄影与创意包装 | `4:3` | `WebP` | `2336x1752` |
| `008` | [Linear 级暗黑模式 AI 可观测性 SaaS 数据看板 UI 样机](#prompt-008-saas-analytics-dashboard-ui-mockup) | 🖥️ 界面样机与设计系统 | `16:9` | `WebP` | `2720x1530` |
| `009` | [瑞士现代主义粗野派建筑设计杂志封面排版](#prompt-009-swiss-editorial-magazine-cover) | 📰 字体排版与杂志海报 | `3:4` | `WebP` | `1752x2336` |
| `010` | [中英双语京都宇治手作抹茶展览美术馆海报](#prompt-010-bilingual-kyoto-matcha-poster) | 📰 字体排版与杂志海报 | `3:4` | `WebP` | `1752x2336` |

---

<a id="-category-transparent-assets"></a>
## 🧩 透明底素材与贴纸图标

> 原生真 Alpha 透明通道 PNG 贴纸、磨砂玻璃 UI 图标与免抠合成素材，告别伪棋盘格。

<a id="prompt-001-transparent-3d-clay-sticker-sheet"></a>
### 001. 3x3 程序员柴犬 3D 黏土模切贴纸套组（真透明 PNG）

一次直出 9 格形象一致的 3D 哑光黏土柴犬程序员表情贴纸，自带白色模切描边、清晰英文热词标签与原生 RGBA 真透明通道。

**分类**：🧩 透明底素材与贴纸图标 · **画幅**：`3:4` · **格式**：✅ 原生真透明 PNG (srgba) · **原图尺寸**：`1752x2336`（展示版 `1050x1400` · `1884.4 KB`） · **标签**：`透明PNG` `贴纸素材` `3D黏土风` `程序员IP` `角色一致性`

<p align="center">
  <img src="./assets/showcase/transparent-3d-clay-sticker-sheet.png" alt="Nano Banana 3 实测生成的 3x3 程序员柴犬 3D 黏土贴纸透明 PNG 套组效果图" width="720" />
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
  <img src="./assets/showcase/transparent-frosted-glass-3d-icons.png" alt="Nano Banana 3 实测生成的 2x2 空间磨砂玻璃 3D 图标透明 PNG 效果图" width="720" />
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

<a id="-category-infographics"></a>
## 📐 信息图表与工程拆解

> 高信息密度 Bento 网格、工业级爆炸拆解图谱与精准引线标注科普图。

<a id="prompt-003-liquid-glass-bento-infographic"></a>
### 003. 8 模块 Apple 液态玻璃 Bento 网格科普信息图

构建 16:9 不对称 8 模块磨砂液态玻璃 Bento 信息图，将左侧写实主产品与右侧 7 块结构化数据卡片精密排版，高频英文与数值零错字。

**分类**：📐 信息图表与工程拆解 · **画幅**：`16:9` · **格式**：🖼️ WEBP · **原图尺寸**：`2720x1530`（展示版 `1600x900` · `63.8 KB`） · **标签**：`信息图表` `Bento网格` `液态玻璃` `科普卡片` `排版设计`

<p align="center">
  <img src="./assets/showcase/liquid-glass-bento-infographic.webp" alt="Nano Banana 3 实测生成的 16:9 苹果液态玻璃 Bento 牛油果营养科普信息图" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
Ultra-premium Apple liquid glass Bento grid product infographic about "AVOCADO — Nutrition & Science", 16:9 widescreen layout. Soft blurred botanical emerald and warm cream abstract macro background behind eight floating 88% translucent frosted glass cards with whisper-thin luminous borders and subtle depth shadows. Left hero column (30% width): photorealistic fresh halved Hass avocado with glistening water droplets and glossy pit, topped by clean bold sans-serif title "AVOCADO" and subtitle "NUTRITION & SCIENCE". Right side (70% width) arranged in an asymmetric 7-card Bento grid with crisp dark-forest typography and minimalist emerald icons: Card 2 "KEY METRICS" (160 kcal · 15g Healthy Fat · 7g Fiber · 485mg Potassium), Card 3 "CORE BENEFITS" (Heart Health · Eye Support · Steady Energy · Gut Balance), Card 4 "VITAMIN PROFILE" (Vitamin K 26% · Folate 20% · Vitamin C 17% · Vitamin E 10%), Card 5 "HOW TO ENJOY" (Sourdough Toast · Smoothies · Citrus Salad · Guacamole), Card 6 "RIPENESS GUIDE" (Firm Green 4d · Ready Dark · Soft Mash), Card 7 "QUICK FACTS" (Low Glycemic Index · Naturally Sugar-Free · Keto Friendly), Card 8 "DID YOU KNOW" (Botanically a single-seeded berry native to Mexico). Editorial Apple keynote polish, crisp legible English text, zero clutter.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{PRODUCT_TITLE}}` | `AVOCADO` | 左侧主卡片顶部展示的核心产品大标题。 |
| `{{SUBTITLE}}` | `NUTRITION & SCIENCE` | 主标题下方的英文副标题。 |
| `{{HERO_VISUAL}}` | `photorealistic fresh halved Hass avocado with glistening water droplets and glossy pit` | 左侧 30% 宽度主卡片中的写实产品主体。 |
| `{{COLOR_THEME}}` | `Soft blurred botanical emerald and warm cream abstract macro background` | 卡片背后决定玻璃折射色调的高斯模糊背景风格。 |

**参数化复用模板**

```text
Ultra-premium Apple liquid glass Bento grid product infographic about "{{PRODUCT_TITLE}} — {{SUBTITLE}}", 16:9 widescreen layout. {{COLOR_THEME}} behind eight floating 88% translucent frosted glass cards with whisper-thin luminous borders and subtle depth shadows. Left hero column (30% width): {{HERO_VISUAL}}, topped by clean bold sans-serif title "{{PRODUCT_TITLE}}" and subtitle "{{SUBTITLE}}". Right side (70% width) arranged in an asymmetric 7-card Bento grid with crisp dark-forest typography and minimalist icons covering Key Metrics, Core Benefits, Nutrient Profile, How to Enjoy, Stage Guide, Quick Facts, and Did You Know. Editorial Apple keynote polish, crisp legible English text, zero clutter.
```

**中文语义提示词参考**

```text
苹果 Keynote 级高质感液态玻璃 Bento 网格产品科普信息图，主题为“AVOCADO — Nutrition & Science”，16:9 横屏版式。柔和虚化的翡翠绿植与暖奶油微距抽象背景之上，悬浮着 8 块 88% 透光率的磨砂玻璃卡片，配以极细微光描边与轻柔立体投影。左侧 30% 主视觉栏放置带晶莹水珠与光泽果核的对半切开新鲜哈斯牛油果照片，顶部排布粗体无衬线主标题“AVOCADO”与副标题“NUTRITION & SCIENCE”。右侧 70% 区域采用不对称 7 卡 Bento 网格，以深森林绿字体配极简线性图标依次呈现关键指标、核心益处、维生素分布、食用方式、熟度指南、速览标签与冷知识，全部英文数字工整可读、呼吸感充沛。
```

**实测要点**: 明确规定左 30% 主视觉 + 右 70% 不对称 7 卡矩阵并逐一命名卡片标题，可稳定防止模块重叠，实测在 2720x1530 原图下所有图标、进度条与数据 100% 清晰可读。

</details>

---

<a id="prompt-004-mechanical-watch-exploded-blueprint"></a>
### 004. 瑞士陀飞轮机械腕表轴向爆炸工程蓝图

在深炭灰工程制图网格上呈现瑞士陀飞轮机械表的斜向轴对称爆炸拆解图，精确绘制蓝宝石表镜、摆轮框架、红宝石轴承与自动陀及引线标注。

**分类**：📐 信息图表与工程拆解 · **画幅**：`16:9` · **格式**：🖼️ WEBP · **原图尺寸**：`2720x1530`（展示版 `1600x900` · `78.3 KB`） · **标签**：`爆炸拆解图` `工程蓝图` `机械表` `CAD渲染` `工业设计`

<p align="center">
  <img src="./assets/showcase/mechanical-watch-exploded-blueprint.webp" alt="Nano Banana 3 实测生成的 16:9 瑞士陀飞轮机械表轴向爆炸工程蓝图" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
Ultra-detailed luxury horology exploded-view technical infographic poster of a Swiss mechanical tourbillon wristwatch, 16:9 widescreen. Deep matte charcoal blueprint studio background (#11161D) with subtle faint drafting grid lines. Center diagonally aligned photorealistic 3D exploded assembly floating in precise axial order from top-left to bottom-right: domed sapphire crystal, brushed titanium bezel, skeletonized rose-gold dial, blued steel hands, tourbillon escapement cage, brass gear train, ruby jewel bearings, mainspring barrel, automatic rotor, and exhibition sapphire caseback. Fine crisp white leader lines with small copper dots point to clean uppercase sans-serif callout labels: "SAPPHIRE CRYSTAL", "TITANIUM BEZEL", "TOURBILLON CAGE", "RUBY BEARINGS", "MAINSPRING BARREL", "AUTOMATIC ROTOR". Top-left minimal technical header: "CALIBRE NB-03" with subtitle "MECHANICAL TOURBILLON · 28,800 VPH · 72H RESERVE". Precision industrial CAD render meets luxury watch magazine editorial, razor-sharp metallic textures, zero gibberish text.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{CALIBRE_NAME}}` | `CALIBRE NB-03` | 左上角工程图标题中的机芯型号代号。 |
| `{{TECHNICAL_SPECS}}` | `MECHANICAL TOURBILLON · 28,800 VPH · 72H RESERVE` | 主标题下方的机芯振频与动力储存参数副标题。 |
| `{{BACKGROUND_HEX}}` | `#11161D` | 深色工程蓝图背景色 Hex 值。 |

**参数化复用模板**

```text
Ultra-detailed luxury horology exploded-view technical infographic poster of a Swiss mechanical tourbillon wristwatch, 16:9 widescreen. Deep matte charcoal blueprint studio background ({{BACKGROUND_HEX}}) with subtle faint drafting grid lines. Center diagonally aligned photorealistic 3D exploded assembly floating in precise axial order from top-left to bottom-right: domed sapphire crystal, brushed titanium bezel, skeletonized rose-gold dial, blued steel hands, tourbillon escapement cage, brass gear train, ruby jewel bearings, mainspring barrel, automatic rotor, and exhibition sapphire caseback. Fine crisp white leader lines with small copper dots point to clean uppercase sans-serif callout labels: "SAPPHIRE CRYSTAL", "TITANIUM BEZEL", "TOURBILLON CAGE", "RUBY BEARINGS", "MAINSPRING BARREL", "AUTOMATIC ROTOR". Top-left minimal technical header: "{{CALIBRE_NAME}}" with subtitle "{{TECHNICAL_SPECS}}". Precision industrial CAD render meets luxury watch magazine editorial, razor-sharp metallic textures, zero gibberish text.
```

**中文语义提示词参考**

```text
超精细奢华制表瑞士陀飞轮机械腕表爆炸拆解工程信息图海报，16:9 横屏。深哑光炭灰蓝图背景（#11161D）配极细制图网格线。画面沿左上至右下对角轴线精准悬浮拆解各精密部件：拱形蓝宝石表镜、拉丝钛金属表圈、镂空玫瑰金表盘、烤蓝钢指针、陀飞轮擒纵框架、黄铜齿轮系、红宝石轴承、发条盒、自动上链摆陀与背透蓝宝石底盖。带铜色圆点的细白指引线精准指向干净的大写无衬线标注框："SAPPHIRE CRYSTAL"、"TITANIUM BEZEL"、"TOURBILLON CAGE"、"RUBY BEARINGS"、"MAINSPRING BARREL"、"AUTOMATIC ROTOR"。左上角极简技术图头印有 "CALIBRE NB-03" 与副标题 "MECHANICAL TOURBILLON · 28,800 VPH · 72H RESERVE"，兼具工业 CAD 精度与高级腕表杂志质感。
```

**实测要点**: 按从左上到右下的物理装配顺序逐一列出零件，能让 Nano Banana 3 保持严谨的同轴爆炸透视，所有铜点引线精准落在对应机械零件上。

</details>

<a id="-category-3d-isometric"></a>
## 🏙️ 3D 等距微缩场景

> 45 度等距视角建筑剖面与高细节手工微缩景观模型。

<a id="prompt-005-isometric-cyber-ramen-diorama"></a>
### 005. 45° 等距剖面微缩东京深夜拉面馆景观模型

45 度等距俯视视角打造东京小巷深夜拉面店微缩剖面建筑模型，完整呈现暖光红灯笼、蒸汽铜锅、L 型桧木吧台与雨后石板路自行车细节。

**分类**：🏙️ 3D 等距微缩场景 · **画幅**：`1:1` · **格式**：🖼️ WEBP · **原图尺寸**：`2048x2048`（展示版 `1600x1600` · `128 KB`） · **标签**：`3D等距模型` `微缩景观` `东京拉面馆` `建筑剖面` `移轴摄影`

<p align="center">
  <img src="./assets/showcase/isometric-cyber-ramen-diorama.webp" alt="Nano Banana 3 实测生成的 45 度等距剖面东京深夜拉面店 3D 微缩景观模型" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
A charming ultra-detailed 3D isometric cutaway miniature diorama of a late-night Tokyo alleyway ramen shop on a clean square floating base, 45-degree isometric camera angle against a soft neutral slate-gray studio background. Exterior details: weathered cedar wood facade, glowing warm red paper lantern with crisp kanji "拉麺", navy blue noren fabric curtain, miniature vending machine, rain-dampened cobblestone corner with a tiny red bicycle and potted fern. Cutaway interior reveals a cozy L-shaped warm cypress wooden counter with five tiny stools, steaming copper broth pot behind the counter, miniature bowls of tonkotsu ramen with sliced chashu and soft-boiled egg, neatly stacked ceramic bowls, tiny spice jars, and warm tungsten pendant lamps casting cozy golden reflections. Tactile handcrafted architectural model aesthetic, subtle tilt-shift depth, studio softbox key light plus glowing practical interior lanterns, museum-grade miniature detail.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{SHOP_THEME}}` | `late-night Tokyo alleyway ramen shop` | 等距剖面微缩建筑的店铺或房间主题。 |
| `{{LANTERN_TEXT}}` | `拉麺` | 门口发光纸灯笼上印制的短词或汉字。 |
| `{{BACKGROUND_TONE}}` | `soft neutral slate-gray studio background` | 悬浮微缩底座背后的纯净影棚背景色调。 |

**参数化复用模板**

```text
A charming ultra-detailed 3D isometric cutaway miniature diorama of a {{SHOP_THEME}} on a clean square floating base, 45-degree isometric camera angle against a {{BACKGROUND_TONE}}. Exterior details: weathered cedar wood facade, glowing warm red paper lantern with crisp kanji "{{LANTERN_TEXT}}", navy blue noren fabric curtain, miniature vending machine, rain-dampened cobblestone corner with a tiny red bicycle and potted fern. Cutaway interior reveals a cozy L-shaped warm cypress wooden counter with five tiny stools, steaming copper broth pot behind the counter, miniature bowls of tonkotsu ramen with sliced chashu and soft-boiled egg, neatly stacked ceramic bowls, tiny spice jars, and warm tungsten pendant lamps casting cozy golden reflections. Tactile handcrafted architectural model aesthetic, subtle tilt-shift depth, studio softbox key light plus glowing practical interior lanterns, museum-grade miniature detail.
```

**中文语义提示词参考**

```text
精致超细节 3D 等距剖面微缩东京深夜巷弄拉面店模型，置于干净方形悬浮底座上，45 度等距俯视机位配柔和中性板岩灰影棚背景。外观细节包含做旧雪松木门面、写有工整“拉麺”字样的暖红发光纸灯笼、藏青色布艺暖帘、迷你自动贩卖机与雨后湿润石板路转角的小红自行车和蕨类盆栽。剖面室内展现温暖的 L 型桧木吧台与五张高脚木凳、吧台后冒着热气的铜制高汤锅、带叉烧与溏心蛋的迷你豚骨拉面、整齐叠放的陶瓷碗碟与调料罐，暖色钨丝吊灯投出温馨金色反光，整体呈博物馆级手工建筑模型移轴微缩质感。
```

**实测要点**: 将“外立面街角元素”和“剖面内部陈设”分段描述，能显著提升建筑空间纵深感，红灯笼上的“拉麺”笔画也清晰不糊。

</details>

<a id="-category-product-photography"></a>
## 📦 商业产品摄影与创意包装

> 中画幅棚拍商业静物、真实玻璃焦散光影与摄影插画融合创意包装。

<a id="prompt-006-luxury-botanical-perfume-studio"></a>
### 006. 高奢植物调香水商业棚拍静物摄影（焦散光影）

哈苏中画幅商业棚拍高奢植物调香水大片：厚底玻璃焦散光影、胡桃木瓶盖与天然洞石底座相互映衬，棉纸标签文字锐利无畸变。

**分类**：📦 商业产品摄影与创意包装 · **画幅**：`3:4` · **格式**：🖼️ WEBP · **原图尺寸**：`1752x2336`（展示版 `1200x1600` · `108.2 KB`） · **标签**：`产品摄影` `香水海报` `商业静物` `玻璃焦散` `棚拍布光`

<p align="center">
  <img src="./assets/showcase/luxury-botanical-perfume-studio.webp" alt="Nano Banana 3 实测生成的 SOLSTICE 高奢植物调香水商业棚拍效果图" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
High-fashion commercial studio product photography of a luxury botanical perfume bottle, 3:4 vertical. A heavy architectural square thick-walled clear glass flacon filled with warm golden-amber fragrance liquid (#D97706), topped with a brushed matte walnut wood cylindrical cap. Center front of the bottle features a textured ivory cotton-paper label with razor-sharp serif typography reading "SOLSTICE", smaller sans-serif "NO. 04 · CEDAR & BERGAMOT", and bottom line "EAU DE PARFUM 100ML". The bottle rests on a raw honed travertine stone plinth angled subtly toward camera, surrounded by a fresh sliced green bergamot, a small cedar twig, and delicate sunlit glass caustics dancing across warm sand-beige plaster backdrop (#F3ECE1). Shot on Hasselblad medium format 80mm f/4, dramatic late-afternoon golden sunlight from the right with soft fill, authentic glass thickness, liquid meniscus, and natural shadows, zero plastic sheen.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{BRAND_NAME}}` | `SOLSTICE` | 棉纸瓶标上的核心品牌名称。 |
| `{{FRAGRANCE_NOTES}}` | `NO. 04 · CEDAR & BERGAMOT` | 品牌名下方的香调与编号副标题。 |
| `{{LIQUID_HEX}}` | `#D97706` | 瓶内半透明香水液体的精确 Hex 色值。 |

**参数化复用模板**

```text
High-fashion commercial studio product photography of a luxury botanical perfume bottle, 3:4 vertical. A heavy architectural square thick-walled clear glass flacon filled with warm golden-amber fragrance liquid ({{LIQUID_HEX}}), topped with a brushed matte walnut wood cylindrical cap. Center front of the bottle features a textured ivory cotton-paper label with razor-sharp serif typography reading "{{BRAND_NAME}}", smaller sans-serif "{{FRAGRANCE_NOTES}}", and bottom line "EAU DE PARFUM 100ML". The bottle rests on a raw honed travertine stone plinth angled subtly toward camera, surrounded by a fresh sliced green bergamot, a small cedar twig, and delicate sunlit glass caustics dancing across warm sand-beige plaster backdrop (#F3ECE1). Shot on Hasselblad medium format 80mm f/4, dramatic late-afternoon golden sunlight from the right with soft fill, authentic glass thickness, liquid meniscus, and natural shadows, zero plastic sheen.
```

**中文语义提示词参考**

```text
高奢植物调香水瓶商业棚拍广告摄影，3:4 竖版。厚壁建筑感方形透明玻璃香水瓶，内盛温润金琥珀色香水液体（#D97706），搭配拉丝哑光胡桃木圆柱瓶盖。瓶身正面贴着细腻肌理象牙白棉纸标签，以锐利衬线体印有 "SOLSTICE"、小号无衬线体 "NO. 04 · CEDAR & BERGAMOT" 以及底部 "EAU DE PARFUM 100ML"。香水瓶微倾置于天然哑光洞石底座上，旁配切开的新鲜绿佛手柑与一小枝雪松枝，午后斜射暖阳穿过厚玻璃瓶身在米沙色灰泥墙面（#F3ECE1）投下精致折射焦散光斑。哈苏中画幅 80mm f/4 镜头拍摄，玻璃壁厚、液面张力与自然投影极度真实。
```

**实测要点**: 明确写出“厚壁透明玻璃”、“液面弯月面张力”与“日光玻璃焦散”三个光学关键词，可彻底消除塑料渲染感，棉纸标签全部四行英文一次准确。

</details>

---

<a id="prompt-007-minimalist-packaging-lineart-blend"></a>
### 007. 写实美食摄影与牛皮纸袋线描插画无缝融合创意包装

4:3 极简俯拍创意包装概念图：纸袋外露部分是酥脆掉渣的真实摄影可颂，袋内遮挡部分无缝衔接印在牛皮纸上的极简黑线轮廓插画。

**分类**：📦 商业产品摄影与创意包装 · **画幅**：`4:3` · **格式**：🖼️ WEBP · **原图尺寸**：`2336x1752`（展示版 `1600x1200` · `59 KB`） · **标签**：`创意包装` `极简摄影` `线描插画` `烘焙品牌` `品牌视觉`

<p align="center">
  <img src="./assets/showcase/minimalist-packaging-lineart-blend.webp" alt="Nano Banana 3 实测生成的写实可颂与牛皮纸袋线描插画无缝融合创意包装图" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
Minimalist editorial studio flat-lay photograph on a pure matte off-white surface (#F7F5F0), 4:3 horizontal composition. A freshly baked golden-brown flaky butter croissant emerging halfway out of a sleek unbleached ivory kraft bakery paper sleeve. The exposed half of the croissant outside the paper bag is 100% hyper-realistic food photography with crisp laminated pastry layers and tiny crumbs; the concealed half inside the bag continues seamlessly as a clean minimalist black ink contour line-art illustration printed directly onto the paper sleeve, aligning perfectly edge-to-edge with the real croissant silhouette. Small refined black sans-serif typography printed in the lower-right corner of the paper bag reads "ATELIER FARINE · PARIS". The illustration stays strictly printed on the paper texture with subtle paper grain and soft directional morning window shadow, zero floating ink, witty modern luxury packaging design.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{FOOD_SUBJECT}}` | `freshly baked golden-brown flaky butter croissant` | 从纸袋口露出一半的真实食物主体描述。 |
| `{{BRAND_MARK}}` | `ATELIER FARINE · PARIS` | 印在纸袋角落的极简品牌标识文字。 |
| `{{SURFACE_HEX}}` | `#F7F5F0` | 极简俯拍背景桌面色值。 |

**参数化复用模板**

```text
Minimalist editorial studio flat-lay photograph on a pure matte off-white surface ({{SURFACE_HEX}}), 4:3 horizontal composition. A {{FOOD_SUBJECT}} emerging halfway out of a sleek unbleached ivory kraft bakery paper sleeve. The exposed half outside the paper bag is 100% hyper-realistic food photography with authentic texture; the concealed half inside the bag continues seamlessly as a clean minimalist black ink contour line-art illustration printed directly onto the paper sleeve, aligning perfectly edge-to-edge with the real object silhouette. Small refined black sans-serif typography printed in the lower-right corner of the paper bag reads "{{BRAND_MARK}}". The illustration stays strictly printed on the paper texture with subtle paper grain and soft directional morning window shadow, zero floating ink, witty modern luxury packaging design.
```

**中文语义提示词参考**

```text
极简杂志风影棚正俯拍静物摄影，纯哑光米白背景台面（#F7F5F0），4:3 横构图。一只刚出炉的金黄酥脆分层牛角可颂从象牙白未漂白牛皮纸烘焙袋中露出一半。纸袋外部露出的半只可颂呈现 100% 超写实美食摄影质感与酥皮碎屑；纸袋遮住的另一半则在牛皮纸袋表面以极简黑色墨线轮廓插画形式精准延续，与真实可颂轮廓边缘丝滑对齐。纸袋右下角印有克制精致的黑色无衬线小字 "ATELIER FARINE · PARIS"。线描严格印在纸袋纸纹上而不悬浮，搭配柔和清晨窗光阴影，展现高级幽默的现代品牌包装设计。
```

**实测要点**: 加入“严格印在纸袋材质表面、墨线不悬浮”的物理约束，能确保黑色线稿随纸袋褶皱与透视自然贴合，与真实可颂严丝合缝。

</details>

<a id="-category-ui-design"></a>
## 🖥️ 界面样机与设计系统

> 现代暗色 SaaS 数据看板、可观测性控制台与高可读性产品界面演示样机。

<a id="prompt-008-saas-analytics-dashboard-ui-mockup"></a>
### 008. Linear 级暗黑模式 AI 可观测性 SaaS 数据看板 UI 样机

16:9 无边框 macOS 浏览器暗色 SaaS 控制台 UI 演示样机，包含左侧导航、4 张玻璃 KPI 卡片、双线面积图与模型耗时明细表，界面文字清晰可用。

**分类**：🖥️ 界面样机与设计系统 · **画幅**：`16:9` · **格式**：🖼️ WEBP · **原图尺寸**：`2720x1530`（展示版 `1600x900` · `38.8 KB`） · **标签**：`UI样机` `SaaS看板` `暗黑模式` `界面设计` `数据可视化`

<p align="center">
  <img src="./assets/showcase/saas-analytics-dashboard-ui-mockup.webp" alt="Nano Banana 3 实测生成的 PulseTrace 暗黑模式 AI 可观测性 SaaS 看板 UI 样机" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
Ultra-clean modern dark-mode SaaS web application UI design presentation mockup for an AI observability platform named "PulseTrace", 16:9 widescreen. Displayed inside a sleek frameless macOS browser window floating over a subtle radial obsidian-to-indigo gradient background (#090D16 to #111827). Left slim sidebar with clean icons and crisp labels: "Overview", "Traces", "Models", "Costs", "Alerts", "Settings". Top header displays "LLM Production Overview" and a pill badge "Last 24 Hours". Top row shows four refined dark-glass KPI cards with crisp numerals and emerald/amber trend pills: "Total Requests 1.42M (+12.4%)", "Avg Latency 418ms (-8.1%)", "Token Cost $384.20", "Success Rate 99.94%". Main center panel shows a glowing smooth teal-and-violet area chart titled "Request Volume & P95 Latency" with clean axes. Bottom panel displays a neat structured table titled "Recent Model Runs" with columns Model, Latency, Tokens, Status ("gemini-nano-banana-3", "gemini-4-neon", green "200 OK" badges). Linear and Vercel inspired design system, crisp Inter sans-serif typography, 1px hairline borders, pixel-sharp UI legibility.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{PRODUCT_NAME}}` | `PulseTrace` | 左上角边栏展示的 SaaS 产品名称。 |
| `{{DASHBOARD_TITLE}}` | `LLM Production Overview` | 看板顶部主标题文字。 |
| `{{MODEL_ROWS}}` | `"gemini-nano-banana-3", "gemini-4-neon"` | 底部模型调用明细表中的模型名称示例。 |

**参数化复用模板**

```text
Ultra-clean modern dark-mode SaaS web application UI design presentation mockup for an AI observability platform named "{{PRODUCT_NAME}}", 16:9 widescreen. Displayed inside a sleek frameless macOS browser window floating over a subtle radial obsidian-to-indigo gradient background (#090D16 to #111827). Left slim sidebar with clean icons and crisp labels: "Overview", "Traces", "Models", "Costs", "Alerts", "Settings". Top header displays "{{DASHBOARD_TITLE}}" and a pill badge "Last 24 Hours". Top row shows four refined dark-glass KPI cards with crisp numerals and emerald/amber trend pills: "Total Requests 1.42M (+12.4%)", "Avg Latency 418ms (-8.1%)", "Token Cost $384.20", "Success Rate 99.94%". Main center panel shows a glowing smooth teal-and-violet area chart titled "Request Volume & P95 Latency" with clean axes. Bottom panel displays a neat structured table titled "Recent Model Runs" with columns Model, Latency, Tokens, Status ({{MODEL_ROWS}}, green "200 OK" badges). Linear and Vercel inspired design system, crisp Inter sans-serif typography, 1px hairline borders, pixel-sharp UI legibility.
```

**中文语义提示词参考**

```text
超洁净现代暗黑模式 AI 可观测性平台 “PulseTrace” SaaS Web 应用界面演示样机，16:9 宽屏。无边框精简 macOS 浏览器窗口悬浮于曜石黑至深靛蓝径向渐变背景（#090D16 至 #111827）之上。左侧窄边栏带简洁线性图标与清晰导航标签："Overview"、"Traces"、"Models"、"Costs"、"Alerts"、"Settings"。顶部栏显示标题 "LLM Production Overview" 与胶囊徽章 "Last 24 Hours"。第一排 4 张暗色玻璃 KPI 卡片清晰展示核心指标与涨跌标签；中部主面板呈现青绿与紫罗兰双色平滑发光面积图 "Request Volume & P95 Latency"；底部结构化表格 "Recent Model Runs" 精确列出 "gemini-nano-banana-3"、"gemini-4-neon" 与绿色 "200 OK" 状态标签。Linear 与 Vercel 级 1px 细边框设计系统，文字像素级锐利可读。
```

**实测要点**: 用“1px 细边框”搭配明确给出的侧栏名称、KPI 数值与表格字段，可避免界面表格出现乱码，实测连 tooltip 与 `gemini-nano-banana-3` 表格行都精准还原。

</details>

<a id="-category-typography-editorial"></a>
## 📰 字体排版与杂志海报

> 瑞士现代主义建筑杂志封面与中英双语高审美展览海报。

<a id="prompt-009-swiss-editorial-magazine-cover"></a>
### 009. 瑞士现代主义粗野派建筑设计杂志封面排版

3:4 国际建筑设计杂志封面：粗野派清水混凝土螺旋楼梯光影大片配合朱红色人物点缀，顶部粗黑无衬线刊头 MONOLITH 与左下瑞士网格导语印刷感极强。

**分类**：📰 字体排版与杂志海报 · **画幅**：`3:4` · **格式**：🖼️ WEBP · **原图尺寸**：`1752x2336`（展示版 `1200x1600` · `98.9 KB`） · **标签**：`杂志封面` `瑞士网格` `建筑摄影` `版式设计` `海报排版`

<p align="center">
  <img src="./assets/showcase/swiss-editorial-magazine-cover.webp" alt="Nano Banana 3 实测生成的 MONOLITH 瑞士现代主义建筑杂志封面" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
Award-winning international architectural design magazine cover in Swiss modernist editorial style, 3:4 vertical. Full-bleed dramatic architectural photography of a monumental brutalist raw concrete spiral staircase bathed in sharp geometric afternoon sunlight and deep architectural shadows, with a solitary figure in a long vermilion-red coat ascending mid-frame for scale. Across the top edge, a bold ultra-clean condensed grotesk white masthead reads "MONOLITH" with subtle depth overlap behind the upper concrete arch. Below the masthead on the left in refined Swiss grid alignment: "ISSUE 14 · WINTER 2026". Lower-left structured cover lines in crisp white and warm vermilion (#E11D48) sans-serif: "CONCRETE & LIGHT", "Inside Tokyo's Quiet Megastructures", "Minimalist Studios of Zurich", "Plus: Tactile Material Archive". Lower-right small crisp white barcode block and "USD $18 / EUR €16". Kinfolk meets ArchDaily museum-grade editorial print design, crisp ink legibility, balanced negative space.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{MASTHEAD}}` | `MONOLITH` | 杂志封面顶部的巨型刊头名称。 |
| `{{ISSUE_LINE}}` | `ISSUE 14 · WINTER 2026` | 刊头下方的期号与发行时间。 |
| `{{COVER_STORY}}` | `CONCRETE & LIGHT` | 左下角醒目主题栏的封面主打标题。 |

**参数化复用模板**

```text
Award-winning international architectural design magazine cover in Swiss modernist editorial style, 3:4 vertical. Full-bleed dramatic architectural photography of a monumental brutalist raw concrete spiral staircase bathed in sharp geometric afternoon sunlight and deep architectural shadows, with a solitary figure in a long vermilion-red coat ascending mid-frame for scale. Across the top edge, a bold ultra-clean condensed grotesk white masthead reads "{{MASTHEAD}}" with subtle depth overlap behind the upper concrete arch. Below the masthead on the left in refined Swiss grid alignment: "{{ISSUE_LINE}}". Lower-left structured cover lines in crisp white and warm vermilion (#E11D48) sans-serif: "{{COVER_STORY}}", "Inside Tokyo's Quiet Megastructures", "Minimalist Studios of Zurich", "Plus: Tactile Material Archive". Lower-right small crisp white barcode block and "USD $18 / EUR €16". Kinfolk meets ArchDaily museum-grade editorial print design, crisp ink legibility, balanced negative space.
```

**中文语义提示词参考**

```text
瑞士现代主义编辑风格国际顶尖建筑设计杂志封面，3:4 竖版全出血版式。主视觉为气势宏伟的粗野派清水混凝土螺旋楼梯建筑摄影，午后锐利几何日光与深邃投影交错，楼梯中段一位身穿长款朱红色大衣的独行者提供空间尺度感。顶部边缘横贯超洁净窄体无衬线白色大刊头 "MONOLITH"，刊头下方左对齐瑞士网格文字 "ISSUE 14 · WINTER 2026"。左下角以纯白与暖朱红（#E11D48）无衬线字体整齐排布专题导语，右下角配精致白色条形码块与定价 "USD $18 / EUR €16"，兼具 Kinfolk 与 ArchDaily 博物馆级印刷美感。
```

**实测要点**: 在冷峻单色调清水混凝土空间中加入一抹朱红大衣人物作为视觉锚点，同时为左下角封面导语留出干净暗部底色，印刷级文字零错字。

</details>

---

<a id="prompt-010-bilingual-kyoto-matcha-poster"></a>
### 010. 中英双语京都宇治手作抹茶展览美术馆海报

温润和纸纹理背景上融合英文衬线主标题、竖排宋体中文“宇治抹茶 · 秋季初摘”、朱红篆印“茶道”与黑乐茶碗静物摄影，中英文笔画工整零错字。

**分类**：📰 字体排版与杂志海报 · **画幅**：`3:4` · **格式**：🖼️ WEBP · **原图尺寸**：`1752x2336`（展示版 `1200x1600` · `90.5 KB`） · **标签**：`双语海报` `中文排版` `抹茶` `展览海报` `平面设计`

<p align="center">
  <img src="./assets/showcase/bilingual-kyoto-matcha-poster.webp" alt="Nano Banana 3 实测生成的中英双语京都宇治抹茶展览海报" width="720" />
</p>

**直接复制英文原版提示词（已实测出图）**

```text
Refined contemporary bilingual exhibition poster celebrating Japanese Uji matcha craftsmanship, 3:4 vertical, warm textured Washi handmade paper background (#F5F1E8) with subtle thin olive-green editorial border lines. Center-lower focal photograph: overhead 30-degree studio still life of a handcrafted matte black Raku ceramic chawan tea bowl filled with vibrant velvety jade-green whisked matcha foam, resting beside a natural bamboo chasen whisk and a tiny mound of luminous ceremonial matcha powder on dark slate. Upper editorial typography grid with crisp alignment combining bold dark-forest serif English title "UJI MATCHA" and elegant vertical Chinese/Kanji characters "宇治抹茶 · 秋季初摘" in refined Song/Mincho serif, paired with a small vermilion-red traditional square seal stamp reading "茶道". Bottom clean horizontal footer strip with crisp small typography: "AUTUMN HARVEST 2026  |  KYOTO CRAFT EXHIBITION  |  京都宇治手作茶展". High-craft gallery print aesthetic, razor-sharp English and CJK character strokes, zero artifacts.
```

<details>
<summary>展开可定制参数模板、中文对照提示词与实测调优笔记</summary>

**可替换参数表（`variables`）**

| 变量占位符 | 默认示例值 | 用途说明 |
|---|---|---|
| `{{ENGLISH_TITLE}}` | `UJI MATCHA` | 左上角深森绿英文衬线主标题。 |
| `{{CJK_VERTICAL_TITLE}}` | `宇治抹茶 · 秋季初摘` | 右侧竖排宋/明朝体中文主标题。 |
| `{{SEAL_TEXT}}` | `茶道` | 红色传统方形印章内的两个汉字。 |

**参数化复用模板**

```text
Refined contemporary bilingual exhibition poster celebrating Japanese Uji matcha craftsmanship, 3:4 vertical, warm textured Washi handmade paper background (#F5F1E8) with subtle thin olive-green editorial border lines. Center-lower focal photograph: overhead 30-degree studio still life of a handcrafted matte black Raku ceramic chawan tea bowl filled with vibrant velvety jade-green whisked matcha foam, resting beside a natural bamboo chasen whisk and a tiny mound of luminous ceremonial matcha powder on dark slate. Upper editorial typography grid with crisp alignment combining bold dark-forest serif English title "{{ENGLISH_TITLE}}" and elegant vertical Chinese/Kanji characters "{{CJK_VERTICAL_TITLE}}" in refined Song/Mincho serif, paired with a small vermilion-red traditional square seal stamp reading "{{SEAL_TEXT}}". Bottom clean horizontal footer strip with crisp small typography: "AUTUMN HARVEST 2026  |  KYOTO CRAFT EXHIBITION  |  京都宇治手作茶展". High-craft gallery print aesthetic, razor-sharp English and CJK character strokes, zero artifacts.
```

**中文语义提示词参考**

```text
当代东方手作工艺双语展览海报，3:4 竖版，温润肌理和纸底纹（#F5F1E8）配纤细橄榄绿杂志线框。中下部核心静物摄影：30 度俯拍深黑石板上的手工哑光黑乐茶碗，碗内盛满细腻翠绿的抹茶绵密茶沫，旁置天然竹制茶筅与一小撮仪式级抹茶粉。上部编辑排版网格巧妙结合深森绿粗衬线英文标题 "UJI MATCHA" 与优雅竖排宋/明朝体中文 "宇治抹茶 · 秋季初摘"，并配一枚精致朱红方形传统印章 "茶道"。底部横栏清晰印有双语页脚 "AUTUMN HARVEST 2026  |  KYOTO CRAFT EXHIBITION  |  京都宇治手作茶展"，画廊印刷级质感，中英字符笔画锐利无误。
```

**实测要点**: 把横向英文主标题、右侧竖排汉字、红色印章和底部双语页脚分区域定位，Nano Banana 3 在同一画面中实现了中英混排零错字与和纸边缘细线对齐。

</details>

---

## Nano Banana 3 高质量写词心法

1. **六要素结构化长句**：按 **主体动作 → 机位景别 → 光影与 Hex 色值 → 材质媒介 → 引号精确文字 → 干净正向约束** 组织提示词，稳定性远高于堆砌零碎标签。
2. **原生透明 PNG 触发口诀**：写明 `isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard`，生成后务必点击页面“下载完整尺寸的图片”保存原文件，不要直接截图以免丢失 Alpha 通道。
3. **复杂信息图与双语排版**：先划分物理版位（例如“左 30% 主图 + 右 70% 七卡 Bento”，或“顶部横排英文 + 右侧竖排中文 + 底部页脚”），再用双引号框定逐字文案。
4. **多轮局部修改不漂移**：后续微调采用 *Keep / Change* 句式（保留原光影与构图，仅将指定标签色号改为 `#E85D4A`）。

## 开发者与站点程序化接入

仓库同时提供标准化 JSON 数据源与 `llms.txt` 索引，方便前端工具站、Prompt Hub 或 AI Agent 直接拉取消费：

```bash
# 获取完整结构化 JSON（含变量、中英文提示词、分辨率与图片路径）
curl -sL https://raw.githubusercontent.com/magiccodelab/awesome-nano-banana-3-prompts/main/data/prompts.json | jq '.prompts | length'

# 获取面向 AI 搜索与 Agent 的 llms.txt 索引
curl -sL https://raw.githubusercontent.com/magiccodelab/awesome-nano-banana-3-prompts/main/llms.txt
```

## 常见问题（FAQ）

**Q：仓库里的效果图都是真实跑出来的吗？**
是的。`assets/showcase/` 下的 10 张图全部于 2026 年 12 月 9 日在 Google Gemini 网页端使用 Nano Banana 3 实测生成，并逐张核对了文字拼写、分辨率及透明通道。

**Q：为什么提示词要按 `prompts/*.json` 单独存放再自动生成 README？**
这样可以确保单条 JSON 成为唯一权威源：人工只需要维护 `prompts/*.json` 和展示图，运行 `bun run build` 即可同步更新中英文 README、分类子页、`data/prompts.json` 与 `llms.txt`，后续扩展到数百上千条也不会乱。

**Q：如何快速把提示词换成我自己的品牌或主题？**
每条提示词卡片下方折叠栏内都附带了 `prompt_template` 与 `variables` 参数说明表，替换 `{{VARIABLE}}` 占位符即可直接套用。

**Q：如何验证下载的透明 PNG 确实带真 Alpha 通道？**
可用 ImageMagick 执行 `identify -format "%[channels] %wx%h %[fx:mean.a]\n" assets/showcase/transparent-3d-clay-sticker-sheet.png`，真透明图片会输出 `srgba` 且透明均值小于 `1.0`。

**Q：如何向本仓库投稿更多 Nano Banana 3 提示词？**
欢迎通过 [Issue 投稿表单](https://github.com/magiccodelab/awesome-nano-banana-3-prompts/issues/new?template=submit-prompt.yml) 或按 [CONTRIBUTING.md](./CONTRIBUTING.md) 提交 PR，附上 JSON 配置与实测效果图即可。

## 开源协议与贡献

本项目基于 [MIT License](./LICENSE) 开源，欢迎通过 [Issue 表单](https://github.com/magiccodelab/awesome-nano-banana-3-prompts/issues/new?template=submit-prompt.yml) 或 [CONTRIBUTING.md](./CONTRIBUTING.md) 提交更多实测作品。
