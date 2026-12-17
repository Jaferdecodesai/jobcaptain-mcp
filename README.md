# JobCaptain MCP

JobCaptain is a local MCP server and Agent Skill for people who want tailored applications without invented experience and without a bot touching LinkedIn or the send button.

It scores a role against your master CV, drafts a tailored CV and an application email, fills the safe portal answers, and tracks what you still have to do. You confirm each draft. Nothing is emailed or messaged for you.

Built by AqionLabs.ai.

## What you get in v0.1.0

- A stdio MCP server, `jobcaptain-mcp`, for Claude Desktop, Claude Code, Cursor, VS Code Copilot, Codex CLI, Gemini CLI, and Windsurf.
- A portable skill at `skills/jobcaptain/` that `jobcaptain init` installs for those clients.
- Local state under `~/.jobcaptain/` (override with `JOBCAPTAIN_HOME`).
- Public job-board polls for Greenhouse, Lever, Ashby, and SmartRecruiters.
- An approval gate: RFC 8785 canonical JSON, SHA-256 `payload_hash`, single-use files, and an append-only audit log.

The server is TypeScript on Node.js 20 or newer. DOCX and PDF rendering use `docx` and `pdfkit`, so there is no native addon and no headless browser.

## Safety

- **No invented claims.** `check_claims` compares bullets and letters with `cv/master.md` and `cv/claims.json`. A failed check blocks the tailored CV and the email draft.
- **No send button.** Email tools write `letters/<job_id>.md` and `letters/<job_id>.eml`. LinkedIn tools return text you paste yourself.
- **No LinkedIn automation.** A `linkedin.com` or `lnkd.in` URL passed to `ingest_job` is stored as a link. The server does not fetch it, log in, read cookies, or drive a browser.
- **Sensitive questions stay with you.** Yes/No, legal, visa, sponsorship, salary, and unknown portal questions are returned in `needs_user`.
- **Confirm before write.** `prepare_tailored_cv` and `draft_email` return a preview and a one-time code. Commit fails if the code is wrong, the approval was already used, it has expired, or the text changed.
- **Local only.** Profiles, CVs, and the tracker stay on your machine. The server does not phone home.

Replace the synthetic starter profile and CV before you apply to anything. The examples use a fictional candidate and `example.com` addresses.

## Install

```bash
npx -y jobcaptain-mcp
```

That starts the stdio server. Initialize your home directory and skill install with:

```bash
npx -y --package jobcaptain-mcp jobcaptain init --client all --scope user
```

Add `--write-config` when you want the CLI to merge the MCP entry into the client config. Without that flag it only prints the snippet. Add `--home <path>` to use a directory other than `~/.jobcaptain`. Existing files are left in place unless you pass `--force`.

From a checkout:

```bash
npm ci
npm run build
node dist/cli.js init --client all --scope project
node dist/index.js
```

## Client configuration

Each snippet runs the published package. In a local checkout, set `command` to `node` and `args` to the absolute path of `dist/index.js`.

### Claude Desktop

macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`  
Linux: `~/.config/Claude/claude_desktop_config.json`  
Windows: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "jobcaptain": {
      "command": "npx",
      "args": ["-y", "jobcaptain-mcp"]
    }
  }
}
```

### Claude Code

Project `.mcp.json`, or the user Claude Code config:

```json
{
  "mcpServers": {
    "jobcaptain": {
      "command": "npx",
      "args": ["-y", "jobcaptain-mcp"]
    }
  }
}
```

### Cursor

Project `.cursor/mcp.json` or `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "jobcaptain": {
      "command": "npx",
      "args": ["-y", "jobcaptain-mcp"]
    }
  }
}
```

### VS Code Copilot

Project `.vscode/mcp.json`:

```json
{
  "servers": {
    "jobcaptain": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "jobcaptain-mcp"]
    }
  }
}
```

### Codex CLI

`~/.codex/config.toml`:

```toml
[mcp_servers.jobcaptain]
command = "npx"
args = ["-y", "jobcaptain-mcp"]
```

### Gemini CLI

`~/.gemini/settings.json` or `.gemini/settings.json`:

```json
{
  "mcpServers": {
    "jobcaptain": {
      "command": "npx",
      "args": ["-y", "jobcaptain-mcp"]
    }
  }
}
```

