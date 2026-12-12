import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Database, Download, Github, Monitor, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '@/config/site';
import { SCREENSHOT_ASSETS } from '@/data/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';
import { MagneticWrapper } from '@/components/shared/MagneticButton';
import { DesktopFramePlaceholder } from '@/components/shared/DesktopFramePlaceholder';
import type { GitHubDataState, ScreenshotAsset } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  github: GitHubDataState;
  onExpandScreenshot: (screenshot: ScreenshotAsset) => void;
}

export function HeroSection({ github, onExpandScreenshot }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const heroScreenshot = SCREENSHOT_ASSETS[0];
  const publishedTag = github.latestRelease?.tag_name;
  const installerAsset = github.windowsInstaller;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !mockupRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mockupRef.current,
        { y: 18, scale: 0.97 },
        {
          y: -26,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Animated Atmospheric Gradient Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="hero-orb-a absolute -left-[12%] -top-[14%] h-[58vw] max-h-[720px] w-[58vw] max-w-[720px] rounded-full opacity-55 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(255, 107, 0, 0.72), rgba(225, 29, 72, 0.42) 52%, transparent 74%)',
          }}
        />
        <div
          className="hero-orb-b absolute -right-[10%] top-[8%] h-[54vw] max-h-[680px] w-[54vw] max-w-[680px] rounded-full opacity-50 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at 60% 40%, rgba(217, 70, 239, 0.54), rgba(124, 58, 237, 0.48) 54%, transparent 76%)',
          }}
        />
        <div
          className="hero-orb-c absolute left-[24%] top-[28%] h-[42vw] max-h-[540px] w-[42vw] max-w-[540px] rounded-full opacity-40 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(225, 29, 72, 0.55), rgba(255, 107, 0, 0.25) 50%, transparent 74%)',
          }}
        />

        {/* Subtle grain texture */}
        <div className="film-grain absolute inset-0 opacity-[0.04] mix-blend-overlay" />

        {/* Clean fade into dark canvas below */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,8,0.18) 0%, rgba(8,8,8,0.45) 55%, #080808 98%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Copy */}
        <div className="mx-auto max-w-4xl text-center">
          {/* Verified Metadata Pill Row */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl border border-white/14 bg-black/45 px-4 py-1.5 text-[11px] font-medium text-zinc-200 backdrop-blur-md sm:rounded-full sm:text-xs"
          >
            <span className="inline-flex items-center gap-1.5 text-[#FF9C59]">
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              Windows Desktop App
            </span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span>Offline-First SQLite</span>
            {publishedTag && (
              <>
                <span className="hidden text-zinc-600 sm:inline" aria-hidden="true">·</span>
                <span className="font-mono text-zinc-300">Release v{publishedTag}</span>
              </>
            )}
          </motion.div>

          <AnimatedWords
            as="h1"
            trigger="mount"
            text={SITE_CONFIG.tagline}
            highlightWords={['restaurant.', 'paperwork.']}
            className="font-[var(--font-display)] text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.65rem] lg:leading-[1.03]"
          />

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-xl"
          >
            A powerful offline-first restaurant POS and management system designed to simplify daily
            restaurant operations.
          </motion.p>

          {/* Verified Highlights */}
          <motion.ul
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-300 sm:text-sm"
          >
            <li className="inline-flex items-center gap-2">
              <Database className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
              Local SQLite WAL persistence
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#E11D48]" aria-hidden="true" />
              4-role PIN &amp; scrypt authentication
            </li>
            <li className="inline-flex items-center gap-2">
              <Github className="h-4 w-4 text-[#D946EF]" aria-hidden="true" />
              Public GitHub repository
            </li>
          </motion.ul>

          {/* Primary & Secondary CTA Buttons */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <MagneticWrapper>
              {installerAsset ? (
                <a
                  href={installerAsset.browser_download_url}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E11D48] to-[#9333EA] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(255,107,0,0.65)] transition-transform duration-200 hover:scale-[1.02] sm:text-base"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download for Windows (v{publishedTag})
                </a>
              ) : (
                <a
                  href="#download"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E11D48] to-[#9333EA] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(255,107,0,0.65)] transition-transform duration-200 hover:scale-[1.02] sm:text-base"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download for Windows
                </a>
              )}
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={SITE_CONFIG.github.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/16 bg-black/45 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:text-base"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Explore on GitHub
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
            </MagneticWrapper>
          </motion.div>
        </div>

        {/* Floating Desktop Application Preview */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-14 max-w-5xl sm:mt-16"
        >
          <div ref={mockupRef} className="relative">
            {/* Ambient horizon rim light behind desktop window */}
            <div
              className="pointer-events-none absolute -inset-x-6 -top-6 h-40 rounded-full bg-gradient-to-r from-[#FF6B00]/25 via-[#E11D48]/20 to-[#7C3AED]/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="float-frame relative">
              <DesktopFramePlaceholder
                screenshot={heroScreenshot}
                priority
                onExpand={onExpandScreenshot}
                className="ring-1 ring-white/10"
              />
            </div>
          </div>
        </motion.div>

        {/* Subtle Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#overview"
            className="inline-flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-zinc-400 uppercase transition-colors hover:text-white"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-[#FF6B00]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
