import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Monitor, Smartphone, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { ANDROID_SCREENSHOT_ASSETS, SCREENSHOT_ASSETS } from '@/data/productData';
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
  const [platform, setPlatform] = useState<'windows' | 'android'>('windows');

  const visibleScreenshots =
    platform === 'windows' ? SCREENSHOT_ASSETS : ANDROID_SCREENSHOT_ASSETS;

  const activeList = activeScreenshot?.platform === 'android'
    ? ANDROID_SCREENSHOT_ASSETS
    : SCREENSHOT_ASSETS;

  const activeIndex = activeScreenshot
    ? activeList.findIndex((item) => item.id === activeScreenshot.id)
    : -1;

  const showPrev = () => {
    if (activeIndex < 0 || activeList.length === 0) return;
    const prevIdx = (activeIndex - 1 + activeList.length) % activeList.length;
    onSelectScreenshot(activeList[prevIdx]);
  };

  const showNext = () => {
    if (activeIndex < 0 || activeList.length === 0) return;
    const nextIdx = (activeIndex + 1) % activeList.length;
    onSelectScreenshot(activeList[nextIdx]);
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
              text="Windows and Android screenshots."
              className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>

          {/* Platform Tabs */}
          <div
            role="tablist"
            aria-label="Screenshot platform"
            className="inline-flex w-fit items-center rounded-full border border-white/12 bg-[#111114] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={platform === 'windows'}
              onClick={() => setPlatform('windows')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                platform === 'windows'
                  ? 'bg-white text-[#080808]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Monitor className="h-4 w-4" aria-hidden="true" />
              Windows ({SCREENSHOT_ASSETS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={platform === 'android'}
              onClick={() => setPlatform('android')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                platform === 'android'
                  ? 'bg-white text-[#080808]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              Android
            </button>
          </div>
        </div>

        {/* Responsive Screenshot Grid or Empty Android Notice */}
        {visibleScreenshots.length === 0 ? (
          <div className="mt-14 rounded-3xl border border-dashed border-white/16 bg-[#111114] px-6 py-16 text-center">
            <Smartphone className="mx-auto h-10 w-10 text-[#FF8A3D]" aria-hidden="true" />
            <h3 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-white">
              Android screenshots coming soon
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
              No images were found in <code className="text-zinc-200">public/android-screenshots/</code>{' '}
              yet. Add your real Android captures there and they will be displayed here without any
              mockups or fake previews.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {visibleScreenshots.map((shot, idx) => (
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
        )}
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
