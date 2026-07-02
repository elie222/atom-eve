---
env:
  - name: POSTIZ_API_KEY
    description: Postiz API key; your social channels must already be connected in Postiz
    url: https://platform.postiz.com/settings
  - name: POSTIZ_API_URL
    description: Base API URL of a self-hosted Postiz instance; unset uses the hosted platform
    optional: true
  - name: SLACK_POSTIZ_CHANNEL_ID
    description: Slack channel where the weekly plan is posted for approval
config:
  - name: Site
    description: The site or domain whose brand, product, and audience the posts are written for
    example: example.com
  - name: Target platforms
    description: The platforms to draft and schedule for; each must be a channel connected in Postiz
    example: X, LinkedIn
  - name: Brand voice and content rules
    description: The voice plus any hard rules, such as claims it may and may not make and banned topics
    optional: true
  - name: Posting cadence
    description: How many posts per platform each run should draft and schedule
    example: 3 posts per platform per week
    optional: true
---

# Setup

## Postiz

Connect your social channels in Postiz first (a one-time OAuth per channel in Postiz),
then get an API key at [platform.postiz.com/settings](https://platform.postiz.com/settings)
(Settings, then Reveal). Set it as `POSTIZ_API_KEY`.

Self-hosting Postiz? Also set `POSTIZ_API_URL` to your instance's API URL; leave it
unset to use the hosted platform.

To verify: with the CLI installed (`npm install -g postiz`), `postiz integrations:list`
should list your connected channels. Read-only; an empty list means no channels are
connected yet.

## Slack

The agent posts each run's plan to a Slack channel for review and approval. Connect
Slack through Vercel Connect for this project so the agent can post as your app.

Then set `SLACK_POSTIZ_CHANNEL_ID` to the review channel's ID: in Slack, open the
channel, click its name, then About, and copy the Channel ID. Invite the app to that
channel so it can post.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
your site and target platforms, and optionally the brand voice rules and posting
cadence. Leaving the voice unset lets the agent derive it from the site; leaving the
cadence unset lets it pace one focused batch per weekly run.
