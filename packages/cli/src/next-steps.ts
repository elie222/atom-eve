import { bold, cyan, dim, green } from "./style.js";
import type { AtomEveConfig, AtomManifest, ConfigFieldSpec, EnvVarSpec } from "./types.js";

interface NextStepsOptions {
  title?: string;
  appDir?: string;
  vercel?: boolean;
  dev?: string;
  suggestAdd?: boolean;
  slack?: boolean;
  env?: readonly EnvVarSpec[];
  config?: readonly ConfigFieldSpec[];
  docsUrl?: string;
  // When set, print the copy-paste prompt that hands the remaining setup to the
  // user's coding agent (Claude Code, Cursor, Codex). The agent-facing playbook
  // lives at atomeve.dev/start.md.
  setupPrompt?: string;
}

// The generic Slack usage hint — every eve install ships a bidirectional Slack
// channel, so the app can be @mentioned to run on demand. The name is chosen by
// the user in Vercel Connect, so we show the format, not a literal handle.
const SLACK_USAGE_LINES = [
  "Run it anytime: @mention your app (the name you gave it in Vercel Connect)",
  '                e.g. "@your-app audit example.com and summarize"'
];
const NEXT_STEP_NOTE_COLUMN = 33;
const WRAP_COLUMN = 84;

export function printNextSteps(options: NextStepsOptions) {
  console.log("");
  console.log(`${green("✓")} ${bold(options.title ? `Installed ${options.title}` : "Project ready")}`);

  console.log("");
  console.log(bold("Next steps"));
  if (options.appDir) console.log(`  ${cyan(`cd ${options.appDir}`)}`);
  if (options.suggestAdd) printNextStep("npx atom-eve add <agent>", "browse atomeve.dev");
  if (options.vercel) printNextStep("vercel link && vercel env pull", "auth for the AI Gateway + Slack (OIDC token)");
  if (options.dev) printNextStep(options.dev, "run it locally");

  const env = options.env ?? [];
  const slackEnv = options.slack ? env.filter((spec) => spec.name.startsWith("SLACK_")) : [];
  const otherEnv = options.slack ? env.filter((spec) => !spec.name.startsWith("SLACK_")) : env;

  if (options.slack) {
    console.log("");
    console.log(bold("Slack"));
    for (const line of SLACK_USAGE_LINES) console.log(`  ${line}`);
    for (const spec of slackEnv) printEnvVar(spec);
  }

  if (otherEnv.length) {
    console.log("");
    console.log(bold("Configure"));
    for (const spec of otherEnv) printEnvVar(spec);
  }

  const config = options.config ?? [];
  if (config.length) {
    console.log("");
    console.log(`${bold("Point it at your project")}  ${dim("(set these in agent/instructions.md)")}`);
    for (const field of config) printConfigField(field);
  }

  if (options.setupPrompt) {
    console.log("");
    console.log(bold("Or let your coding agent do it"));
    console.log(`  Paste into Claude Code, Cursor, or Codex:`);
    console.log(`  ${cyan(`"${options.setupPrompt}"`)}`);
  }

  if (options.docsUrl) {
    console.log("");
    console.log(`  ${dim(options.docsUrl)}`);
  }
}

// `slack` reflects whether the install added the bidirectional Slack channel; the
// caller computes it (from install options) so this module stays install-agnostic.
export function printPostInstallNextSteps(manifest: AtomManifest, config: AtomEveConfig, slack: boolean) {
  const createAppDir = process.env.ATOM_EVE_CREATE_CD?.trim() || undefined;
  const isEve = config.target === "eve";
  const title = manifest.title ?? manifest.name;
  // Agents not yet migrated to rich `env` metadata declare bare requiredEnv
  // names; carry them as name-only specs so the fallback guidance kicks in.
  const env = manifest.env.length ? manifest.env : manifest.requiredEnv.map((name) => ({ name }));
  printNextSteps({
    title,
    appDir: createAppDir,
    vercel: isEve && createAppDir !== undefined,
    dev: isEve ? "npx eve dev" : undefined,
    slack: isEve && slack,
    env,
    config: manifest.config,
    setupPrompt: env.length || manifest.config.length
      ? `Read https://www.atomeve.dev/start.md and finish setting up ${title} in this project: wire its credentials, verify them, and run it once.`
      : undefined,
    docsUrl: agentDocsUrl(manifest)
  });
}

function printNextStep(command: string, note: string) {
  const pad = Math.max(2, NEXT_STEP_NOTE_COLUMN - command.length);
  console.log(`  ${cyan(command)}${" ".repeat(pad)}${dim(note)}`);
}

// One block per var: the name, what the value is, how to get it, and where.
// All of it comes from the agent's atom.json env metadata. Name-only specs
// (unmigrated agents) fall back to guidance derived from the var name.
function printEnvVar(spec: EnvVarSpec) {
  if (!spec.description && !spec.setup && !spec.url) {
    for (const line of legacyEnvGuidance(spec.name).split("\n")) console.log(`  ${line}`);
    return;
  }
  console.log(`  ${green(spec.name)}${spec.optional ? dim(" (optional)") : ""}`);
  if (spec.description) for (const line of wrap(spec.description)) console.log(`    ${line}`);
  if (spec.setup) for (const line of wrap(spec.setup)) console.log(`    ${dim(line)}`);
  if (spec.url) console.log(`    ${dim(spec.url)}`);
}

function legacyEnvGuidance(name: string): string {
  if (/^SLACK_.*CHANNEL_ID$/.test(name)) {
    return `Slack channel to post to: set ${name} to the channel's ID\n  (in Slack: open the channel → click its name → copy Channel ID)`;
  }
  return `set ${name}`;
}

function printConfigField(field: ConfigFieldSpec) {
  const example = field.example ? dim(`  e.g. ${field.example}`) : "";
  console.log(`  ${green(field.name)}${field.optional ? dim(" (optional)") : ""}${example}`);
  if (field.description) for (const line of wrap(field.description)) console.log(`    ${line}`);
}

function wrap(text: string): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && line.length + word.length + 1 > WRAP_COLUMN) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function agentDocsUrl(manifest: Pick<AtomManifest, "name">): string {
  return `https://www.atomeve.dev/agents/${manifest.name}`;
}
