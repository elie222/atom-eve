---
env:
  - name: SLACK_COMPETITOR_ANALYSIS_CHANNEL_ID
    description: Slack channel where verified competitor-change alerts are posted
config:
  - name: Competitors and pages
    description: The competitor sites to track and, for each, the pages to review
    example: "acme.com: homepage, /pricing, /changelog"
  - name: Your positioning
    description: A short summary of your own positioning, used to explain why each competitor change matters
  - name: Reporting preferences
    description: How alerts and run reports should be shaped, such as emphasis, length, or audience
    optional: true
---

# Setup

## Slack

The agent alerts through Slack. Connect Slack in Vercel so it can post, then pick the
channel it alerts.

For the channel ID: in Slack, open the channel, click its name, then About, and copy
the Channel ID. Set `SLACK_COMPETITOR_ANALYSIS_CHANNEL_ID` to that value.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add SLACK_COMPETITOR_ANALYSIS_CHANNEL_ID production` takes
the value from stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:

- **Competitors and pages**: the competitor sites to track and, for each, the pages to
  review (homepage, pricing, product, feature, docs, changelog, blog, and CTA pages).
- **Your positioning**: a short summary of your own positioning. Every alert explains
  why a change matters against it, so this is required.
- **Reporting preferences**: emphasis, length, or audience for alerts and run reports.
  Leave unset to use the agent's default structure.

The first run establishes a baseline snapshot and posts nothing. The agent browses
competitor pages read-only in its own sandbox; the sandbox installs the browser tooling
on first run.
