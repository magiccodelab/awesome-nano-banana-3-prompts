import { z } from "zod";

export const CategorySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  name_zh: z.string().min(2),
  icon: z.string().min(1),
  description: z.string().min(10),
  description_zh: z.string().min(6),
});

export type CategoryConfig = z.infer<typeof CategorySchema>;

export const LinkItemSchema = z.object({
  label: z.string().min(2),
  label_zh: z.string().min(2),
  url: z.string().url(),
  description: z.string().optional(),
  description_zh: z.string().optional(),
  badge: z.string().optional(),
});

export const RepoConfigSchema = z.object({
  owner: z.string().min(1),
  repo: z.string().min(1),
  branch: z.string().min(1),
  title: z.string().min(3),
  title_zh: z.string().min(3),
  tagline: z.string().min(10),
  tagline_zh: z.string().min(10),
  model: z.object({
    name: z.string().min(2),
    apiId: z.string().min(2),
    releaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    capabilities: z.array(z.string().min(3)).min(1),
    capabilities_zh: z.array(z.string().min(3)).min(1),
  }),
  officialLinks: z.array(LinkItemSchema).min(1),
  featuredLinks: z.array(LinkItemSchema),
});

export type RepoConfig = z.infer<typeof RepoConfigSchema>;

export const PromptVariableSchema = z.object({
  name: z.string().regex(/^[A-Z][A-Z0-9_]*$/),
  default_value: z.string().min(1),
  description: z.string().min(3),
  description_zh: z.string().min(2),
});

export const PromptEntrySchema = z
  .object({
    id: z.string().regex(/^\d{3,}$/),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(3),
    title_zh: z.string().min(2),
    summary: z.string().min(10),
    summary_zh: z.string().min(6),
    category: z.string().min(2),
    model: z.literal("nano-banana-3"),
    api_model_id: z.literal("gemini-nano-banana-3"),
    aspect_ratio: z.enum(["1:1", "3:4", "4:3", "16:9", "9:16"]),
    output_format: z.enum(["png", "webp"]),
    transparent: z.boolean(),
    need_reference_images: z.boolean(),
    difficulty: z.enum(["intermediate", "advanced", "expert"]),
    capabilities: z.array(z.string().min(2)).min(1),
    tags: z.array(z.string().min(2)).min(2),
    tags_zh: z.array(z.string().min(2)).min(2),
    variables: z.array(PromptVariableSchema).min(1),
    prompt: z.string().min(50),
    prompt_template: z.string().min(50),
    prompt_zh: z.string().min(30),
    notes: z.string().min(10),
    notes_zh: z.string().min(6),
    showcase: z.object({
      path: z.string().regex(/^assets\/showcase\/[a-z0-9-]+\.(png|webp)$/),
      alt: z.string().min(10),
      alt_zh: z.string().min(6),
      original_resolution: z.string().regex(/^\d+x\d+$/),
      optimized_resolution: z.string().regex(/^\d+x\d+$/),
      file_size_kb: z.number().positive(),
      format: z.enum(["png", "webp"]),
      has_alpha: z.boolean(),
    }),
    verified_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    verified_on: z.string().min(5),
    author: z.object({
      name: z.string().min(1),
      url: z.string().url(),
    }),
  })
  .strict()
  .superRefine((entry, ctx) => {
    if (entry.transparent && entry.output_format !== "png") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Transparent prompts must use output_format='png'",
        path: ["output_format"],
      });
    }
    if (entry.transparent !== entry.showcase.has_alpha) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "showcase.has_alpha must match transparent",
        path: ["showcase", "has_alpha"],
      });
    }
    if (entry.output_format !== entry.showcase.format) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "showcase.format must match output_format",
        path: ["showcase", "format"],
      });
    }
    if (!entry.showcase.path.endsWith(`.${entry.showcase.format}`)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "showcase.path extension must match showcase.format",
        path: ["showcase", "path"],
      });
    }
    for (const variable of entry.variables) {
      const token = `{{${variable.name}}}`;
      if (!entry.prompt_template.includes(token)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `prompt_template must contain placeholder ${token}`,
          path: ["prompt_template"],
        });
      }
    }
  });

export type PromptEntry = z.infer<typeof PromptEntrySchema>;
