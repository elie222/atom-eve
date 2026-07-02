---
env: []
config:
  - name: Pages to audit
    description: The URLs the agent opens and audits each run
    example: https://example.com/, https://example.com/pricing
  - name: Accessibility target
    description: The WCAG conformance target findings are graded against
    example: WCAG 2.2 AA
    optional: true
  - name: Known product constraints
    description: Product realities the audit should account for, such as an embedded third-party widget you cannot change
    optional: true
---

# Setup

No credentials are needed. The agent drives a real browser and runs axe-core
inside its own sandbox; both are installed automatically on first run.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Pages to audit**: the URLs to check each run. The agent only audits pages
  listed here.
- **Accessibility target**: the WCAG conformance target, usually WCAG 2.2 AA.
  Leave unset to default to WCAG 2.2 AA.
- **Known product constraints**: anything the audit should treat as a given
  rather than a finding. Leave unset if there are none.
