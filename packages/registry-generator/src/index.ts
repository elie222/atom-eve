import { promises as fs } from "node:fs";
import path from "node:path";
import { readLocalInstallFiles, walk, type InstallFileSpec } from "@atom-eve/install-map";
import {
  catalogConfigSchema,
  readmeFrontmatterSchema,
  setupFrontmatterSchema,
  taxonomySchema,
  type AtomConnection,
  type AtomManifest,
  type CatalogConfig,
  type SetupFrontmatter,
  type Taxonomy
} from "@atom-eve/schemas";
import { parse as parseYaml } from "yaml";

type RegistryManifest = AtomManifest & {
  repoPath: string;
  scheduled: boolean;
  setup: SetupFrontmatter;
  connections: AtomConnection[];
};

export interface RegistryFile extends InstallFileSpec {}

export interface ResolvedRegistryFile extends RegistryFile {
  content: string;
}

export interface SourceRegistryItem {
  name: string;
  type: "registry:block";
  title: string;
  description: string;
  dependencies?: string[];
  files: RegistryFile[];
}

export interface RegistryItem extends SourceRegistryItem {
  dependencies: string[];
  files: ResolvedRegistryFile[];
  meta: {
    atom: string;
    version: string;
    env: SetupFrontmatter["env"];
    config: SetupFrontmatter["config"];
    connections: AtomConnection[];
    skills: RegistryManifest["skills"];
  };
}

export interface SiteIndexItem {
  name: string;
  title: string;
  description: string;
  category: string;
  family: string;
  author: RegistryManifest["author"];
  version: string;
  integrations: string[];
  connections: AtomConnection[];
  env: SetupFrontmatter["env"];
  config: SetupFrontmatter["config"];
  skills: RegistryManifest["skills"];
  source: RegistryManifest["source"];
  scheduled: boolean;
  repoPath: string;
  featured: boolean;
  order: number | null;
}

export async function generateRegistry(rootDir: string): Promise<void> {
  const taxonomy = await readTaxonomy(rootDir);
  const catalogConfig = await readCatalogConfig(rootDir);
  const manifests = await readManifests(rootDir, taxonomy);
  await assertUniqueNames(manifests);
  validateCatalogConfig(catalogConfig, manifests);

  const publicR = path.join(rootDir, "public", "r");
  await fs.rm(publicR, { recursive: true, force: true });
  await fs.mkdir(publicR, { recursive: true });

  const sourceItems: SourceRegistryItem[] = [];
  const siteItems: SiteIndexItem[] = [];

  const orderedManifests = orderManifests(manifests, catalogConfig);
  for (const manifest of orderedManifests) {
    siteItems.push(toSiteIndexItem(manifest, catalogConfig));
    if (isExternalTemplate(manifest)) continue;
    const item = await createRegistryItem(rootDir, manifest);
    sourceItems.push(toSourceRegistryItem(item));
    await writeJson(path.join(publicR, `${item.name}.json`), item);
  }

  await writeJson(path.join(rootDir, "public", "index.json"), { items: siteItems });
  await writeJson(path.join(rootDir, "registry.json"), {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "atom-eve",
    homepage: "https://www.atomeve.dev",
    items: sourceItems
  });
}

function toSourceRegistryItem(item: RegistryItem): SourceRegistryItem {
  return {
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    ...(item.dependencies.length > 0 ? { dependencies: item.dependencies } : {}),
    files: item.files.map(({ content: _content, ...file }) => file)
  };
}

export async function readManifests(rootDir: string, taxonomy: Taxonomy): Promise<RegistryManifest[]> {
  const registryDir = path.join(rootDir, "registry");
  const entries = await fs.readdir(registryDir, { withFileTypes: true }).catch(() => []);
  const sharedScripts = await readSharedSandboxScripts(registryDir);
  const manifests: RegistryManifest[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
    const name = entry.name;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) throw new Error(`registry/${name}: agent directories are kebab-case`);
    const agentDir = path.join(registryDir, name);
    const readme = await fs.readFile(path.join(agentDir, "README.md"), "utf8").catch(() => undefined);
    if (readme === undefined) {
      // In-progress scaffold with no README yet. Skip it rather than crash the
      // whole build, so a half-created agent never blocks generating the rest.
      console.warn(`Skipping registry/${name}: no README.md yet`);
      continue;
    }

    const manifest = parseAgentReadme(name, readme, taxonomy);

    let setup: SetupFrontmatter = { env: [], config: [] };
    let connections: AtomConnection[] = [];
    if (!isExternalTemplate(manifest)) {
      await validateAgentStructure(agentDir, manifest);
      setup = await readSetup(agentDir, manifest);
      connections = await deriveConnections(agentDir);
      await validateEnvUsage(agentDir, manifest, setup);
      await validateConfigBlock(agentDir, manifest, setup);
      await validateSharedSandboxScripts(agentDir, manifest, sharedScripts);
    }

    const repoPath = `registry/${name}`;
    manifests.push({
      ...manifest,
      repoPath,
      scheduled: !isExternalTemplate(manifest) && await hasScheduleFiles(rootDir, repoPath),
      setup,
      connections
    });
  }

  return manifests.sort((a, b) => a.name.localeCompare(b.name));
}

