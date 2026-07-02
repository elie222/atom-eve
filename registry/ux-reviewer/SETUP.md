---
env: []
config:
  - name: User task
    description: The key user task the agent walks end to end
    example: sign up and create a first project
  - name: Starting URL
    description: The page where the walk begins
    example: https://app.example.com/signup
  - name: Design heuristics
    description: Extra heuristics or design guidelines to score against; omit to use the built-in clarity, effort, error prevention, and confidence dimensions
    optional: true
---

# Setup

No credentials are needed. The agent drives a real browser inside its sandbox; the sandbox setup script installs Agent Browser and Chromium on first run.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **User task**: the task a real user would complete, stated as an outcome. The weekly schedule reviews this task; a direct prompt can name a different one.
- **Starting URL**: the page the walk begins from. Use a publicly reachable URL, since the browser runs in the agent's sandbox.
- **Design heuristics**: optional. Any house design rules or guidelines you want screens judged against, on top of the built-in scoring dimensions.
