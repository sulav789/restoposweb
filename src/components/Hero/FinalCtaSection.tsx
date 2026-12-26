import { ArrowUpRight, Download, Github, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';
import { MagneticWrapper } from '@/components/shared/MagneticButton';
import type { GitHubDataState } from '@/types';

interface FinalCtaSectionProps {
  github: GitHubDataState;
}

export function FinalCtaSection({ github }: FinalCtaSectionProps) {
  const reducedMotion = useReducedMotion();
  const installer = github.windowsInstaller;
  const windowsDownloadUrl = installer
    ? installer.browser_download_url
    : SITE_CONFIG.setupDownloadUrl;

  return (
    <section className="relative overflow-hidden border-t border-white/8 bg-[#080808] py-28 sm:py-36">
      {/* Subtle atmospheric gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 100%, rgba(255, 107, 0, 0.2), rgba(225, 29, 72, 0.14) 40%, rgba(124, 58, 237, 0.1) 68%, transparent 88%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedWords
          as="h2"
          text="Your restaurant deserves better tools."
          highlightWords={['better', 'tools.']}
          className="font-[var(--font-display)] text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-6xl"
        />

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-xl text-base text-zinc-300 sm:text-xl"
        >
          Download for Windows or Android, inspect the source repository, and run offline.
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center"
        >
          <MagneticWrapper>
            <a
              href={windowsDownloadUrl}
              target={installer ? undefined : '_blank'}
              rel={installer ? undefined : 'noopener noreferrer'}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E11D48] to-[#9333EA] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(255,107,0,0.6)] transition-transform hover:scale-[1.02] sm:w-auto sm:text-base"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              Download for Windows (.exe)
            </a>
          </MagneticWrapper>

          <MagneticWrapper>
            <a
              href={SITE_CONFIG.androidApkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-white/16 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:w-auto sm:text-base"
            >
              <Smartphone className="h-4 w-4 shrink-0 text-[#FF9C59]" aria-hidden="true" />
              Download for Android (APK)
            </a>
          </MagneticWrapper>

          <MagneticWrapper>
            <a
              href={SITE_CONFIG.github.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-white/16 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:w-auto sm:text-base"
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              GitHub
              <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            </a>
          </MagneticWrapper>
        </motion.div>
      </div>
    </section>
  );
}
