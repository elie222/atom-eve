---
env: []
config:
  - name: Competitors and pages
    description: The competitor sites to track and, for each, the pages to review
    example: "acme.com: homepage, /pricing, /changelog"
  - name: Your positioning
    description: A short summary of your own positioning, so competitor changes are framed against it
    optional: true
  - name: Reporting preferences
    description: How the weekly report should be shaped, such as emphasis, length, or audience
    optional: true
---

# Setup

No credentials are needed. The agent browses competitor pages in its own sandbox; the
sandbox installs the browser tooling on first run.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Competitors and pages**: the competitor sites to track and, for each, the pages to
  review (homepage, pricing, product, feature, docs, changelog, blog, and CTA pages).
- **Your positioning**: a short summary of your own positioning, so competitor changes
  are framed against it. Leave unset to report changes without that framing.
- **Reporting preferences**: emphasis, length, or audience for the weekly report. Leave
  unset to use the agent's default report structure.
