import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  CategorySchema,
  RepoConfigSchema,
  PromptEntrySchema,
  type CategoryConfig,
  type PromptEntry,
  type RepoConfig,
} from "./types";

export interface Dataset {
  repo: RepoConfig;
  categories: CategoryConfig[];
  prompts: PromptEntry[];
}

export interface RenderedArtifact {
  relativePath: string;
  content: string;
}

export function loadDataset(rootDir: string): Dataset {
  const repoRaw = JSON.parse(readFileSync(join(rootDir, "config/repo.json"), "utf8"));
  const repo = RepoConfigSchema.parse(repoRaw);

  const catsRaw = JSON.parse(readFileSync(join(rootDir, "config/categories.json"), "utf8"));
  if (!Array.isArray(catsRaw)) {
    throw new Error("config/categories.json must be an array");
  }
  const categories = catsRaw.map((item) => CategorySchema.parse(item));
  const categoryIds = new Set(categories.map((c) => c.id));

  const promptsDir = join(rootDir, "prompts");
  const files = readdirSync(promptsDir)
    .filter((file) => file.endsWith(".json"))
    .sort();

  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const prompts: PromptEntry[] = [];

  for (const file of files) {
    const raw = JSON.parse(readFileSync(join(promptsDir, file), "utf8"));
    const entry = PromptEntrySchema.parse(raw);

    if (!categoryIds.has(entry.category)) {
      throw new Error(`Prompt ${entry.id} references unknown category '${entry.category}'`);
    }
    if (seenIds.has(entry.id)) {
      throw new Error(`Duplicate prompt id '${entry.id}'`);
    }
    if (seenSlugs.has(entry.slug)) {
      throw new Error(`Duplicate prompt slug '${entry.slug}'`);
    }

    seenIds.add(entry.id);
    seenSlugs.add(entry.slug);
    prompts.push(entry);
  }

  prompts.sort((a, b) => a.id.localeCompare(b.id));
  return { repo, categories, prompts };
}

function rawBaseUrl(repo: RepoConfig): string {
  return `https://raw.githubusercontent.com/${repo.owner}/${repo.repo}/${repo.branch}`;
}

function repoWebUrl(repo: RepoConfig): string {
  return `https://github.com/${repo.owner}/${repo.repo}`;
}

function renderTopWebCta(repo: RepoConfig, lang: "en" | "zh"): string {
  const primary = repo.featuredLinks[0];
  if (!primary) return "";
  return lang === "zh"
    ? `🌐 [**在线体验：${primary.label_zh} →**](${primary.url})`
    : `🌐 [**Live Web Experience: ${primary.label} →**](${primary.url})`;
}

function renderFeaturedLinks(repo: RepoConfig, lang: "en" | "zh"): string {
  if (repo.featuredLinks.length === 0) return "";
  const heading = lang === "zh" ? "## 精选扩展资源与生态链接" : "## Featured Resources & Ecosystem";
  const rows = repo.featuredLinks.map((item) => {
    const label = lang === "zh" ? item.label_zh : item.label;
    const desc = lang === "zh" ? (item.description_zh ?? item.description ?? "") : (item.description ?? "");
    const badge = item.badge ? ` \`${item.badge}\`` : "";
    return `- **[${label}](${item.url})**${badge}${desc ? ` — ${desc}` : ""}`;
  });
  return `${heading}\n\n${rows.join("\n")}\n\n---`;
}

