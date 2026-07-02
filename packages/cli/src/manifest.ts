import { parse as parseYaml } from "yaml";
import type { Args, AtomEveConfig, AtomManifest, CliTarget, Delivery, RemoteSkillRef, Runtime, SetupInfo } from "./types.js";

export function buildConfig(target: CliTarget, args: Args): AtomEveConfig {
  return {
    $schema: "https://atomeve.dev/schema/atom-eve.json",
    target,
    runtime: args.runtime,
    sourceRoot: args.sourceRoot ?? "src",
    registry: "elie222/atom-eve"
  };
}

export function validateConfig(value: unknown): AtomEveConfig {
  if (!value || typeof value !== "object") throw new Error("Invalid atom-eve.json");
  const record = value as Record<string, unknown>;
  return {
    $schema: typeof record.$schema === "string" ? record.$schema : undefined,
    target: parseTarget(record.target),
    runtime: record.runtime === undefined ? undefined : parseRuntime(record.runtime),
    sourceRoot: typeof record.sourceRoot === "string" ? record.sourceRoot : "src",
    registry: typeof record.registry === "string" ? record.registry : "elie222/atom-eve"
  };
}

// README.md is the agent's manifest: install facts in the YAML frontmatter,
// title in the H1, name from the registry directory.
export function parseAgentReadme(content: string, repoPath: string): AtomManifest {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(content);
  if (!match) throw new Error("Agent README.md is missing YAML frontmatter");
  let raw: unknown;
  try {
    raw = parseYaml(match[1]!);
  } catch (error) {
    throw new Error(`Agent README.md frontmatter is not valid YAML: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!raw || typeof raw !== "object") throw new Error("Agent README.md frontmatter must be a YAML mapping");
  const record = raw as Record<string, unknown>;

  return {
    name: repoPath.split("/").pop() ?? repoPath,
    title: /^#\s+(.+?)\s*$/m.exec(content.slice(match[0].length))?.[1],
    repoPath,
    dependencies: parseStringArray(record.dependencies, "dependencies"),
    skills: parseSkillRefs(record.skills),
    source: parseExternalSource(record.source)
  };
}

export function parseTarget(value: unknown): CliTarget {
  const normalized = typeof value === "string" ? value.toLowerCase() : value;
  if (normalized === "eve" || normalized === "flue") return normalized;
  throw new Error(`Invalid target: ${String(value)}. Expected eve or Flue.`);
}

export function parseRuntime(value: unknown): Runtime {
  if (value === "vercel" || value === "node" || value === "cloudflare") return value;
  throw new Error(`Invalid runtime: ${String(value)}. Expected vercel, node, or cloudflare.`);
}

export function parseDelivery(value: unknown): Delivery {
  if (value === "slack") return value;
  throw new Error(`Invalid delivery: ${String(value)}. Expected slack.`);
}

export function isHelpFlag(value: unknown): boolean {
  return value === "help" || value === "--help" || value === "-h";
}

function parseStringArray(value: unknown, field: string): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) throw new Error(`README frontmatter ${field} must be an array`);
  return value.map((entry) => {
    if (typeof entry !== "string" || !entry) throw new Error(`README frontmatter ${field} must contain strings`);
    return entry;
  });
}

// SETUP.md frontmatter → post-install display data. The registry build already
// validates the file strictly; the CLI parses tolerantly and shows what it can.
export function parseSetupInfo(content: string | undefined): SetupInfo {
  const empty: SetupInfo = { env: [], config: [] };
  if (!content) return empty;
  const match = /^---\n([\s\S]*?)\n---\n/.exec(content);
  if (!match) return empty;

  let raw: unknown;
  try {
    raw = parseYaml(match[1]!);
  } catch {
    return empty;
  }
  if (!raw || typeof raw !== "object") return empty;
  const record = raw as Record<string, unknown>;
  return {
    env: parseSetupEntries(record.env).map((entry) => ({
      name: entry.name,
      description: entry.description,
      url: typeof entry.raw.url === "string" ? entry.raw.url : undefined,
      optional: entry.raw.optional === true
    })),
    config: parseSetupEntries(record.config).map((entry) => ({
      name: entry.name,
      description: entry.description,
      example: typeof entry.raw.example === "string" ? entry.raw.example : undefined,
      optional: entry.raw.optional === true
    }))
  };
}

function parseSetupEntries(value: unknown): { name: string; description?: string; raw: Record<string, unknown> }[] {
  if (!Array.isArray(value)) return [];
  const entries: { name: string; description?: string; raw: Record<string, unknown> }[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const raw = entry as Record<string, unknown>;
    if (typeof raw.name !== "string" || !raw.name) continue;
    entries.push({
      name: raw.name,
      description: typeof raw.description === "string" ? raw.description : undefined,
      raw
    });
  }
  return entries;
}

function parseSkillRefs(value: unknown): RemoteSkillRef[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) throw new Error("README frontmatter skills must be an array");
  return value.map((entry) => {
    if (!entry || typeof entry !== "object") throw new Error("Invalid skill ref");
    const record = entry as Record<string, unknown>;
    if (typeof record.ref !== "string") throw new Error("skill ref is missing 'ref'");
    return { ref: record.ref };
  });
}

function parseExternalSource(value: unknown): AtomManifest["source"] {
  if (value === undefined) return undefined;
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("README frontmatter source must be an object");
  const record = value as Record<string, unknown>;
  if (record.type !== "external-template") throw new Error("README frontmatter source.type must be external-template");
  if (typeof record.repo !== "string" || !/^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i.test(record.repo)) {
    throw new Error("README frontmatter source.repo must be owner/repo");
  }
  if (typeof record.url !== "string" || !/^https?:\/\//.test(record.url)) throw new Error("README frontmatter source.url must be a URL");
  if (typeof record.cloneUrl !== "string" || !/^https?:\/\//.test(record.cloneUrl)) {
    throw new Error("README frontmatter source.cloneUrl must be a URL");
  }
  return {
    type: "external-template",
    repo: record.repo,
    url: record.url,
    cloneUrl: record.cloneUrl
  };
}
