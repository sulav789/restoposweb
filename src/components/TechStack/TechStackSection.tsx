import { motion } from 'framer-motion';
import {
  Atom,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Layers,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';
import { TECH_STACK_ITEMS } from '@/data/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';

const ICON_BY_ID: Record<string, typeof Cpu> = {
  capacitor: Smartphone,
  electron: Layers,
  react: Atom,
  typescript: Terminal,
  vite: Zap,
  sqlite: Database,
  nodejs: Cpu,
  pdfkit: FileText,
  exceljs: FileSpreadsheet,
};

export function TechStackSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="tech-stack"
      className="relative border-t border-white/8 bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
              Cross-Platform Application Stack
            </p>
            <AnimatedWords
              as="h2"
              text="Technologies powering Windows and Android."
              className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Package versions below are verified directly against{' '}
            <code className="text-zinc-200">package.json</code> and{' '}
            <code className="text-zinc-200">ARCHITECTURE.md</code> in the POS repository.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK_ITEMS.map((item, idx) => {
            const Icon = ICON_BY_ID[item.id] ?? Cpu;
            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#111111] p-6 transition-colors hover:border-white/16"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FF8A3D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[var(--font-display)] text-lg font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#FF9C59]">{item.version}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </div>

                <p className="mt-5 border-t border-white/6 pt-3 text-xs font-medium text-zinc-300">
                  {item.role}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
