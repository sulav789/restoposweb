import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Bug,
  FileCode2,
  GitBranch,
  GitFork,
  Github,
  Scale,
  Star,
  Tag,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';
import type { GitHubDataState } from '@/types';

interface OpenSourceSectionProps {
  github: GitHubDataState;
}

export function OpenSourceSection({ github }: OpenSourceSectionProps) {
  const reducedMotion = useReducedMotion();
  const repo = github.repo;
  const licenseName = repo?.license?.name ?? 'Not yet specified in repository';

  const statItems = [
    {
      label: 'Stars',
      value: repo ? String(repo.stargazers_count) : 'Unavailable',
      icon: Star,
    },
    {
      label: 'Forks',
      value: repo ? String(repo.forks_count) : 'Unavailable',
      icon: GitFork,
    },
    {
      label: 'Open Issues',
      value: repo ? String(repo.open_issues_count) : 'Unavailable',
      icon: AlertCircle,
    },
    {
      label: 'Default Branch',
      value: repo?.default_branch ?? 'main',
      icon: GitBranch,
    },
  ];

  return (
    <section
      id="open-source"
      className="relative border-t border-white/8 bg-[#0B0B0D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
              Public GitHub Repository
            </p>
            <AnimatedWords
              as="h2"
              text="Built in the open. Yours to explore."
              className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
            />
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Inspect the architecture specification, build pipeline, TypeScript configs, and
              published releases directly on GitHub. Issue tracking and pull requests are enabled on
              the repository.
            </p>

            {/* Transparent Repository Status Note */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#111114] p-4 text-sm text-zinc-300">
              <div className="flex items-start gap-3">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D]" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p>
                    <span className="font-semibold text-white">License status:</span>{' '}
                    {licenseName}
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    The public repository currently publishes{' '}
                    <code className="text-zinc-200">README.md</code>,{' '}
                    <code className="text-zinc-200">ARCHITECTURE.md</code>,{' '}
                    <code className="text-zinc-200">package.json</code>, and TypeScript/Vite
                    configuration files. Check GitHub for upcoming source code and license updates.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.github.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#FF6B00] hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View Repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.github.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/28 hover:bg-white/[0.08]"
              >
                <Bug className="h-4 w-4 text-[#FF8A3D]" aria-hidden="true" />
                Report an Issue
              </a>

              <a
                href={SITE_CONFIG.github.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/28 hover:bg-white/[0.08]"
              >
                <Tag className="h-4 w-4 text-[#D946EF]" aria-hidden="true" />
                Explore Releases
              </a>
            </div>
          </div>

          {/* GitHub-inspired Repository Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#111114] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.85)]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#16161B] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <FileCode2 className="h-4.5 w-4.5 text-[#FF6B00]" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-zinc-200 sm:text-sm">
                    {SITE_CONFIG.github.owner}/{SITE_CONFIG.github.repo}
                  </span>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  Public
                </span>
              </div>

              <div className="space-y-6 p-6">
                {/* Live GitHub API Metrics */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {statItems.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-white/8 bg-[#0A0A0D] p-3.5"
                      >
                        <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                          <Icon className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                          <span>{stat.label}</span>
                        </div>
                        <p className="mt-2 font-mono text-base font-semibold text-white">
                          {github.status === 'loading' ? '...' : stat.value}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Published Repository Tree Summary */}
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Published Files on main
                  </p>
                  <ul className="divide-y divide-white/6 rounded-xl border border-white/8 bg-[#0A0A0D] font-mono text-xs text-zinc-300">
                    {[
                      ['ARCHITECTURE.md', 'Schema, IPC layers & 7-stage design'],
                      ['README.md', 'Capabilities & npm run/test commands'],
                      ['package.json', 'Dependencies & Windows NSIS build config'],
                      ['vite.config.ts', 'Renderer build & @shared alias'],
                      ['tsconfig.*.json', 'Electron Main & React Renderer strict TS'],
                    ].map(([file, summary]) => (
                      <li key={file} className="flex items-center justify-between gap-4 px-4 py-2.5">
                        <span className="text-white">{file}</span>
                        <span className="truncate font-sans text-zinc-400">{summary}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {github.errorMessage && (
                  <p className="text-xs text-zinc-400">{github.errorMessage}</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
