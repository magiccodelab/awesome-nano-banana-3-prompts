# 🖥️ 界面样机与设计系统（UI Mockups & Design Systems）

> 现代暗色 SaaS 数据看板、可观测性控制台与高可读性产品界面演示样机。
> Dark-mode SaaS dashboards, observability consoles, and high-legibility product UI showcase frames.

[← 返回简体中文主页](../README.md) · [English](../README_en.md) · [**🌐 在线体验画廊**](https://www.zisuda.com/tools/nano-banana-3-prompts) · [JSON 数据源](../data/prompts.json) · [magiccodelab/awesome-nano-banana-3-prompts](https://github.com/magiccodelab/awesome-nano-banana-3-prompts)

本分类当前共收录实测提示词：**1** 条

---

<a id="prompt-008-saas-analytics-dashboard-ui-mockup"></a>
### 008. Linear 级暗黑模式 AI 可观测性 SaaS 数据看板 UI 样机

16:9 无边框 macOS 浏览器暗色 SaaS 控制台 UI 演示样机，包含左侧导航、4 张玻璃 KPI 卡片、双线面积图与模型耗时明细表，界面文字清晰可用。

**分类**：🖥️ 界面样机与设计系统 · **画幅**：`16:9` · **格式**：🖼️ WEBP · **原图尺寸**：`2720x1530`（展示版 `1600x900` · `38.8 KB`） · **标签**：`UI样机` `SaaS看板` `暗黑模式` `界面设计` `数据可视化`

<p align="center">
  <img src="../assets/showcase/saas-analytics-dashboard-ui-mockup.webp" alt="Nano Banana 3 实测生成的 PulseTrace 暗黑模式 AI 可观测性 SaaS 看板 UI 样机" width="720" />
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
