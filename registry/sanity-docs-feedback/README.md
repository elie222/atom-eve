---
description: Turn reader feedback on Sanity-powered docs into draft fixes an editor can review before publishing.
category: docs
author:
  name: Sanity Labs
  url: https://github.com/sanity-labs
integrations: [sanity, slack, vercel-connect]
source:
  type: external-template
  repo: sanity-labs/sanity-eve-docs-agent
  url: https://github.com/sanity-labs/sanity-eve-docs-agent
  cloneUrl: https://github.com/sanity-labs/sanity-eve-docs-agent.git
---

# Sanity Docs Feedback

## What it does

Turns reader feedback on Sanity-powered docs into draft fixes an editor can review before publishing.

The external template:

- receives new feedback through a Sanity Function
- reads the referenced article and the feedback item
- stages a scoped draft edit with Sanity Agent Actions
- marks feedback as handled so retries and sweeps do not duplicate work
- posts a Slack review notice with a link back to Studio

Atom Eve lists this template for discovery only. It is maintained by Sanity Labs and is not installed by `npx atom-eve add`.
