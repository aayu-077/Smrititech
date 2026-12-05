import React from 'react';
import {
  ArrowRight,
  ChevronsLeftRight,
  Compass,
  History,
  Landmark,
  Layers,
  MapPin,
} from 'lucide-react';
import { ArchivalImage } from './ArchivalImage';
import logoImg from '../assets/images/logo.jpg';

interface HeroProps {
  heroImageUrl: string;
  onExploreMap: () => void;
  onCompareThenNow: () => void;
}

const HERO_STATS = [
  {
    icon: Landmark,
    value: '40+ UNESCO Sites',
    label: 'India’s World Heritage Continuum',
    cardTone: 'bg-[#E8DCC8]/75 border-[#B8864B]/40',
    iconBox: 'bg-[#3F5145]',
  },
  {
    icon: Layers,
    value: '12 Eras & Dynasties',
    label: 'Mauryan Rock-Cut to Bengal Renaissance',
    cardTone: 'bg-[#B8864B]/18 border-[#B8864B]/45',
    iconBox: 'bg-[#6B3E26]',
  },
  {
    icon: History,
    value: '2,500+ Years of Living Heritage',
    label: 'Archival Plates & Present Conservation',
    cardTone: 'bg-[#E8DCC8]/75 border-[#B8864B]/40',
    iconBox: 'bg-[#3F5145]',
  },
  {
    icon: Compass,
    value: '7 Curated Dossiers',
    label: 'Interactive Cartography & AI Guide',
    cardTone: 'bg-[#B8864B]/18 border-[#B8864B]/45',
    iconBox: 'bg-[#6B3E26]',
  },
];

export const Hero: React.FC<HeroProps> = ({
  heroImageUrl,
  onExploreMap,
  onCompareThenNow,
}) => {
  return (
    <section
      id="gateway"
      className="relative overflow-hidden border-b border-[#E8DCC8] bg-[#3F5145]"
    >
      {/* Monument Backdrop */}
      <div className="absolute inset-0">
        <ArchivalImage
          src={heroImageUrl}
          alt="Hemakuta Hill and Virupaksha Temple heritage landscape in India at golden hour"
          fallbackLabel="SmritiTech Architectural Backdrop"
          className="h-full w-full scale-[1.02] object-cover object-center"
        />
        {/* Soft Ivory, Rich Umber & Deep Forest Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#3F5145]/95 via-[#3F5145]/80 to-[#6B3E26]/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#3F5145]/45 via-transparent to-[#F5EFE5]/95"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-16 lg:pt-28">
        <div className="max-w-3xl">
          {/* Archival Seal Eyebrow */}
          <div className="inline-flex items-center gap-3 rounded-full border border-[#B8864B]/70 bg-[#6B3E26]/85 py-1.5 pl-2 pr-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE5] backdrop-blur-md">
            <span className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[#E8DCC8] bg-[#F5EFE5]">
              <img
                src={logoImg}
                alt="SmritiTech Seal"
                className="h-full w-full scale-[1.06] object-cover"
              />
            </span>
            <span>SmritiTech · Virtual Heritage Gateway</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#F5EFE5] drop-shadow-sm sm:text-5xl lg:text-6xl">
            Preserving India&apos;s Living Memory Across Time
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5EFE5]/92 sm:text-lg">
            Step inside an interactive digital time-machine bridging 19th-century
            archaeological plates and living UNESCO heritage—from Ashokan stone
            railings at Sanchi to Rabindranath Tagore&apos;s open-air ashram at
            Shantiniketan.
          </p>

          {/* Dual Quick CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onExploreMap}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#E8DCC8] bg-[#F5EFE5] px-6 py-3.5 text-sm font-bold tracking-wide text-[#3F5145] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E8DCC8] hover:text-[#6B3E26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE5]"
            >
              <MapPin className="h-4 w-4 text-[#B8864B] transition-colors group-hover:text-[#6B3E26]" />
              <span>Explore the Heritage Map</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onCompareThenNow}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#B8864B] bg-[#3F5145]/90 px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F5EFE5] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6B3E26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8DCC8]"
            >
              <ChevronsLeftRight className="h-4 w-4 text-[#E8DCC8]" />
              <span>Compare Then vs. Now</span>
            </button>
          </div>
        </div>

        {/* Quick Archival Stats Bar */}
        <div className="mt-14 grid gap-3 rounded-2xl border border-[#E8DCC8] bg-[#F5EFE5]/95 p-3 shadow-xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.value}
                className={`flex items-start gap-3.5 rounded-xl border p-3.5 transition-colors ${stat.cardTone}`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B8864B]/40 text-[#F5EFE5] ${stat.iconBox}`}
                >
                  <Icon className="h-5 w-5 text-[#E8DCC8]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="font-serif text-sm font-bold text-[#3F5145] sm:text-base">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#6B3E26]">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
