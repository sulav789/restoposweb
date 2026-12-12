import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, Monitor, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '@/config/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface NavbarProps {
  latestVersion?: string | null;
}

export function Navbar({ latestVersion }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#080808]/88 backdrop-blur-md shadow-[0_12px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-gradient-to-br from-[#FF6B00]/25 via-[#E11D48]/15 to-[#7C3AED]/25 transition-transform duration-300 group-hover:scale-105">
            <Monitor className="h-4.5 w-4.5 text-[#FF8A3D]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-[var(--font-display)] text-sm font-bold tracking-tight text-white sm:text-base">
              {SITE_CONFIG.shortBrand}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-zinc-400">
              Offline Windows Desktop{latestVersion ? ` · v${latestVersion}` : ''}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {SITE_CONFIG.navigation.map((item) => {
            const isDownload = item.href === '#download';
            if (isDownload) return null;
            return (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            );
          })}

          <a
            href={SITE_CONFIG.github.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
          </a>

          <a
            href="#download"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#080808] transition-all hover:bg-[#FF6B00] hover:text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.08] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/10 bg-[#0B0B0D]/96 px-4 pb-6 pt-3 backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={SITE_CONFIG.github.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>Explore on GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
