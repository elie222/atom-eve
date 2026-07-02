---
env: []
config:
  - name: Landing pages
    description: The page URLs to audit for conversion blockers
    example: https://acme.com/, https://acme.com/pricing
  - name: Funnel and conversion goals
    description: What each page's conversion action is and where the page sits in your funnel
    example: pricing page, goal is free-trial signups
    optional: true
  - name: Audience and offer
    description: Who the pages target and what is being sold
    optional: true
---

# Setup

No credentials are needed. The agent drives your pages with the `agent-browser` CLI
inside its sandbox, and the sandbox setup script installs the browser on first run.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Landing pages**: the URLs to audit. The agent only visits pages you list here or
  give it in a prompt; it never invents pages.
- **Funnel and conversion goals**: the conversion each page drives and its funnel
  stage. Leaving it unset makes the agent infer the goal from each page's primary CTA.
- **Audience and offer**: who the pages target and what is being sold. Leaving it
  unset makes the agent infer both from the page copy.
