export interface ReleaseConfig {
  readonly version: string;
  readonly displayVersion: string;
  readonly tagName: string;
  readonly dbVersion: string;
  readonly apkFileName: string;
  readonly apkUrl: string;
  readonly releaseUrl: string;
  readonly releasesPageUrl: string;
  readonly sizeBytes: number;
  readonly sizeMb: string;
  readonly sha256: string;
}

export const RELEASE_CONFIG: ReleaseConfig = {
  version: 'v1.4.1+10',
  displayVersion: 'v1.4.1',
  tagName: 'v1.4.1',
  dbVersion: 'DB v5',
  apkFileName: 'artha-android-v1.4.1+10.apk',
  apkUrl:
    'https://github.com/hahahagi/artha-releases/releases/download/v1.4.1/artha-android-v1.4.1%2B10.apk',
  releaseUrl: 'https://github.com/hahahagi/artha-releases/releases/tag/v1.4.1',
  releasesPageUrl: 'https://github.com/hahahagi/artha-releases/releases',
  sizeBytes: 69279714,
  sizeMb: '66,1 MB',
  sha256: '4c8a5ad3b57ade61139e226038c5c09d015da9ef16cc5f6a522470447847bdfa',
};
