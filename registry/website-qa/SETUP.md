---
env:
  - name: SLACK_QA_CHANNEL_ID
    description: Slack channel where the weekly QA report is posted
config:
  - name: App URL
    description: The web app the agent tests
    example: https://app.example.com
  - name: Onboarding flow
    description: The steps from signup to first success; unset follows the app's onboarding as presented
    optional: true
  - name: Acceptance criteria
    description: What counts as a passing run for the core flow
    optional: true
  - name: Test-account policy
    description: How the agent should create disposable test accounts, such as an email pattern or invite code
    optional: true
---

# Setup

## Slack

The agent posts its reports through Slack. Connect Slack in Vercel so it can post,
then pick the channel it posts to.

For the channel ID: in Slack, open the channel, click its name, then About, and copy
the Channel ID. Set `SLACK_QA_CHANNEL_ID` to that value.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add SLACK_QA_CHANNEL_ID production` takes the value from
stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md`
with the URL of the app to test. Onboarding flow, acceptance criteria, and
test-account policy are optional: unset, the agent follows the app's own onboarding,
treats an error-free run as passing, and signs up with fresh disposable accounts.
