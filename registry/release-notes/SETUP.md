---
env:
  - name: GITHUB_TOKEN
    description: GitHub token with read access to the repository's contents and pull requests
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository the release notes are drafted from
    example: acme/webapp
  - name: Change-type conventions
    description: Title prefixes or labels that map PRs to change types; omit to use the default groups (features, fixes, performance, refactors, docs, other)
    optional: true
---

# Setup

## GitHub token

The agent reads merged pull requests and the latest release through the `gh` CLI in
its sandbox. If the GitHub CLI is signed in locally, `gh auth token` prints a token.
Otherwise create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to just the target repository, with read access to its contents and pull
requests. The agent is read-only; it never publishes a release or creates a tag.

To verify: with the token in your environment, `gh auth status` reports the account
it authenticates as and confirms the token works.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

Fill in the `project-config` block at the top of `agent/instructions.md`: set the
target repository as `owner/repo`, and optionally your change-type conventions (title
prefixes or labels). Leaving the conventions unset uses the default groups: features,
fixes, performance, refactors, docs, other.