function renderPromptCard(
  entry: PromptEntry,
  category: CategoryConfig,
  lang: "en" | "zh",
  imagePrefix: string
): string {
  const title = lang === "zh" ? `${entry.id}. ${entry.title_zh}` : `${entry.id}. ${entry.title}`;
  const summary = lang === "zh" ? entry.summary_zh : entry.summary;
  const alt = lang === "zh" ? entry.showcase.alt_zh : entry.showcase.alt;
  const catName = lang === "zh" ? category.name_zh : category.name;
  const alphaText = entry.transparent
    ? lang === "zh"
      ? "✅ 原生真透明 PNG (srgba)"
      : "✅ True Alpha PNG (srgba)"
    : lang === "zh"
      ? `🖼️ ${entry.showcase.format.toUpperCase()}`
      : `🖼️ ${entry.showcase.format.toUpperCase()}`;

  const varRows = entry.variables
    .map(
      (v) =>
        `| \`{{${v.name}}}\` | \`${v.default_value.replaceAll("|", "\\|")}\` | ${(lang === "zh" ? v.description_zh : v.description).replaceAll("|", "\\|")} |`
    )
    .join("\n");

  const metaLine =
    lang === "zh"
      ? `**分类**：${category.icon} ${catName} · **画幅**：\`${entry.aspect_ratio}\` · **格式**：${alphaText} · **原图尺寸**：\`${entry.showcase.original_resolution}\`（展示版 \`${entry.showcase.optimized_resolution}\` · \`${entry.showcase.file_size_kb} KB\`） · **标签**：${entry.tags_zh.map((t) => `\`${t}\``).join(" ")}`
      : `**Category**: ${category.icon} ${catName} · **Ratio**: \`${entry.aspect_ratio}\` · **Output**: ${alphaText} · **Native**: \`${entry.showcase.original_resolution}\` (Preview \`${entry.showcase.optimized_resolution}\` · \`${entry.showcase.file_size_kb} KB\`) · **Tags**: ${entry.tags.map((t) => `\`${t}\``).join(" ")}`;

  const detailsSummary =
    lang === "zh"
      ? "展开可定制参数模板、中文对照提示词与实测调优笔记"
      : "Expand customizable template, variables, Chinese translation & verification notes";

  const copyHeading = lang === "zh" ? "**直接复制英文原版提示词（已实测出图）**" : "**Copy Verified Prompt**";
  const varHeading = lang === "zh" ? "**可替换参数表（`variables`）**" : "**Customizable Variables**";
  const varTableHeader =
    lang === "zh"
      ? "| 变量占位符 | 默认示例值 | 用途说明 |\n|---|---|---|"
      : "| Placeholder | Default Value | Description |\n|---|---|---|";

  const templateHeading = lang === "zh" ? "**参数化复用模板**" : "**Parameterized Template**";
  const zhHeading = lang === "zh" ? "**中文语义提示词参考**" : "**Chinese Prompt Reference**";
  const notesHeading = lang === "zh" ? "**实测要点**" : "**Verification Notes**";
  const notesBody = lang === "zh" ? entry.notes_zh : entry.notes;

  return [
    `<a id="prompt-${entry.id}-${entry.slug}"></a>`,
    `### ${title}`,
    "",
    summary,
    "",
    metaLine,
    "",
    `<p align="center">`,
    `  <img src="${imagePrefix}${entry.showcase.path}" alt="${alt.replaceAll('"', "&quot;")}" width="720" />`,
    `</p>`,
    "",
    copyHeading,
    "",
    "```text",
    entry.prompt,
    "```",
    "",
    `<details>`,
    `<summary>${detailsSummary}</summary>`,
    "",
    varHeading,
    "",
    varTableHeader,
    varRows,
    "",
    templateHeading,
    "",
    "```text",
    entry.prompt_template,
    "```",
    "",
    zhHeading,
    "",
    "```text",
    entry.prompt_zh,
    "```",
    "",
    `${notesHeading}: ${notesBody}`,
    "",
    `</details>`,
    "",
  ].join("\n");
}

