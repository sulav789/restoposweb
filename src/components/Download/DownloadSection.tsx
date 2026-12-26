import {
  ArrowUpRight,
  Calendar,
  Download,
  ExternalLink,
  Github,
  HardDriveDownload,
  Smartphone,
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

const ANDROID_INSTALL_STEPS = [
  'Download the APK file to your Android phone or tablet.',
  'Open the downloaded APK from your notifications or Files app.',
  'When Android asks, allow installs from that source.',
  'Tap Install to finish setting up the app.',
];

export function DownloadSection({ github }: DownloadSectionProps) {
  const reducedMotion = useReducedMotion();
  const { latestRelease, windowsInstaller, status } = github;
  const windowsDownloadUrl = windowsInstaller
    ? windowsInstaller.browser_download_url
    : SITE_CONFIG.setupDownloadUrl;
  const versionLabel = latestRelease?.tag_name ?? SITE_CONFIG.version;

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
            text="Download for Windows and Android."
            className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
          />
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-400 sm:text-lg">
            Both apps run offline with separate local SQLite databases.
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
                {status === 'loading' ? `Version ${SITE_CONFIG.version}` : `Version ${versionLabel}`}
              </span>

              {latestRelease?.published_at && (
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Published {formatReleaseDate(latestRelease.published_at)}
                </span>
              )}
            </div>

            <span className="font-mono text-xs text-zinc-400">
              {SITE_CONFIG.targetPlatform}
            </span>
          </div>

          {/* Windows & Android Download Cards */}
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {/* Windows Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0A0D] p-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-base font-semibold text-white">
                  <HardDriveDownload className="h-5 w-5 text-[#FF8A3D]" aria-hidden="true" />
                  <span>Windows Desktop (.exe)</span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {windowsInstaller
                    ? `GitHub Release asset ${windowsInstaller.name} (${formatBytes(windowsInstaller.size)}).`
                    : 'Windows 10 / 11 (64-bit) installer with Electron, local SQLite, PDF invoices, and 58mm/80mm thermal receipt printing.'}
                </p>
                {!windowsInstaller && (
                  <p className="text-xs text-zinc-400">
                    GitHub Release v{versionLabel} has no attached .exe yet, so this button uses the
                    current Windows setup link.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <MagneticWrapper>
                  <a
                    href={windowsDownloadUrl}
                    target={windowsInstaller ? undefined : '_blank'}
                    rel={windowsInstaller ? undefined : 'noopener noreferrer'}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E11D48] to-[#9333EA] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(255,107,0,0.65)] transition-transform hover:scale-[1.02]"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Download for Windows (.exe)
                    {!windowsInstaller && (
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    )}
                  </a>
                </MagneticWrapper>

                <a
                  href={SITE_CONFIG.github.latestReleasePageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/28 hover:text-white"
                >
                  <Tag className="h-3.5 w-3.5 text-[#D946EF]" aria-hidden="true" />
                  View Latest GitHub Release
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Android Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#FF6B00]/28 bg-gradient-to-b from-[#151110] to-[#0A0A0D] p-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-base font-semibold text-white">
                  <Smartphone className="h-5 w-5 text-[#FF9C59]" aria-hidden="true" />
                  <span>Android App (APK)</span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Standalone offline Android app powered by Capacitor and native local SQLite.
                </p>
                <p className="text-xs text-zinc-400">
                  Direct thermal printing isn&apos;t available on Android. Export a PDF invoice to
                  print or share.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <MagneticWrapper>
                  <a
                    href={SITE_CONFIG.androidApkDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#FF6B00] hover:text-white"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Download for Android (APK)
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </MagneticWrapper>

                <p className="text-center text-xs text-zinc-500">
                  Direct APK download · Version {SITE_CONFIG.version}
                </p>
              </div>
            </div>
          </div>

          {/* Android Install Steps */}
          <div className="mt-7 rounded-2xl border border-white/10 bg-[#0A0A0D] p-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#FF8A3D]">
              Android Install Steps
            </p>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ANDROID_INSTALL_STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#111114] p-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF6B00]/15 font-mono text-xs font-semibold text-[#FF9C59]">
                    {index + 1}
                  </span>
                  <span className="text-sm leading-snug text-zinc-300">{step}</span>
                </li>
              ))}
            </ol>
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
