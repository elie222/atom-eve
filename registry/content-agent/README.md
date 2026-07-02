---
description: "Get an approval-ready content pipeline grounded in what people are discussing right now: briefs, an editorial calendar, hooks, outlines, and draft copy."
category: content
author:
  name: atom-eve
integrations: [last30days, perplexity, exa]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: mvanhorn/last30days-skill@last30days
---

# Content Generator

## What it does

Gives you an approval-ready content pipeline grounded in what your audience is actually discussing right now.

Researches current conversations, then turns the signals into:
- topic briefs and priority angles
- an editorial calendar and strategic pillars
- hooks, outlines, and draft copy in each channel's native format
- approval notes

Every market claim is tied to a cited source or your provided context, and thin or single-source evidence is flagged rather than smoothed over. It checks saved history first to avoid repeating angles you have already used or rejected.

Setup lives in [SETUP.md](./SETUP.md).