function renderEnglishReadme(dataset: Dataset): string {
  const { repo, categories, prompts } = dataset;
  const catMap = new Map(categories.map((c) => [c.id, c]));
  const counts = new Map<string, number>();
  for (const p of prompts) {
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }
  const latestDate = prompts.reduce((max, p) => (p.verified_at > max ? p.verified_at : max), "2026-12-09");
  const transparentCount = prompts.filter((p) => p.transparent).length;

  const categoryRows = categories
    .map((c) => {
      const count = counts.get(c.id) ?? 0;
      return `| ${c.icon} **${c.name}** | ${count} | ${c.description} | [Jump](#-category-${c.id}) · [Standalone Page](./categories/${c.id}.md) |`;
    })
    .join("\n");

  const quickIndexRows = prompts
    .map((p) => {
      const c = catMap.get(p.category)!;
      const alphaBadge = p.transparent ? "`PNG · srgba`" : "`WebP`";
      return `| \`${p.id}\` | [${p.title}](#prompt-${p.id}-${p.slug}) | ${c.icon} ${c.name} | \`${p.aspect_ratio}\` | ${alphaBadge} | \`${p.showcase.original_resolution}\` |`;
    })
    .join("\n");

  const gallerySections = categories
    .map((c) => {
      const items = prompts.filter((p) => p.category === c.id);
      if (items.length === 0) return "";
      const cards = items.map((item) => renderPromptCard(item, c, "en", "./")).join("\n---\n\n");
      return `<a id="-category-${c.id}"></a>\n## ${c.icon} ${c.name}\n\n> ${c.description}\n\n${cards}`;
    })
    .filter(Boolean)
    .join("\n");

  return [
    `<div align="center">`,
    "",
    `# 🍌 ${repo.title}`,
    "",
    `**${repo.tagline}**`,
    "",
    `![Model](https://img.shields.io/badge/Model-Google_Nano_Banana_3-4285F4?style=flat-square&logo=google) ` +
      `![API ID](https://img.shields.io/badge/API-gemini--nano--banana--3-0EA5E9?style=flat-square) ` +
      `![Prompts](https://img.shields.io/badge/Verified_Prompts-${prompts.length}-10B981?style=flat-square) ` +
      `![Alpha PNG](https://img.shields.io/badge/Native_Alpha_PNG-${transparentCount}-8B5CF6?style=flat-square) ` +
      `![License](https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square)`,
    "",
    `[简体中文](./README.md) · [English](./README_en.md) · [JSON Feed](./data/prompts.json) · [JSON Schema](./schema/prompt.schema.json) · [llms.txt](./llms.txt) · [Contributing](./CONTRIBUTING.md)`,
    ...(repo.featuredLinks.length > 0 ? ["", renderTopWebCta(repo, "en")] : []),
    "",
    `</div>`,
    "",
    `---`,
    "",
    `## What is Awesome Nano Banana 3 Prompts?`,
    "",
    `Google released **Nano Banana 3** (\`${repo.model.apiId}\`) on **${repo.model.releaseDate}**, introducing native RGBA transparent PNG generation, object-level local editing, multi-layer extraction, and high-density multilingual text rendering.`,
    "",
    `Every prompt in this repository is **hand-tested on real Nano Banana 3**, paired with its **actual generated output**, verified resolution/alpha metadata, customizable \`{{VARIABLE}}\` placeholders, and clean Chinese/English translations.`,
    "",
    ...(repo.featuredLinks.length > 0 ? [renderFeaturedLinks(repo, "en"), ""] : []),
    `## Model Snapshot: Google Nano Banana 3 (\`${repo.model.apiId}\`)`,
    "",
    `| Dimension | Verified Specification |`,
    `|---|---|`,
    `| **Model Name / API ID** | ${repo.model.name} (\`${repo.model.apiId}\`) |`,
    `| **Release Date** | ${repo.model.releaseDate} (Verified gallery updated: ${latestDate}) |`,
    `| **Core Capabilities** | ${repo.model.capabilities.join("; ")} |`,
    `| **Verified Entry Points** | ${repo.officialLinks.map((l) => `[${l.label}](${l.url})`).join(" · ")} |`,
    `| **Machine-Readable Feeds** | [\`data/prompts.json\`](./data/prompts.json) · [\`data/prompts.min.json\`](./data/prompts.min.json) · [\`llms.txt\`](./llms.txt) |`,
    "",
    `## Browse by Category`,
    "",
    `| Category | Count | Focus | Links |`,
    `|---|---:|---|---|`,
    categoryRows,
    "",
    `### Quick Prompt Index (${prompts.length} Verified Recipes)`,
    "",
    `| ID | Prompt Title | Category | Ratio | Format | Native Output |`,
    `|---|---|---|---|---|---|`,
    quickIndexRows,
    "",
    `---`,
    "",
    gallerySections,
    `---`,
    "",
    `## Nano Banana 3 Prompt Formula & Best Practices`,
    "",
    `1. **Six-Part Structured Prompting**: Describe **Subject & Action → Camera & Framing → Lighting & Hex Palette → Physical Material & Medium → Exact Quoted Typography → Clean Positive Constraints**.`,
    `2. **Triggering True Alpha Transparent PNGs**: Explicitly state \`isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard\`. Always download the full-resolution file rather than taking a screenshot so the \`srgba\` alpha channel is preserved.`,
    `3. **High-Density Text & CJK Layouts**: Divide the canvas into explicit zones (e.g., 30% left hero column + 70% 7-card Bento grid, or top masthead + bottom-left grid) and wrap exact strings in double quotes.`,
    `4. **Object-Level Follow-Up Edits**: Use the *Keep / Change* pattern in multi-turn conversations (\`Keep the exact camera angle and lighting; change only the label color to #E85D4A...\`) to avoid composition drift.`,
    "",
    `## Programmatic API & Prompt Hub Integration`,
    "",
    `Consume the normalized dataset directly in TypeScript, Python, or AI agents without scraping Markdown:`,
    "",
    "```bash",
    `# Full structured catalog with variables, translations, and image metadata`,
    `curl -sL ${rawBaseUrl(repo)}/data/prompts.json | jq '.prompts | length'`,
    "",
    `# LLM / RAG index`,
    `curl -sL ${rawBaseUrl(repo)}/llms.txt`,
    "```",
    "",
    `## Frequently Asked Questions (FAQ)`,
    "",
    `**Q: Are all showcase images in this repository generated by Nano Banana 3?**`,
    `Yes. Every image under \`assets/showcase/\` was generated directly on Google Gemini Web using Nano Banana 3 and audited for text accuracy, resolution, and (for \`001\` and \`002\`) true \`srgba\` alpha transparency.`,
    "",
    `**Q: Why are the prompts stored as individual JSON files under \`prompts/\`?**`,
    `Each prompt is validated against \`schema/prompt.schema.json\` via Zod. Running \`bun run build\` deterministically regenerates \`README.md\`, \`README_zh.md\`, \`categories/*.md\`, \`data/prompts.json\`, and \`llms.txt\` from one single source of truth.`,
    "",
    `**Q: Can I reuse these prompts with different brands, colors, or languages?**`,
    `Yes. Every entry provides both the exact tested \`prompt\` and a parameterized \`prompt_template\` with \`{{VARIABLE}}\` placeholders and default values.`,
    "",
    `**Q: How do I verify native transparency on downloaded PNGs?**`,
    `Run \`identify -format "%[channels] %wx%h %[fx:mean.a]\\n" assets/showcase/transparent-3d-clay-sticker-sheet.png\` with ImageMagick. Genuine transparent outputs report \`srgba\` with mean alpha below \`1.0\`.`,
    "",
    `**Q: How can I contribute a new Nano Banana 3 prompt?**`,
    `Open a [Prompt Submission Issue](${repoWebUrl(repo)}/issues/new?template=submit-prompt.yml) or read [CONTRIBUTING.md](./CONTRIBUTING.md) to submit a pull request with a validated JSON file and preview image.`,
    "",
    `## License`,
    "",
    `Released under the [MIT License](./LICENSE).`,
    "",
  ]
    .filter((block, idx, arr) => !(block === "" && arr[idx - 1] === ""))
    .join("\n");
}

