import fs from 'node:fs';
import { ensureDir } from './fsutil.js';
import { layout } from './paths.js';

export type AuditEventName =
  | 'approval_created'
  | 'approval_consumed'
  | 'approval_rejected';

export interface AuditEvent {
  event: AuditEventName;
  approval_id: string;
  kind?: string;
  payload_hash?: string;
  result?: string;
  reason?: string;
}

export function appendAudit(event: AuditEvent, home?: string): void {
  const paths = layout(home);
  ensureDir(paths.root);
  const entry = {
    ts: new Date().toISOString(),
    event: event.event,
    approval_id: event.approval_id,
    kind: event.kind ?? null,
    payload_hash: event.payload_hash ?? null,
    result: event.result ?? null,
    reason: event.reason ?? null,
  };
  const line = `${JSON.stringify(entry)}\n`;
  fs.appendFileSync(paths.auditFile, line, { encoding: 'utf8', mode: 0o600 });
  try {
    fs.chmodSync(paths.auditFile, 0o600);
  } catch {
    // Best effort on platforms without POSIX modes.
  }
}

/** Test helper: audit lines must never contain a raw confirmation code. */
export function auditContains(secret: string, home?: string): boolean {
  const file = layout(home).auditFile;
  if (!fs.existsSync(file)) return false;
  return fs.readFileSync(file, 'utf8').includes(secret);
}
