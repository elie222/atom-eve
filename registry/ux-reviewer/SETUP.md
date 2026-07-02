---
env:
  - name: GITHUB_TOKEN
    description: GitHub token that can read and file issues in the target repository
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository where UX issues are filed
    example: owner/repo
  - name: User task
    description: The key user task the agent walks end to end
    example: sign up and create a first project
  - name: Starting URL
    description: The page where the walk begins
    example: https://app.example.com/signup
  - name: Design heuristics
    description: Extra heuristics or design guidelines to score against; omit to use the built-in clarity, effort, error prevention, and confidence dimensions
    optional: true
---

# Setup

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
reads its open `ux` issues in the target repository, files new issues for verified UX
regressions, and comments on issues it filed earlier.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Issues: read and write
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as, and this can read the target repository's issues:

```bash
GITHUB_TOKEN=<token> gh issue list -R owner/repo --label ux --limit 1
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add GITHUB_TOKEN production` takes the value from stdin, so
pipe it in.

## Point it at your project

No browser credentials are needed: the agent drives a real browser inside its sandbox,
and the sandbox setup script installs Agent Browser and Chromium on first run.

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Target repository**: where UX issues are filed, as `owner/repo`.
- **User task**: the task a real user would complete, stated as an outcome. The weekly
  schedule walks this task; a direct prompt can name a different one.
- **Starting URL**: the page the walk begins from. Use a publicly reachable URL, since
  the browser runs in the agent's sandbox.
- **Design heuristics**: optional. Any house design rules or guidelines you want screens
  judged against, on top of the built-in scoring dimensions.

The agent is read-only against the app: it never submits real user data or destructive
actions. Its only writes are `ux`-labeled issues and comments in the target repository,
plus run history under `reports/ux-reviewer/`.
