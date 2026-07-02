---
description: Get a prioritized, fix-it-today report of the SEO and content problems on your site.
category: seo
author:
  name: atom-eve
integrations: [agent-browser]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
---

# SEO Audit

## What it does

Finds the SEO and content problems on your site and hands you a fix-it-today list.

Opens your site or a sitemap sample in a real browser and checks:
- titles, meta descriptions, and headings
- canonical and robots signals
- broken content and weak CTAs
- content gaps and internal-link opportunities

You get a Markdown report with the findings ordered by severity, each with a concrete fix.

Setup lives in [SETUP.md](./SETUP.md).
