---
env:
  - name: SLACK_BOT_TOKEN
    description: Slack bot token (xoxb-...) that can read the channel to summarize
    url: https://api.slack.com/apps
  - name: SLACK_CHANNEL_ID
    description: ID of the Slack channel to summarize
config: []
---

# Setup

## Slack bot token

Create a Slack app at [api.slack.com/apps](https://api.slack.com/apps), add the
`channels:history` and `channels:read` bot scopes, install the app to your workspace,
and copy the Bot User OAuth Token (it starts with `xoxb-`). Then invite the bot to the
channel you want summarized; it can only read channels it is a member of.

To verify: `GET https://slack.com/api/auth.test` with the token as a Bearer header
should return `"ok": true`. Free and read-only.

## Slack channel ID

In Slack: open the channel, click its name, then About and copy the Channel ID. Set
`SLACK_CHANNEL_ID` to it.

To verify token and channel together: `GET https://slack.com/api/conversations.history`
with the Bearer header and `channel=<SLACK_CHANNEL_ID>&limit=1` should return
`"ok": true` with a message. A `not_in_channel` error means the bot still needs the
channel invite.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it
in. Both values are single-line, so no special quoting is needed.

## Point it at your project

The channel to summarize comes from `SLACK_CHANNEL_ID`. There are no other project
settings, so `agent/instructions.md` has no project-config block to fill in.
