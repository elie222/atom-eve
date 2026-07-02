---
description: Writes a grounded weekly revenue and churn pulse from Stripe facts, cross-references at-risk customers against PostHog engagement, and posts it to Slack.
category: finance
author:
  name: atom-eve
integrations: [stripe, posthog, slack]
dependencies: ["eve@^0.16.2", "ai@^7.0.4", "@vercel/connect@^0.2.10"]
---

# Stripe Revenue & Churn Pulse

## What it does

Gives you a weekly read on where revenue and churn are heading, posted to Slack. Each week it:

- pulls revenue and churn facts from Stripe (subscriptions, invoices, charges, cancellations)
- cross-references at-risk customers against their PostHog product engagement
- writes a grounded pulse: the headline, a few cited facts, and a prioritized action list
- posts the pulse to the Slack channel

Every number traces back to retrieved data; anything it cannot find is flagged as missing, not guessed. It only posts the pulse, and never changes anything in Stripe or PostHog.

Setup lives in [SETUP.md](./SETUP.md).
