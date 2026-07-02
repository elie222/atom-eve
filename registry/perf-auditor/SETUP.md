---
env:
  - name: PAGESPEED_API_KEY
    description: Google PageSpeed Insights API key the agent uses to measure the configured URLs
    url: https://developers.google.com/speed/docs/insights/v5/get-started
  - name: GITHUB_TOKEN
    description: GitHub token that can read and file issues in the target repository
    url: https://github.com/settings/personal-access-tokens
config:
  - name: Target repository
    description: The GitHub repository where the agent files performance issues
    example: owner/repo
  - name: URLs to audit
    description: The pages the agent measures each run
    example: https://example.com/, https://example.com/pricing
  - name: Performance budgets
    description: Thresholds the measurements are checked against; unset uses the Core Web Vitals defaults (LCP under 2.5s, INP under 200ms, CLS under 0.1)
    example: LCP under 2.0s, performance score at least 90
    optional: true
---

# Setup

## PageSpeed Insights API key

The agent measures the configured URLs through the PageSpeed Insights API and
authenticates from `PAGESPEED_API_KEY`. The API is free; the key raises the request
quota enough for scheduled runs.

Follow [Get started with the PageSpeed Insights API](https://developers.google.com/speed/docs/insights/v5/get-started):
in the Google Cloud console, enable the PageSpeed Insights API for a project, then
create an API key under APIs & Services, Credentials.

To verify, request one measurement directly:

```bash
curl -s "https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://example.com&strategy=mobile&key=<key>" | head
```

## GitHub token

The agent runs the `gh` CLI in its sandbox and authenticates from `GITHUB_TOKEN`. It
lists its own open issues in the target repository, files new performance issues, and
comments when a reported metric recovers.

If the GitHub CLI is signed in locally, `gh auth token` prints one. Otherwise create a
[fine-grained personal access token](https://github.com/settings/personal-access-tokens)
scoped to the target repository with:

- Issues: read and write
- Metadata: read-only

To verify: `GITHUB_TOKEN=<token> gh auth status` reports the account the token
authenticates as, and this can read the target repository's issues:

```bash
GITHUB_TOKEN=<token> gh issue list -R owner/repo --limit 1
```

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add PAGESPEED_API_KEY production` and
`vercel env add GITHUB_TOKEN production` take the value from stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
the target repository and the full URLs to audit. Leaving the performance budgets unset
checks against the Core Web Vitals defaults: LCP under 2.5s, INP under 200ms, CLS under
0.1. The agent only files and comments on issues in the target repository; it never
edits code or opens pull requests.
