# 参与贡献（Contributing）

欢迎向 **Google Nano Banana 3 中文精选提示词库** 提交经过实测验证的高质量提示词与效果图！

本仓库的所有提示词均采用「独立结构化 JSON + 实测预览图」作为单一权威数据源，同时服务于创作者浏览与下游 Prompt Hub、站群工具的程序化接入。

## 收录标准

1. **实机出图验收**：提交的提示词须在 Nano Banana 3（`gemini.google.com/app`、`flow.google.com` 或 `gemini-nano-banana-3` API）实际运行并核对效果。
2. **预览图规范**：
   - 透明底素材（`transparent: true`）：必须保存为 32 位 RGBA `.png`（含真实 `srgba` 透明通道，建议长边不超过 `1400px`）。
   - 非透明底作品（`transparent: false`）：优化为高清 `.webp`（建议长边不超过 `1600px`，质量 `84`）。
3. **参数化可复用**：在 `prompt_template` 中至少保留 1 个 `{{VARIABLE}}` 占位符，并在 `variables[]` 中写清默认值与用途说明。
4. **中英双语完整**：提供准确的简体中文（`title_zh`、`summary_zh`、`prompt_zh`、`notes_zh`）及对应英文（`title`、`summary`、`prompt`、`notes`）字段。

## 本地开发与校验流程

```bash
bun install
# 1. 将展示图放入 assets/showcase/<slug>.(png|webp)
# 2. 将结构化条目放入 prompts/<id>-<slug>.json
bun run build
bun run check
```

请勿直接手改 `README.md`、`README_en.md`、`llms.txt`、`categories/*.md` 或 `data/*.json`，这些文件均由 `bun run build` 自动生成并由 CI 强制校验零漂移。
