---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read the target repository, open pull requests with docs fixes, and file onboarding issues
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository the agent onboards from a clean checkout
    example: owner/repo
  - name: Onboarding docs entry point
    description: The doc a first-time developer starts from; unset defaults to the README
    example: docs/getting-started.md
    optional: true
  - name: Docs paths
    description: Documentation and setup-script paths the agent may edit when opening a fix pull request
    example: README.md, docs/
---

# Setup

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
clones the target repository, commits docs fixes on a new branch, pushes that branch,
opens a pull request, and files an issue when the blocker is a code bug rather than a
docs defect.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Contents: read and write
- Pull requests: read and write
- Issues: read and write
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as, and this can read the target repository:

```bash
GITHUB_TOKEN=<token> gh repo view owner/repo
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
the target repository, docs entry point, and docs paths. Leaving the onboarding docs
entry point unset makes the agent start from the README, which is what a first-time
developer would do. The agent only edits files under the configured docs paths; it runs
your documented setup commands in a disposable sandbox and never changes source code.
