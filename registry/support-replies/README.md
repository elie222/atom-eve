---
description: Turn open Intercom conversations into grounded draft replies and clear escalation notes.
category: support
author:
  name: atom-eve
integrations: [intercom]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
---

# Support Replies

## What it does

Turns your open Intercom conversations into grounded draft replies your team can review and send. It reads open conversations, including the retrieved conversation parts, and prepares:

- draft replies grounded in the thread and your product context
- unclear cases that need more information
- escalations for sensitive or high-risk issues (billing, refunds, security, legal, angry customers)

Every draft stays paired with its conversation id and customer context.

Setup lives in [SETUP.md](./SETUP.md).
