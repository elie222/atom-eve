---
env: []
config:
  - name: Site URL or sitemap
    description: The site the recurring audit runs against, a page URL or a sitemap URL
    example: https://example.com or https://example.com/sitemap.xml
  - name: Product and conversion goals
    description: What the product is and what a conversion looks like, so CTA and content-gap findings target the right outcome
    optional: true
---

# Setup

No credentials are needed. The agent audits public pages with `curl` and Agent
Browser inside its own sandbox; the browser is installed by the sandbox setup
script on first run.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Site URL or sitemap**: the site the weekly audit runs against. A sitemap URL
  makes the agent sample representative pages; a page URL audits that page and
  nearby internal links. One-off runs can also pass a URL in the prompt.
- **Product and conversion goals**: optional. What the product is and what a
  conversion looks like. Leaving it unset makes the agent judge CTAs and content
  gaps from each page's own apparent intent.
