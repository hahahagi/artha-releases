import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

function collectUiFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__tests__' || entry.name === 'test') continue;
      results.push(...collectUiFiles(fullPath));
    } else if (/\.(ts|tsx|html|css)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('copy guardrails', () => {
  it('contains no "Anda", em dash, or forbidden technical terms in UI source files', () => {
    const files = [
      path.join(PROJECT_ROOT, 'index.html'),
      ...collectUiFiles(path.join(PROJECT_ROOT, 'src')),
    ];

    const forbiddenWordPattern =
      /\b(anda|flutter|dart|drift|sqlite|riverpod|json|pro|qris|bayar|donasi|sha-256|db\s+v\d+)\b/gi;

    for (const filePath of files) {
      const content = fs.readFileSync(filePath, 'utf8');
      const relative = path.relative(PROJECT_ROOT, filePath);

      expect(content.includes('\u2014'), `Em dash found in ${relative}`).toBe(false);

      const matches = content.match(forbiddenWordPattern);
      expect(matches, `Forbidden term found in ${relative}: ${matches?.join(', ')}`).toBeNull();
    }
  });
});
