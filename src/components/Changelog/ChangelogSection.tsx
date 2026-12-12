import { useState } from 'react';
import { ArrowUpRight, Calendar, ChevronDown, Package, Tag } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { findWindowsInstaller, formatBytes, formatReleaseDate } from '@/lib/github';
import { AnimatedWords } from '@/components/shared/AnimatedWords';
import type { GitHubDataState, GitHubRelease } from '@/types';

interface ChangelogSectionProps {
  github: GitHubDataState;
}

function ReleaseBody({ release }: { release: GitHubRelease }) {
  const body = release.body?.trim();
  if (!body) {
    return (
      <p className="text-sm text-zinc-400">
        No changelog notes were published in the GitHub Release description for{' '}
        <code className="text-zinc-200">{release.tag_name}</code>.
      </p>
    );
  }

  return (
    <div className="whitespace-pre-line text-sm leading-relaxed text-zinc-300">{body}</div>
  );
}

export function ChangelogSection({ github }: ChangelogSectionProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { releases, status, errorMessage } = github;

  return (
    <section
      id="changelog"
      className="relative border-t border-white/8 bg-[#0B0B0D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
              Changelog &amp; Release History
            </p>
            <AnimatedWords
              as="h2"
              text="Published versions from GitHub."
              className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <a
            href={SITE_CONFIG.github.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            All releases on GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 space-y-4">
          {status === 'loading' ? (
            <div className="rounded-2xl border border-white/8 bg-[#111114] p-6 text-sm text-zinc-400">
              Loading release history from GitHub...
            </div>
          ) : releases.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-8 text-center">
              <p className="font-[var(--font-display)] text-lg font-semibold text-white">
                No published releases retrieved
              </p>
              <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-400">
                {errorMessage ??
                  'No published releases were found on GitHub yet. Visit the repository releases page for future updates.'}
              </p>
              <a
                href={SITE_CONFIG.github.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/14 px-5 py-2.5 text-sm font-medium text-white hover:border-white/30"
              >
                Open GitHub Releases
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            releases.map((release, index) => {
              const isOpen = expandedId === null ? index === 0 : expandedId === release.id;
              const installer = findWindowsInstaller(release);

              return (
                <article
                  key={release.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`release-panel-${release.id}`}
                      onClick={() => setExpandedId(isOpen ? -1 : release.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.03]"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FF9C59]">
                          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                          v{release.tag_name}
                        </span>
                        <span className="font-[var(--font-display)] text-base font-semibold text-white sm:text-lg">
                          {release.name || `Release ${release.tag_name}`}
                        </span>
                        {index === 0 && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                            Latest
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="hidden items-center gap-1.5 text-xs text-zinc-400 sm:inline-flex">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatReleaseDate(release.published_at)}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-zinc-400 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`release-panel-${release.id}`}
                      className="space-y-5 border-t border-white/8 bg-[#0B0B0E] px-6 py-5"
                    >
                      <ReleaseBody release={release} />

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4 text-xs">
                        <div className="flex flex-wrap items-center gap-3 text-zinc-400">
                          {installer ? (
                            <a
                              href={installer.browser_download_url}
                              className="inline-flex items-center gap-1.5 font-medium text-[#FF9C59] hover:underline"
                            >
                              <Package className="h-3.5 w-3.5" aria-hidden="true" />
                              {installer.name} ({formatBytes(installer.size)})
                            </a>
                          ) : (
                            <span>No binary installer attached to this release.</span>
                          )}
                        </div>

                        <a
                          href={release.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-zinc-200 hover:text-white"
                        >
                          View tag on GitHub
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
