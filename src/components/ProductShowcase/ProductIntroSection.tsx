import { motion } from 'framer-motion';
import { HardDrive, Layers, Printer, Users } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';

const PILLARS = [
  {
    icon: HardDrive,
    title: 'Single-Device Offline Reliability',
    description:
      'Runs directly on your Windows counter machine with local SQLite storage—no cloud outage can halt order-taking or billing.',
  },
  {
    icon: Layers,
    title: 'Unified Floor-to-Billing Flow',
    description:
      'Connects menu items, Dine-in and Takeaway pricing, visual table statuses, kitchen order progression, and split payments in one window.',
  },
  {
    icon: Printer,
    title: 'Built for Local Nepalese Operations',
    description:
      'Pre-configured for NPR (Rs.) currency, Cash + Fonepay/eSewa/Khalti QR payment tracking, PDF invoices, and 58mm/80mm thermal receipts.',
  },
  {
    icon: Users,
    title: 'Accountable Role Permissions',
    description:
      'Separates Admin, Manager, Cashier, and Waiter capabilities with Quick PIN sign-in, discount overrides, and daily cash reconciliation.',
  },
];

export function ProductIntroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="overview" className="relative border-t border-white/8 bg-[#080808] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
              Product Overview
            </p>
            <AnimatedWords
              as="h2"
              text="Everything your restaurant needs. In one place."
              className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]"
            />
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 text-base leading-relaxed text-zinc-300 sm:text-lg lg:col-span-7"
          >
            <p>
              <strong className="font-semibold text-white">Restaurant POS &amp; Management System</strong>{' '}
              (packaged as <span className="text-zinc-100">Nepali Restaurant POS</span>) is an
              offline-first desktop application built for fine dining rooms, casual restaurants,
              cafes, fast food counters, and bakeries.
            </p>
            <p>
              Instead of juggling handwritten KOT slips, disconnected spreadsheets, and fragile
              internet-dependent web portals, staff work inside one local desktop workspace—from
              assigning tables and sending orders to the kitchen, to splitting bills, printing
              thermal receipts, exporting Excel/PDF reports, and verifying daily cash totals.
            </p>
          </motion.div>
        </div>

        {/* 4 Concise Operational Pillars */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-white/8 bg-[#111111] p-6 transition-colors duration-300 hover:border-white/16"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6B00]/25 bg-[#FF6B00]/10 text-[#FF8A3D]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-[var(--font-display)] text-lg font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
