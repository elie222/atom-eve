---
description: Find where users drop off in your funnel and what to fix to convert more of them.
category: analytics
author:
  name: atom-eve
integrations: [posthog]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Funnel Analyst

## What it does

Shows where users drop off in your funnel and what to fix to convert more of them.

Each run it:
- builds funnel and retention/cohort views from your PostHog data
- grounds the steps in your business context and real product event names, not guesses
- verifies the events and properties it uses actually exist before running the analysis
- returns findings ordered by severity: the biggest drop-off step and the retention trend, with recommended fixes and a follow-up analysis prompt

Setup lives in [SETUP.md](./SETUP.md).
