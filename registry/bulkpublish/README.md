---
description: Keeps your social calendar filled with on-brand drafts across your BulkPublish channels, learns from how past posts performed, and reports what worked.
category: content
author:
  name: atom-eve
integrations: [bulkpublish, agent-browser, slack]
dependencies: ["eve@^0.16.2", "ai@^7.0.4", "@vercel/connect@^0.2.10"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
  - ref: bulkpublish/bulkpublish-ai-toolkit@platform-reference
---

# BulkPublish Social Scheduler

## What it does

Keeps a steady, on-brand social calendar across the real accounts you manage in BulkPublish, and learns from your own results.

Each run it:
- reads your site for brand, product, voice, and proof points
- reviews how your past posts performed with BulkPublish analytics, so it repeats what worked and drops what did not
- drafts posts in each platform's native format for the channels you connected
- saves them as drafts in BulkPublish, and schedules only the ones you approve
- posts a review summary to Slack and keeps a per-run history for the next run to compare against

It works with the accounts connected in BulkPublish across 15 social networks. It creates drafts by default; publishing, retrying, or deleting a post on a live account waits for your approval.

Setup lives in [SETUP.md](./SETUP.md).
