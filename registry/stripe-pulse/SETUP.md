---
env:
  - name: STRIPE_API_KEY
    description: Restricted Stripe key with read access to customers, subscriptions, invoices, charges, and events
    url: https://dashboard.stripe.com/apikeys
  - name: POSTHOG_CLI_API_KEY
    description: PostHog personal API key with read access
    url: https://us.posthog.com/settings/user-api-keys
  - name: POSTHOG_CLI_PROJECT_ID
    description: PostHog project ID
    url: https://us.posthog.com/settings/project
  - name: SLACK_PULSE_CHANNEL_ID
    description: ID of the Slack channel the weekly pulse is posted to
config:
  - name: Lookback window
    description: How far back the pulse looks for Stripe and engagement facts; omit to use the default 7 days
    example: 7 days
    optional: true
  - name: Pulse format
    description: The shape of the posted pulse; omit to use the default (headline, 3-5 facts, 2-3 actions)
    optional: true
---

# Setup

## Stripe

The agent reads revenue and churn facts with a restricted, read-only Stripe key.
In the Stripe Dashboard: Developers, then API keys, then Create restricted key.
Grant read access to customers, subscriptions, invoices, charges, and events only;
the agent never writes to Stripe.

To verify, run a free read-only call:

```bash
curl -G https://api.stripe.com/v1/customers -u "$STRIPE_API_KEY:" -d limit=1
```

A JSON list (even an empty one) means the key works.

## PostHog

The agent cross-references at-risk customers against product engagement through
the PostHog CLI. In PostHog: Settings, then Personal API keys, and create a key
with read scopes; that is `POSTHOG_CLI_API_KEY`. For `POSTHOG_CLI_PROJECT_ID`,
copy the number from your PostHog URL (us.posthog.com/project/`<id>`) or from
Settings, then Project.

## Slack

Connect Slack in Vercel so the agent can post; it authenticates through Vercel
Connect and never sees a token. For `SLACK_PULSE_CHANNEL_ID`, open the channel
in Slack, click the channel name, and copy the Channel ID shown at the bottom
of the About tab. Invite the connected app to that channel.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it
in. All four values here are single-line; quote them anyway if they contain special
characters.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`.
Both fields are optional: leave `Lookback window` unset for the default 7 days, and
leave `Pulse format` unset for the default shape (headline, 3-5 supporting facts,
2-3 prioritized actions).
