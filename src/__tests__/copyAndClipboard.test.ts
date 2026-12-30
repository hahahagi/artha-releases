import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { copyWithFallback } from '../utils/copyText';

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

describe('copyWithFallback and copy guardrails', () => {
  const originalClipboard = navigator.clipboard;
  const originalExecCommand = document.execCommand;

  afterEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: originalClipboard,
    });
    document.execCommand = originalExecCommand;
    vi.restoreAllMocks();
  });

  it('falls back to execCommand when Clipboard API rejects', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error('Permission denied')),
      },
    });
    const execMock = vi.fn().mockReturnValue(true);
    document.execCommand = execMock;

    const result = await copyWithFallback('abc123');
    expect(result).toEqual({ ok: true, method: 'fallback' });
    expect(execMock).toHaveBeenCalledWith('copy');
  });

  it('returns failed cleanly when both Clipboard API and execCommand fail', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    });
    document.execCommand = vi.fn().mockReturnValue(false);

    const result = await copyWithFallback('abc123');
    expect(result).toEqual({ ok: false, method: 'failed' });
  });

  it('contains no "Anda", em dash, or forbidden Bagian 6 terms in UI source files', () => {
    const files = [
      path.join(PROJECT_ROOT, 'index.html'),
      ...collectUiFiles(path.join(PROJECT_ROOT, 'src')),
    ];

    const forbiddenWordPattern =
      /\b(anda|flutter|dart|drift|sqlite|riverpod|json|pro|qris|bayar|donasi)\b/gi;

    for (const filePath of files) {
      const content = fs.readFileSync(filePath, 'utf8');
      const relative = path.relative(PROJECT_ROOT, filePath);

      expect(content.includes('\u2014'), `Em dash found in ${relative}`).toBe(false);

      const matches = content.match(forbiddenWordPattern);
      expect(matches, `Forbidden term found in ${relative}: ${matches?.join(', ')}`).toBeNull();
    }
  });
});
