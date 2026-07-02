---
env:
  - name: SENTRY_AUTH_TOKEN
    description: Sentry organization token with read access to events, projects, releases, and issue data
    url: https://sentry.io/settings/auth-tokens/
  - name: SENTRY_ORG
    description: Sentry organization slug
  - name: SENTRY_PROJECT
    description: Sentry project slug to triage
config:
  - name: Environment
    description: Sentry environment to scope triage to; unset triages all environments
    example: production
    optional: true
  - name: Release filter
    description: Release or release range to restrict triage to; unset covers all recent releases
    optional: true
  - name: Priority rules
    description: Revenue or critical-path tags that raise an issue's priority
    example: checkout, billing
    optional: true
---

# Setup

## Sentry

The agent reads issues, events, releases, and stack traces through the `sentry` CLI in
its sandbox, authenticated with an organization auth token.

Create the token in Sentry: Settings, then [Auth Tokens](https://sentry.io/settings/auth-tokens/),
then Create New Token, with read access to events, projects, releases, and issue data.
The agent never writes, so no write scopes are needed.

Set `SENTRY_ORG` to your organization slug: copy it from your Sentry URL,
`sentry.io/organizations/<org>/`. Set `SENTRY_PROJECT` to the slug of the project to
triage.

To verify, list the organization's projects with the token (free and read-only):

```bash
curl -sf -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/organizations/$SENTRY_ORG/projects/"
```

The response should be a JSON array that includes your `SENTRY_PROJECT` slug.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.
All three values are single-line, so no special quoting is needed.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`.
All three fields are optional: leaving them unset triages unresolved issues from the
last 24 hours across all environments and releases, ranked by user impact, volume,
growth, and recency. Set Environment to focus on one environment (usually production),
Release filter to scope triage to specific releases, and Priority rules to name the
revenue or critical-path tags that should outrank raw event counts.
