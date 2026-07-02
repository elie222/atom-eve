---
env:
  - name: FIREFLIES_API_KEY
    description: Fireflies API key with read access to transcripts
    url: https://app.fireflies.ai/integrations
config:
  - name: Note format
    description: Standing note format and team naming conventions to apply to every meeting's notes
    optional: true
  - name: Follow-up destinations
    description: Where follow-up drafts should be addressed, such as email, a task tracker, or team channels
    example: email to attendees, Linear tasks, a team Slack channel
    optional: true
  - name: Decision and action-item rules
    description: House rules for what counts as a decision or an action item and how to phrase them
    optional: true
---

# Setup

## Fireflies

The agent reads meeting transcripts through the Fireflies API. In Fireflies, open
[Integrations](https://app.fireflies.ai/integrations), then Fireflies API, and copy your
API key.

To verify: POST to `https://api.fireflies.ai/graphql` with an `Authorization: Bearer <key>`
header and the body `{"query": "query { transcripts(limit: 1) { id } }"}`. Read-only; a
valid key returns your most recent transcript's id.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel project
env: `vercel env add FIREFLIES_API_KEY production` takes the value from stdin, so pipe it
in. The key is a single line, so no special quoting is needed.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with any
standing note format, follow-up destinations, and decision or action-item rules your team
uses. All three are optional; leaving them unset keeps the defaults in the prompt.
