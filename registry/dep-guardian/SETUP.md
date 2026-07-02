---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read Dependabot alerts and comment on, open, and update dependency pull requests and issues
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository the agent triages
    example: acme/webapp
  - name: Package ecosystems
    description: Ecosystems to cover; omit to derive them from the repo's manifests
    example: npm, pip
    optional: true
  - name: Runtime entrypoints
    description: Entrypoints reachability checks trace from; omit to derive them from package scripts and deployment config
    example: src/server.ts, api/
    optional: true
  - name: Pinned-version policies
    description: Packages that must stay on a specific version or range
    example: react stays on 18.x
    optional: true
---

# Setup

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
reads Dependabot alerts and dependency update pull requests, comments its triage
recommendation on those PRs, and for unaddressed critical fixes it clones the target
repository, commits a version bump on a new branch, pushes that branch, and opens a
pull request, or files a security issue when the bump needs code changes.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Contents: read and write
- Pull requests: read and write
- Issues: read and write
- Dependabot alerts: read-only
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as, and this can read the target repository's alerts:

```bash
GITHUB_TOKEN=<token> gh api repos/owner/repo/dependabot/alerts --jq 'length'
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`. Only
the target repository is required. Package ecosystems and runtime entrypoints sharpen
the reachability analysis but the agent derives both from the repo when unset, and
pinned-version policies only matter if some packages must not move. Upgrade PRs the
agent opens touch the manifest and lockfile only; it never merges, approves, or closes
pull requests and never dismisses alerts.