// README.md is the agent's manifest: frontmatter carries the authored catalog
// and install facts; the H1 is the title; the directory is the name; family
// follows from the category via taxonomy.json.
function parseAgentReadme(name: string, readme: string, taxonomy: Taxonomy): AtomManifest {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(readme);
  if (!match) throw new Error(`${name}: README.md is missing YAML frontmatter`);
  let frontmatter;
  try {
    frontmatter = readmeFrontmatterSchema.parse(parseYaml(match[1]));
  } catch (error) {
    throw new Error(`${name}: README.md frontmatter is invalid: ${error instanceof Error ? error.message : String(error)}`);
  }

  const body = readme.slice(match[0].length);
  const title = /^#\s+(.+?)\s*$/m.exec(body)?.[1];
  if (!title) throw new Error(`${name}: README.md needs an H1 title`);
  if (!/^##\s+What it does\s*$/im.test(body)) throw new Error(`${name}: README.md is missing "## What it does"`);
  if (/^##\s+Setup\s*$/im.test(body)) throw new Error(`${name}: README.md must omit "## Setup"; setup lives in SETUP.md`);

  const category = taxonomy.categories.find((item) => item.id === frontmatter.category);
  if (!category) throw new Error(`${name}: unknown category ${frontmatter.category}`);

  return { ...frontmatter, name, title, family: category.family };
}

// SETUP.md: frontmatter declares the agent's env vars and project config; the
// body is the walkthrough. Required for every installable agent so the site,
// the CLI, and setup assistants all read one authored source.
async function readSetup(agentDir: string, manifest: AtomManifest): Promise<SetupFrontmatter> {
  const content = await fs.readFile(path.join(agentDir, "SETUP.md"), "utf8").catch(() => {
    throw new Error(`${manifest.name} is missing SETUP.md`);
  });
  const match = /^---\n([\s\S]*?)\n---\n/.exec(content);
  if (!match) throw new Error(`${manifest.name} SETUP.md is missing YAML frontmatter`);
  try {
    return setupFrontmatterSchema.parse(parseYaml(match[1]));
  } catch (error) {
    throw new Error(`${manifest.name} SETUP.md frontmatter is invalid: ${error instanceof Error ? error.message : String(error)}`);
  }
}

// Connections are files (eve discovers them from the filesystem), so the
// catalog derives them instead of asking authors to re-declare them.
async function deriveConnections(agentDir: string): Promise<AtomConnection[]> {
  const dir = path.join(agentDir, "agent", "connections");
  const files = await walk(dir).catch(() => []);
  const connections: AtomConnection[] = [];
  for (const file of files.filter((f) => f.endsWith(".ts")).sort()) {
    const content = await fs.readFile(file, "utf8");
    const type = content.includes("defineOpenAPIConnection")
      ? "openapi"
      : content.includes("defineMcpClientConnection")
        ? "mcp"
        : undefined;
    if (!type) {
      throw new Error(`${path.relative(agentDir, file)} uses an unrecognized connection helper; extend deriveConnections`);
    }
    connections.push({
      name: path.basename(file, ".ts"),
      type,
      // Vercel Connect connections may also read env for extras, so check the
      // Connect import first.
      auth: content.includes("@vercel/connect")
        ? "vercel-connect"
        : content.includes("process.env.")
          ? "env"
          : "none"
    });
  }
  return connections;
}

// Runtime env vars the framework itself owns; agent code may read these
// without declaring them in SETUP.md.
const UNDECLARED_ENV_ALLOWLIST = new Set(["AGENT_MODEL", "NODE_ENV", "VERCEL", "CI"]);

// Every env var the shipped code reads must be declared in SETUP.md, so the
// setup story can never silently miss a credential. The reverse is allowed:
// declared vars may be consumed by sandboxed CLIs rather than process.env.
async function validateEnvUsage(agentDir: string, manifest: AtomManifest, setup: SetupFrontmatter) {
  const declared = new Set(setup.env.map((entry) => entry.name));
  const files = await walk(path.join(agentDir, "agent")).catch(() => []);
  for (const file of files.filter((f) => f.endsWith(".ts"))) {
    const content = await fs.readFile(file, "utf8");
    for (const match of content.matchAll(/process\.env(?:\.([A-Z][A-Z0-9_]*)|\[["']([A-Z][A-Z0-9_]*)["']\])/g)) {
      const name = (match[1] ?? match[2])!;
      if (declared.has(name) || UNDECLARED_ENV_ALLOWLIST.has(name)) continue;
      throw new Error(
        `${manifest.name}: ${path.relative(agentDir, file)} reads process.env.${name}, which SETUP.md does not declare`
      );
    }
  }
}

// Shared sandbox setup scripts are authored once in registry/_common/sandbox/.
// Agents carry real copies (symlinks break raw-GitHub installs), so the build
// rejects any copy that drifts from the canonical. Per-agent variance goes
// through script arguments or env vars set in sandbox.ts, never edits.
async function readSharedSandboxScripts(registryDir: string): Promise<Map<string, string>> {
  const files = await walk(path.join(registryDir, "_common", "sandbox")).catch(() => []);
  const scripts = new Map<string, string>();
  for (const file of files) scripts.set(path.basename(file), await fs.readFile(file, "utf8"));
  return scripts;
}

async function validateSharedSandboxScripts(agentDir: string, manifest: AtomManifest, shared: Map<string, string>) {
  const files = await walk(path.join(agentDir, "agent", "sandbox", "workspace")).catch(() => []);
  for (const file of files) {
    const canonical = shared.get(path.basename(file));
    if (canonical === undefined) continue;
    if ((await fs.readFile(file, "utf8")) !== canonical) {
      throw new Error(
        `${manifest.name}: ${path.relative(agentDir, file)} differs from registry/_common/sandbox/${path.basename(file)}; ` +
          `sync the canonical copy and pass agent-specific variance as script args or env in sandbox.ts`
      );
    }
  }
}

const CONFIG_BLOCK_PATTERN = /<!-- project-config -->\n([\s\S]*?)<!-- \/project-config -->/;

// Each declared config field must have a matching line in the
// <!-- project-config --> block of agent/instructions.md, so the setup story
// and the runtime prompt cannot drift apart.
async function validateConfigBlock(agentDir: string, manifest: AtomManifest, setup: SetupFrontmatter) {
  if (setup.config.length === 0) return;
  const instructions = await fs.readFile(path.join(agentDir, "agent", "instructions.md"), "utf8").catch(() => "");
  const block = CONFIG_BLOCK_PATTERN.exec(instructions)?.[1];
  if (!block) {
    throw new Error(`${manifest.name}: SETUP.md declares config but agent/instructions.md has no <!-- project-config --> block`);
  }
  const blockLines = block.split("\n").map((line) => line.trim()).filter(Boolean);
  const declared = setup.config.map((field) => field.name);
  for (const name of declared) {
    if (!blockLines.some((line) => line.startsWith(`${name}:`))) {
      throw new Error(`${manifest.name}: project-config block is missing the "${name}:" line SETUP.md declares`);
    }
  }
  for (const line of blockLines) {
    if (!declared.some((name) => line.startsWith(`${name}:`))) {
      throw new Error(`${manifest.name}: project-config line "${line}" has no matching config entry in SETUP.md`);
    }
  }
}

export async function createRegistryItem(rootDir: string, manifest: RegistryManifest): Promise<RegistryItem> {
  const files = await readLocalInstallFiles(rootDir, manifest);
  return {
    name: registryItemName(manifest),
    type: "registry:block",
    title: manifest.title,
    description: manifest.description,
    dependencies: dependenciesForManifest(manifest),
    files,
    meta: {
      atom: manifest.name,
      version: manifest.version,
      env: manifest.setup.env,
      config: manifest.setup.config,
      connections: manifest.connections,
      skills: manifest.skills
    }
  };
}

function registryItemName(manifest: RegistryManifest): string {
  return `eve/${manifest.name}`;
}

function dependenciesForManifest(manifest: RegistryManifest): string[] {
  return [...new Set(manifest.dependencies)].sort();
}

function isExternalTemplate(manifest: Pick<RegistryManifest, "source">): boolean {
  return manifest.source?.type === "external-template";
}

async function readTaxonomy(rootDir: string): Promise<Taxonomy> {
  const raw = JSON.parse(await fs.readFile(path.join(rootDir, "taxonomy.json"), "utf8"));
  return taxonomySchema.parse(raw);
}

async function readCatalogConfig(rootDir: string): Promise<CatalogConfig> {
  const raw = JSON.parse(await fs.readFile(path.join(rootDir, "catalog.config.json"), "utf8"));
  return catalogConfigSchema.parse(raw);
}

const AGENT_STRUCTURE = {
  rootFiles: new Set(["README.md", "SETUP.md"]),
  rootDirs: new Set(["agent"]),
  agentFiles: new Set(["agent.ts", "instructions.md"]),
  agentDirs: new Set(["tools", "channels", "sandbox", "schedules", "skills", "connections", "lib", "evals"])
};

async function validateAgentStructure(agentDir: string, manifest: AtomManifest) {
  await assertAllowedEntries(agentDir, manifest.name, "", AGENT_STRUCTURE.rootFiles, AGENT_STRUCTURE.rootDirs);
  await assertAllowedEntries(path.join(agentDir, "agent"), manifest.name, "agent", AGENT_STRUCTURE.agentFiles, AGENT_STRUCTURE.agentDirs);
  await requireFile(path.join(agentDir, "agent", "instructions.md"), manifest.name, "agent/instructions.md");
}

async function requireFile(filePath: string, agentName: string, label: string) {
  const stat = await fs.stat(filePath).catch(() => undefined);
  if (!stat?.isFile()) throw new Error(`${agentName} is missing ${label}`);
}

async function assertAllowedEntries(
  dir: string,
  agentName: string,
  label: string,
  allowedFiles: Set<string>,
  allowedDirs: Set<string>
) {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => {
    throw new Error(`${agentName} is missing the ${label || "agent root"} directory`);
  });
  for (const entry of entries) {
    const rel = label ? `${label}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!allowedDirs.has(entry.name)) {
        throw new Error(`${agentName} has an unexpected folder "${rel}/"; allowed here: ${[...allowedDirs].join(", ")}`);
      }
    } else if (!allowedFiles.has(entry.name)) {
      throw new Error(`${agentName} has an unexpected file "${rel}"; allowed here: ${[...allowedFiles].join(", ")}`);
    }
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function assertUniqueNames(manifests: RegistryManifest[]) {
  const seen = new Set<string>();
  for (const manifest of manifests) {
    if (seen.has(manifest.name)) throw new Error(`Duplicate agent name: ${manifest.name}`);
    seen.add(manifest.name);
  }
}

function validateCatalogConfig(config: CatalogConfig, manifests: RegistryManifest[]) {
  const names = new Set(manifests.map((manifest) => manifest.name));
  for (const slug of [...config.featured, ...config.homepageOrder]) {
    if (!names.has(slug)) throw new Error(`catalog.config.json references unknown agent: ${slug}`);
  }
}

function orderManifests(manifests: RegistryManifest[], config: CatalogConfig): RegistryManifest[] {
  const order = new Map(config.homepageOrder.map((slug, index) => [slug, index]));
  return [...manifests].sort((a, b) => {
    const aOrder = order.get(a.name) ?? Number.MAX_SAFE_INTEGER;
    const bOrder = order.get(b.name) ?? Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return a.name.localeCompare(b.name);
  });
}

function toSiteIndexItem(manifest: RegistryManifest, config: CatalogConfig): SiteIndexItem {
  const order = config.homepageOrder.indexOf(manifest.name);
  return {
    name: manifest.name,
    title: manifest.title,
    description: manifest.description,
    category: manifest.category,
    family: manifest.family,
    author: manifest.author,
    version: manifest.version,
    integrations: manifest.integrations,
    connections: manifest.connections,
    env: manifest.setup.env,
    config: manifest.setup.config,
    skills: manifest.skills,
    source: manifest.source,
    scheduled: manifest.scheduled,
    repoPath: manifest.repoPath,
    featured: config.featured.includes(manifest.name),
    order: order >= 0 ? order : null
  };
}

async function hasScheduleFiles(rootDir: string, repoPath: string): Promise<boolean> {
  const abs = path.join(rootDir, repoPath, "agent/schedules");
  const files = await walk(abs).catch(() => []);
  return files.length > 0;
}

async function writeJson(filePath: string, value: unknown) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`);
}
