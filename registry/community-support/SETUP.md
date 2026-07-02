---
env:
  - name: DISCORD_BOT_TOKEN
    description: Discord bot token with View Channel and Read Message History permissions in the support channel
    url: https://discord.com/developers/applications
  - name: DISCORD_CHANNEL_ID
    description: ID of the Discord channel the bot reads
config:
  - name: Product context
    description: Product documentation, links, or facts that ground draft replies
    example: docs at https://docs.example.com, or a short product summary
    optional: true
  - name: Support boundaries and escalation rules
    description: Project-specific rules for what support covers and what always goes to a human
    optional: true
  - name: Tone guidance
    description: Voice and style for draft replies
    example: friendly, first person, no emoji
    optional: true
---

# Setup

## Discord bot

In the [Discord Developer Portal](https://discord.com/developers/applications), create a
New Application, open Bot, and use Reset Token to copy the bot token. Invite the bot to
your server and give it View Channel and Read Message History access on the support
channel you want it to read. The agent only reads; it never posts.

## Channel ID

Enable Developer Mode in Discord (Settings, then Advanced), then right-click the support
channel and Copy Channel ID.

To verify both values, call the same endpoint the agent uses:

```bash
curl -s -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  "https://discord.com/api/v10/channels/$DISCORD_CHANNEL_ID/messages?limit=1"
```

Read-only; expect a JSON array with the most recent message. A `401` means the token is
wrong, a `403` or `404` means the bot is not in the channel or lacks permissions.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.
Both values are single-line strings.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`. All
three fields are optional: without product context the agent grounds drafts only in the
observed messages and flags anything that needs product facts for human review; without
your own boundaries and tone guidance it falls back to the defaults in the prompt.
