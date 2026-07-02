import { z } from "zod";

export const targetSchema = z.enum(["eve"]);
export type Target = z.infer<typeof targetSchema>;

export const runtimeSchema = z.enum(["vercel", "node", "cloudflare"]);
export type Runtime = z.infer<typeof runtimeSchema>;

// Connections are not declared in atom.json — they are derived from the files
// under agent/connections/ by the registry generator (eve itself is
// filesystem-discovered, so the files are the source of truth).
export const connectionSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["mcp", "openapi"]),
  auth: z.enum(["none", "env", "vercel-connect"])
}).strict();
export type AtomConnection = z.infer<typeof connectionSchema>;

// A remote skill the agent depends on but does not vendor. Resolved from skills.sh
// at install time and written into the framework's skills dir, so a shared skill
// (e.g. a marketing playbook) lives once at its source and is referenced by many agents.
// `ref` is the skills.sh install id, e.g. "coreyhaines31/marketingskills@copywriting"
// (owner/repo, optionally @skill to pick one skill from a multi-skill repo).
export const remoteSkillSchema = z.object({
  ref: z.string().regex(/^[a-z0-9][a-z0-9._-]*(?:\/[a-z0-9][a-z0-9._-]*)+(?:@[a-z0-9][a-z0-9._-]*)?$/i)
}).strict();
export type RemoteSkill = z.infer<typeof remoteSkillSchema>;

export const externalSourceSchema = z.object({
  type: z.literal("external-template"),
  repo: z.string().regex(/^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i),
  url: z.string().url(),
  cloneUrl: z.string().url()
}).strict();
export type ExternalSource = z.infer<typeof externalSourceSchema>;

// README.md frontmatter is the agent's manifest: catalog copy plus install
// mechanics. Everything else is derived by the registry build — name from the
// directory, title from the README H1, family from taxonomy.json, connections
// from the agent/connections files.
export const readmeFrontmatterSchema = z.object({
  description: z.string().min(1),
  category: z.string().min(1),
  author: z.object({
    name: z.string().min(1),
    handle: z.string().optional(),
    url: z.string().url().optional()
  }).strict().optional(),
  integrations: z.array(z.string()).default([]),
  version: z.string().min(1).default("0.1.0"),
  dependencies: z.array(z.string().min(1)).default([]),
  // Owned skills live as files under agent/skills/ and are copied on install.
  // This array declares remote skills pulled from skills.sh at install time instead.
  skills: z.array(remoteSkillSchema).default([]),
  source: externalSourceSchema.optional()
}).strict();
export type ReadmeFrontmatter = z.infer<typeof readmeFrontmatterSchema>;

// The full catalog record: authored frontmatter plus the derived facts.
export interface AtomManifest extends ReadmeFrontmatter {
  name: string;
  title: string;
  family: string;
}

// SETUP.md frontmatter: the machine-readable half of an agent's setup story.
// The body of the same file carries the walkthrough (how to obtain and verify
// each credential), so the facts and the prose cannot drift apart.
export const setupEnvVarSchema = z.object({
  name: z.string().regex(/^[A-Z][A-Z0-9_]*$/),
  description: z.string().min(1),
  url: z.string().url().optional(),
  optional: z.boolean().default(false)
}).strict();
export type SetupEnvVar = z.infer<typeof setupEnvVarSchema>;

// Non-secret project settings the user fills into the <!-- project-config -->
// block at the top of agent/instructions.md.
export const setupConfigFieldSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  example: z.string().min(1).optional(),
  optional: z.boolean().default(false)
}).strict();
export type SetupConfigField = z.infer<typeof setupConfigFieldSchema>;

export const setupFrontmatterSchema = z.object({
  env: z.array(setupEnvVarSchema).default([]),
  config: z.array(setupConfigFieldSchema).default([])
}).strict();
export type SetupFrontmatter = z.infer<typeof setupFrontmatterSchema>;

export const atomEveConfigSchema = z.object({
  $schema: z.string().url().optional(),
  target: targetSchema,
  runtime: runtimeSchema.optional(),
  sourceRoot: z.string().default("src"),
  registry: z.string().default("elie222/atom-eve")
}).strict();
export type AtomEveConfig = z.infer<typeof atomEveConfigSchema>;

export const catalogConfigSchema = z.object({
  featured: z.array(z.string()).default([]),
  homepageOrder: z.array(z.string()).default([])
}).strict();
export type CatalogConfig = z.infer<typeof catalogConfigSchema>;

export const taxonomySchema = z.object({
  families: z.array(z.string()).min(1),
  categories: z.array(
    z.object({
      id: z.string().min(1),
      family: z.string().min(1),
      label: z.string().min(1)
    }).strict()
  )
}).strict();
export type Taxonomy = z.infer<typeof taxonomySchema>;
