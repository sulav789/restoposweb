import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Database,
  HardDrive,
  Monitor,
  Sparkles,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';

const MINIMUM_SPECS = [
  { label: 'OS', value: 'Windows 10 / 11 (64-bit)' },
  { label: 'Processor', value: 'Dual-core x64 processor, 2.0 GHz or higher' },
  { label: 'RAM', value: '4 GB' },
  { label: 'Storage', value: '1 GB available disk space' },
  { label: 'Display', value: '1366 × 768 resolution' },
  { label: 'Architecture', value: '64-bit (x64)' },
  { label: 'Internet', value: 'Not required for offline functionality' },
];

const RECOMMENDED_SPECS = [
  { label: 'OS', value: 'Windows 11 (64-bit)' },
  { label: 'Processor', value: 'Intel Core i3 / AMD Ryzen 3 or better' },
  { label: 'RAM', value: '8 GB or higher' },
  { label: 'Storage', value: 'SSD with 2 GB available space' },
  { label: 'Display', value: '1920 × 1080 resolution' },
  { label: 'Internet', value: 'Required for online services and integrations' },
];

const PACKAGING_DETAILS = [
  {
    icon: HardDrive,
    label: 'Installer Format',
    value: 'Windows NSIS Setup (.exe)',
    detail:
      'Artifact pattern: Nepali-Restaurant-POS-Setup-${version}.exe with custom install path and Desktop/Start Menu shortcuts.',
  },
  {
    icon: Database,
    label: 'Database Engine',
    value: 'Built-in SQLite (Zero Setup)',
    detail:
      'Uses Node/Electron built-in node:sqlite (DatabaseSync) in WAL mode—no external database server installation required.',
  },
  {
    icon: WifiOff,
    label: 'Offline Execution',
    value: 'Local First · App Data Preserved',
    detail:
      'Daily POS & billing work offline; deleteAppDataOnUninstall: false preserves local restaurant data across reinstalls.',
  },
];

export function SystemRequirementsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="requirements"
      className="relative border-t border-white/8 bg-[#0B0B0D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
            System Requirements &amp; Packaging
          </p>
          <AnimatedWords
            as="h2"
            text="What your counter machine needs."
            className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
          />
          <p className="mt-4 text-base text-zinc-400">
            Minimum and recommended hardware specifications for running the Windows 64-bit desktop
            application, paired with verified packaging details from{' '}
            <code className="text-zinc-200">package.json</code> and{' '}
            <code className="text-zinc-200">ARCHITECTURE.md</code>.
          </p>
        </div>

        {/* Minimum vs Recommended Requirements */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Minimum */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-white/10 bg-[#111114] p-7 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-200">
                  <Monitor className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                    Minimum Requirements
                  </h3>
                  <p className="text-xs text-zinc-400">Baseline for offline POS operation</p>
                </div>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                x64
              </span>
            </div>

            <dl className="mt-6 divide-y divide-white/6">
              {MINIMUM_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                    <CheckCircle2 className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-white sm:text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </motion.article>

          {/* Recommended */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[#FF6B00]/28 bg-gradient-to-b from-[#161210] to-[#111114] p-7 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6B00]/35 bg-[#FF6B00]/12 text-[#FF8A3D]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                    Recommended Requirements
                  </h3>
                  <p className="text-xs text-zinc-400">Optimal speed for busy service hours</p>
                </div>
              </div>
              <span className="rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/12 px-3 py-1 font-mono text-[11px] text-[#FF9C59]">
                Recommended
              </span>
            </div>

            <dl className="mt-6 divide-y divide-white/8">
              {RECOMMENDED_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                    {spec.label === 'Internet' ? (
                      <Wifi className="h-3.5 w-3.5 text-[#FF8A3D]" aria-hidden="true" />
                    ) : (
                      <Cpu className="h-3.5 w-3.5 text-[#FF8A3D]" aria-hidden="true" />
                    )}
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-white sm:text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </motion.article>
        </div>

        {/* Packaging & Runtime Cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PACKAGING_DETAILS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/8 bg-[#111114] p-6"
              >
                <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-zinc-400">
                  <Icon className="h-4 w-4 text-[#FF8A3D]" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
                <p className="mt-3 font-[var(--font-display)] text-base font-semibold text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Installation / Developer Build Commands from README.md */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#080808] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md space-y-2">
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                Installation &amp; Local Run Workflow
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Download the Windows setup file below to install directly, or run from source using
                the commands documented in <code className="text-zinc-200">README.md</code>:
              </p>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#111114] p-4 font-mono text-xs leading-relaxed text-zinc-200 sm:text-sm">
              <code>{`npm install
npm run typecheck
npm run build
npm test
npm start`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
