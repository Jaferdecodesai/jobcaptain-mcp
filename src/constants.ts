export const VERSION = '0.1.0';
export const USER_AGENT = `jobcaptain-mcp/${VERSION}`;
export const APPROVAL_TTL_MS = 24 * 60 * 60 * 1000;

export const SERVER_INSTRUCTIONS = [
  'JobCaptain prepares job applications on this machine and sends nothing.',
  'Never invent experience, skills, employers, numbers, or visa facts. Call check_claims before showing a CV bullet or a letter.',
  'Yes/No, legal, visa, sponsorship, salary, and unknown questions always go back to the user.',
  'LinkedIn URLs are stored as links and are never fetched. LinkedIn messages are paste-ready text only.',
  'Email tools write local draft files only. There is no send tool.',
  'prepare_* and draft_email return a preview and a one-time confirmation code. Show the preview and stop. Commit only after the user confirms, either by typing that code or through the client confirmation prompt.',
].join(' ');
