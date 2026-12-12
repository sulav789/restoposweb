const GITHUB_OWNER = 'sulav789';
const GITHUB_REPO = 'Restaurant-POS-and-Management-System';
const GITHUB_REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;

export const SITE_CONFIG = {
  productName: 'Restaurant POS & Management System',
  packageProductName: 'Nepali Restaurant POS',
  shortBrand: 'Restaurant POS',
  tagline: 'Run your restaurant. Not your paperwork.',
  description:
    'A 100% offline-first Windows desktop Restaurant POS and Management System built with Electron, React, TypeScript, and local SQLite.',
  fallbackVersion: '1.0.0',
  targetPlatform: 'Windows (x64)',
  installerPattern: /setup.*\.(exe|msi)$|\.(exe|msi)$/i,
  setupDownloadUrl:
    'https://drive.google.com/file/d/19LGSy1fVzpwjcb5FTZ6MYIfPSDm8EGMU/view?usp=drive_link',

  github: {
    owner: GITHUB_OWNER,
    repo: GITHUB_REPO,
    repoUrl: GITHUB_REPO_URL,
    releasesUrl: `${GITHUB_REPO_URL}/releases`,
    latestReleasePageUrl: `${GITHUB_REPO_URL}/releases/latest`,
    issuesUrl: `${GITHUB_REPO_URL}/issues`,
    newIssueUrl: `${GITHUB_REPO_URL}/issues/new`,
    pullsUrl: `${GITHUB_REPO_URL}/pulls`,
    apiRepoUrl: `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`,
    apiReleasesUrl: `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases`,
    blobBaseUrl: `${GITHUB_REPO_URL}/blob/main`,
  },

  navigation: [
    { label: 'Overview', href: '#overview' },
    { label: 'Features', href: '#features' },
    { label: 'Screenshots', href: '#screenshots' },
    { label: 'Open Source', href: '#open-source' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Download', href: '#download' },
  ],

  screenshotsDir: '/images/screenshots',
  brandingDir: '/images/branding',

  docs: {
    readme: `${GITHUB_REPO_URL}/blob/main/README.md`,
    architecture: `${GITHUB_REPO_URL}/blob/main/ARCHITECTURE.md`,
    packageJson: `${GITHUB_REPO_URL}/blob/main/package.json`,
    viteConfig: `${GITHUB_REPO_URL}/blob/main/vite.config.ts`,
    tsconfigElectron: `${GITHUB_REPO_URL}/blob/main/tsconfig.electron.json`,
    tsconfigRenderer: `${GITHUB_REPO_URL}/blob/main/tsconfig.renderer.json`,
  },
} as const;
