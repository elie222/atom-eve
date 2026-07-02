---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read the target repository and open pull requests with copy fixes
    url: https://github.com/settings/personal-access-tokens
config:
  - name: App URLs
    description: Base URLs of the app to drive when surfacing error states
    example: https://app.example.com
  - name: Target repository
    description: The GitHub repository holding the app's user-facing copy
    example: owner/repo
  - name: Copy source paths
    description: Source paths where user-facing strings live; the agent only edits these
    example: src/, locales/
  - name: Flows to cover
    description: User flows to walk when triggering error states
    example: signup, checkout, password reset
    optional: true
  - name: Brand voice and copy guidelines
    description: Voice and copy rules the rewrites should follow
    optional: true
  - name: Authenticated-flow notes
    description: Local env or config notes listing test accounts for authenticated flows; keep credentials out of this package
    optional: true
---

# Setup

The agent drives your app with the `agent-browser` CLI in its sandbox; the sandbox setup script installs and validates the browser on first run. The browser side needs no credentials.

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
clones the target repository, commits copy fixes on a new branch, pushes that branch,
and opens a pull request.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Contents: read and write
- Pull requests: read and write
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as, and this can read the target repository:

```bash
GITHUB_TOKEN=<token> gh repo view owner/repo
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in. If authenticated app flows need test accounts, keep those details in local
env or config notes outside this package and point the config at them; never put
credentials in `agent/instructions.md`.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
your app URLs, the target repository, and the copy source paths, plus the flows, brand
voice and copy guidelines, and authenticated-flow notes if you have them. Leaving flows
unset lets the agent crawl from the app URLs and target common error states. Leaving the
guidelines unset defaults the rewrites to plain, calm, blameless copy. The agent only
edits the exact located strings under the configured copy source paths and never pushes
to the default branch.
