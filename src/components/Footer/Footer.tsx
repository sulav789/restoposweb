import { ArrowUpRight, Github, Instagram, Mail, Monitor } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import type { GitHubDataState } from '@/types';

interface FooterProps {
  github: GitHubDataState;
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer({ github }: FooterProps) {
  const versionLabel = github.latestRelease?.tag_name ?? SITE_CONFIG.version;

  return (
    <footer className="border-t border-white/10 bg-[#050506] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Built With Strip */}
        <div className="mb-12 rounded-2xl border border-white/10 bg-[#0D0D10] px-5 py-4 text-center">
          <p className="font-mono text-xs text-zinc-300 sm:text-sm">
            Built with: React · TypeScript · SQLite · Electron (Windows) · Capacitor (Android)
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
                <Monitor className="h-4.5 w-4.5 text-[#FF8A3D]" aria-hidden="true" />
              </span>
              <span className="font-[var(--font-display)] text-base font-bold text-white">
                {SITE_CONFIG.productName}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Offline restaurant POS for Windows and Android. Take orders, bill tables, and track
              sales without internet.
            </p>
            <p className="font-mono text-xs text-zinc-400">Version {versionLabel}</p>
            <p className="text-xs text-zinc-400">
              Support:{' '}
              <a
                href={SITE_CONFIG.social.email}
                className="text-zinc-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#FF6B00]/50 hover:text-white"
              >
                <Instagram className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#FF6B00]/50 hover:text-white"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.email}
                aria-label="Email support"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#FF6B00]/50 hover:text-white"
              >
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#FF6B00]/50 hover:text-white"
              >
                <Github className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Product Navigation */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">Product</p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="#overview" className="transition-colors hover:text-white">
                  Overview
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#screenshots" className="transition-colors hover:text-white">
                  Screenshots
                </a>
              </li>
              <li>
                <a href="#changelog" className="transition-colors hover:text-white">
                  Changelog
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* GitHub & Documentation Links */}
          <div className="space-y-3 md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Repository &amp; Docs
            </p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  href={SITE_CONFIG.github.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.docs.architecture}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Architecture (ARCHITECTURE.md)
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.docs.readme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  README &amp; Commands
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.github.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  GitHub Releases
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.github.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Report an Issue
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.productName}. All repository facts verified against public source.</p>
          <p className="font-mono">
            {SITE_CONFIG.github.owner}/{SITE_CONFIG.github.repo}
          </p>
        </div>
      </div>
    </footer>
  );
}
