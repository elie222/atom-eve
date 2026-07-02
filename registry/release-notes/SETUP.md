---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read merged work, manage draft releases, and open changelog pull requests
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository the release notes are drafted from
    example: acme/webapp
  - name: Changelog file
    description: Changelog file the agent may update with a pull request; omit to keep the notes in the draft release only
    example: CHANGELOG.md
    optional: true
  - name: Change-type conventions
    description: Title prefixes or labels that map PRs to change types; omit to use the default groups (breaking changes, features, fixes, performance, docs, other)
    optional: true
---

# Setup

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
reads merged pull requests, creates and updates a draft release and, when a changelog
file is configured, clones the target repository, commits the changelog entry on a new
branch, pushes that branch, and opens a pull request. It never publishes a release or
creates a tag; the draft waits for you.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Contents: read and write (draft releases are governed by this scope)
- Pull requests: read and write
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
the target repository as `owner/repo`. Set the changelog file if your project keeps
one; leaving it unset keeps the notes in the draft release only, with no pull request.
Leaving the change-type conventions unset uses the default groups: breaking changes,
features, fixes, performance, docs, other. The agent only edits the configured
changelog file and only stages draft releases; publishing stays with you.
