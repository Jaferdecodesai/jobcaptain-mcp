# Compatibility

JobCaptain has two modes. The prompt pack works without installing anything. The local server is optional.

## Works everywhere

Free-tier web chats and local models can run the workflow from pasted text:

- Capture a job from a pasted description or hiring post
- Score fit from 0 to 100 and list gaps
- Tailor a CV with a source-line citation on each bullet
- Draft portal answers, and escalate Yes/No, legal, visa, sponsorship, salary, and unknown questions to the user
- Draft an email
- Return a paste-ready LinkedIn note
- Return a Markdown or CSV tracker table

This mode is prompt-guided. The model is instructed not to invent claims. It is not a programmatic block.

## Needs the local MCP server

`jobcaptain-mcp` adds:

- Keyless polling of public Greenhouse, Lever, Ashby, and SmartRecruiters boards
- A programmatic claim check that blocks unsupported bullets and letters
- Single-use approvals bound to an RFC 8785 SHA-256 payload hash, recorded in `audit.jsonl`
- Local `.docx` and `.pdf` CV files
- Persistent state under `~/.jobcaptain/`

The server still sends nothing and never fetches LinkedIn.

## Install without a registry

Free web chats can paste or upload `JOBCAPTAIN-PROMPT.md`.

Skill-capable tools can copy `skills/jobcaptain/` or upload `jobcaptain-skill.zip`.

The optional server can be built from a git clone. An npm registry install is optional and depends on the package being published.
