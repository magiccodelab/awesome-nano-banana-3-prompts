# 🖥️ UI Mockups & Design Systems (界面样机与设计系统)

> Dark-mode SaaS dashboards, observability consoles, and high-legibility product UI showcase frames.
> 现代暗色 SaaS 数据看板、可观测性控制台与高可读性产品界面演示样机。

[← Back to Main Gallery](../README.md) · [简体中文主页](../README_zh.md) · [JSON Feed](../data/prompts.json) · [magiccodelab/awesome-nano-banana-3-prompts](https://github.com/magiccodelab/awesome-nano-banana-3-prompts)

Total verified prompts in this category: **1**

---

<a id="prompt-008-saas-analytics-dashboard-ui-mockup"></a>
### 008. Dark-Mode AI Observability SaaS Dashboard UI Mockup

Generates a crisp 16:9 Linear/Vercel-inspired dark-mode SaaS dashboard UI mockup inside a frameless macOS browser with legible KPI cards, area chart, and model latency table.

**Category**: 🖥️ UI Mockups & Design Systems · **Ratio**: `16:9` · **Output**: 🖼️ WEBP · **Native**: `2720x1530` (Preview `1600x900` · `38.8 KB`) · **Tags**: `ui-mockup` `saas-dashboard` `dark-mode` `ai-observability` `design-system` `nano-banana-3`

<p align="center">
  <img src="../assets/showcase/saas-analytics-dashboard-ui-mockup.webp" alt="16:9 dark-mode SaaS analytics dashboard UI mockup for PulseTrace showing LLM Production Overview, KPI cards, latency chart, and gemini-nano-banana-3 table rows" width="720" />
</p>

**Copy Verified Prompt**

```text
Ultra-clean modern dark-mode SaaS web application UI design presentation mockup for an AI observability platform named "PulseTrace", 16:9 widescreen. Displayed inside a sleek frameless macOS browser window floating over a subtle radial obsidian-to-indigo gradient background (#090D16 to #111827). Left slim sidebar with clean icons and crisp labels: "Overview", "Traces", "Models", "Costs", "Alerts", "Settings". Top header displays "LLM Production Overview" and a pill badge "Last 24 Hours". Top row shows four refined dark-glass KPI cards with crisp numerals and emerald/amber trend pills: "Total Requests 1.42M (+12.4%)", "Avg Latency 418ms (-8.1%)", "Token Cost $384.20", "Success Rate 99.94%". Main center panel shows a glowing smooth teal-and-violet area chart titled "Request Volume & P95 Latency" with clean axes. Bottom panel displays a neat structured table titled "Recent Model Runs" with columns Model, Latency, Tokens, Status ("gemini-nano-banana-3", "gemini-4-neon", green "200 OK" badges). Linear and Vercel inspired design system, crisp Inter sans-serif typography, 1px hairline borders, pixel-sharp UI legibility.
```

<details>
<summary>Expand customizable template, variables, Chinese translation & verification notes</summary>

**Customizable Variables**

| Placeholder | Default Value | Description |
|---|---|---|
| `{{PRODUCT_NAME}}` | `PulseTrace` | SaaS product brand shown in the sidebar header. |
| `{{DASHBOARD_TITLE}}` | `LLM Production Overview` | Main top header title inside the dashboard. |
| `{{MODEL_ROWS}}` | `"gemini-nano-banana-3", "gemini-4-neon"` | Model names listed inside the Recent Model Runs table. |

**Parameterized Template**

```text
Ultra-clean modern dark-mode SaaS web application UI design presentation mockup for an AI observability platform named "{{PRODUCT_NAME}}", 16:9 widescreen. Displayed inside a sleek frameless macOS browser window floating over a subtle radial obsidian-to-indigo gradient background (#090D16 to #111827). Left slim sidebar with clean icons and crisp labels: "Overview", "Traces", "Models", "Costs", "Alerts", "Settings". Top header displays "{{DASHBOARD_TITLE}}" and a pill badge "Last 24 Hours". Top row shows four refined dark-glass KPI cards with crisp numerals and emerald/amber trend pills: "Total Requests 1.42M (+12.4%)", "Avg Latency 418ms (-8.1%)", "Token Cost $384.20", "Success Rate 99.94%". Main center panel shows a glowing smooth teal-and-violet area chart titled "Request Volume & P95 Latency" with clean axes. Bottom panel displays a neat structured table titled "Recent Model Runs" with columns Model, Latency, Tokens, Status ({{MODEL_ROWS}}, green "200 OK" badges). Linear and Vercel inspired design system, crisp Inter sans-serif typography, 1px hairline borders, pixel-sharp UI legibility.
```

**Chinese Prompt Reference**

```text
超洁净现代暗黑模式 AI 可观测性平台 “PulseTrace” SaaS Web 应用界面演示样机，16:9 宽屏。无边框精简 macOS 浏览器窗口悬浮于曜石黑至深靛蓝径向渐变背景（#090D16 至 #111827）之上。左侧窄边栏带简洁线性图标与清晰导航标签："Overview"、"Traces"、"Models"、"Costs"、"Alerts"、"Settings"。顶部栏显示标题 "LLM Production Overview" 与胶囊徽章 "Last 24 Hours"。第一排 4 张暗色玻璃 KPI 卡片清晰展示核心指标与涨跌标签；中部主面板呈现青绿与紫罗兰双色平滑发光面积图 "Request Volume & P95 Latency"；底部结构化表格 "Recent Model Runs" 精确列出 "gemini-nano-banana-3"、"gemini-4-neon" 与绿色 "200 OK" 状态标签。Linear 与 Vercel 级 1px 细边框设计系统，文字像素级锐利可读。
```

**Verification Notes**: Specifying '1px hairline borders' and exact column/label strings keeps Nano Banana 3 from inventing placeholder lorem-ipsum text inside dashboard tables.

</details>
