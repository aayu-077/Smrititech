import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronsLeftRight,
  Clock,
  Info,
  Sparkles,
} from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { ArchivalImage } from './ArchivalImage';

interface ThenVsNowComparatorProps {
  site: HeritageSite;
  compact?: boolean;
}

export const ThenVsNowComparator: React.FC<ThenVsNowComparatorProps> = ({
  site,
  compact = false,
}) => {
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPosition(50);
  }, [site.id]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors when pointer already detached
      }
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="space-y-4">
      {/* Split Image Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`group relative w-full select-none overflow-hidden rounded-2xl border border-[#B8864B]/50 bg-[#3F5145] shadow-lg touch-none ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/10] sm:aspect-[16/9]'
        } ${isDragging ? 'cursor-grabbing' : 'cursor-ew-resize'}`}
      >
        {/* NOW Layer (Right / Underlying Full Bleed) */}
        <div className="absolute inset-0">
          <ArchivalImage
            src={site.nowRecord.imageUrl}
            alt={`${site.name} — Present day preservation (${site.nowRecord.year})`}
            fallbackLabel={`${site.shortName} — Present Day`}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3F5145]/80 via-transparent to-[#3F5145]/30"
          />
        </div>

        {/* THEN Layer (Left / Clipped) */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <ArchivalImage
            src={site.thenRecord.imageUrl}
            alt={`${site.name} — Archival record (${site.thenRecord.year})`}
            fallbackLabel={`${site.shortName} — ${site.thenRecord.year}`}
            archivalTone={site.thenRecord.applySepiaGrade ?? true}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6B3E26]/85 via-transparent to-[#6B3E26]/35"
          />
        </div>

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5 sm:p-4">
          <div
            className={`max-w-[47%] rounded-xl border border-[#B8864B]/70 bg-[#6B3E26]/90 px-2.5 py-1 text-[#F5EFE5] backdrop-blur-md transition-opacity duration-200 sm:px-3 sm:py-1.5 ${
              position < 14 ? 'opacity-20' : 'opacity-100'
            }`}
          >
            <div className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E8DCC8] sm:gap-1.5 sm:text-[10px]">
              <Clock className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
              <span className="truncate">Then · {site.thenRecord.year}</span>
            </div>
            <p className="mt-0.5 hidden truncate text-xs font-medium text-[#F5EFE5] sm:block">
              {site.thenRecord.archiveSource}
            </p>
          </div>

          <div
            className={`max-w-[47%] rounded-xl border border-[#E8DCC8]/70 bg-[#3F5145]/90 px-2.5 py-1 text-right text-[#F5EFE5] backdrop-blur-md transition-opacity duration-200 sm:px-3 sm:py-1.5 ${
              position > 86 ? 'opacity-20' : 'opacity-100'
            }`}
          >
            <div className="flex items-center justify-end gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E8DCC8] sm:gap-1.5 sm:text-[10px]">
              <Sparkles className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
              <span className="truncate">Now · {site.nowRecord.year}</span>
            </div>
            <p className="mt-0.5 hidden truncate text-xs font-medium text-[#F5EFE5] sm:block">
              {site.nowRecord.source}
            </p>
          </div>
        </div>

        {/* Bottom Caption Strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden justify-between gap-4 p-4 sm:flex">
          <p
            className={`max-w-[44%] text-xs leading-relaxed text-[#F5EFE5]/95 drop-shadow transition-opacity ${
              position < 18 ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {site.thenRecord.caption}
          </p>
          <p
            className={`max-w-[44%] text-right text-xs leading-relaxed text-[#F5EFE5]/95 drop-shadow transition-opacity ${
              position > 82 ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {site.nowRecord.caption}
          </p>
        </div>

        {/* Vertical Divider & Accessible Slider Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Compare Then and Now for ${site.name}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% archival view, ${Math.round(
            100 - position
          )}% present day view`}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="group/handle absolute inset-y-0 z-20 -translate-x-1/2 focus:outline-none"
        >
          <div className="mx-auto h-full w-[3px] bg-[#F5EFE5] shadow-[0_0_12px_rgba(63,81,69,0.75)]" />

          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F5EFE5] bg-[#3F5145] text-[#F5EFE5] shadow-xl ring-4 ring-[#B8864B]/40 transition-transform duration-150 group-hover/handle:scale-110 group-focus-visible/handle:scale-110 group-focus-visible/handle:ring-[#E8DCC8]">
            <ChevronsLeftRight className="h-5 w-5 text-[#E8DCC8]" />
          </div>
        </div>
      </div>

      {/* Keyboard / Quick Split Preset Bar & Conservation Notes */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#E8DCC8] bg-[#F5EFE5] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 text-xs text-[#3F5145]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B8864B]" />
          <p className="leading-relaxed">
            <span className="font-semibold text-[#6B3E26]">Archival Shift: </span>
            {site.thenRecord.conservationNote}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {[
            { label: 'Then (100%)', val: 96 },
            { label: '50 / 50 Split', val: 50 },
            { label: 'Now (100%)', val: 4 },
          ].map((preset) => {
            const active = Math.abs(position - preset.val) < 6;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.val)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? 'border-[#3F5145] bg-[#3F5145] text-[#F5EFE5]'
                    : 'border-[#E8DCC8] bg-[#E8DCC8]/55 text-[#6B3E26] hover:border-[#B8864B] hover:bg-[#E8DCC8]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface ThenVsNowSectionProps {
  sites: HeritageSite[];
  activeSiteId: string;
  onSelectSite: (siteId: string) => void;
  onOpenModal: (siteId: string) => void;
}

export const ThenVsNowSlider: React.FC<ThenVsNowSectionProps> = ({
  sites,
  activeSiteId,
  onSelectSite,
  onOpenModal,
}) => {
  const activeSite = sites.find((s) => s.id === activeSiteId) ?? sites[0];

  return (
    <section
      id="then-vs-now"
      className="border-t border-[#E8DCC8] bg-[#E8DCC8]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B8864B]/50 bg-[#F5EFE5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B3E26]">
              <Camera className="h-3.5 w-3.5 text-[#B8864B]" />
              <span>Archival Time Comparator</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#3F5145] sm:text-4xl">
              Then vs. Now: Across Living Centuries
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3F5145]/90 sm:text-base">
              Drag the vertical divider or use the Left/Right arrow keys to peel back
              19th-century survey plates against present-day UNESCO conservation states.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal(activeSite.id)}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#3F5145] bg-[#3F5145] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F5EFE5] transition-all hover:border-[#6B3E26] hover:bg-[#6B3E26] md:self-auto"
          >
            <span>Inspect {activeSite.shortName} Dossier</span>
          </button>
        </div>

        {/* 7-Site Monument Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select heritage site for Then vs. Now comparison"
          className="mt-8 flex gap-2 overflow-x-auto pb-2 archival-scroll"
        >
          {sites.map((site, idx) => {
            const selected = site.id === activeSite.id;
            return (
              <button
                key={site.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => onSelectSite(site.id)}
                className={`group flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  selected
                    ? 'border-[#3F5145] bg-[#3F5145] text-[#F5EFE5] shadow-md'
                    : 'border-[#E8DCC8] bg-[#F5EFE5] text-[#3F5145] hover:border-[#B8864B] hover:bg-[#E8DCC8]/75'
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    selected
                      ? 'bg-[#B8864B] text-[#F5EFE5]'
                      : 'bg-[#E8DCC8] text-[#6B3E26]'
                  }`}
                >
                  {idx + 1}
                </span>
                <div>
                  <p className="text-xs font-semibold leading-tight">
                    {site.shortName}
                  </p>
                  <p
                    className={`text-[10px] ${
                      selected ? 'text-[#E8DCC8]' : 'text-[#6B3E26]'
                    }`}
                  >
                    {site.thenRecord.year} → {site.nowRecord.year}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Comparator */}
        <div className="mt-6 rounded-3xl border border-[#E8DCC8] bg-[#F5EFE5] p-3 sm:p-5 archival-frame">
          <ThenVsNowComparator site={activeSite} />

          {/* Dual Metadata Footer inside Comparator Card */}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#B8864B]/45 bg-[#F5EFE5] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B3E26]">
                Archival Plate Record · {activeSite.thenRecord.year}
              </p>
              <p className="mt-1 font-serif text-base font-semibold text-[#3F5145]">
                {activeSite.thenRecord.photographer}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3F5145]/90">
                {activeSite.thenRecord.caption}
              </p>
            </div>

            <div className="rounded-xl border border-[#E8DCC8] bg-[#E8DCC8]/65 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B3E26]">
                Present Conservation · {activeSite.nowRecord.year}
              </p>
              <p className="mt-1 font-serif text-base font-semibold text-[#3F5145]">
                {activeSite.protectionBody}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3F5145]/90">
                {activeSite.nowRecord.stateNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
