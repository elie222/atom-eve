---
description: Get a ranked backlog of A/B test ideas, each with a hypothesis, for the conversion blockers on your landing pages.
category: cro
author:
  name: atom-eve
integrations: [agent-browser]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: coreyhaines31/marketingskills@marketing-psychology
  - ref: vercel-labs/agent-browser@agent-browser
---

# CRO Optimizer

## What it does

Hands you a ranked backlog of A/B tests for the conversion blockers on your landing pages.

Opens each landing page in a real browser, captures screenshots, and evaluates conversion heuristics:
- above-the-fold clarity and value proposition
- primary CTA prominence and copy
- friction in the conversion path
- trust and social proof
- visual hierarchy, readability, page weight, and mobile behavior

It applies marketing-psychology to explain why each change should move behavior, then returns ranked A/B test ideas, each with a falsifiable hypothesis, expected impact, effort, primary metric, and a measurement note.

Setup lives in [SETUP.md](./SETUP.md).
