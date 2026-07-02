---
env: []
config:
  - name: Onboarding docs entry point
    description: The doc a first-time developer starts from; the agent follows the setup steps and links from there
    example: docs/getting-started.md
    optional: true
---

# Setup

No credentials are needed. The agent runs the documented setup commands and the
`agent-browser` CLI inside its own sandbox, and the sandbox setup script installs the
browser on first run.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`.
Leaving the onboarding docs entry point unset makes the agent start from the README,
which is what a first-time developer would do. Set it if your onboarding starts
somewhere else, such as a getting-started guide or a CONTRIBUTING file.
