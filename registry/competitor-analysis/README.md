---
description: Get a report of how your competitors' positioning, pricing, messaging, and CTA flows changed, with deltas from your last run.
category: research
author:
  name: atom-eve
integrations: [agent-browser]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
---

# Competitor Analysis

## What it does

Tells you how your competitors' positioning, pricing, and messaging changed since last week, so you're never surprised by a move.

Reviews each competitor's homepage, pricing, product, feature, docs, changelog, blog, and CTA pages, then reports on:
- positioning and message hierarchy
- pricing and packaging
- feature messaging and content
- CTA flow
- notable deltas from the prior run

Every material claim is grounded in an observed URL, screenshot, or artifact.

Setup lives in [SETUP.md](./SETUP.md).
