---
description: Catch broken signup, onboarding, and core flows before users do, with a screenshotted report of what failed and how to fix it.
category: qa
author:
  name: atom-eve
integrations: [agent-browser]
dependencies: ["eve@^0.16.2", "ai@^7.0.4", "@vercel/connect@^0.2.10"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
---

# Product QA

## What it does

Catches broken signup, onboarding, and core flows before your users do. It opens your web app in a real browser and runs the flow end to end:

- signs up with a fresh disposable test account
- completes onboarding
- exercises the core flow once
- screenshots each important state

You get a Markdown report with an executive summary, what was checked, findings ordered by severity, the captured artifacts, recommended fixes, and a follow-up test prompt, posted to Slack. It fills forms as part of QA but never submits payment or uses real user credentials.

Setup lives in [SETUP.md](./SETUP.md).
