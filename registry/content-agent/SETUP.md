---
env: []
config:
  - name: Audience
    description: Who the content is for, in your own words
    example: technical founders evaluating email automation tools
  - name: Positioning
    description: Your product's positioning and point of view the content should reflect
  - name: Channels
    description: The channels to plan and draft for
    example: blog, newsletter, LinkedIn, X, YouTube
  - name: Approval rules
    description: Who reviews content and what counts as approval-ready; unset falls back to generic approval notes
    optional: true
  - name: Claim standards
    description: Evidence rules for market claims beyond the built-in research standards
    optional: true
---

# Setup

No API credentials are needed. The agent researches current conversation through the
installed `last30days` skill and uses Perplexity, Exa, or other sources only if you have
already configured them inside that skill; nothing here requires a key of its own.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
your audience, positioning, and channels. Approval rules and claim standards are
optional: leave them unset to get generic approval notes and the agent's built-in
research standards.