### Windsurf

`~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "jobcaptain": {
      "command": "npx",
      "args": ["-y", "jobcaptain-mcp"]
    }
  }
}
```

## Skill

`jobcaptain init` copies the skill to `.agents/skills/jobcaptain` and links or copies it into the client skill folder (`.claude/skills`, `.cursor/skills`, `.github/skills`, `.gemini/skills`, `.devin/skills`). User scope uses the home-directory equivalents, including `~/.copilot/skills` and `~/.config/devin/skills`.

Upload `dist/jobcaptain-skill.zip` to Claude for the web and desktop skill picker:

```bash
npm run build:skill-zip
```

The skill file uses only the Agent Skills frontmatter fields, so the Claude zip upload can validate it.

## Local files

```
~/.jobcaptain/
  profile.yaml
  answer-bank.yaml
  rules.yaml
  boards.yaml
  cv/master.md
  cv/claims.json
  cv/tailored/<job_id>/
  jobs/jobs.jsonl
  letters/<job_id>.md
  tracker/tracker.json
  approvals/<approval_id>.json
  audit.jsonl
```

`boards.yaml` starts with public UAE/GCC boards (Careem, Tamara, Aldar, Ziina, Masdar, Deliveroo) and a disabled GitLab board for remote roles. Edit the slugs. The poll calls only:

- `https://boards-api.greenhouse.io/v1/boards/{slug}/jobs`
- `https://api.lever.co/v0/postings/{slug}?mode=json`
- `https://api.ashbyhq.com/posting-api/job-board/{slug}`
- `https://api.smartrecruiters.com/v1/companies/{slug}/postings`

## Tools, resources, and prompts

| Tool | What it does |
| --- | --- |
| `fetch_ats_boards` | Polls `boards.yaml` and stores new jobs |
| `ingest_job` | Stores pasted text, a hiring post, or a public ATS URL |
| `list_jobs` | Lists stored jobs and dedupe status |
| `score_job` | Scores fit from 0 to 100 with matches and gaps |
| `check_claims` | Flags unsupported claims |
| `prepare_tailored_cv` | Previews a diff and a claim check |
| `commit_tailored_cv` | Writes `.md`, `.docx`, and `.pdf` after confirmation |
| `prepare_portal_answers` | Fills safe answers and returns `needs_user` |
| `draft_email` | Drafts an application email |
| `commit_email_draft` | Saves a local `.md` and `.eml` draft |
| `draft_linkedin_message` | Returns paste-ready text and a profile link |
| `tracker_upsert` | Updates Applied, Pending, or DMs |
| `tracker_list` | Lists rows, with optional CSV text |

Resources: `jobcaptain://profile`, `jobcaptain://claims`, `jobcaptain://answer-bank`, `jobcaptain://boards`, `jobcaptain://tracker`.

Prompts: `score-and-tailor`, `draft-outreach`.

Clients that speak MCP `2026-07-28` receive an in-band confirmation request. Clients on `2025-11-25` get the same request through the SDK's elicitation shim. Every other client can use the one-time code printed in the preview.

## Docker

```bash
docker build -t jobcaptain-mcp .
docker run --rm -i -v "$HOME/.jobcaptain:/home/node/.jobcaptain" -e JOBCAPTAIN_HOME=/home/node/.jobcaptain jobcaptain-mcp
```

## Development

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm pack --dry-run
```

The tests cover invented claims, sensitive portal questions, approval replay and expiry, payload tampering, LinkedIn URLs that must not be fetched, ATS normalizers, DOCX and PDF output, `jobcaptain init`, and an in-memory MCP session.

## Deferred to v1.1

- Bulk import from a file the user already saved (`import_jobs_file`)
- Optional Remotive and Arbeitnow feeds
- A single application packet that bundles the CV, letter, and answers
- Saving portal answers back into the answer bank as its own tool

## Deferred to v2

- Remote Streamable HTTP with OAuth 2.1, for clients that cannot run a local stdio server
- Gmail or Outlook OAuth drafts
- Google Sheets tracker sync
- PDF and DOCX import of an existing master CV
- A ChatGPT plugin bundle and serving the skill over MCP

LinkedIn automation is not planned for any version. External sending is not part of v0.1.0 or v1.1.

## License

MIT. See `LICENSE`.
