import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronsLeftRight,
  Compass,
  Eye,
  Landmark,
  MapPin,
  MessageSquareText,
  Pause,
  Play,
  RotateCw,
  ShieldCheck,
  Train,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { HeritageSite, PanoramaHotspot } from '../types/heritage';
import { ArchivalImage } from './ArchivalImage';
import { ThenVsNowComparator } from './ThenVsNowSlider';

interface MonumentModalProps {
  site: HeritageSite | null;
  onClose: () => void;
  onAskAi: (siteId: string) => void;
}

export const MonumentModal: React.FC<MonumentModalProps> = ({
  site,
  onClose,
  onAskAi,
}) => {
  const [viewerMode, setViewerMode] = useState<'compare' | 'panorama'>('compare');
  const [panOffset, setPanOffset] = useState<number>(50);
  const [zoomed, setZoomed] = useState<boolean>(false);
  const [autoOrbit, setAutoOrbit] = useState<boolean>(false);
  const [activeHotspot, setActiveHotspot] = useState<PanoramaHotspot | null>(null);
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const panStartX = useRef<number>(0);
  const panStartOffset = useRef<number>(50);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!site) return;
    setViewerMode('compare');
    setPanOffset(50);
    setZoomed(false);
    setAutoOrbit(false);
    setActiveHotspot(site.panorama.hotspots[0] ?? null);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [site, onClose]);

  useEffect(() => {
    if (!autoOrbit || viewerMode !== 'panorama') return;
    const id = window.setInterval(() => {
      setPanOffset((prev) => (prev >= 100 ? 0 : +(prev + 0.35).toFixed(2)));
    }, 30);
    return () => window.clearInterval(id);
  }, [autoOrbit, viewerMode]);

  if (!site) return null;

  const azimuthDegrees = Math.round((panOffset / 100) * 360);
  const compassDir =
    azimuthDegrees < 45 || azimuthDegrees >= 315
      ? 'N'
      : azimuthDegrees < 135
        ? 'E'
        : azimuthDegrees < 225
          ? 'S'
          : 'W';

  const handlePanoPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setAutoOrbit(false);
    setIsPanning(true);
    panStartX.current = e.clientX;
    panStartOffset.current = panOffset;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePanoPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    const delta = e.clientX - panStartX.current;
    const next = Math.max(0, Math.min(100, panStartOffset.current - delta * 0.2));
    setPanOffset(next);
  };

  const handlePanoPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }
    setIsPanning(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-monument-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3F5145]/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#B8864B]/60 bg-[#F5EFE5] shadow-2xl">
        {/* Sticky Dossier Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#B8864B]/45 bg-[#3F5145] px-5 py-4 text-[#F5EFE5] sm:px-7 sm:py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8DCC8]">
              <span>{site.catalogId}</span>
              <span>·</span>
              <span>{site.dynasty}</span>
              <span>·</span>
              <span>{site.eraLabel}</span>
            </div>
            <h2
              id="modal-monument-title"
              className="mt-1 font-serif text-2xl font-bold text-[#F5EFE5] sm:text-3xl"
            >
              {site.name}
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#E8DCC8]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#B8864B]" />
                {site.region} ({site.coordinatesLabel})
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B8864B]" />
                {site.unescoStatus}
              </span>
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Virtual Archive dossier"
            className="shrink-0 rounded-full border border-[#B8864B]/60 bg-[#6B3E26] p-2 text-[#F5EFE5] transition-colors hover:bg-[#E8DCC8] hover:text-[#3F5145] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8DCC8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 archival-scroll">
          {/* Interactive Viewer Mode Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid w-full grid-cols-2 rounded-xl border border-[#E8DCC8] bg-[#E8DCC8]/55 p-1 sm:inline-flex sm:w-auto">
              <button
                type="button"
                onClick={() => setViewerMode('compare')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-all sm:px-3.5 sm:text-xs ${
                  viewerMode === 'compare'
                    ? 'bg-[#3F5145] text-[#F5EFE5] shadow-sm'
                    : 'text-[#3F5145] hover:bg-[#E8DCC8]'
                }`}
              >
                <ChevronsLeftRight className="h-3.5 w-3.5 shrink-0" />
                <span>Then vs. Now</span>
              </button>

              <button
                type="button"
                onClick={() => setViewerMode('panorama')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-all sm:px-3.5 sm:text-xs ${
                  viewerMode === 'panorama'
                    ? 'bg-[#3F5145] text-[#F5EFE5] shadow-sm'
                    : 'text-[#3F5145] hover:bg-[#E8DCC8]'
                }`}
              >
                <Eye className="h-3.5 w-3.5 shrink-0" />
                <span>360° Panorama</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAskAi(site.id)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B8864B]/60 bg-[#E8DCC8]/75 px-4 py-2 text-xs font-bold text-[#6B3E26] transition-all hover:bg-[#6B3E26] hover:text-[#F5EFE5]"
            >
              <MessageSquareText className="h-4 w-4" />
              <span>Ask SmritiTech AI Guide about this site</span>
            </button>
          </div>

          {/* Embedded Comparator OR Interactive 360° Panorama */}
          <div className="mt-5">
            {viewerMode === 'compare' ? (
              <ThenVsNowComparator site={site} compact />
            ) : (
              <div className="space-y-4">
                <div
                  onPointerDown={handlePanoPointerDown}
                  onPointerMove={handlePanoPointerMove}
                  onPointerUp={handlePanoPointerUp}
                  onPointerCancel={handlePanoPointerUp}
                  className={`relative aspect-[16/9] w-full select-none overflow-hidden rounded-2xl border border-[#B8864B]/55 bg-[#3F5145] touch-none ${
                    isPanning ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  <div
                    className="h-full w-full transition-transform duration-300"
                    style={{
                      transform: `scale(${zoomed ? 1.45 : 1.15})`,
                    }}
                  >
                    <ArchivalImage
                      src={site.panorama.imageUrl}
                      alt={`360 degree panoramic heritage preview of ${site.name}`}
                      fallbackLabel={`${site.shortName} — 360° Panoramic View`}
                      style={{
                        objectPosition: `${panOffset}% center`,
                      }}
                      className="h-full w-full object-cover transition-[object-position] duration-75"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3F5145]/85 via-transparent to-[#6B3E26]/45"
                  />

                  {/* Top Telemetry Bar */}
                  <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#B8864B]/60 bg-[#3F5145]/85 px-3 py-1 text-[11px] font-semibold text-[#F5EFE5] backdrop-blur-md">
                      <Compass className="h-3.5 w-3.5 text-[#E8DCC8]" />
                      <span>
                        360° Field Azimuth: {azimuthDegrees}° {compassDir}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setAutoOrbit((o) => !o)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#B8864B]/60 bg-[#3F5145]/85 px-3 py-1 text-[11px] font-semibold text-[#F5EFE5] backdrop-blur-md hover:bg-[#6B3E26]"
                      >
                        {autoOrbit ? (
                          <>
                            <Pause className="h-3 w-3" />
                            <span>Pause Pan</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" />
                            <span>Auto-Pan</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setZoomed((z) => !z)}
                        aria-label={zoomed ? 'Zoom out panorama' : 'Zoom in panorama'}
                        className="rounded-full border border-[#B8864B]/60 bg-[#3F5145]/85 p-1.5 text-[#F5EFE5] backdrop-blur-md hover:bg-[#6B3E26]"
                      >
                        {zoomed ? (
                          <ZoomOut className="h-3.5 w-3.5" />
                        ) : (
                          <ZoomIn className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPanOffset(50);
                          setZoomed(false);
                          setAutoOrbit(false);
                        }}
                        aria-label="Reset panorama view"
                        className="rounded-full border border-[#B8864B]/60 bg-[#3F5145]/85 p-1.5 text-[#F5EFE5] backdrop-blur-md hover:bg-[#6B3E26]"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Architectural Hotspots */}
                  {site.panorama.hotspots.map((spot, idx) => {
                    const selected = activeHotspot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => {
                          setActiveHotspot(spot);
                          setPanOffset(spot.xPercent);
                        }}
                        style={{
                          left: `${spot.xPercent}%`,
                          top: `${Math.min(spot.yPercent, 68)}%`,
                        }}
                        aria-label={`Inspect ${spot.title}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-2.5 py-1 text-[11px] font-bold shadow-lg transition-all ${
                          selected
                            ? 'scale-110 border-[#F5EFE5] bg-[#6B3E26] text-[#F5EFE5] ring-4 ring-[#B8864B]/55'
                            : 'border-[#3F5145] bg-[#F5EFE5]/95 text-[#3F5145] hover:scale-105'
                        }`}
                      >
                        <span className="sm:hidden">{idx + 1}</span>
                        <span className="hidden sm:inline">{spot.title}</span>
                      </button>
                    );
                  })}

                  {/* Bottom Azimuth Slider */}
                  <div className="absolute inset-x-4 bottom-3 flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8DCC8]">
                      Drag View
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={panOffset}
                      onChange={(e) => {
                        setAutoOrbit(false);
                        setPanOffset(Number(e.target.value));
                      }}
                      aria-label="Rotate 360 degree panoramic view"
                      className="heritage-slider flex-1"
                    />
                  </div>
                </div>

                {/* Selected Hotspot Detail Drawer */}
                <div className="rounded-2xl border border-[#E8DCC8] bg-[#E8DCC8]/55 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B3E26]">
                      {activeHotspot ? activeHotspot.title : 'Field Panoramic Notes'}
                    </p>
                    <span className="text-[11px] text-[#3F5145]">
                      Click pins or drag image to sweep across site
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3F5145]">
                    {activeHotspot ? activeHotspot.detail : site.panorama.fieldNotes}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Architectural Highlights Grid */}
          <div className="mt-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6B3E26]">
              <Landmark className="h-4 w-4 text-[#B8864B]" />
              <span>Architectural Highlights</span>
            </div>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {site.architecturalHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E8DCC8] bg-[#F5EFE5] p-4 shadow-sm"
                >
                  <span className="inline-block rounded-full border border-[#B8864B]/40 bg-[#B8864B]/18 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6B3E26]">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-base font-bold text-[#3F5145]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3F5145]/90">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Historical Lore & Visitor Field Guide */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E8DCC8] bg-[#E8DCC8]/50 p-5 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6B3E26]">
                <BookOpen className="h-4 w-4 text-[#B8864B]" />
                <span>Historical Lore & Provenance</span>
              </div>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#3F5145]">
                {site.historicalLore.map((para, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#B8864B]" />
                    <span>{para}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#B8864B]/45 bg-[#B8864B]/14 p-5 lg:col-span-5">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B3E26]">
                  Traveler & Archival Dossier
                </p>

                <div className="flex items-start gap-2.5 text-xs text-[#3F5145]">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#6B3E26]" />
                  <div>
                    <p className="font-bold text-[#3F5145]">Best Season to Visit</p>
                    <p className="mt-0.5 leading-relaxed">{site.visitorInfo.bestTime}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#3F5145]">
                  <Train className="mt-0.5 h-4 w-4 shrink-0 text-[#6B3E26]" />
                  <div>
                    <p className="font-bold text-[#3F5145]">Nearest Transit Hub</p>
                    <p className="mt-0.5 leading-relaxed">{site.visitorInfo.nearestHub}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E8DCC8] bg-[#F5EFE5] p-3 text-xs leading-relaxed text-[#3F5145]">
                  <span className="font-bold text-[#6B3E26]">Curator Tip: </span>
                  {site.visitorInfo.heritageTip}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAskAi(site.id)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6B3E26] px-5 py-3 text-xs font-bold tracking-wide text-[#F5EFE5] transition-colors hover:bg-[#3F5145]"
              >
                <MessageSquareText className="h-4 w-4 text-[#E8DCC8]" />
                <span>Ask SmritiTech AI Guide about this site</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
