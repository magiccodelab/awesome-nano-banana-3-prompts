import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { loadDataset, renderArtifacts } from "./build";

function inspectImage(filePath: string): { channels: string; resolution: string; meanAlpha: number } {
  const out = execFileSync(
    "identify",
    ["-format", "%[channels]|%wx%h|%[fx:mean.a]", filePath],
    { encoding: "utf8" }
  ).trim();
  const parts = out.split("|");
  if (parts.length !== 3) {
    throw new Error(`Unexpected identify output for ${filePath}: ${out}`);
  }
  const channels = parts[0]!;
  const resolution = parts[1]!;
  const meanAlpha = Number(parts[2]!);
  return { channels, resolution, meanAlpha };
}

function validate(): void {
  const rootDir = resolve(import.meta.dir, "..");
  const dataset = loadDataset(rootDir);
  const errors: string[] = [];

  for (const prompt of dataset.prompts) {
    const imgPath = join(rootDir, prompt.showcase.path);
    if (!existsSync(imgPath)) {
      errors.push(`Missing showcase image for ${prompt.id}: ${prompt.showcase.path}`);
      continue;
    }

    const stat = statSync(imgPath);
    if (stat.size <= 0) {
      errors.push(`Empty showcase image for ${prompt.id}: ${prompt.showcase.path}`);
      continue;
    }

    const expectedKb = Number((stat.size / 1024).toFixed(1));
    if (Math.abs(expectedKb - prompt.showcase.file_size_kb) > 0.2) {
      errors.push(
        `file_size_kb mismatch for ${prompt.id}: JSON=${prompt.showcase.file_size_kb}, actual=${expectedKb}`
      );
    }

    const meta = inspectImage(imgPath);
    if (meta.resolution !== prompt.showcase.optimized_resolution) {
      errors.push(
        `Resolution mismatch for ${prompt.id}: JSON=${prompt.showcase.optimized_resolution}, actual=${meta.resolution}`
      );
    }

    if (prompt.transparent) {
      if (!meta.channels.includes("a")) {
        errors.push(`Transparent prompt ${prompt.id} lacks alpha channel (${meta.channels})`);
      }
      if (meta.meanAlpha >= 0.99) {
        errors.push(
          `Transparent prompt ${prompt.id} appears opaque (meanAlpha=${meta.meanAlpha})`
        );
      }
    }
  }

  const expectedArtifacts = renderArtifacts(dataset);
  for (const artifact of expectedArtifacts) {
    const targetPath = join(rootDir, artifact.relativePath);
    if (!existsSync(targetPath)) {
      errors.push(`Generated artifact missing: ${artifact.relativePath} (run 'bun run build')`);
      continue;
    }
    const diskContent = readFileSync(targetPath, "utf8");
    if (diskContent !== artifact.content) {
      errors.push(`Generated artifact out of sync: ${artifact.relativePath} (run 'bun run build')`);
    }
  }

  if (errors.length > 0) {
    for (const err of errors) {
      console.error(`ERROR: ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Validated ${dataset.prompts.length} prompts, ${dataset.prompts.length} showcase images, and ${expectedArtifacts.length} generated artifacts with zero drift.`
  );
}

validate();
