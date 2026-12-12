import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { SCREENSHOT_ASSETS } from '@/data/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedWords } from '@/components/shared/AnimatedWords';
import { DesktopFramePlaceholder } from '@/components/shared/DesktopFramePlaceholder';
import type { ScreenshotAsset } from '@/types';

interface ScreenshotGallerySectionProps {
  activeScreenshot: ScreenshotAsset | null;
  onSelectScreenshot: (screenshot: ScreenshotAsset | null) => void;
}

export function ScreenshotGallerySection({
  activeScreenshot,
  onSelectScreenshot,
}: ScreenshotGallerySectionProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reducedMotion = useReducedMotion();

  const activeIndex = activeScreenshot
    ? SCREENSHOT_ASSETS.findIndex((item) => item.id === activeScreenshot.id)
    : -1;

  const showPrev = () => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + SCREENSHOT_ASSETS.length) % SCREENSHOT_ASSETS.length;
    onSelectScreenshot(SCREENSHOT_ASSETS[prevIdx]);
  };

  const showNext = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % SCREENSHOT_ASSETS.length;
    onSelectScreenshot(SCREENSHOT_ASSETS[nextIdx]);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeScreenshot) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeScreenshot]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onSelectScreenshot(null);
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onSelectScreenshot]);

  // Safari fallback for closedby="any" backdrop pointer dismissal
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  // Keyboard Left/Right navigation while lightbox is open
  useEffect(() => {
    if (!activeScreenshot) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prevIdx =
          (SCREENSHOT_ASSETS.findIndex((s) => s.id === activeScreenshot.id) -
            1 +
            SCREENSHOT_ASSETS.length) %
          SCREENSHOT_ASSETS.length;
        onSelectScreenshot(SCREENSHOT_ASSETS[prevIdx]);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        const nextIdx =
          (SCREENSHOT_ASSETS.findIndex((s) => s.id === activeScreenshot.id) + 1) %
          SCREENSHOT_ASSETS.length;
        onSelectScreenshot(SCREENSHOT_ASSETS[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeScreenshot, onSelectScreenshot]);

  return (
    <section
      id="screenshots"
      className="relative border-t border-white/8 bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FF8A3D]">
              Product Interface Gallery
            </p>
            <AnimatedWords
              as="h2"
              text="Ten verified screens. Ready for real captures."
              className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Each desktop frame maps to a confirmed application module and loads automatically once
            you place the corresponding <code className="text-zinc-200">.png</code> file in{' '}
            <code className="text-zinc-200">public/images/screenshots/</code>.
          </p>
        </div>

        {/* Responsive Screenshot Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {SCREENSHOT_ASSETS.map((shot, idx) => (
            <motion.figure
              key={shot.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.58,
                delay: reducedMotion ? 0 : (idx % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group space-y-3"
            >
              <DesktopFramePlaceholder
                screenshot={shot}
                onExpand={(item) => onSelectScreenshot(item)}
                compact
              />
              <figcaption className="flex items-start justify-between gap-4 px-1">
                <div>
                  <p className="text-sm font-semibold text-white">{shot.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{shot.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectScreenshot(shot)}
                  className="shrink-0 rounded-full border border-white/12 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-[#FF6B00]/50 hover:text-white"
                >
                  Expand
                </button>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Native Top-Layer Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        closedby="any"
        className="m-auto w-[min(94vw,68rem)] max-h-[92vh] overflow-y-auto rounded-3xl border border-white/14 bg-[#0D0D10] p-4 text-white shadow-[0_32px_90px_rgba(0,0,0,0.9)] sm:p-6"
      >
        {activeScreenshot && (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF8A3D]">
                  Module: {activeScreenshot.moduleName} · {activeScreenshot.number} / 10
                </p>
                <h1
                  id="lightbox-title"
                  className="mt-1 font-[var(--font-display)] text-lg font-bold text-white sm:text-2xl"
                >
                  {activeScreenshot.title}
                </h1>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.1]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.1]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    aria-label="Close screenshot preview"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white transition-colors hover:bg-[#FF6B00] hover:border-[#FF6B00]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>

            <DesktopFramePlaceholder screenshot={activeScreenshot} priority />

            <div className="flex flex-col gap-2 rounded-2xl border border-white/8 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-300">{activeScreenshot.caption}</p>
              <code className="shrink-0 font-mono text-xs text-zinc-400">
                public{activeScreenshot.src}
              </code>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
