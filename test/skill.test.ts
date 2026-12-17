import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(import.meta.dirname, '..');

describe('agent skill', () => {
  it('uses only the Agent Skills frontmatter fields and builds a zip', () => {
    const skill = readFileSync(path.join(root, 'skills', 'jobcaptain', 'SKILL.md'), 'utf8');
    const frontmatter = skill.match(/^---\n([\s\S]*?)\n---/);
    expect(frontmatter?.[1]).toBeTruthy();
    const keys = [...(frontmatter?.[1] ?? '').matchAll(/^([A-Za-z0-9-]+):/gm)].map((match) => match[1]);
    expect(keys).toEqual(['name', 'description', 'license', 'compatibility', 'metadata']);
    expect(skill).toContain('name: jobcaptain');
    const description = skill.match(/^description: (.+)$/m)?.[1] ?? '';
    expect(description.length).toBeGreaterThan(20);
    expect(description.length).toBeLessThanOrEqual(1024);
    for (const reference of ['scoring-rubric.md', 'email-template.md', 'answer-bank-rules.md', 'compliance-policy.md']) {
      expect(readFileSync(path.join(root, 'skills', 'jobcaptain', 'references', reference), 'utf8').length).toBeGreaterThan(40);
    }
    execFileSync(process.execPath, [path.join(root, 'scripts', 'build-skill-zip.mjs')], { cwd: root });
    const listing = execFileSync('unzip', ['-Z1', path.join(root, 'dist', 'jobcaptain-skill.zip')], { encoding: 'utf8' });
    expect(listing).toContain('SKILL.md');
    expect(listing).toContain('references/compliance-policy.md');
  });
});
