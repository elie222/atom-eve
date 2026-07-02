---
description: Finds code and documentation drift and drafts the docs changes maintainers should ship next.
category: docs
author:
  name: atom-eve
integrations: [github]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Docs Sync

## What it does

Hands you the docs changes to ship next, grounded in the code that just changed.

Each run it:
- reads recent merged PRs, changed source, public APIs, CLI commands, config schemas, and examples
- compares what the code now does with what the docs still say
- flags stale or missing docs, ordered by impact on installing, configuring, or migrating
- drafts concrete edits with target file, current problem, and replacement text
- drafts a PR title and body for the sync

Every finding is tied to a code reference and a docs reference; anything unverifiable is marked unknown.

Setup lives in [SETUP.md](./SETUP.md).
