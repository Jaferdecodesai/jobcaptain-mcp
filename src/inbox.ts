import { ensureHome } from './home.js';
import { trackerList, trackerUpsert } from './tracker.js';

export interface InboxMessage {
  id: string;
  from: string;
  subject: string;
  body: string;
  unseen: boolean;
}

export type InboxReader = () => Promise<InboxMessage[]>;

export interface ReplyMatch {
  message_id: string;
  from: string;
  subject: string;
  kind: 'recruiter_reply' | 'job_alert';
  tracker_id?: string;
  draft_reply: string;
}

const ALERT_MARKERS = ['naukrigulf', 'job alert', 'jobs alert'];

export async function checkRecruiterReplies(options: {
  home?: string;
  reader?: InboxReader;
}): Promise<{ matches: ReplyMatch[]; sent: false; note: string }> {
  ensureHome(options.home);
  const reader = options.reader ?? defaultReader;
  const messages = (await reader()).filter((message) => message.unseen);
  const applied = trackerList({ home: options.home, tab: 'applied' }).records;
  const matches: ReplyMatch[] = [];
  for (const message of messages) {
    const from = extractAddress(message.from);
    const domain = from.split('@')[1] ?? '';
    const alert = ALERT_MARKERS.some((marker) => `${message.from} ${message.subject}`.toLowerCase().includes(marker));
    const row = applied.find((record) =>
      (record.recruiter_email && record.recruiter_email === from) ||
      (record.recruiter_domain && domain && record.recruiter_domain === domain),
    );
    if (!alert && !row) continue;
    if (row) {
      trackerUpsert({
        tab: 'applied',
        id: row.id,
        role: row.role,
        company: row.company,
        status: alert ? row.status : 'Replied',
        notes: `Reply flagged: ${message.subject}`,
      }, options.home);
    }
    matches.push({
      message_id: message.id,
      from,
      subject: message.subject,
      kind: alert ? 'job_alert' : 'recruiter_reply',
      tracker_id: row?.id,
      draft_reply: alert
        ? ''
        : `Thank you for the reply about ${row?.role ?? 'the role'}. I am happy to continue the conversation.`,
    });
  }
  return {
    matches,
    sent: false,
    note: 'Replies are drafts only. Nothing was sent.',
  };
}

async function defaultReader(): Promise<InboxMessage[]> {
  throw new Error('No inbox reader configured for this call. Pass a mocked reader in tests, or configure IMAP or Outlook credentials in a connected runtime.');
}

function extractAddress(value: string): string {
  const match = value.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return (match?.[0] ?? value).toLowerCase();
}
