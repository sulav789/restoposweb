import { motion } from 'framer-motion';
import { AlertCircle, DatabaseBackup, Lock, RefreshCw, WifiOff } from 'lucide-react';
import { EXCLUDED_MODULES_NOTE, KEY_LIMITATIONS } from '@/data/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';

const OFFLINE_FACTS = [
  {
    icon: WifiOff,
    title: 'Zero Internet Dependency',
    detail:
      'Designed with no cloud sync, remote database, or external API requirements. Billing, order creation, PDF generation, and thermal receipt printing execute locally.',
  },
  {
    icon: Lock,
    title: 'Local SQLite ACID Storage',
    detail:
      'Uses Node/Electron built-in node:sqlite (DatabaseSync) in WAL mode with foreign keys and BEGIN IMMEDIATE transactions—no external database server to install.',
  },
  {
    icon: DatabaseBackup,
    title: 'Checksums & Integrity-Checked Restores',
    detail:
      'Automatic daily backups on startup plus manual backups via VACUUM INTO with SHA-256 checksums, PRAGMA integrity_check, and a pre-restore safety snapshot.',
  },
  {
    icon: RefreshCw,
    title: 'App Data Preserved on Uninstall',
    detail:
      'The Windows NSIS packaging configuration sets deleteAppDataOnUninstall: false so local restaurant records stay intact across uninstalls or updates. Manual backups remain recommended before upgrading.',
  },
];

export function OfflinePhilosophySection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="offline-architecture"
      className="relative overflow-hidden border-t border-white/8 bg-[#050506] py-24 sm:py-32"
    >
      {/* Subtle architectural dark atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(255, 107, 0, 0.08), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 90%, rgba(124, 58, 237, 0.09), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
            Offline-First Architecture
          </p>
          <AnimatedWords
            as="h2"
            text="Your business. Your data. Your control."
            highlightWords={['Your']}
            className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]"
          />
          <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Every table assignment, menu price, order line, payment confirmation, and cash balance
            lives inside a local SQLite database on your own Windows PC or Android device.
          </p>
        </div>

        {/* 4 Offline Architecture Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {OFFLINE_FACTS.map((fact, idx) => {
            const Icon = fact.icon;
            return (
              <motion.article
                key={fact.title}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-white/10 bg-[#111111]/90 p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#FF8A3D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                    {fact.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">{fact.detail}</p>
              </motion.article>
            );
          })}
        </div>

        {/* Clear Limitations Panel */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl border border-[#FF6B00]/25 bg-[#0D0D10] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#FF9C59]">
                <AlertCircle className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                Clear Limitations
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-200">
                {KEY_LIMITATIONS.map((limitation) => (
                  <li key={limitation} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]"
                      aria-hidden="true"
                    />
                    <span>{limitation}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-zinc-400">
                QR payments (Fonepay QR, eSewa QR, Khalti QR) are confirmed manually by staff rather
                than through automatic payment verification.
              </p>
            </div>
            <ul className="grid gap-2 text-xs text-zinc-400 sm:grid-cols-2 lg:min-w-[420px]">
              {EXCLUDED_MODULES_NOTE.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 text-zinc-300"
                >
                  Not included: {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
