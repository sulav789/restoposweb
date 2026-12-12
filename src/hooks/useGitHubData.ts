import { useEffect, useState } from 'react';
import { fetchGitHubProjectData } from '@/lib/github';
import type { GitHubDataState } from '@/types';

export function useGitHubData(): GitHubDataState {
  const [state, setState] = useState<GitHubDataState>({
    status: 'loading',
    repo: null,
    releases: [],
    latestRelease: null,
    windowsInstaller: null,
    errorMessage: null,
    fromCache: false,
  });

  useEffect(() => {
    let active = true;

    fetchGitHubProjectData().then((result) => {
      if (!active) return;
      setState({
        status: result.errorMessage && !result.repo && result.releases.length === 0 ? 'error' : 'ready',
        repo: result.repo,
        releases: result.releases,
        latestRelease: result.latestRelease,
        windowsInstaller: result.windowsInstaller,
        errorMessage: result.errorMessage,
        fromCache: result.fromCache,
      });
    });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
