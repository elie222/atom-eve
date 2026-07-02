---
env:
  - name: GITHUB_TOKEN
    description: GitHub token with read access to repository contents, pull requests, releases, and issues
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository the agent audits for docs drift
    example: owner/repo
  - name: Docs paths
    description: Where the documentation lives in the repository
    example: docs/, README.md
  - name: Source paths
    description: The source directories to compare the docs against
    example: src/, packages/cli/
  - name: Release or changelog window
    description: The scope of changes to audit each run; unset defaults to changes since the latest release or the last 7 days, whichever fits the repository
    example: since v2.3.0
    optional: true
---

# Setup

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. If
the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with read access to contents, pull requests, releases,
and issues.

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as. Read-only.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
the target repository, docs paths, and source paths. Leaving the release or changelog
window unset scopes each run to changes since the latest release or the last 7 days,
whichever is more useful for the repository.
