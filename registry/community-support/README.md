---
description: Turn recent Discord support activity into grounded draft replies and clear human escalations.
category: community
author:
  name: atom-eve
integrations: [discord]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Community Support

## What it does

Turns recent Discord support activity into ready-to-post draft replies and clear escalations for a human.

Reads recent messages from your support channel and prepares an operator review:
- open questions and the ones it can answer
- draft replies grounded in your product context
- sensitive or ambiguous threads flagged for escalation

Each draft stays tied to the original message id and author so a human can review and post it.

Setup lives in [SETUP.md](./SETUP.md).
