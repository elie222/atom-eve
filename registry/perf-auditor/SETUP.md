---
env: []
config:
  - name: URLs to audit
    description: The pages the agent opens and measures each run
    example: https://example.com/, https://example.com/pricing
  - name: Performance budgets
    description: Thresholds for load timings and page weight to flag against; unset reports raw measurements without pass/fail
    example: LCP under 2.5s, total transfer under 1 MB per page
    optional: true
---

# Setup

No credentials or API keys are needed. The agent measures public pages with a real
browser that runs inside its own sandbox; nothing to sign up for and nothing to store.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **URLs to audit**: the pages to load and measure each run. List full URLs.
- **Performance budgets**: optional thresholds (for example a largest contentful paint
  ceiling or a per-page transfer-weight cap). When set, the report flags pages that
  exceed them; when unset, the report gives raw measurements only.
