import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURE_MODULES, SCREENSHOT_ASSETS } from '@/data/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';
import { DesktopFramePlaceholder } from '@/components/shared/DesktopFramePlaceholder';
import type { ScreenshotAsset } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface FeatureShowcaseSectionProps {
  onExpandScreenshot: (screenshot: ScreenshotAsset) => void;
}

export function FeatureShowcaseSection({ onExpandScreenshot }: FeatureShowcaseSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const screenshotMap = new Map(SCREENSHOT_ASSETS.map((item) => [item.id, item]));

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.feature-row');

      blocks.forEach((row) => {
        const textCol = row.querySelector('.feature-copy');
        const mediaCol = row.querySelector('.feature-media');
        const direction = row.dataset.direction === 'right' ? -32 : 32;

        if (textCol) {
          gsap.from(textCol, {
            opacity: 0,
            y: 28,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true,
            },
          });
        }

        if (mediaCol) {
          gsap.from(mediaCol, {
            opacity: 0,
            x: row.dataset.layout === 'full-width' ? 0 : direction,
            y: row.dataset.layout === 'full-width' ? 30 : 12,
            scale: 0.96,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 78%',
              once: true,
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="features"
      ref={containerRef}
      className="relative border-t border-white/8 bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
            Verified Capabilities
          </p>
          <AnimatedWords
            as="h2"
            text="Designed around real counter and dining-room workflows."
            className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]"
          />
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Every module below is verified against the repository’s{' '}
            <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-zinc-200">
              README.md
            </code>{' '}
            and{' '}
            <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-zinc-200">
              ARCHITECTURE.md
            </code>{' '}
            specifications. Click any application frame to inspect its screenshot details.
          </p>
        </div>

        {/* Alternating Feature Showcase Rows */}
        <div className="mt-20 space-y-24 sm:space-y-32">
          {FEATURE_MODULES.map((feature) => {
            const screenshot = screenshotMap.get(feature.screenshotId) ?? SCREENSHOT_ASSETS[0];
            const isFullWidth = feature.layout === 'full-width';
            const isTextRight = feature.layout === 'text-right';

            if (isFullWidth) {
              return (
                <article
                  key={feature.id}
                  data-layout="full-width"
                  className="feature-row space-y-8 rounded-3xl border border-white/8 bg-[#111111]/70 p-6 sm:p-10"
                >
                  <div className="feature-copy grid gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF8A3D]">
                        {feature.eyebrow}
                      </p>
                      <h3 className="mt-3 font-[var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-4xl">
                        {feature.title}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-zinc-300">
                        {feature.description}
                      </p>
                    </div>
                    <ul className="space-y-2.5 lg:col-span-5">
                      {feature.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="feature-media">
                    <DesktopFramePlaceholder
                      screenshot={screenshot}
                      onExpand={onExpandScreenshot}
                    />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={feature.id}
                data-direction={isTextRight ? 'right' : 'left'}
                data-layout={feature.layout}
                className="feature-row grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`feature-copy space-y-5 lg:col-span-5 ${
                    isTextRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF8A3D]">
                    {feature.eyebrow}
                  </p>
                  <h3 className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl sm:leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-300">{feature.description}</p>

                  <ul className="space-y-2.5 pt-2">
                    {feature.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-2 font-mono text-[11px] text-zinc-500">
                    Verified in: {feature.architectureSource}
                  </p>
                </div>

                <div
                  className={`feature-media lg:col-span-7 ${
                    isTextRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <DesktopFramePlaceholder
                    screenshot={screenshot}
                    onExpand={onExpandScreenshot}
                    compact
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
