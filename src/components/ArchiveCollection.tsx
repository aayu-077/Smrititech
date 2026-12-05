import React from 'react';
import {
  ArrowUpRight,
  BookMarked,
  MapPin,
  MessageSquareText,
} from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { ArchivalImage } from './ArchivalImage';

interface ArchiveCollectionProps {
  sites: HeritageSite[];
  activeSiteId: string;
  onOpenModal: (siteId: string) => void;
  onAskAi: (siteId: string) => void;
}

export const ArchiveCollection: React.FC<ArchiveCollectionProps> = ({
  sites,
  activeSiteId,
  onOpenModal,
  onAskAi,
}) => {
  return (
    <section
      id="archive-collection"
      className="archival-paper border-t border-[#E8DCC8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B8864B]/50 bg-[#E8DCC8]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B3E26]">
            <BookMarked className="h-3.5 w-3.5 text-[#B8864B]" />
            <span>Curated Archival Index</span>
          </div>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#3F5145] sm:text-4xl">
            The Seven Living Chronicles
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3F5145]/90 sm:text-base">
            Select any folio below to open its full architectural dossier, 360° panoramic
            preview, and conservation timeline.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => {
            const isActive = site.id === activeSiteId;
            return (
              <article
                key={site.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-[#F5EFE5] transition-all duration-300 hover:-translate-y-1 archival-frame ${
                  isActive
                    ? 'border-[#6B3E26] ring-2 ring-[#B8864B]/45'
                    : 'border-[#E8DCC8]'
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E8DCC8]">
                  <ArchivalImage
                    src={site.nowRecord.imageUrl}
                    alt={`${site.name} heritage photograph`}
                    fallbackLabel={site.shortName}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3F5145]/85 via-transparent to-[#6B3E26]/20"
                  />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-full border border-[#B8864B]/70 bg-[#6B3E26]/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#F5EFE5] backdrop-blur-sm">
                      {site.catalogId}
                    </span>
                    <span className="rounded-full bg-[#E8DCC8] px-2.5 py-0.5 text-[10px] font-bold text-[#3F5145]">
                      {site.dynasty}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-[#F5EFE5]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8DCC8]">
                      {site.eraLabel}
                    </p>
                    <h3 className="font-serif text-lg font-bold leading-snug text-[#F5EFE5]">
                      {site.name}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#6B3E26]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B8864B]" />
                      <span>{site.region}</span>
                    </p>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#3F5145] sm:text-sm">
                      {site.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#E8DCC8] pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenModal(site.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3F5145] px-4 py-2 text-xs font-semibold text-[#F5EFE5] transition-colors hover:bg-[#6B3E26]"
                    >
                      <span>Enter Virtual Archive</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#E8DCC8]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onAskAi(site.id)}
                      title={`Ask AI Guide about ${site.shortName}`}
                      aria-label={`Ask AI Guide about ${site.shortName}`}
                      className="inline-flex items-center justify-center rounded-full border border-[#B8864B]/50 bg-[#E8DCC8]/65 p-2 text-[#6B3E26] transition-colors hover:border-[#6B3E26] hover:bg-[#E8DCC8]"
                    >
                      <MessageSquareText className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
