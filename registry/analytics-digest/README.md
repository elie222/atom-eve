---
description: Get a plain-language weekly digest of your PostHog event trends, leading with the headline movement and what to investigate.
category: analytics
author:
  name: atom-eve
integrations: [posthog]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Analytics Digest

## What it does

Turns your PostHog event trends into a plain-language weekly digest you can skim in a minute.

Reads your project's event trends and writes a short Markdown digest that:
- leads with the headline movement
- calls out events that rose or fell materially week over week
- flags possible tracking regressions, releases, or real usage shifts
- notes the data window and any data-quality caveats

Setup lives in [SETUP.md](./SETUP.md).
