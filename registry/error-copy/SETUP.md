---
env: []
config:
  - name: App URLs
    description: Base URLs of the app to drive when surfacing error states
    example: https://app.example.com
  - name: Flows to cover
    description: User flows to walk when triggering error states
    example: signup, checkout, password reset
    optional: true
  - name: Brand voice and copy guidelines
    description: Voice and copy rules the rewrite drafts should follow
    optional: true
  - name: Authenticated-flow notes
    description: Local env or config notes listing test accounts for authenticated flows; keep credentials out of this package
    optional: true
---

# Setup

No credentials are needed. The agent drives your app with the `agent-browser` CLI in its sandbox; the sandbox setup script installs and validates the browser on first run.

## Store the values

There are no secrets to store. If authenticated flows need test accounts, keep those details in local env or config notes outside this package and point the config at them; never put credentials in `agent/instructions.md`.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with your app URLs, plus the flows, brand voice and copy guidelines, and authenticated-flow notes if you have them. Leaving flows unset lets the agent crawl from the app URLs and target common error states. Leaving the guidelines unset defaults the drafts to plain, calm, blameless copy.
