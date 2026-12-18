---
env:
  - name: BULKPUBLISH_API_KEY
    description: BulkPublish API key; the social accounts you want to post to must already be connected in BulkPublish
    url: https://app.bulkpublish.com/developer
  - name: SLACK_BULKPUBLISH_CHANNEL_ID
    description: Slack channel where the weekly plan is posted for approval
config:
  - name: Site
    description: The site or domain whose brand, product, and audience the posts are written for
    example: example.com
  - name: Target platforms
    description: The platforms to draft and schedule for; each must have a channel connected in BulkPublish
    example: X, LinkedIn
  - name: Brand voice and content rules
    description: The voice plus any hard rules, such as claims it may and may not make and banned topics
    optional: true
  - name: Posting cadence
    description: How many posts per platform each run should draft
    example: 3 posts per platform per week
    optional: true
---

# Setup

## BulkPublish

Connect your social accounts in [BulkPublish](https://www.bulkpublish.com) first,
then create an API key in the Developer dashboard at
[app.bulkpublish.com/developer](https://app.bulkpublish.com/developer). Set it as
`BULKPUBLISH_API_KEY`. The agent sends the key as a bearer token to the
hosted BulkPublish MCP server. A BulkPublish account is required; BulkPublish has a
free plan and paid plans.

To verify: `curl https://app.bulkpublish.com/api/channels -H "Authorization: Bearer $BULKPUBLISH_API_KEY"`
should list your connected channels. Read-only; an empty list means no channels are
connected yet. See the [MCP server docs](https://www.bulkpublish.com/integrations/mcp-server/).

## Slack

The agent posts each run's plan to a Slack channel for review and approval. Connect
Slack through Vercel Connect for this project so the agent can post as your app.

Then set `SLACK_BULKPUBLISH_CHANNEL_ID` to the review channel's ID: in Slack, open the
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
