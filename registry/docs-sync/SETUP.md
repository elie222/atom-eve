---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read merged work and open pull requests with docs updates
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository the agent keeps in sync
    example: owner/repo
  - name: Docs paths
    description: Documentation paths the agent may edit
    example: docs/, README.md
  - name: Source paths
    description: Source paths the agent reads when checking whether docs are stale
    example: src/, packages/cli/
  - name: Release or changelog window
    description: The scope of merged work to inspect each run; unset defaults to merged pull requests from the last 7 days
    example: since v2.3.0
    optional: true
---

# Setup

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
reads recently merged pull requests, clones the target repository, commits docs updates
on a new branch, pushes that branch, and opens a pull request.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Contents: read and write
- Pull requests: read and write
- Issues: read-only, if your PRs link issues the agent should inspect
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as, and this can read the target repository:

```bash
GITHUB_TOKEN=<token> gh pr list -R owner/repo --state merged --limit 1
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
the target repository, docs paths, and source paths. Leaving the release or changelog
window unset scopes each run to pull requests merged in the last 7 days. The agent only
edits files under the configured docs paths. It reads source paths for evidence but does
not change source code.
