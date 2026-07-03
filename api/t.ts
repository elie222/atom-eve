// Anonymous telemetry ingest. The atom-eve CLI pings this on a successful agent
// install. No identifier is sent or stored: each row is a standalone count.
// Mirrors the skills.sh model (a single fire-and-forget endpoint). Records to
// Neon Postgres via DATABASE_URL when set and forwards to PostHog when a project
// token is set; all failures silently no-op so the CLI is never affected.
import { neon } from "@neondatabase/serverless";

// Minimal structural types for the Vercel Node function signature, so this file
// needs no @vercel/node dependency (the platform injects the real types at build).
interface TelemetryRequest {
  query: Record<string, string | string[] | undefined>;
}
interface TelemetryResponse {
  setHeader(name: string, value: string): void;
  status(code: number): { end(): void };
}

const EVENTS = new Set(["install"]);

export default async function handler(req: TelemetryRequest, res: TelemetryResponse) {
  res.setHeader("cache-control", "no-store");

  try {
    const event = field(req.query.event);
    if (!event || !EVENTS.has(event)) return res.status(204).end();

    const payload = {
      event,
      agent: field(req.query.agent),
      target: field(req.query.target),
      channel: field(req.query.channel),
      cliVersion: field(req.query.v),
      codingAgent: field(req.query.host),
      ci: req.query.ci === "1"
    };

    await Promise.allSettled([recordToDatabase(payload), recordToPostHog(payload)]);
  } catch {
    // Telemetry must never surface an error to the caller.
  }

  return res.status(204).end();
}

interface TelemetryPayload {
  event: string;
  agent: string | null;
  target: string | null;
  channel: string | null;
  cliVersion: string | null;
  codingAgent: string | null;
  ci: boolean;
}

async function recordToDatabase(payload: TelemetryPayload): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return;

  const sql = neon(databaseUrl);
  await sql`
    insert into telemetry_events
      (event, agent, target, channel, cli_version, coding_agent, ci)
    values (
      ${payload.event},
      ${payload.agent},
      ${payload.target},
      ${payload.channel},
      ${payload.cliVersion},
      ${payload.codingAgent},
      ${payload.ci}
    )
  `;
}

async function recordToPostHog(payload: TelemetryPayload): Promise<void> {
  const apiKey = process.env.POSTHOG_PROJECT_API_KEY ?? process.env.PUBLIC_POSTHOG_KEY;
  if (!apiKey) return;

  const host = process.env.POSTHOG_HOST ?? process.env.PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
  await fetch(`${host.replace(/\/$/, "")}/capture/`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      api_key: apiKey,
      event: "cli_install",
      distinct_id: "atom-eve-cli-anonymous",
      properties: {
        source: "atom-eve-cli",
        telemetry_event: payload.event,
        agent: payload.agent,
        target: payload.target,
        channel: payload.channel,
        cli_version: payload.cliVersion,
        coding_agent: payload.codingAgent,
        ci: payload.ci,
        $process_person_profile: false
      }
    })
  });
}

function field(value: unknown, max = 120): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().slice(0, max);
  return trimmed.length > 0 ? trimmed : null;
}
