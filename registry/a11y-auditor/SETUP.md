---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read and file issues in the target repository
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository where the agent files accessibility issues
    example: owner/repo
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

The agent drives a real browser and runs axe-core inside its own sandbox; both are
installed automatically on first run.

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
reads its own open `a11y` issues, files new issues for verified violations, and
comments when a previously filed violation is verified fixed.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Issues: read and write
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as, and this can read the target repository's issues:

```bash
GITHUB_TOKEN=<token> gh issue list -R owner/repo --state open --limit 1
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Target repository**: where the agent files and updates `a11y` issues. It never
  edits code or closes issues there.
- **Pages to audit**: the URLs to check each run. The agent only audits pages
  listed here.
- **Accessibility target**: the WCAG conformance target, usually WCAG 2.2 AA.
  Leave unset to default to WCAG 2.2 AA.
- **Known product constraints**: anything the audit should treat as a given
  rather than a finding. Leave unset if there are none.
