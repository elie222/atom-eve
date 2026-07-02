---
env: []
config:
  - name: Marketing pages
    description: The customer-facing pages to crawl for claims
    example: https://example.com, https://example.com/pricing
  - name: Product sources of truth
    description: Where claims are verified, such as docs, changelog, pricing config, or feature flags
    example: https://docs.example.com, CHANGELOG.md
  - name: Claims policy
    description: House rules for acceptable claim language; unset applies the default risk ranking
    optional: true
---

# Setup

No credentials are needed. The agent crawls your public marketing pages with its
built-in browser and fetch capabilities, and it is read-only: it flags claims and
drafts rewrites but never edits or publishes copy.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Marketing pages**: the URLs to crawl. Include the homepage, product and feature
  pages, pricing, comparison pages, testimonial pages, and security or compliance
  pages.
- **Product sources of truth**: where claims get verified, such as your docs site,
  changelog, pricing config, or feature flags. Anything a verdict cannot be grounded
  in gets marked unverified rather than guessed.
- **Claims policy** (optional): your house rules for acceptable claim language, for
  example which superlatives are banned or which certifications you actually hold.
  Leaving it unset applies the default risk ranking.
