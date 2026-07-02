---
description: Get clearer, more empathetic rewrites of your app's user-facing error messages, with each reachable error state confirmed and ready for your approval.
category: ux
author:
  name: atom-eve
integrations: [agent-browser]
dependencies: ["eve@^0.16.2", "ai@^7.0.4"]
skills:
  - ref: vercel-labs/agent-browser@agent-browser
---

# Error Copy

## What it does

Turns your app's error messages into clearer, more empathetic copy, with each error state confirmed reachable first.

Drives your app in a real browser to surface user-facing error states:
- form validation errors
- HTTP error pages (404, 403, 500, maintenance)
- empty and zero-result views
- permission denials
- failed-action toasts and banners

For each one it records the verbatim copy, the URL and trigger steps, a screenshot as evidence, and whether the state is actually reachable or only theoretical. You get a Markdown report with before/after rewrite drafts, each with its rationale.

It records and proposes only: it never edits code, copy, or configuration, never uses real credentials or payment, and never bypasses CAPTCHA.

Setup lives in [SETUP.md](./SETUP.md).
