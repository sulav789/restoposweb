import {
  ArrowUpRight,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Github,
  HardDriveDownload,
  Package,
  Tag,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';
import { formatBytes, formatReleaseDate } from '@/lib/github';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';
import { MagneticWrapper } from '@/components/shared/MagneticButton';
import type { GitHubDataState } from '@/types';

interface DownloadSectionProps {
  github: GitHubDataState;
}

export function DownloadSection({ github }: DownloadSectionProps) {
  const reducedMotion = useReducedMotion();
  const { latestRelease, windowsInstaller, status, errorMessage } = github;

  return (
    <section
      id="download"
      className="relative overflow-hidden border-t border-white/8 bg-[#080808] py-24 sm:py-32"
    >
      {/* Subtle focused ambient radial behind download panel */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-96 opacity-45"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(255, 107, 0, 0.14), rgba(225, 29, 72, 0.08) 48%, transparent 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
            Installer &amp; GitHub Releases
          </p>
          <AnimatedWords
            as="h2"
            text="Ready to simplify your restaurant operations?"
            className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
          />
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-400 sm:text-lg">
            Download the Windows 64-bit setup package directly or track published releases and source
            tags on GitHub.
          </p>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-3xl border border-white/12 bg-[#111114] p-7 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.9)] sm:p-10"
        >
          {/* Release Metadata Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/12 px-3.5 py-1 font-mono text-xs font-semibold text-[#FF9C59]">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                {status === 'loading'
                  ? 'Checking GitHub releases...'
                  : latestRelease
                    ? `Version ${latestRelease.tag_name}`
                    : `Version ${SITE_CONFIG.fallbackVersion}`}
              </span>

              {latestRelease?.published_at && (
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Published {formatReleaseDate(latestRelease.published_at)}
                </span>
              )}
            </div>

            <span className="font-mono text-xs text-zinc-400">
              Target: Windows 10 / 11 (x64) · NSIS
            </span>
          </div>

          {/* Primary Windows Setup File Download + GitHub Release Options */}
          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <HardDriveDownload className="h-4.5 w-4.5 text-[#FF8A3D]" aria-hidden="true" />
                <span>Windows Setup Installer (64-bit)</span>
              </div>

              {status === 'loading' ? (
                <div className="flex items-center gap-2.5 text-sm text-zinc-400">
                  <Clock className="h-4 w-4 animate-spin text-[#FF6B00]" aria-hidden="true" />
                  <span>Checking GitHub Releases for attached binary assets...</span>
                </div>
              ) : windowsInstaller ? (
                <p className="text-sm leading-relaxed text-zinc-300">
                  GitHub Release asset{' '}
                  <code className="text-white">{windowsInstaller.name}</code> (
                  {formatBytes(windowsInstaller.size)}) is available, alongside the Google Drive
                  setup mirror.
                </p>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Download the Windows setup file directly via the Google Drive setup package link
                    documented in the repository.
                  </p>
                  <p className="text-xs text-zinc-400">
                    {latestRelease
                      ? `GitHub Release v${latestRelease.tag_name} is published without an attached .exe/.msi binary yet (GitHub Release installer coming soon).`
                      : errorMessage ??
                        'GitHub Release installer binary coming soon; use the direct setup file or visit GitHub Releases.'}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
              {windowsInstaller ? (
                <MagneticWrapper>
                  <a
                    href={windowsInstaller.browser_download_url}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E11D48] to-[#9333EA] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(255,107,0,0.65)] transition-transform hover:scale-[1.02] sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download from GitHub
                  </a>
                </MagneticWrapper>
              ) : (
                <MagneticWrapper>
                  <a
                    href={SITE_CONFIG.setupDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E11D48] to-[#9333EA] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(255,107,0,0.65)] transition-transform hover:scale-[1.02] sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Setup File
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                </MagneticWrapper>
              )}

              {windowsInstaller && (
                <a
                  href={SITE_CONFIG.setupDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Package className="h-4 w-4 text-[#FF8A3D]" aria-hidden="true" />
                  Setup Mirror (Drive)
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              <a
                href={SITE_CONFIG.github.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Tag className="h-4 w-4 text-[#D946EF]" aria-hidden="true" />
                GitHub Releases
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Release Notes Preview when present */}
          {latestRelease && latestRelease.body.trim().length > 0 && (
            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Latest Release Notes (v{latestRelease.tag_name})
              </p>
              <div className="mt-3 whitespace-pre-line rounded-2xl border border-white/8 bg-[#0A0A0D] p-4 text-sm leading-relaxed text-zinc-300">
                {latestRelease.body.trim()}
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5 text-xs text-zinc-400">
            <span>
              Expected NSIS package:{' '}
              <code className="text-zinc-300">Nepali-Restaurant-POS-Setup-*.exe</code>
            </span>
            <a
              href={SITE_CONFIG.github.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              View source repository on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
