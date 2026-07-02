---
env:
  - name: STRIPE_API_KEY
    description: Restricted Stripe key with read access to customers, subscriptions, invoices, payment intents, charges, and events
    url: https://dashboard.stripe.com/apikeys
config:
  - name: Retry policy
    description: How your Stripe smart retries and dunning schedule are set, so recommendations do not fight automatic retries
    optional: true
  - name: Grace periods
    description: How long an account may stay past due at each stage before escalation
    example: 7 days friendly reminder, 14 days firm notice, 30 days final
    optional: true
  - name: Customer segments
    description: Segments, plans, or accounts that get priority or different handling
    example: enterprise, self-serve
    optional: true
  - name: Escalation tone
    description: Voice for the draft reminder copy at each stage
    example: friendly nudge first, formal final notice
    optional: true
---

# Setup

## Stripe

The agent reads your account through the Stripe CLI using a restricted key; it never
writes. In the [Stripe Dashboard](https://dashboard.stripe.com/apikeys): Developers,
then API keys, then Create restricted key. Grant read access to customers,
subscriptions, invoices, payment intents, charges, and events, and nothing else.

To verify the key works and is read-only enough:

```bash
curl -s https://api.stripe.com/v1/customers?limit=1 -u "$STRIPE_API_KEY:"
```

A JSON object with a `data` array means the key reads; an `invalid_request_error`
about permissions means a scope is missing.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add STRIPE_API_KEY production` takes the value from stdin,
so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`
with your retry policy, grace periods, customer segments, and escalation tone. All
four are optional: left unset, the agent assumes Stripe's automatic retries, ranks
accounts by revenue at risk and failure recency, treats all customers alike, and
drafts copy in a neutral professional voice.
