---
env:
  - name: POSTHOG_CLI_API_KEY
    description: PostHog personal API key with read access
    url: https://us.posthog.com/settings/user-api-keys
  - name: POSTHOG_CLI_PROJECT_ID
    description: PostHog project ID
    url: https://us.posthog.com/settings/project
config:
  - name: PostHog host
    description: Region host for EU cloud or self-hosted PostHog; omit for US cloud
    example: https://eu.posthog.com
    optional: true
---

# Setup

## PostHog

The agent reads experiment configuration and results through the PostHog CLI,
which authenticates from a personal API key.

In PostHog: Settings, then Personal API keys, and create a key with read scopes.
Set it as `POSTHOG_CLI_API_KEY`.

Copy the project ID number from your PostHog URL (`us.posthog.com/project/<id>`)
or from Settings, then Project. Set it as `POSTHOG_CLI_PROJECT_ID`.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`.
Set the PostHog host only if you are on EU cloud or a self-hosted instance; leaving
it unset uses US cloud.
