---
description: Catches Core Web Vitals regressions on your site and files a GitHub issue with the diagnosed bottleneck and one fix when a page goes over budget.
category: monitoring
author:
  name: atom-eve
integrations: [pagespeed-insights, agent-browser, github]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
---

# Performance Auditor

## What it does

Catches performance regressions on your pages before users feel them, and turns each one into an issue your team can act on.

Each run it:
- measures every configured URL with PageSpeed Insights, Lighthouse lab data plus real-user field data
- checks the numbers against your performance budgets and its own run history
- reproduces each violation in a real browser to pin down the bottleneck
- files a GitHub issue with the metric evidence, the diagnosed bottleneck, and one behavior-preserving fix
- comments on its open issues when a reported metric recovers

When every page is within budget and stable, it reports a clean no-op and files nothing. It never edits code or opens pull requests; its only writes are issues and comments.

Setup lives in [SETUP.md](./SETUP.md).
