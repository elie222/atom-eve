---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read the content repository and open pull requests with new drafts
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Audience
    description: Who the content is for, in your own words
    example: technical founders evaluating email automation tools
  - name: Positioning
    description: Your product's positioning and point of view the content should reflect
  - name: Channels
    description: The channels to plan and draft for
    example: blog, newsletter, LinkedIn, X, YouTube
  - name: Target repository
    description: The GitHub repository holding your content or site, where the agent opens drafts pull requests
    example: owner/repo
  - name: Content drafts path
    description: The directory in the target repository where the agent adds draft files
    example: content/drafts/
  - name: Approval rules
    description: Who reviews content and what counts as approval-ready; unset falls back to generic approval notes
    optional: true
  - name: Claim standards
    description: Evidence rules for market claims beyond the built-in research standards
    optional: true
---

# Setup

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
reads your prior drafts pull requests, clones the target repository, adds draft files
on a new branch, pushes that branch, and opens a pull request.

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
pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
your audience, positioning, channels, target repository, and content drafts path.
Approval rules and claim standards are optional: leave them unset to get generic
approval notes and the agent's built-in research standards. The agent only adds files
under the configured drafts path; it never edits existing content and never publishes
anything. Merging its pull request is the approval.