function renderChineseReadme(dataset: Dataset): string {
  const { repo, categories, prompts } = dataset;
  const catMap = new Map(categories.map((c) => [c.id, c]));
  const counts = new Map<string, number>();
  for (const p of prompts) {
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }
  const latestDate = prompts.reduce((max, p) => (p.verified_at > max ? p.verified_at : max), "2026-12-09");
  const transparentCount = prompts.filter((p) => p.transparent).length;

  const categoryRows = categories
    .map((c) => {
      const count = counts.get(c.id) ?? 0;
      return `| ${c.icon} **${c.name_zh}** | ${count} | ${c.description_zh} | [直达画廊](#-category-${c.id}) · [独立分类页](./categories/${c.id}.md) |`;
    })
    .join("\n");

  const quickIndexRows = prompts
    .map((p) => {
      const c = catMap.get(p.category)!;
      const alphaBadge = p.transparent ? "`PNG · 真透明`" : "`WebP`";
      return `| \`${p.id}\` | [${p.title_zh}](#prompt-${p.id}-${p.slug}) | ${c.icon} ${c.name_zh} | \`${p.aspect_ratio}\` | ${alphaBadge} | \`${p.showcase.original_resolution}\` |`;
    })
    .join("\n");

  const gallerySections = categories
    .map((c) => {
      const items = prompts.filter((p) => p.category === c.id);
      if (items.length === 0) return "";
      const cards = items.map((item) => renderPromptCard(item, c, "zh", "./")).join("\n---\n\n");
      return `<a id="-category-${c.id}"></a>\n## ${c.icon} ${c.name_zh}\n\n> ${c.description_zh}\n\n${cards}`;
    })
    .filter(Boolean)
    .join("\n");

  return [
    `<div align="center">`,
    "",
    `# 🍌 ${repo.title_zh}`,
    "",
    `**${repo.tagline_zh}**`,
    "",
    `![模型](https://img.shields.io/badge/Model-Google_Nano_Banana_3-4285F4?style=flat-square&logo=google) ` +
      `![API ID](https://img.shields.io/badge/API-gemini--nano--banana--3-0EA5E9?style=flat-square) ` +
      `![已验收](https://img.shields.io/badge/Verified_Prompts-${prompts.length}-10B981?style=flat-square) ` +
      `![真透明](https://img.shields.io/badge/Native_Alpha_PNG-${transparentCount}-8B5CF6?style=flat-square) ` +
      `![协议](https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square)`,
    "",
    `[简体中文](./README.md) · [English](./README_en.md) · [JSON 数据源](./data/prompts.json) · [Schema 规范](./schema/prompt.schema.json) · [llms.txt](./llms.txt) · [参与贡献](./CONTRIBUTING.md)`,
    ...(repo.featuredLinks.length > 0 ? ["", renderTopWebCta(repo, "zh")] : []),
    "",
    `</div>`,
    "",
    `---`,
    "",
    `## 这个仓库解决什么问题？`,
    "",
    `Google 于 **${repo.model.releaseDate}** 正式发布 **Nano Banana 3**（API 模型 ID：\`${repo.model.apiId}\`），将 AI 生图从“抽卡出扁平图”推进到**原生 RGBA 真透明 PNG、对象级局部改图、图层拆解/SVG 与高密度精准排版**阶段。`,
    "",
    `本仓库拒绝空洞凑数的简单提示词，收录的每一条案例都经过 **Google Gemini 网页端（Nano Banana 3）实机出图验收**，提供可一键复制的英文原版提示词、中文语义对照、\`{{VARIABLE}}\` 参数化模板与实测高清效果图。`,
    "",
    ...(repo.featuredLinks.length > 0 ? [renderFeaturedLinks(repo, "zh"), ""] : []),
    `## Nano Banana 3 模型核心能力速查`,
    "",
    `| 维度 | 实测与官方规格 |`,
    `|---|---|`,
    `| **模型名称 / API ID** | ${repo.model.name}（\`${repo.model.apiId}\`） |`,
    `| **发布日期** | ${repo.model.releaseDate}（本库最近实测校验：${latestDate}） |`,
    `| **核心新特性** | ${repo.model.capabilities_zh.join("；")} |`,
    `| **官方可用入口** | ${repo.officialLinks.map((l) => `[${l.label_zh}](${l.url})`).join(" · ")} |`,
    `| **开发者数据接口** | [\`data/prompts.json\`](./data/prompts.json) · [\`data/prompts.min.json\`](./data/prompts.min.json) · [\`llms.txt\`](./llms.txt) |`,
    "",
    `## 分类导航与全部提示词速览`,
    "",
    `| 分类 | 数量 | 适用场景 | 跳转入口 |`,
    `|---|---:|---|---|`,
    categoryRows,
    "",
    `### 全部 ${prompts.length} 条实测提示词总表`,
    "",
    `| 编号 | 提示词标题 | 所属分类 | 画幅 | 格式 | 原图分辨率 |`,
    `|---|---|---|---|---|---|`,
    quickIndexRows,
    "",
    `---`,
    "",
    gallerySections,
    `---`,
    "",
    `## Nano Banana 3 高质量写词心法`,
    "",
    `1. **六要素结构化长句**：按 **主体动作 → 机位景别 → 光影与 Hex 色值 → 材质媒介 → 引号精确文字 → 干净正向约束** 组织提示词，稳定性远高于堆砌零碎标签。`,
    `2. **原生透明 PNG 触发口诀**：写明 \`isolated on a completely transparent background with alpha transparency, no solid background, no checkerboard\`，生成后务必点击页面“下载完整尺寸的图片”保存原文件，不要直接截图以免丢失 Alpha 通道。`,
    `3. **复杂信息图与双语排版**：先划分物理版位（例如“左 30% 主图 + 右 70% 七卡 Bento”，或“顶部横排英文 + 右侧竖排中文 + 底部页脚”），再用双引号框定逐字文案。`,
    `4. **多轮局部修改不漂移**：后续微调采用 *Keep / Change* 句式（保留原光影与构图，仅将指定标签色号改为 \`#E85D4A\`）。`,
    "",
    `## 开发者与站点程序化接入`,
    "",
    `仓库同时提供标准化 JSON 数据源与 \`llms.txt\` 索引，方便前端工具站、Prompt Hub 或 AI Agent 直接拉取消费：`,
    "",
    "```bash",
    `# 获取完整结构化 JSON（含变量、中英文提示词、分辨率与图片路径）`,
    `curl -sL ${rawBaseUrl(repo)}/data/prompts.json | jq '.prompts | length'`,
    "",
    `# 获取面向 AI 搜索与 Agent 的 llms.txt 索引`,
    `curl -sL ${rawBaseUrl(repo)}/llms.txt`,
    "```",
    "",
    `## 常见问题（FAQ）`,
    "",
    `**Q：仓库里的效果图都是真实跑出来的吗？**`,
    `是的。\`assets/showcase/\` 下的 10 张图全部于 2026 年 12 月 9 日在 Google Gemini 网页端使用 Nano Banana 3 实测生成，并逐张核对了文字拼写、分辨率及透明通道。`,
    "",
    `**Q：为什么提示词要按 \`prompts/*.json\` 单独存放再自动生成 README？**`,
    `这样可以确保单条 JSON 成为唯一权威源：人工只需要维护 \`prompts/*.json\` 和展示图，运行 \`bun run build\` 即可同步更新中英文 README、分类子页、\`data/prompts.json\` 与 \`llms.txt\`，后续扩展到数百上千条也不会乱。`,
    "",
    `**Q：如何快速把提示词换成我自己的品牌或主题？**`,
    `每条提示词卡片下方折叠栏内都附带了 \`prompt_template\` 与 \`variables\` 参数说明表，替换 \`{{VARIABLE}}\` 占位符即可直接套用。`,
    "",
    `**Q：如何验证下载的透明 PNG 确实带真 Alpha 通道？**`,
    `可用 ImageMagick 执行 \`identify -format "%[channels] %wx%h %[fx:mean.a]\\n" assets/showcase/transparent-3d-clay-sticker-sheet.png\`，真透明图片会输出 \`srgba\` 且透明均值小于 \`1.0\`。`,
    "",
    `**Q：如何向本仓库投稿更多 Nano Banana 3 提示词？**`,
    `欢迎通过 [Issue 投稿表单](${repoWebUrl(repo)}/issues/new?template=submit-prompt.yml) 或按 [CONTRIBUTING.md](./CONTRIBUTING.md) 提交 PR，附上 JSON 配置与实测效果图即可。`,
    "",
    `## 开源协议与贡献`,
    "",
    `本项目基于 [MIT License](./LICENSE) 开源，欢迎通过 [Issue 表单](${repoWebUrl(repo)}/issues/new?template=submit-prompt.yml) 或 [CONTRIBUTING.md](./CONTRIBUTING.md) 提交更多实测作品。`,
    "",
  ]
    .filter((block, idx, arr) => !(block === "" && arr[idx - 1] === ""))
    .join("\n");
}

