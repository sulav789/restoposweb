import { ArrowUpRight, BookOpen, FileCode, GitPullRequest } from 'lucide-react';
import { motion } from 'framer-motion';
import { DOC_RESOURCES } from '@/data/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';

const CATEGORY_ICON = {
  Documentation: BookOpen,
  'Build & Config': FileCode,
  Repository: GitPullRequest,
};

export function DocumentationSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="documentation"
      className="relative border-t border-white/8 bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
              Verified Documentation
            </p>
            <AnimatedWords
              as="h2"
              text="Direct links to repository documentation."
              className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Every link below opens a real file or tracker currently published on the GitHub
            repository—no placeholder guides.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DOC_RESOURCES.map((doc, idx) => {
            const Icon = CATEGORY_ICON[doc.category];
            return (
              <motion.a
                key={doc.id}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-white/8 bg-[#111111] p-6 transition-all duration-300 hover:border-[#FF6B00]/45 hover:bg-[#141418]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#FF9C59]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {doc.fileName}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-lg font-semibold text-white">
                    {doc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{doc.description}</p>
                </div>

                <span className="mt-5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {doc.category}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
