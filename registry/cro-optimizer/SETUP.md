---
env:
  - name: POSTHOG_CLI_API_KEY
    description: PostHog personal API key with read access
    url: https://us.posthog.com/settings/user-api-keys
  - name: POSTHOG_CLI_PROJECT_ID
    description: PostHog project ID
    url: https://us.posthog.com/settings/project
  - name: GITHUB_TOKEN
    description: GitHub token that can read and file issues in the target repository
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Landing pages
    description: The page URLs the agent tracks in PostHog and inspects for conversion drop-offs
    example: https://acme.com/, https://acme.com/pricing
  - name: Funnel and conversion goals
    description: The conversion action for each page and the PostHog events that measure it; omit to let the agent discover conversion events from your PostHog data schema
    example: "pricing page: upgraded_plan; homepage: signed_up"
    optional: true
  - name: Audience and offer
    description: Who the pages target and what is being sold
    optional: true
  - name: Target repository
    description: The GitHub repository where the agent files experiment issues
    example: owner/repo
  - name: PostHog host
    description: Region host for EU cloud or self-hosted PostHog; unset uses the default US cloud
    example: https://eu.posthog.com
    optional: true
---

# Setup

## PostHog

The agent queries your PostHog conversion and funnel data through the official PostHog CLI, read-only. It needs a personal API key and your project ID; both are consumed by the CLI in the agent's sandbox.

Create the API key: in [PostHog](https://us.posthog.com/settings/user-api-keys), open Settings, then Personal API keys, and create a key with read scopes. Set it as `POSTHOG_CLI_API_KEY`.

Find the project ID: copy the number from your PostHog URL (us.posthog.com/project/<id>) or from [Settings, then Project](https://us.posthog.com/settings/project). Set it as `POSTHOG_CLI_PROJECT_ID`.

On EU cloud or self-hosted PostHog, also fill in the PostHog host config field below so the agent passes the right `--host` to the CLI.

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It lists its own open `cro`-labeled issues, files new issues for verified drop-offs, and comments on issues whose underlying drop-off resolved.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens) scoped to the target repository with:

- Issues: read and write
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token authenticates as, and this can read the target repository's issues:

```bash
GITHUB_TOKEN=<token> gh issue list -R owner/repo --limit 1
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- Landing pages: the URLs the agent tracks in PostHog and inspects in the browser. It only visits pages you list here or give it in a prompt.
- Funnel and conversion goals: the conversion each page drives and the PostHog events that measure it. Leave unset to let the agent discover and verify conversion events from your PostHog data schema.
- Audience and offer: who the pages target and what is being sold. Leaving it unset makes the agent infer both from the page copy.
- Target repository: the `owner/repo` where experiment issues are filed.
- PostHog host: only for EU cloud or self-hosted instances; unset uses the default US cloud.

The agent reads PostHog and your pages but never changes either; its only writes are a few `cro`-labeled issues per run in the target repository.
