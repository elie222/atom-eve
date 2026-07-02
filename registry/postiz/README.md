---
description: Turns your website, live trends, and past post results into on-brand social posts, drafts and schedules them across your Postiz channels, and reports what worked.
category: content
author:
  name: atom-eve
integrations: [postiz, agent-browser, last30days, slack]
dependencies: ["eve@^0.16.2", "ai@^7.0.4", "@vercel/connect@^0.2.10"]
skills:
  - ref: gitroomhq/postiz-agent@postiz
  - ref: vercel-labs/agent-browser@agent-browser
  - ref: mvanhorn/last30days-skill@last30days
---

# Postiz Social Scheduler

## What it does

Runs your social content as a loop instead of a one-off. Each run it:

- reads your site for brand, product, and voice, and reads what your audience is talking about now (last30days)
- reviews how your past posts performed (Postiz analytics), so it repeats what worked and drops what did not
- drafts platform-native posts (X, LinkedIn, Instagram, TikTok) grounded in the site, current trends, and evidence
- creates them as drafts in Postiz and schedules the ones you approve, across your connected channels
- posts a review summary to Slack, and keeps a per-run history so the next run can measure movement

Ask it to fill the next several months in one pass and it drafts and schedules the whole calendar. It creates drafts by default and only schedules or publishes to your real channels when you approve the copy and the times.

Every claim traces to the site, its research, or the numbers it pulled; anything it cannot verify it flags rather than guessing.

Setup lives in [SETUP.md](./SETUP.md).
