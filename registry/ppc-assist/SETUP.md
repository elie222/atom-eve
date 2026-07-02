---
env:
  - name: PPC_ASSIST_API_TOKEN
    description: PPC Assist API token with the mcp-access and mcp-write scopes
    url: https://ppcassist.com
config:
  - name: Target store
    description: The PPC Assist store to triage
    example: Acme US
    optional: true
  - name: Markets
    description: Amazon marketplaces to cover
    example: US, CA
    optional: true
  - name: KPI thresholds
    description: Target ACOS/TACOS and other KPI targets the triage compares against
    example: target ACOS 25%, target TACOS 12%
    optional: true
  - name: Product lifecycle notes
    description: Launch, growth, or mature phase notes per product that shape bid and budget judgment
    optional: true
  - name: Exclusions
    description: Campaigns, products, or keywords the agent must leave untouched
    optional: true
  - name: Write policy
    description: Whether the agent may apply approved account changes
    example: read-only
    optional: true
---

# Setup

## PPC Assist API token

In [PPC Assist](https://ppcassist.com), create an API token with the `mcp-access` and
`mcp-write` scopes. The write scope covers account-changing actions such as bids,
budgets, and negatives; every write still goes through the tool approval gate, so the
token alone never changes your account. Set the token as `PPC_ASSIST_API_TOKEN`.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add PPC_ASSIST_API_TOKEN production` takes the value from
stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`:
the target store, the Amazon marketplaces to cover, your KPI thresholds, product
lifecycle notes, exclusions, and the write policy. Every field can stay unset: the
agent then uses the only accessible store (or asks when there are multiple), covers
every marketplace on that store, applies the default thresholds in the instructions,
and stays read-only, applying changes only when you explicitly ask and approve them.
