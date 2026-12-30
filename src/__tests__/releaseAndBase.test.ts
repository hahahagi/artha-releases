// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { resolveViteBase } from '../../vite.config';
import { RELEASE_CONFIG } from '../data/releaseConfig';

describe('Vite base resolution and RELEASE_CONFIG', () => {
  it('resolves base to / when CNAME exists and /artha-releases/ otherwise', () => {
    expect(resolveViteBase(true)).toBe('/');
    expect(resolveViteBase(false)).toBe('/artha-releases/');
  });

  it('exposes only clean user-facing release config fields for v1.4.1', () => {
    expect(Object.keys(RELEASE_CONFIG).sort()).toEqual([
      'apkUrl',
      'releaseUrl',
      'repoUrl',
      'versionLabel',
    ]);
    expect(RELEASE_CONFIG.versionLabel).toBe('v1.4.1');
    expect(RELEASE_CONFIG.apkUrl).toContain('v1.4.1');
    expect(RELEASE_CONFIG.releaseUrl).toContain('releases/tag/v1.4.1');
    expect(RELEASE_CONFIG.repoUrl).toBe('https://github.com/hahahagi/artha-releases');
  });
});