function renderCategoryPage(category: CategoryConfig, prompts: PromptEntry[], repo: RepoConfig): string {
  const items = prompts.filter((p) => p.category === category.id);
  const cards = items.map((item) => renderPromptCard(item, category, "zh", "../")).join("\n---\n\n");
  const primaryWeb = repo.featuredLinks[0];
  const navParts = [
    `[← 返回简体中文主页](../README.md)`,
    `[English](../README_en.md)`,
    ...(primaryWeb ? [`[**🌐 在线体验画廊**](${primaryWeb.url})`] : []),
    `[JSON 数据源](../data/prompts.json)`,
    `[${repo.owner}/${repo.repo}](${repoWebUrl(repo)})`,
  ];

  return [
    `# ${category.icon} ${category.name_zh}（${category.name}）`,
    "",
    `> ${category.description_zh}`,
    `> ${category.description}`,
    "",
    navParts.join(" · "),
    "",
    `本分类当前共收录实测提示词：**${items.length}** 条`,
    "",
    `---`,
    "",
    cards,
  ].join("\n");
}

function renderLlmsTxt(dataset: Dataset): string {
  const { repo, categories, prompts } = dataset;
  const raw = rawBaseUrl(repo);
  const web = repoWebUrl(repo);
  const catMap = new Map(categories.map((c) => [c.id, c]));

  const lines: string[] = [
    `# ${repo.title_zh} (${repo.title})`,
    "",
    `> ${repo.tagline_zh}`,
    `> ${repo.tagline}`,
    "",
    `- 模型: ${repo.model.name} (${repo.model.apiId})，发布于 ${repo.model.releaseDate}`,
    `- 仓库主页: ${web}`,
    ...repo.featuredLinks.map((item) => `- 在线体验入口: ${item.url} (${item.label_zh})`),
    `- 简体中文主页: ${raw}/README.md`,
    `- 英文主页: ${raw}/README_en.md`,
    `- 结构化 JSON 数据源: ${raw}/data/prompts.json`,
    `- JSON Schema: ${raw}/schema/prompt.schema.json`,
    "",
    `## 核心能力`,
    ...repo.model.capabilities_zh.map((c) => `- ${c}`),
    "",
    `## 分类目录`,
    ...categories.map((c) => `- ${c.id}: ${c.name_zh} (${c.name}) — ${c.description_zh}`),
    "",
    `## 已实测提示词清单（共 ${prompts.length} 条）`,
    "",
  ];

  for (const p of prompts) {
    const cat = catMap.get(p.category)!;
    lines.push(`### ${p.id}. ${p.title_zh} (${p.title})`);
    lines.push(`- Slug: ${p.slug}`);
    lines.push(`- 分类: ${cat.id} (${cat.name_zh})`);
    lines.push(`- 画幅: ${p.aspect_ratio}`);
    lines.push(`- 输出格式: ${p.output_format} (transparent: ${p.transparent})`);
    lines.push(`- 实测预览图 URL: ${raw}/${p.showcase.path}`);
    lines.push(`- 原生分辨率: ${p.showcase.original_resolution}`);
    lines.push(`- 标签: ${p.tags_zh.join(", ")} / ${p.tags.join(", ")}`);
    lines.push(`- 可定制变量: ${p.variables.map((v) => `${v.name} (默认: ${v.default_value})`).join("; ")}`);
    lines.push(`- 中文提示词参考: ${p.prompt_zh}`);
    lines.push(`- 英文实测原版 Prompt: ${p.prompt}`);
    lines.push(`- 参数化模板: ${p.prompt_template}`);
    lines.push("");
  }

  return lines.join("\n");
}

