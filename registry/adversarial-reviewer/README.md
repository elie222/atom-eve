---
description: Get a skeptical second-opinion review of any pull request, surfacing the correctness, security, and breaking-change risks the first review missed.
category: code
author:
  name: atom-eve
integrations: [github]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Adversarial Reviewer

## What it does

Catches the risks the first review missed on a pull request before you merge.

Reads the PR and its diff, then hunts for:
- correctness bugs
- security holes and data loss
- breaking API or schema changes
- missing tests on risky paths

It separates blocking concerns from nits, grounds every objection in a specific file and hunk, and flags where the change does not match what the PR title or body claims. Give it a PR number, or ask it to triage open PRs.

Setup lives in [SETUP.md](./SETUP.md).
