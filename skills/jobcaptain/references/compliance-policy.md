# Compliance policy

JobCaptain is a local preparation tool. The person submits every application themselves.

## LinkedIn

Do not:

- Scrape LinkedIn jobs, posts, or profiles, including through a third-party scraper.
- Drive a logged-in LinkedIn session with a browser tool, even if a person is watching.
- Submit Easy Apply, send a DM, or send a connection request.
- Read or store LinkedIn cookies, session tokens, or passwords.
- Fetch `linkedin.com` or `lnkd.in`. `ingest_job` stores those URLs as links.

Do:

- Let the user paste the job text or hiring post.
- Return a short message and the profile link for the user to paste manually.

## Other sources

Poll only the public JSON APIs configured in `boards.yaml`: Greenhouse, Lever, Ashby, and SmartRecruiters. Do not add Workday, Bayt, GulfTalent, Naukrigulf, or undocumented endpoints in this version.

## Email

Drafts stay in `letters/`. There is no Gmail, Outlook, or SMTP send tool in v0.1.0.

## Approvals

A commit needs an unexpired, unused approval whose payload hash still matches. Changing the CV or the email invalidates the approval. Confirmation codes are shown once in the preview and are not written to `audit.jsonl`.
