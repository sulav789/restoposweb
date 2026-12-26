export interface ScreenshotAsset {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  moduleName: string;
  src: string;
  alt: string;
  caption: string;
  captureInstruction: string;
  aspectRatio: string;
  platform?: 'windows' | 'android';
}

export interface FeatureModule {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  screenshotId: string;
  layout: 'text-left' | 'text-right' | 'full-width';
  architectureSource: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  version: string;
  role: string;
  description: string;
  category: 'Runtime' | 'Frontend' | 'Storage' | 'Documents & Testing';
}

export interface DocResource {
  id: string;
  title: string;
  fileName: string;
  description: string;
  url: string;
  category: 'Documentation' | 'Build & Config' | 'Repository';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sourceRef: string;
}

export interface GitHubReleaseAsset {
  id: number;
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  content_type: string;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  html_url: string;
  published_at: string;
  prerelease: boolean;
  draft: boolean;
  body: string;
  assets: GitHubReleaseAsset[];
  tarball_url: string;
  zipball_url: string;
}

export interface GitHubRepoInfo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  default_branch: string;
  pushed_at: string;
  license: {
    key: string;
    name: string;
    spdx_id: string;
  } | null;
}

export interface GitHubDataState {
  status: 'loading' | 'ready' | 'error';
  repo: GitHubRepoInfo | null;
  releases: GitHubRelease[];
  latestRelease: GitHubRelease | null;
  windowsInstaller: GitHubReleaseAsset | null;
  errorMessage: string | null;
  fromCache: boolean;
}