function renderPromptsJson(dataset: Dataset): { pretty: string; minified: string } {
  const { repo, categories, prompts } = dataset;
  const raw = rawBaseUrl(repo);
  const latestVerifiedAt = prompts.reduce(
    (max, p) => (p.verified_at > max ? p.verified_at : max),
    "2026-12-09"
  );

  const counts = new Map<string, number>();
  for (const p of prompts) {
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }

  const payload = {
    schema_version: "1.0.0",
    latest_verified_at: latestVerifiedAt,
    repository: {
      owner: repo.owner,
      name: repo.repo,
      url: repoWebUrl(repo),
      raw_base_url: raw,
      model: repo.model,
      official_links: repo.officialLinks,
      featured_links: repo.featuredLinks,
    },
    stats: {
      total_prompts: prompts.length,
      transparent_prompts: prompts.filter((p) => p.transparent).length,
      categories: categories.map((c) => ({
        ...c,
        count: counts.get(c.id) ?? 0,
      })),
    },
    prompts: prompts.map((p) => ({
      ...p,
      showcase: {
        ...p.showcase,
        raw_url: `${raw}/${p.showcase.path}`,
      },
    })),
  };

  return {
    pretty: `${JSON.stringify(payload, null, 2)}\n`,
    minified: `${JSON.stringify(payload)}\n`,
  };
}

