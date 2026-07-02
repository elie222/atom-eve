---
env:
  - name: GITHUB_TOKEN
    description: GitHub token with read access to the target repository's pull requests
    url: https://github.com/settings/personal-access-tokens
config:
  - name: GitHub repository
    description: The repository whose pull requests get reviewed
    example: owner/repo
  - name: Review checklist
    description: Project-specific concerns to check on every review; omit to keep the default priorities
    optional: true
---

# Setup

## GitHub token

The agent reads pull requests and their diffs through the `gh` CLI in its sandbox,
authenticated by `GITHUB_TOKEN`. If the GitHub CLI is signed in locally, `gh auth token`
prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with read access to its pull requests. The agent is
read-only, so no write scopes are needed.

To verify: with the token in your environment, `gh auth status` reports the account and
scopes it resolves to.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
the repository (`owner/repo`) whose pull requests the agent reviews. The optional review
checklist adds your project's specific concerns on top of the default priorities
(correctness, security, data loss, breaking changes, missing tests); leaving it unset
keeps the defaults.
