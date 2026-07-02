---
description: Get a reviewed content drafts pull request every week, grounded in what your market is actually saying right now.
category: content
author:
  name: atom-eve
integrations: [last30days, github]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: mvanhorn/last30days-skill@last30days
---

# Content Generator

## What it does

Puts a reviewed drafts pull request in front of you every week, grounded in what your market is actually saying.

Each run it:
- researches the last 30 days of real conversation across Reddit, X, YouTube, Hacker News, and the web
- checks its run history so it never repeats an angle you already used or rejected
- turns verified signals into briefs and channel-native drafts, every market claim cited
- opens one pull request to your content repo with the drafts, the evidence, and what it deliberately skipped

You review, edit, and merge; it only adds files under your configured drafts path and never posts or publishes anywhere. When no angle clears the evidence bar, it reports a clean no-op instead of writing on thin signals.

Setup lives in [SETUP.md](./SETUP.md).
