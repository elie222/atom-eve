---
description: Triages dependency updates and reachable security alerts into a clear upgrade plan.
category: code
author:
  name: atom-eve
integrations: [github, npm]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Dependency Guardian

## What it does

Tells you which dependency updates to ship now, which can wait, and which need code changes, with the evidence behind each call.

Each run it:
- reads open Dependabot alerts and dependency update PRs
- inspects manifests, lockfiles, release notes, and advisories for affected packages
- checks whether the vulnerable code is actually reachable in your repo
- returns an upgrade plan: immediate actions, PR triage, alert triage, and a verification plan

Every reachability call is marked confirmed, likely, unlikely, or unknown with its evidence.

Setup lives in [SETUP.md](./SETUP.md).
