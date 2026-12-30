// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { resolveViteBase } from '../../vite.config';
import { RELEASE_CONFIG } from '../data/releaseConfig';

describe('Vite base resolution and RELEASE_CONFIG', () => {
  it('resolves base to / when CNAME exists and /artha-releases/ otherwise', () => {
    expect(resolveViteBase(true)).toBe('/');
    expect(resolveViteBase(false)).toBe('/artha-releases/');
  });

  it('contains a valid 64-character lowercase hex SHA-256 for v1.4.1+10', () => {
    expect(RELEASE_CONFIG.version).toBe('v1.4.1+10');
    expect(RELEASE_CONFIG.tagName).toBe('v1.4.1');
    expect(RELEASE_CONFIG.sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(RELEASE_CONFIG.sha256).toBe(
      '4c8a5ad3b57ade61139e226038c5c09d015da9ef16cc5f6a522470447847bdfa'
    );
    expect(RELEASE_CONFIG.apkUrl).toContain('v1.4.1');
  });
});
