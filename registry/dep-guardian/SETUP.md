---
env:
  - name: GITHUB_TOKEN
    description: GitHub token with read access to repository contents, pull requests, Dependabot alerts, and security advisories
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

## GitHub

The agent reads dependency PRs, Dependabot alerts, manifests, and advisories through the
`gh` CLI, which authenticates from `GITHUB_TOKEN`. If the GitHub CLI is signed in,
`gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repo, with read access to repository contents, pull requests,
Dependabot alerts, and security advisories.

To verify: `GITHUB_TOKEN=<token> gh auth status` should report you as logged in via the
token. Read-only.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`. Only
the target repository is required. Package ecosystems and runtime entrypoints sharpen
the reachability analysis but the agent derives both from the repo when unset, and
pinned-version policies only matter if some packages must not move.
