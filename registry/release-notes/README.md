---
description: Get user-facing release notes drafted from the pull requests merged since your last release, grouped by change type and ready for your approval.
category: docs
author:
  name: atom-eve
integrations: [github]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Release Notes

## What it does

Turns the pull requests merged since your last release into user-facing release notes, ready for your approval. It:

- reviews PRs merged since the latest release or tag
- classifies each by change type (features, fixes, performance, refactors, docs, other) from its title and labels
- drafts plain-language notes with a short summary per entry
- flags ambiguous entries for a human regroup

If the repo has no prior release or tag, it summarizes recent merged history instead.

Setup lives in [SETUP.md](./SETUP.md).
