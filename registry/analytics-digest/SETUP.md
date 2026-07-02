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
    description: PostHog instance URL for the EU region or a self-hosted instance; unset uses PostHog US Cloud
    example: https://eu.posthog.com
    optional: true
  - name: Project context
    description: What the product is and what its key events represent, so the digest reads in product terms
    example: B2B email app; key events are signup, email_sent, rule_created
    optional: true
  - name: Reporting focus
    description: Metrics or product areas the digest should emphasize
    example: activation and weekly retention
    optional: true
---

# Setup

## PostHog

The agent reads event trends through the official PostHog CLI, which authenticates
from `POSTHOG_CLI_API_KEY` and targets the project in `POSTHOG_CLI_PROJECT_ID`.

Personal API key: in PostHog, open Settings, then
[Personal API keys](https://us.posthog.com/settings/user-api-keys), and create a key
with read scopes. Read access is enough; the agent never writes.

Project ID: copy the number from your PostHog URL (`us.posthog.com/project/<id>`) or
from Settings, then [Project](https://us.posthog.com/settings/project).

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it
in. Both values are single-line, so no special quoting is needed.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`.
All three fields are optional: set the PostHog host only if you are on the EU region
or self-hosted (US Cloud is the default), and add project context and a reporting
focus so the digest talks about your product instead of raw event names. The project
itself is selected by `POSTHOG_CLI_PROJECT_ID`, not by the config block.
