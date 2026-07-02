---
description: Get a ready-to-review daily standup digest of priorities, active threads, blockers, and wins drawn from your Slack channel.
category: productivity
author:
  name: atom-eve
integrations: [slack]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Standup Bot

## What it does

Hands you a ready-to-review daily standup digest drawn from your team's Slack channel. It reads a configured channel and drafts:

- a standup draft and the day's priorities
- active threads and blockers
- wins and shipped work
- gaps and follow-up questions
- the source window with caveats

Every item is grounded in observed messages, and a quiet channel gets a minimal digest rather than padding.

Setup lives in [SETUP.md](./SETUP.md).
