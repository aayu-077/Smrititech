import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CalendarClock,
  ChevronsLeftRight,
  Compass,
  Filter,
  Landmark,
  MapPin,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { DYNASTY_FILTERS } from '../data/monuments';
import type { DynastyEra, HeritageSite } from '../types/heritage';
import { ArchivalImage } from './ArchivalImage';

interface HeritageMapTimelineProps {
  sites: HeritageSite[];
  activeSiteId: string;
  onSelectSite: (siteId: string) => void;
  onEnterArchive: (siteId: string) => void;
  onJumpToCompare: (siteId: string) => void;
}

const INDIA_MAINLAND_PATH =
  'M 136 24 L 187 48 L 215 72 L 206 98 L 204 120 L 229 141 L 223 165 L 252 182 L 299 193 L 345 205 L 347 191 L 354 179 L 359 194 L 373 199 L 407 198 L 410 182 L 438 168 L 466 158 L 489 177 L 463 194 L 457 213 L 443 244 L 424 279 L 412 256 L 395 253 L 410 229 L 374 227 L 357 208 L 350 227 L 354 246 L 359 273 L 337 289 L 328 304 L 311 320 L 294 334 L 272 356 L 246 378 L 230 389 L 223 411 L 226 435 L 218 457 L 219 483 L 210 500 L 193 509 L 183 521 L 165 500 L 157 475 L 142 445 L 130 406 L 117 371 L 109 334 L 109 308 L 105 287 L 99 296 L 80 304 L 60 289 L 51 275 L 69 267 L 55 268 L 43 253 L 47 242 L 83 236 L 63 199 L 95 177 L 125 146 L 137 117 L 136 98 L 125 74 L 126 52 Z';

function formatYearLabel(year: number): string {
  if (year < 0) return `${Math.abs(year)} BCE`;
  if (year === 0) return '1 CE';
  return `${year} CE`;
}

const PIN_LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
  sanchi: { dx: -12, dy: 16, anchor: 'end' },
  nalanda: { dx: 0, dy: -14, anchor: 'middle' },
  mahabalipuram: { dx: 12, dy: 4, anchor: 'start' },
  khajuraho: { dx: 12, dy: 4, anchor: 'start' },
  chittorgarh: { dx: -12, dy: -6, anchor: 'end' },
  'fatehpur-sikri': { dx: 0, dy: -14, anchor: 'middle' },
  shantiniketan: { dx: 12, dy: 8, anchor: 'start' },
};

