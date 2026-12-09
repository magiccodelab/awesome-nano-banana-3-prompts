import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import { loadDataset, renderArtifacts } from "./build";
import { PromptEntrySchema } from "./types";

const ROOT_DIR = resolve(import.meta.dir, "..");

describe("PromptEntrySchema validation", () => {
  test("loads all 10 production prompt JSON files cleanly", () => {
    const dataset = loadDataset(ROOT_DIR);
    expect(dataset.prompts.length).toBe(10);
    expect(dataset.categories.length).toBe(6);
  });

  test("rejects transparent prompt declared as webp", () => {
    const dataset = loadDataset(ROOT_DIR);
    const sample = structuredClone(dataset.prompts[0]!);
    sample.output_format = "webp";
    const parsed = PromptEntrySchema.safeParse(sample);
    expect(parsed.success).toBe(false);
  });

  test("rejects prompt_template missing a declared variable placeholder", () => {
    const dataset = loadDataset(ROOT_DIR);
    const sample = structuredClone(dataset.prompts[0]!);
    sample.prompt_template = sample.prompt_template.replace("{{MASCOT_CHARACTER}}", "fixed fox");
    const parsed = PromptEntrySchema.safeParse(sample);
    expect(parsed.success).toBe(false);
  });

  test("rejects unsupported aspect_ratio", () => {
    const dataset = loadDataset(ROOT_DIR);
    const sample = structuredClone(dataset.prompts[0]!) as Record<string, unknown>;
    sample.aspect_ratio = "21:9";
    const parsed = PromptEntrySchema.safeParse(sample);
    expect(parsed.success).toBe(false);
  });
});

describe("Deterministic artifact rendering", () => {
  test("produces deterministic Simplified Chinese README, English README, llms.txt, JSON feeds, and category pages", () => {
    const dataset = loadDataset(ROOT_DIR);
    const first = renderArtifacts(dataset);
    const second = renderArtifacts(dataset);
    expect(first).toEqual(second);

    const readme = first.find((a) => a.relativePath === "README.md")!;
    const readmeEn = first.find((a) => a.relativePath === "README_en.md")!;
    const llms = first.find((a) => a.relativePath === "llms.txt")!;
    const jsonFeed = first.find((a) => a.relativePath === "data/prompts.json")!;

    for (const p of dataset.prompts) {
      expect(readme.content).toContain(p.showcase.path);
      expect(readme.content).toContain(p.title_zh);
      expect(readmeEn.content).toContain(p.title);
      expect(llms.content).toContain(p.slug);
    }

    const parsedFeed = JSON.parse(jsonFeed.content);
    expect(parsedFeed.stats.total_prompts).toBe(10);
    expect(parsedFeed.stats.transparent_prompts).toBe(2);
    expect(readme.content).not.toContain("## 精选扩展资源与生态链接");
  });

  test("renders featuredLinks section when configured", () => {
    const dataset = loadDataset(ROOT_DIR);
    const cloned = structuredClone(dataset);
    cloned.repo.featuredLinks.push({
      label: "Prompt Hub Web",
      label_zh: "在线提示词库",
      url: "https://example.com/hub",
      description: "Interactive prompt explorer",
      description_zh: "交互式提示词检索工具",
      badge: "Live",
    });

    const rendered = renderArtifacts(cloned);
    const readme = rendered.find((a) => a.relativePath === "README.md")!;
    const readmeEn = rendered.find((a) => a.relativePath === "README_en.md")!;
    expect(readme.content).toContain("## 精选扩展资源与生态链接");
    expect(readme.content).toContain("https://example.com/hub");
    expect(readmeEn.content).toContain("## Featured Resources & Ecosystem");
  });
});
