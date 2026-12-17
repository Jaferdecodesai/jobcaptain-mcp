---
name: jobcaptain
description: Prepare truthful, approval-gated job applications inside Claude, Cursor, VS Code Copilot, Codex, Gemini CLI, or Windsurf. Use when the user wants to capture a job or hiring post, score fit against their master CV, tailor a CV without inventing claims, fill portal answers, draft an application email, or draft a LinkedIn message they will paste themselves. JobCaptain never sends email, never messages or browses LinkedIn, and never fetches LinkedIn URLs. Show every preview and wait for the user to confirm before writing a tailored CV or an email draft.
license: MIT
compatibility: Requires Node.js 20 or newer and the jobcaptain-mcp local stdio server for enforced claim checks and approval gates. File-mode guidance still works without the server, with weaker enforcement.
metadata:
  author: AqionLabs.ai
  version: "0.1.0"
---

# JobCaptain

JobCaptain prepares a job application and stops before anything leaves the machine. The MCP server enforces the rules. This skill is the playbook. If the server is not connected, follow [file mode](references/file-mode.md) and say that enforcement is weaker.

## Hard rules

1. Never invent experience, skills, years, certifications, employers, or visa facts. Every bullet and letter must trace to `cv/master.md` or `cv/claims.json`.
2. Do not send email, submit a form, or message anyone. There is no send tool.
3. Yes/No, legal, visa, sponsorship, salary, and unknown questions always go to the user. A stored suggestion is not an answer.
4. Never automate LinkedIn. Do not log in, read cookies, drive a browser, or fetch `linkedin.com` or `lnkd.in`. A LinkedIn URL is a link the user opens.
5. Keep the CV and tracker on the user's machine. Do not add telemetry.
6. After `prepare_tailored_cv` or `draft_email`, show the preview and the confirmation code, then stop. Do not call the matching commit tool until the user confirms. Do not reuse or guess a code.

Read [compliance-policy.md](references/compliance-policy.md) before any outreach.

## Tools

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

## Workflow

1. On first use, ask one question at a time and save the answers into `profile.yaml` and `answer-bank.yaml`: name and time zone, target roles and locations, whether remote or abroad roles are in scope, the master CV, the email used on applications, and what must always be asked. Default standing authorization is nothing.
2. Normalize each posting to title, company, location, arrangement, seniority, salary, and the description without boilerplate. Use `ingest_job`. If the user passes a LinkedIn URL, store it and ask them to paste the text.
3. Score with [scoring-rubric.md](references/scoring-rubric.md). Cite a CV line for every match. Mark everything else as a gap. Do not continue past the profile threshold unless the user asks.
4. Tailor by selecting and rephrasing only. Call `check_claims`, then `prepare_tailored_cv`. Show the diff. Stop for confirmation.
5. Cover letters follow [email-template.md](references/email-template.md) and the same claim check. The user copies the letter. Do not invent a send step.
6. Portal answers follow [answer-bank-rules.md](references/answer-bank-rules.md). Call `prepare_portal_answers` and ask every `needs_user` question before the user submits the form themselves.
7. Outreach is a local email draft or a paste-ready LinkedIn note. The user sends it.
8. Track company, role, link, score, date, status, and what is still blocking. The user records the status after they submit.

## Tone

Concise, specific, and human. No filler such as "perfect fit", "passionate", or "leverage". Check the company spelling against the posting.
