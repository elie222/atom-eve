---
description: Hear about competitor pricing, packaging, and positioning moves when they happen, with before and after evidence and a suggested response.
category: research
author:
  name: atom-eve
integrations: [agent-browser, slack]
dependencies: ["eve@^0.16.2", "ai@^7.0.4", "@vercel/connect@^0.2.10"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
---

# Competitor Analysis

## What it does

Tells you when a competitor makes a move that matters, not a weekly report to skim.

Each run it:
- reviews each competitor's configured pages in a real browser
- diffs positioning, pricing, packaging, features, and CTAs against the last snapshot
- separates material moves from cosmetic copy tweaks
- alerts your Slack channel only on a verified material change: what changed, before and after evidence, why it matters against your positioning, and a suggested response

Nothing material changed, nothing posted: it records a clean no-op and keeps the snapshot history for the next diff. It reads competitor pages but never submits forms or creates accounts.

Setup lives in [SETUP.md](./SETUP.md).
