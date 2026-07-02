---
env:
  - name: POSTHOG_CLI_API_KEY
    description: PostHog personal API key with read access
    url: https://us.posthog.com/settings/user-api-keys
  - name: POSTHOG_CLI_PROJECT_ID
    description: PostHog project ID
    url: https://us.posthog.com/settings/project
config:
  - name: Business context
    description: What the product does and what conversion means, so the funnel steps match your product
  - name: Key funnel events
    description: Real product event names for the funnel steps; omit to let the agent discover them from your PostHog data schema
    example: signed_up, created_project, upgraded_plan
    optional: true
  - name: PostHog host
    description: Region host for EU cloud or self-hosted PostHog; unset uses the default US cloud
    example: https://eu.posthog.com
    optional: true
---

# Setup

## PostHog

The agent queries your PostHog data through the official PostHog CLI, read-only. It needs a personal API key and your project ID; both are consumed by the CLI in the agent's sandbox.

Create the API key: in [PostHog](https://us.posthog.com/settings/user-api-keys), open Settings, then Personal API keys, and create a key with read scopes. Set it as `POSTHOG_CLI_API_KEY`.

Find the project ID: copy the number from your PostHog URL (us.posthog.com/project/<id>) or from [Settings, then Project](https://us.posthog.com/settings/project). Set it as `POSTHOG_CLI_PROJECT_ID`.

On EU cloud or self-hosted PostHog, also fill in the PostHog host config field below so the agent passes the right `--host` to the CLI.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- Business context: what the product does and what conversion means, so the funnel matches your product rather than a generic template.
- Key funnel events: your real product event names for the funnel steps. Leave unset to let the agent discover and verify event names from your PostHog data schema.
- PostHog host: only for EU cloud or self-hosted instances; unset uses the default US cloud.