export function renderArtifacts(dataset: Dataset): RenderedArtifact[] {
  const { pretty, minified } = renderPromptsJson(dataset);
  const artifacts: RenderedArtifact[] = [
    { relativePath: "README.md", content: renderChineseReadme(dataset) },
    { relativePath: "README_en.md", content: renderEnglishReadme(dataset) },
    { relativePath: "llms.txt", content: renderLlmsTxt(dataset) },
    { relativePath: "data/prompts.json", content: pretty },
    { relativePath: "data/prompts.min.json", content: minified },
  ];

  for (const category of dataset.categories) {
    artifacts.push({
      relativePath: `categories/${category.id}.md`,
      content: renderCategoryPage(category, dataset.prompts, dataset.repo),
    });
  }

  return artifacts;
}

if (import.meta.main) {
  const rootDir = resolve(import.meta.dir, "..");
  const dataset = loadDataset(rootDir);
  const artifacts = renderArtifacts(dataset);

  mkdirSync(join(rootDir, "data"), { recursive: true });
  mkdirSync(join(rootDir, "categories"), { recursive: true });

  for (const artifact of artifacts) {
    writeFileSync(join(rootDir, artifact.relativePath), artifact.content, "utf8");
  }

  console.log(
    `Built ${artifacts.length} artifacts from ${dataset.prompts.length} prompts across ${dataset.categories.length} categories.`
  );
}
