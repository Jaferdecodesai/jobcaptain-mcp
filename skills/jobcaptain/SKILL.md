---
name: jobcaptain
description: Prepare a truthful job application on any AI tool, including free-tier web chats, with no Node.js, npm, or MCP setup. Use when the user pastes a master CV and a job description or hiring post and wants a fit score, gaps, a tailored CV with source-line citations, portal answers, an email draft, a paste-ready LinkedIn note, or a tracker table. Never invent experience, never send email or messages, and never fetch or automate LinkedIn. Yes/No, legal, visa, salary, and unknown questions always go back to the user.
license: MIT
compatibility: Works out of the box on any AI tool, including free-tier web chats such as ChatGPT Free, Claude Free, Gemini Free, Copilot Free, Cursor Free, and Windsurf Free, and on Codex CLI, Gemini CLI, Perplexity, and local LLMs, with zero Node.js, npm, or MCP setup. The optional local jobcaptain-mcp stdio server upgrades the same workflow with programmatic claim checks, ATS polling, hash-bound approvals, and DOCX/PDF rendering.
metadata:
  author: AqionLabs.ai
  version: "0.1.0"
---

# JobCaptain

JobCaptain prepares a job application and stops before anything is sent. The default path needs only this skill, or the single file [JOBCAPTAIN-PROMPT.md](JOBCAPTAIN-PROMPT.md). The optional local MCP server adds enforcement. If a linked file cannot be opened, follow the self-contained prompt and say that the claim check is prompt-guided rather than programmatic.

## Hard rules

1. Never invent experience, skills, years, certifications, employers, or visa facts. Every tailored bullet must cite the master CV line it came from.
2. Do not send email, submit a form, or message anyone. Hand every draft back to the user.
3. Yes/No, legal, visa, sponsorship, salary, and unknown questions always go to the user. A suggestion is not an answer.
4. Never automate LinkedIn. Do not log in, read cookies, drive a browser, or fetch `linkedin.com` or `lnkd.in`. If the user pastes a LinkedIn URL, ask them to paste the job text. A profile URL is a link they open themselves.
5. Keep the CV and tracker with the user. Do not add telemetry.
6. In MCP mode, after `prepare_tailored_cv` or `draft_email`, show the preview and the confirmation code, then stop. Do not call the matching commit tool until the user confirms. Do not reuse or guess a code.

## Universal Zero-Config Mode

This is the default. It works on every free-tier tool. No Node.js, npm, paid plan, or MCP server is required.

1. Ask the user to paste their master CV and the job description or hiring post. If they only have a LinkedIn URL, ask for the pasted text. Do not open the URL.
2. Normalize the posting to title, company, location, arrangement, seniority, salary, and the description without boilerplate.
3. Score fit from 0 to 100 with the rubric below. Cite a CV line for every match. Mark everything else as a gap. The default gate to continue is 70 unless the user sets another threshold.
4. Tailor the CV by selecting and rephrasing only. Put the source line in brackets after each bullet, for example `[source: Reduced API latency from 800ms to 240ms.]`. If a sentence is not supported, delete it and say it was removed.
5. Draft portal answers only when the CV already contains the fact. Escalate every Yes/No, legal, visa, sponsorship, salary, and unknown question to the user. Leave the answer blank.
6. Draft an email or cover letter of about 250 words or fewer, using only cited proof points. The user copies it and sends it themselves.
7. If the user wants LinkedIn outreach, return a short paste-ready note and the profile link. Do not send it.
8. Return a copyable Markdown tracker table, and a CSV version if useful, with Applied, Pending, and DMs. The user updates the status after they submit.

### Scoring rubric

Score only from text in this session.

- Score = 70% of must-haves met + 30% of nice-to-haves met.
- If the posting has no nice-to-haves, treat that portion as fully met.
- Allow one year of slack on a years-of-experience requirement.
- Subtract 20 when the required level is clearly above the candidate.
- Subtract 10 when the role wants about one year and the candidate has four or more.
- Add 10 when the title matches a stated target role.
- Subtract 20 for each explicit conflict with a preference. Unknown means no penalty.
- A company or title the user has blocked is a skip.

Buckets: 80 or more, apply now. 65–79, apply with tailoring. 50–64, stretch. Under 50, skip.

### Email shape

Three short parts: the role and the posting's main problem; two or three proof points copied from the CV; one specific reason for this company and a request to talk. No "perfect fit", "passionate", "leverage", or "synergy". Check the company spelling against the posting.

### Tracker table

```markdown
| Tab | Date | Role | Company | Link | Score | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pending | YYYY-MM-DD | Role | Company | pasted or ATS link | 0 | Found, not applied | What still needs the user |
```

## Optional MCP Mode

Use this only when the `jobcaptain-mcp` tools are connected. Prefer these tools over doing the same step only in prose, because the server blocks unsupported claims and will not write a tailored CV or email draft without a matching approval.

| Tool | Use it for |
| --- | --- |
| `ingest_job` | Pasted JD text, a pasted hiring post, or a public ATS URL |
| `fetch_ats_boards` | Poll boards listed in `boards.yaml` |
| `list_jobs` | Filter stored jobs and see dedupe status |
| `score_job` | Fit score, matches, gaps |
| `check_claims` | Block invented bullets or letter text |
| `prepare_tailored_cv` / `commit_tailored_cv` | Preview, then write Markdown, DOCX, and PDF |
| `prepare_portal_answers` | Answer bank, with sensitive questions left open |
| `draft_email` / `commit_email_draft` | Local email draft only |
| `draft_linkedin_message` | Paste-ready note plus profile link |
| `tracker_upsert` / `tracker_list` | Applied, Pending, and DMs |

Resources: `jobcaptain://profile`, `jobcaptain://claims`, `jobcaptain://answer-bank`, `jobcaptain://boards`, `jobcaptain://tracker`.

If the user passes a LinkedIn URL to `ingest_job`, the server stores the link and does not fetch it. Ask for the pasted text.

## Tone

Concise, specific, and human. Check the company spelling against the posting. Say clearly when a step was prompt-guided because the MCP server was not connected.
