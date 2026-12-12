import { useState } from 'react';
import { Camera, Maximize2, Monitor } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import type { ScreenshotAsset } from '@/types';

interface DesktopFramePlaceholderProps {
  screenshot: ScreenshotAsset;
  priority?: boolean;
  onExpand?: (screenshot: ScreenshotAsset) => void;
  compact?: boolean;
  className?: string;
}

export function DesktopFramePlaceholder({
  screenshot,
  priority = false,
  onExpand,
  compact = false,
  className = '',
}: DesktopFramePlaceholderProps) {
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');

  const frameBody = (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-[#0E0E11] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-white/22 ${className}`}
    >
      {/* Realistic Desktop Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/8 bg-[#141418] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
          <span className="ml-2 flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
            <Monitor className="h-3.5 w-3.5 text-[#FF6B00]" aria-hidden="true" />
            <span className="truncate">{SITE_CONFIG.packageProductName}</span>
            <span className="text-zinc-600" aria-hidden="true">/</span>
            <span className="text-zinc-300">{screenshot.moduleName}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
            {screenshot.number}
          </span>
          {onExpand && (
            <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300 transition-colors group-hover:border-[#FF6B00]/45 group-hover:text-white">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Inspect</span>
            </span>
          )}
        </div>
      </div>

      {/* Aspect-locked viewport */}
      <div
        className="relative w-full overflow-hidden bg-[#0A0A0D]"
        style={{ aspectRatio: screenshot.aspectRatio }}
      >
        {/* Attempt to load real screenshot if provided in public/images/screenshots */}
        {imgStatus !== 'missing' && (
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setImgStatus('loaded')}
            onError={() => setImgStatus('missing')}
            className={`h-full w-full object-cover object-top transition-opacity duration-500 ${
              imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* High-craft Architectural Placeholder when real screenshot file is not yet supplied */}
        {imgStatus !== 'loaded' && (
          <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7">
            {/* Subtle architectural grid & ambient glow */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FF6B00]/12 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#7C3AED]/14 blur-3xl"
              aria-hidden="true"
            />

            {/* Top tag */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-3 py-1 text-[11px] font-medium tracking-wide text-[#FF9C59]">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                Screenshot Placeholder · {screenshot.number}
              </span>
              <span className="rounded-md border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                16:10 Desktop Capture
              </span>
            </div>

            {/* Center label + instructions */}
            <div className="relative z-10 my-auto max-w-xl space-y-2.5 py-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                Module: {screenshot.moduleName}
              </p>
              <h4
                className={`font-semibold tracking-tight text-white ${
                  compact ? 'text-base sm:text-lg' : 'text-lg sm:text-2xl'
                }`}
              >
                {screenshot.title}
              </h4>
              <p className={`${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'} text-zinc-300 leading-relaxed`}>
                <span className="font-medium text-white">Capture instruction: </span>
                {screenshot.captureInstruction}
              </p>
            </div>

            {/* Bottom file target path */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 text-[11px] text-zinc-400">
              <span className="font-mono text-zinc-400">
                Drop image at: <code className="text-zinc-200">public{screenshot.src}</code>
              </span>
              <span className="text-zinc-500">Auto-replaces placeholder</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (onExpand) {
    return (
      <button
        type="button"
        onClick={() => onExpand(screenshot)}
        className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
        aria-label={`Inspect ${screenshot.title}`}
      >
        {frameBody}
      </button>
    );
  }

  return frameBody;
}
