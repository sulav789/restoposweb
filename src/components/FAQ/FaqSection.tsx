import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative border-t border-white/8 bg-[#0B0B0D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
            Frequently Asked Questions
          </p>
          <AnimatedWords
            as="h2"
            text="Clear answers grounded in the docs."
            className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
          />
        </div>

        <div className="mt-14 divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#111114]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id} className="px-6 sm:px-8">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#FF9C59] sm:py-6"
                  >
                    <span className="font-[var(--font-display)] text-base font-semibold text-white sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-300 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 border-[#FF6B00]/50 text-[#FF8A3D]' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-10">
                        <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {item.answer}
                        </p>
                        <p className="mt-3 font-mono text-[11px] text-zinc-500">
                          Source: {item.sourceRef}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
