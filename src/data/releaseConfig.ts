export interface ReleaseConfig {
  readonly versionLabel: string;
  readonly apkUrl: string;
  readonly releaseUrl: string;
  readonly repoUrl: string;
}

export const RELEASE_CONFIG: ReleaseConfig = {
  versionLabel: 'v1.4.1',
  apkUrl:
    'https://github.com/hahahagi/artha-releases/releases/download/v1.4.1/artha-android-v1.4.1%2B10.apk',
  releaseUrl: 'https://github.com/hahahagi/artha-releases/releases/tag/v1.4.1',
  repoUrl: 'https://github.com/hahahagi/artha-releases',
};
