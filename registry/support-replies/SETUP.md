---
env:
  - name: INTERCOM_ACCESS_TOKEN
    description: Intercom access token with read access to conversations
    url: https://app.intercom.com/a/apps/_/developer-hub
config:
  - name: Product context
    description: What the product does and the documentation drafts should be grounded in
    example: Acme schedules social posts; docs at acme.com/docs
  - name: Refund and billing rules
    description: The refund and billing policy drafts may rely on
    optional: true
  - name: Escalation paths
    description: Who handles escalated conversations and how to route them
    optional: true
  - name: Support tone
    description: Voice and style for customer-facing drafts
    example: friendly, concise, no jargon
    optional: true
---

# Setup

## Intercom

In Intercom, open the Developer Hub, create an internal app for your workspace, and copy the Access Token from the app's Authentication page. The agent only reads conversations with it; it never replies, closes, or edits anything in Intercom.

To verify: `GET https://api.intercom.io/me` with an `Authorization: Bearer <token>` header. Read-only; it returns the workspace the token belongs to.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel project env: `vercel env add INTERCOM_ACCESS_TOKEN production` takes the value from stdin, so pipe it in. The token is a single line; quote it in `.env.local` if it contains special characters.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`. Product context is what drafts are grounded in beyond the conversation thread itself. Refund and billing rules, escalation paths, and support tone are optional: unset, the agent escalates billing and refund cases to a human, lists escalations in the report only, and defaults to a concise, friendly voice.
