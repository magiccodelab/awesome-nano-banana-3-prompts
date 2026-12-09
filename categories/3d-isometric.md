# 🏙️ 3D 等距微缩场景（3D Isometric & Dioramas）

> 45 度等距视角建筑剖面与高细节手工微缩景观模型。
> 45-degree isometric architectural cutaways and miniature tactile dioramas with rich interior storytelling.

[← 返回简体中文主页](../README.md) · [English](../README_en.md) · [**🌐 在线体验画廊**](https://www.zisuda.com/tools/nano-banana-3-prompts) · [JSON 数据源](../data/prompts.json) · [magiccodelab/awesome-nano-banana-3-prompts](https://github.com/magiccodelab/awesome-nano-banana-3-prompts)

本分类当前共收录实测提示词：**1** 条

---

<a id="prompt-005-isometric-cyber-ramen-diorama"></a>
### 005. 45° 等距剖面微缩东京深夜拉面馆景观模型

45 度等距俯视视角打造东京小巷深夜拉面店微缩剖面建筑模型，完整呈现暖光红灯笼、蒸汽铜锅、L 型桧木吧台与雨后石板路自行车细节。

**分类**：🏙️ 3D 等距微缩场景 · **画幅**：`1:1` · **格式**：🖼️ WEBP · **原图尺寸**：`2048x2048`（展示版 `1600x1600` · `128 KB`） · **标签**：`3D等距模型` `微缩景观` `东京拉面馆` `建筑剖面` `移轴摄影`

<p align="center">
  <img src="../assets/showcase/isometric-cyber-ramen-diorama.webp" alt="Nano Banana 3 实测生成的 45 度等距剖面东京深夜拉面店 3D 微缩景观模型" width="720" />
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
