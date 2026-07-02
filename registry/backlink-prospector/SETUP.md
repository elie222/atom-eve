---
env:
  - name: DATAFORSEO_LOGIN
    description: DataForSEO API login for an account with Backlinks API access
    url: https://app.dataforseo.com/api-access
  - name: DATAFORSEO_PASSWORD
    description: DataForSEO API password, shown next to the login
    url: https://app.dataforseo.com/api-access
config:
  - name: Project domain
    description: The site the prospects should link to
    example: example.com
  - name: Competitor domains
    description: Competitor sites whose backlinks are mined for prospects; at least one
    example: competitor-a.com, competitor-b.com
  - name: Daily prospect target
    description: Maximum prospects exported per run; unset lets the agent pick a reasonable bound
    example: "20"
    optional: true
  - name: Exclusion rules
    description: Extra filters beyond the default safety filters, such as languages, regions, or site types to skip
    example: skip non-English sites, skip directories
    optional: true
---

# Setup

## DataForSEO

DataForSEO provides the backlink facts: referring domains, backlinks, and domain
intersection (domains that link to your competitors but not to you). Sign up at
[dataforseo.com](https://dataforseo.com) (trial credit available), then copy the API
login and password from the [API Access page](https://app.dataforseo.com/api-access).
The API credentials are separate from your dashboard sign-in, and the account needs
Backlinks API access.

To verify: `GET https://api.dataforseo.com/v3/appendix/user_data` with HTTP Basic auth
(login:password). Free and read-only; expect `status_code: 20000` in the response body.

## Store the values

Local runs read `.env.local` (gitignored). Deployed and scheduled runs read Vercel
project env: `vercel env add NAME production` takes the value from stdin, so pipe it in.

## Point it at your project

Fill in the `<!-- project-config -->` block at the top of `agent/instructions.md` with
your domain and competitor domains, plus the optional daily prospect target and
exclusion rules. Leaving the daily prospect target unset lets the agent pick a
reasonable bound per run; leaving exclusion rules unset applies only the default safety
filters (spam, link farms, adult/gambling/illegal content, and similar).
