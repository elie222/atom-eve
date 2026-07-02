---
description: Get a per-screen usability scorecard of your product's key user task, with prioritized fixes for the weakest spots.
category: ux
author:
  name: atom-eve
integrations: [agent-browser]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
---

# UX Reviewer

## What it does

Gives you a per-screen usability scorecard of a key user task, with prioritized fixes for the weakest spots. It walks the task end to end in a real browser and, for each screen:

- captures one screenshot along the natural path
- scores it 1 to 5 on clarity, effort, error prevention, and confidence
- notes friction, copy, layout, affordance, and accessibility issues

It then ranks the weakest screens and proposes concrete improvements. You get a Markdown report with an executive summary, the task and screens walked, per-screen scores, weakest spots, recommendations, screenshots, and a follow-up test prompt.

Setup lives in [SETUP.md](./SETUP.md).
