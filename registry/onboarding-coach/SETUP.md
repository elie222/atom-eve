---
env:
  - name: POSTHOG_CLI_API_KEY
    description: PostHog personal API key with read access
    url: https://us.posthog.com/settings/user-api-keys
  - name: POSTHOG_CLI_PROJECT_ID
    description: PostHog project ID
    url: https://us.posthog.com/settings/project
config:
  - name: Activation events
    description: The ordered funnel events from signup to activation; unset falls back to a generic funnel
    example: signed_up -> onboarding_started -> key_feature_used -> activated
    optional: true
  - name: Lookback window
    description: How far back the funnel analysis reads
    example: 30 days
    optional: true
  - name: PostHog host
    description: Region host for EU cloud or self-hosted PostHog; unset uses US cloud
    example: https://eu.posthog.com
    optional: true
---

# Setup

## PostHog

The agent reads your activation funnel through the PostHog CLI, which authenticates
with a personal API key and a project ID.

In PostHog: Settings, then [Personal API keys](https://us.posthog.com/settings/user-api-keys),
and create a key with read scopes. The agent never writes, so do not grant write scopes.

For the project ID, copy the number from your PostHog URL (`us.posthog.com/project/<id>`)
or from Settings, then [Project](https://us.posthog.com/settings/project).

To verify: `GET https://us.posthog.com/api/users/@me` with header
`Authorization: Bearer <your key>` (use your region host for EU or self-hosted).
Free and read-only; a valid key returns your user profile.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.
Set `POSTHOG_CLI_API_KEY` and `POSTHOG_CLI_PROJECT_ID` in both places you run.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`.
Set your activation events in order from signup to activation; leaving them unset
falls back to a generic `signed_up -> onboarding_started -> key_feature_used -> activated`
funnel. Set the lookback window to bound how much history the analysis reads. Set the
PostHog host only for EU cloud or self-hosted PostHog; unset means US cloud.