export const HeritageMapTimeline: React.FC<HeritageMapTimelineProps> = ({
  sites,
  activeSiteId,
  onSelectSite,
  onEnterArchive,
  onJumpToCompare,
}) => {
  const [selectedDynasty, setSelectedDynasty] = useState<DynastyEra>('All');
  const [timelineYear, setTimelineYear] = useState<number>(1950);
  const [timelineMode, setTimelineMode] = useState<'cumulative' | 'era'>('cumulative');

  const filteredSites = useMemo(() => {
    return sites.filter((site) => {
      const matchesDynasty =
        selectedDynasty === 'All' || site.dynasty === selectedDynasty;
      const matchesTimeline =
        timelineMode === 'cumulative'
          ? site.yearNumeric <= timelineYear
          : Math.abs(site.yearNumeric - timelineYear) <= 260;
      return matchesDynasty && matchesTimeline;
    });
  }, [sites, selectedDynasty, timelineYear, timelineMode]);

  const activeSite = useMemo(() => {
    const found = filteredSites.find((s) => s.id === activeSiteId);
    if (found) return found;
    if (filteredSites.length > 0) return filteredSites[0];
    return sites.find((s) => s.id === activeSiteId) ?? sites[0];
  }, [filteredSites, activeSiteId, sites]);

  const handleDynastySelect = (dynasty: DynastyEra) => {
    setSelectedDynasty(dynasty);
    if (dynasty !== 'All') {
      const match = sites.find((s) => s.dynasty === dynasty);
      if (match) {
        onSelectSite(match.id);
        if (timelineMode === 'cumulative' && match.yearNumeric > timelineYear) {
          setTimelineYear(Math.max(match.yearNumeric, 1950));
        } else if (timelineMode === 'era') {
          setTimelineYear(match.yearNumeric);
        }
      }
    }
  };

  const handleMilestoneJump = (site: HeritageSite) => {
    setTimelineYear(site.yearNumeric);
    setSelectedDynasty('All');
    onSelectSite(site.id);
  };

  const handleResetFilters = () => {
    setSelectedDynasty('All');
    setTimelineYear(1950);
    setTimelineMode('cumulative');
  };

  const isFilteredOut = filteredSites.length === 0;

  return (
    <section id="heritage-map" className="archival-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B8864B]/50 bg-[#E8DCC8]/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B3E26]">
              <Compass className="h-3.5 w-3.5 text-[#B8864B]" />
              <span>Interactive Cartography & Chronology</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#3F5145] sm:text-4xl">
              India Heritage Map & Era Timeline
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3F5145]/90 sm:text-base">
              Filter monuments across seven formative dynasties or scrub the 2,250-year
              chronology slider from 300 BCE to 1950 CE to inspect each landmark on the map.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-[#E8DCC8] bg-[#F5EFE5] px-3.5 py-2 text-xs font-medium text-[#3F5145] md:self-auto">
            <Sparkles className="h-3.5 w-3.5 text-[#B8864B]" />
            <span>
              Showing{' '}
              <strong className="font-bold text-[#6B3E26]">
                {filteredSites.length} of {sites.length}
              </strong>{' '}
              archived monuments
            </span>
          </div>
        </div>

        {/* Filter & Era Timeline Control Panel */}
        <div className="mt-8 rounded-2xl border border-[#E8DCC8] bg-[#F5EFE5] p-4 sm:p-6 archival-frame">
          {/* Dynasty Filter Pills */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6B3E26]">
              <Filter className="h-3.5 w-3.5 text-[#B8864B]" />
              <span>Dynasty / Cultural Era</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {DYNASTY_FILTERS.map((dynasty) => {
                const active = selectedDynasty === dynasty;
                return (
                  <button
                    key={dynasty}
                    type="button"
                    onClick={() => handleDynastySelect(dynasty)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#3F5145] bg-[#3F5145] text-[#F5EFE5] shadow-sm'
                        : 'border-[#E8DCC8] bg-[#E8DCC8]/40 text-[#3F5145] hover:border-[#B8864B] hover:bg-[#E8DCC8]/85'
                    }`}
                  >
                    {dynasty === 'All' ? 'All Eras' : dynasty}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="my-5 border-[#E8DCC8]" />

          {/* Interactive Era Timeline Slider (300 BCE to 1950 CE) */}
          <div className="space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8DCC8] text-[#6B3E26]">
                  <CalendarClock className="h-4 w-4" />
                </div>
                <div>
                  <label
                    htmlFor="era-timeline-slider"
                    className="block text-xs font-bold uppercase tracking-[0.15em] text-[#3F5145]"
                  >
                    Era Timeline Slider (300 BCE — 1950 CE)
                  </label>
                  <p className="text-xs text-[#6B3E26]">
                    {timelineMode === 'cumulative'
                      ? `Monuments established up to ${formatYearLabel(timelineYear)}`
                      : `Spotlight window around ${formatYearLabel(timelineYear)} (±260 yrs)`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-[#E8DCC8] bg-[#E8DCC8]/45 p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setTimelineMode('cumulative')}
                    className={`rounded-md px-2.5 py-1 transition-colors ${
                      timelineMode === 'cumulative'
                        ? 'bg-[#3F5145] text-[#F5EFE5]'
                        : 'text-[#3F5145] hover:bg-[#E8DCC8]'
                    }`}
                  >
                    Up to Year
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimelineMode('era')}
                    className={`rounded-md px-2.5 py-1 transition-colors ${
                      timelineMode === 'era'
                        ? 'bg-[#3F5145] text-[#F5EFE5]'
                        : 'text-[#3F5145] hover:bg-[#E8DCC8]'
                    }`}
                  >
                    Era Window
                  </button>
                </div>

                <span className="rounded-lg border border-[#B8864B]/60 bg-[#6B3E26] px-3 py-1 font-serif text-sm font-bold text-[#F5EFE5]">
                  {formatYearLabel(timelineYear)}
                </span>

                {(selectedDynasty !== 'All' ||
                  timelineYear !== 1950 ||
                  timelineMode !== 'cumulative') && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#B8864B]/60 px-2.5 py-1 text-[11px] font-semibold text-[#6B3E26] hover:bg-[#E8DCC8]/70"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="pt-1">
              <input
                id="era-timeline-slider"
                type="range"
                min={-300}
                max={1950}
                step={10}
                value={timelineYear}
                onChange={(e) => setTimelineYear(Number(e.target.value))}
                aria-label="Filter monuments across Indian historical eras from 300 BCE to 1950 CE"
                className="heritage-slider w-full"
              />
              <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-[#6B3E26]">
                <span>300 BCE</span>
                <span className="hidden sm:inline">400 CE · Gupta</span>
                <span className="hidden md:inline">1000 CE · Chandela</span>
                <span className="hidden sm:inline">1571 CE · Mughal</span>
                <span>1950 CE</span>
              </div>
            </div>

            {/* Clickable Milestone Shortcut Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#6B3E26]">
                Jump to Era:
              </span>
              {sites.map((site) => {
                const isSelected = activeSite.id === site.id;
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => handleMilestoneJump(site)}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                      isSelected
                        ? 'border-[#6B3E26] bg-[#E8DCC8] font-semibold text-[#6B3E26]'
                        : 'border-[#E8DCC8] bg-[#F5EFE5] text-[#3F5145] hover:border-[#B8864B] hover:bg-[#E8DCC8]/55'
                    }`}
                  >
                    {formatYearLabel(site.yearNumeric)} · {site.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Split Explorer: Left Interactive SVG Map | Right Dynamic Preview Card */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Stylized Interactive SVG Map of India */}
          <div className="relative flex flex-col justify-between rounded-3xl border border-[#E8DCC8] bg-[#E8DCC8]/45 p-4 sm:p-6 lg:col-span-6 archival-frame">
            <div className="flex items-center justify-between border-b border-[#B8864B]/30 pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B3E26]">
                  Archival Cartography · Plate I
                </p>
                <p className="font-serif text-base font-semibold text-[#3F5145]">
                  Subcontinental Monument Atlas
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-[#3F5145]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3F5145] ring-2 ring-[#B8864B]" />
                  <span>Active Pin</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6B3E26]" />
                  <span>In Era</span>
                </span>
              </div>
            </div>

            <div className="relative my-3 flex flex-1 items-center justify-center">
              <svg
                viewBox="0 0 530 560"
                role="img"
                aria-label="Interactive Heritage Map of India with clickable monument markers"
                className="h-auto w-full max-w-[490px] drop-shadow-sm"
              >
                <defs>
                  <linearGradient id="indiaLandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E8DCC8" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#B8864B" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#E8DCC8" stopOpacity="0.9" />
                  </linearGradient>
                  <pattern
                    id="archivalGrid"
                    width="48"
                    height="48"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 48 0 L 0 0 0 48"
                      fill="none"
                      stroke="#B8864B"
                      strokeWidth="0.45"
                      strokeOpacity="0.28"
                      strokeDasharray="3 3"
                    />
                  </pattern>
                </defs>

                {/* Cartographic Sea Backdrop */}
                <rect
                  x="6"
                  y="6"
                  width="518"
                  height="548"
                  rx="20"
                  fill="#F5EFE5"
                  stroke="#B8864B"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <rect x="6" y="6" width="518" height="548" rx="20" fill="url(#archivalGrid)" />

                {/* Latitude & Longitude Annotation Ticks */}
                <text x="18" y="142" fill="#6B3E26" fontSize="9" fontWeight="600" opacity="0.72">
                  30°N
                </text>
                <text x="18" y="314" fill="#6B3E26" fontSize="9" fontWeight="600" opacity="0.72">
                  20°N
                </text>
                <text x="18" y="486" fill="#6B3E26" fontSize="9" fontWeight="600" opacity="0.72">
                  10°N
                </text>
                <text x="148" y="544" fill="#6B3E26" fontSize="9" fontWeight="600" opacity="0.72">
                  75°E
                </text>
                <text x="298" y="544" fill="#6B3E26" fontSize="9" fontWeight="600" opacity="0.72">
                  85°E
                </text>

                {/* Stylized India Mainland Silhouette */}
                <path
                  d={INDIA_MAINLAND_PATH}
                  fill="url(#indiaLandGrad)"
                  stroke="#3F5145"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />

                {/* Subtle Historical River Courses */}
                <g fill="none" stroke="#6B3E26" strokeWidth="0.85" strokeOpacity="0.28" strokeLinecap="round">
                  <path d="M 190 144 Q 238 190 296 218 T 356 248" />
                  <path d="M 244 268 Q 186 276 112 288" />
                  <path d="M 134 334 Q 194 342 252 374" />
                  <path d="M 164 446 Q 194 456 218 468" />
                </g>

                {/* Island Archipelagos */}
                <g fill="#E8DCC8" stroke="#3F5145" strokeWidth="0.9">
                  <circle cx="112" cy="468" r="2.2" />
                  <circle cx="116" cy="482" r="1.8" />
                  <circle cx="114" cy="496" r="2.0" />
                  <ellipse cx="386" cy="422" rx="3" ry="9" />
                  <ellipse cx="388" cy="444" rx="2.6" ry="8" />
                  <circle cx="390" cy="466" r="2.5" />
                  <circle cx="394" cy="488" r="2.6" />
                </g>

                {/* Ocean Labels */}
                <text
                  x="58"
                  y="404"
                  fill="#6B3E26"
                  fontSize="10"
                  letterSpacing="2.4"
                  fontWeight="600"
                  opacity="0.65"
                >
                  ARABIAN SEA
                </text>
                <text
                  x="292"
                  y="412"
                  fill="#6B3E26"
                  fontSize="10"
                  letterSpacing="2.4"
                  fontWeight="600"
                  opacity="0.65"
                >
                  BAY OF BENGAL
                </text>

                {/* Archival Compass Rose */}
                <g transform="translate(462, 74)" opacity="0.88">
                  <circle r="24" fill="#F5EFE5" stroke="#B8864B" strokeWidth="1" />
                  <circle r="19" fill="none" stroke="#6B3E26" strokeWidth="0.6" strokeDasharray="2 2" />
                  <path d="M 0 -17 L 3.5 -3.5 L 17 0 L 3.5 3.5 L 0 17 L -3.5 3.5 L -17 0 L -3.5 -3.5 Z" fill="#3F5145" />
                  <circle r="2.2" fill="#B8864B" />
                  <text x="0" y="-27" textAnchor="middle" fill="#6B3E26" fontSize="9" fontWeight="700">
                    N
                  </text>
                </g>

                {/* Connecting Cultural Route Line among matching sites */}
                {filteredSites.length > 1 && (
                  <polyline
                    points={filteredSites.map((s) => `${s.mapPin.x},${s.mapPin.y}`).join(' ')}
                    fill="none"
                    stroke="#6B3E26"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    strokeOpacity="0.35"
                  />
                )}

                {/* Clickable Monument Location Pins */}
                {sites.map((site) => {
                  const inFilter = filteredSites.some((fs) => fs.id === site.id);
                  const isSelected = activeSite.id === site.id && !isFilteredOut;
                  const labelCfg = PIN_LABEL_OFFSETS[site.id] ?? {
                    dx: 10,
                    dy: 4,
                    anchor: 'start',
                  };

                  return (
                    <g
                      key={site.id}
                      transform={`translate(${site.mapPin.x}, ${site.mapPin.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${site.name} (${site.stateName}, ${site.yearRangeDisplay})`}
                      aria-pressed={isSelected}
                      onClick={() => onSelectSite(site.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectSite(site.id);
                        }
                      }}
                      className={`cursor-pointer transition-opacity duration-300 focus:outline-none ${
                        inFilter ? 'opacity-100' : 'opacity-30 hover:opacity-75'
                      }`}
                    >
                      <circle r="18" fill="transparent" />

                      {isSelected && (
                        <>
                          <circle
                            r="12"
                            fill="#B8864B"
                            fillOpacity="0.45"
                            className="pin-pulse"
                          />
                          <circle
                            r="13"
                            fill="none"
                            stroke="#6B3E26"
                            strokeWidth="1.5"
                            strokeDasharray="2.5 2"
                          />
                        </>
                      )}

                      <circle
                        r={isSelected ? 8.5 : 6.5}
                        fill={isSelected ? '#3F5145' : inFilter ? '#6B3E26' : '#E8DCC8'}
                        stroke="#F5EFE5"
                        strokeWidth="2"
                      />
                      <circle
                        r={isSelected ? 2.8 : 2}
                        fill={isSelected ? '#B8864B' : '#F5EFE5'}
                      />

                      <text
                        x={labelCfg.dx}
                        y={labelCfg.dy}
                        textAnchor={labelCfg.anchor}
                        fontSize={isSelected ? '11' : '9.5'}
                        fontWeight={isSelected ? '700' : '600'}
                        fill={isSelected ? '#6B3E26' : '#3F5145'}
                        paintOrder="stroke"
                        stroke="#F5EFE5"
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      >
                        {site.shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex items-center justify-between border-t border-[#B8864B]/30 pt-3 text-[11px] text-[#6B3E26]">
              <span>Click any map pin to inspect its archival preview</span>
              <span className="font-semibold">7 Sites · Pan-Indian Scope</span>
            </div>
          </div>

          {/* Right: Dynamic Monument Preview Card */}
          <div className="flex flex-col lg:col-span-6">
            {isFilteredOut ? (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-[#E8DCC8] bg-[#F5EFE5] p-8 text-center archival-frame">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8DCC8] text-[#6B3E26]">
                  <Compass className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-[#3F5145]">
                  No Monuments in Selected Window
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6B3E26]">
                  No archived sites match both <strong>{selectedDynasty}</strong> and{' '}
                  <strong>{formatYearLabel(timelineYear)}</strong> under the current
                  timeline filter.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3F5145] px-5 py-2.5 text-xs font-semibold text-[#F5EFE5] hover:bg-[#6B3E26]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Filters</span>
                </button>
              </div>
            ) : (
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8DCC8] bg-[#F5EFE5] archival-frame">
                {/* Preview Hero Photograph */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8DCC8]">
                  <ArchivalImage
                    src={activeSite.nowRecord.imageUrl}
                    alt={`${activeSite.name} architectural view`}
                    fallbackLabel={activeSite.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3F5145]/90 via-[#3F5145]/25 to-transparent"
                  />

                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[#B8864B]/70 bg-[#6B3E26]/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F5EFE5] backdrop-blur-md">
                      {activeSite.catalogId}
                    </span>
                    <span className="rounded-full border border-[#E8DCC8]/70 bg-[#3F5145]/90 px-3 py-1 text-[11px] font-semibold text-[#F5EFE5] backdrop-blur-md">
                      {activeSite.unescoStatus}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-[#F5EFE5]">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8DCC8]">
                      {activeSite.eraLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold leading-snug text-[#F5EFE5] sm:text-3xl">
                      {activeSite.name}
                    </h3>
                  </div>
                </div>

                {/* Metadata & Summary Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    <p className="font-serif text-sm italic text-[#6B3E26]">
                      {activeSite.subtitle}
                    </p>

                    {/* Structured Archival Attributes */}
                    <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#E8DCC8] bg-[#E8DCC8]/55 p-3">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B3E26]">
                          Dynasty / Movement
                        </dt>
                        <dd className="mt-1 text-xs font-semibold text-[#3F5145]">
                          {activeSite.dynastyFull}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-[#B8864B]/35 bg-[#B8864B]/15 p-3">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B3E26]">
                          Region & Coordinates
                        </dt>
                        <dd className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#3F5145]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6B3E26]" />
                          <span>{activeSite.region}</span>
                        </dd>
                      </div>

                      <div className="rounded-xl border border-[#E8DCC8] bg-[#F5EFE5] p-3 sm:col-span-2">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6B3E26]">
                          Architectural Style
                        </dt>
                        <dd className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#3F5145]">
                          <Landmark className="h-3.5 w-3.5 shrink-0 text-[#B8864B]" />
                          <span>{activeSite.architecturalStyle}</span>
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-sm leading-relaxed text-[#3F5145]">
                      {activeSite.summary}
                    </p>

                    {/* Architectural Highlights Preview Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeSite.architecturalHighlights.map((hl) => (
                        <span
                          key={hl.title}
                          className="rounded-lg border border-[#B8864B]/40 bg-[#E8DCC8]/50 px-2.5 py-1 text-[11px] font-medium text-[#6B3E26]"
                        >
                          {hl.title}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Primary Action Row */}
                  <div className="mt-6 flex flex-col gap-3 border-t border-[#E8DCC8] pt-5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onEnterArchive(activeSite.id)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#3F5145] px-5 py-3 text-xs font-bold tracking-wide text-[#F5EFE5] shadow-sm transition-all hover:bg-[#6B3E26] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8864B]"
                    >
                      <span>Enter Virtual Archive</span>
                      <ArrowUpRight className="h-4 w-4 text-[#E8DCC8]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onJumpToCompare(activeSite.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B8864B]/60 bg-[#E8DCC8]/55 px-5 py-3 text-xs font-semibold text-[#6B3E26] transition-colors hover:border-[#6B3E26] hover:bg-[#E8DCC8]"
                    >
                      <ChevronsLeftRight className="h-4 w-4 text-[#B8864B]" />
                      <span>Then vs. Now</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
