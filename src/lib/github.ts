import { SITE_CONFIG } from '@/config/site';
import type { GitHubRelease, GitHubReleaseAsset, GitHubRepoInfo } from '@/types';

const CACHE_KEY = 'rpos_github_cache_v1';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

interface CachedGitHubPayload {
  timestamp: number;
  repo: GitHubRepoInfo | null;
  releases: GitHubRelease[];
}

export interface GitHubFetchResult {
  repo: GitHubRepoInfo | null;
  releases: GitHubRelease[];
  latestRelease: GitHubRelease | null;
  windowsInstaller: GitHubReleaseAsset | null;
  fromCache: boolean;
  errorMessage: string | null;
}

export function findWindowsInstaller(release: GitHubRelease | null): GitHubReleaseAsset | null {
  if (!release || !Array.isArray(release.assets) || release.assets.length === 0) {
    return null;
  }

  // Prefer .exe / .msi NSIS setup asset matching configured pattern
  const exactSetup = release.assets.find(
    (asset) =>
      SITE_CONFIG.installerPattern.test(asset.name) &&
      !/blockmap$/i.test(asset.name),
  );
  if (exactSetup) return exactSetup;

  // Secondary check for Windows zip packages if published
  const winZip = release.assets.find(
    (asset) => /win|windows/i.test(asset.name) && /\.zip$/i.test(asset.name),
  );
  return winZip ?? null;
}

function readCache(): CachedGitHubPayload | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedGitHubPayload;
    if (!parsed || typeof parsed.timestamp !== 'number') return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload: CachedGitHubPayload): void {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function pickLatestPublishedRelease(releases: GitHubRelease[]): GitHubRelease | null {
  const published = releases.filter((rel) => !rel.draft);
  if (published.length === 0) return null;
  const nonPrerelease = published.find((rel) => !rel.prerelease);
  return nonPrerelease ?? published[0];
}

export async function fetchGitHubProjectData(): Promise<GitHubFetchResult> {
  const cached = readCache();
  if (cached) {
    const latestRelease = pickLatestPublishedRelease(cached.releases);
    return {
      repo: cached.repo,
      releases: cached.releases,
      latestRelease,
      windowsInstaller: findWindowsInstaller(latestRelease),
      fromCache: true,
      errorMessage: null,
    };
  }

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  };

  try {
    const [repoRes, releasesRes] = await Promise.all([
      fetch(SITE_CONFIG.github.apiRepoUrl, { headers }),
      fetch(SITE_CONFIG.github.apiReleasesUrl, { headers }),
    ]);

    if (repoRes.status === 403 || releasesRes.status === 403 || repoRes.status === 429 || releasesRes.status === 429) {
      return {
        repo: null,
        releases: [],
        latestRelease: null,
        windowsInstaller: null,
        fromCache: false,
        errorMessage: 'GitHub API rate limit reached. Visit GitHub directly to inspect live releases.',
      };
    }

    const repo: GitHubRepoInfo | null = repoRes.ok ? ((await repoRes.json()) as GitHubRepoInfo) : null;
    const releases: GitHubRelease[] = releasesRes.ok
      ? ((await releasesRes.json()) as GitHubRelease[]).filter((r) => !r.draft)
      : [];

    if (repo || releases.length > 0) {
      writeCache({
        timestamp: Date.now(),
        repo,
        releases,
      });
    }

    const latestRelease = pickLatestPublishedRelease(releases);
    return {
      repo,
      releases,
      latestRelease,
      windowsInstaller: findWindowsInstaller(latestRelease),
      fromCache: false,
      errorMessage:
        !repoRes.ok && !releasesRes.ok
          ? 'Unable to reach GitHub API right now. Repository links remain available below.'
          : null,
    };
  } catch {
    return {
      repo: null,
      releases: [],
      latestRelease: null,
      windowsInstaller: null,
      fromCache: false,
      errorMessage: 'Unable to reach GitHub API right now. Repository links remain available below.',
    };
  }
}

export function formatReleaseDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** idx;
  return `${value.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}
