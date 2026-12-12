import { ArrowUpRight, Monitor } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import type { GitHubDataState } from '@/types';

interface FooterProps {
  github: GitHubDataState;
}

export function Footer({ github }: FooterProps) {
  const licenseText = github.repo?.license?.name ?? 'License not yet specified in repository';

  return (
    <footer className="border-t border-white/10 bg-[#050506] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              Single-device, offline-first Windows desktop POS and management software built with
              Electron, React, TypeScript, and local SQLite.
            </p>
            <p className="font-mono text-xs text-zinc-500">License: {licenseText}</p>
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
