# 📐 信息图表与工程拆解（Infographics & Technical Blueprints）

> 高信息密度 Bento 网格、工业级爆炸拆解图谱与精准引线标注科普图。
> High-density Bento grids, exploded-view engineering diagrams, and callout-labeled visual explainers with crisp typography.

[← 返回简体中文主页](../README.md) · [English](../README_en.md) · [**🌐 在线体验画廊**](https://www.zisuda.com/tools/nano-banana-3-prompts) · [JSON 数据源](../data/prompts.json) · [magiccodelab/awesome-nano-banana-3-prompts](https://github.com/magiccodelab/awesome-nano-banana-3-prompts)

本分类当前共收录实测提示词：**2** 条

---

<a id="prompt-003-liquid-glass-bento-infographic"></a>
### 003. 8 模块 Apple 液态玻璃 Bento 网格科普信息图

构建 16:9 不对称 8 模块磨砂液态玻璃 Bento 信息图，将左侧写实主产品与右侧 7 块结构化数据卡片精密排版，高频英文与数值零错字。

**分类**：📐 信息图表与工程拆解 · **画幅**：`16:9` · **格式**：🖼️ WEBP · **原图尺寸**：`2720x1530`（展示版 `1600x900` · `63.8 KB`） · **标签**：`信息图表` `Bento网格` `液态玻璃` `科普卡片` `排版设计`

<p align="center">
  <img src="../assets/showcase/liquid-glass-bento-infographic.webp" alt="Nano Banana 3 实测生成的 16:9 苹果液态玻璃 Bento 牛油果营养科普信息图" width="720" />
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
  <img src="../assets/showcase/mechanical-watch-exploded-blueprint.webp" alt="Nano Banana 3 实测生成的 16:9 瑞士陀飞轮机械表轴向爆炸工程蓝图" width="720" />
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
