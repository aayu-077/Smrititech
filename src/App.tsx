import { useCallback, useMemo, useState } from 'react';
import { Landmark } from 'lucide-react';
import logoImg from './assets/images/logo.jpg';
import { AiHeritageGuide } from './components/AiHeritageGuide';
import { ArchiveCollection } from './components/ArchiveCollection';
import { HeritageMapTimeline } from './components/HeritageMapTimeline';
import { Hero } from './components/Hero';
import { MonumentModal } from './components/MonumentModal';
import { Navbar } from './components/Navbar';
import { ThenVsNowSlider } from './components/ThenVsNowSlider';
import { HERITAGE_SITES, HERO_BACKDROP_URL } from './data/monuments';

export function App() {
  const [activeSiteId, setActiveSiteId] = useState<string>(HERITAGE_SITES[0].id);
  const [modalSiteId, setModalSiteId] = useState<string | null>(null);
  const [aiOpen, setAiOpen] = useState<boolean>(false);

  const activeSite = useMemo(
    () => HERITAGE_SITES.find((s) => s.id === activeSiteId) ?? HERITAGE_SITES[0],
    [activeSiteId]
  );

  const modalSite = useMemo(
    () =>
      modalSiteId
        ? HERITAGE_SITES.find((s) => s.id === modalSiteId) ?? null
        : null,
    [modalSiteId]
  );

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenArchive = useCallback((siteId: string) => {
    setActiveSiteId(siteId);
    setModalSiteId(siteId);
  }, []);

  const handleJumpToCompare = useCallback(
    (siteId: string) => {
      setActiveSiteId(siteId);
      scrollToSection('then-vs-now');
    },
    [scrollToSection]
  );

  const handleAskAiAboutSite = useCallback((siteId: string) => {
    setActiveSiteId(siteId);
    setModalSiteId(null);
    setAiOpen(true);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5EFE5] text-[#3F5145]">
      <Navbar
        activeSite={activeSite}
        onOpenAiGuide={() => setAiOpen((prev) => !prev)}
        onOpenActiveArchive={() => handleOpenArchive(activeSite.id)}
      />

      <main>
        <Hero
          heroImageUrl={HERO_BACKDROP_URL}
          onExploreMap={() => scrollToSection('heritage-map')}
          onCompareThenNow={() => scrollToSection('then-vs-now')}
        />

        <HeritageMapTimeline
          sites={HERITAGE_SITES}
          activeSiteId={activeSite.id}
          onSelectSite={setActiveSiteId}
          onEnterArchive={handleOpenArchive}
          onJumpToCompare={handleJumpToCompare}
        />

        <ThenVsNowSlider
          sites={HERITAGE_SITES}
          activeSiteId={activeSite.id}
          onSelectSite={setActiveSiteId}
          onOpenModal={handleOpenArchive}
        />

        <ArchiveCollection
          sites={HERITAGE_SITES}
          activeSiteId={activeSite.id}
          onOpenModal={handleOpenArchive}
          onAskAi={handleAskAiAboutSite}
        />
      </main>

      {/* Editorial Footer Colophon */}
      <footer className="border-t border-[#B8864B]/45 bg-[#3F5145] py-12 text-[#F5EFE5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#B8864B]/80 bg-[#F5EFE5] shadow-md">
                <img
                  src={logoImg}
                  alt="SmritiTech — Digital Archiving for Indian Heritage Sites"
                  className="h-full w-full scale-[1.06] object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-[#F5EFE5]">
                  SmritiTech
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E8DCC8]">
                  Digital Archiving for Indian Heritage Sites
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#F5EFE5]/88">
              An interactive virtual museum celebrating 2,500+ years of Indian
              architectural memory—pairing public-domain 19th &amp; early 20th-century
              archival survey plates (Lala Deen Dayal, Samuel Bourne, Alexander Caddy,
              Visva-Bharati) with contemporary UNESCO heritage records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#E8DCC8]">
            <a href="#gateway" className="transition-colors hover:text-[#F5EFE5]">
              Gateway
            </a>
            <span aria-hidden="true">·</span>
            <a href="#heritage-map" className="transition-colors hover:text-[#F5EFE5]">
              Heritage Map
            </a>
            <span aria-hidden="true">·</span>
            <a href="#then-vs-now" className="transition-colors hover:text-[#F5EFE5]">
              Then vs. Now
            </a>
            <span aria-hidden="true">·</span>
            <a href="#archive-collection" className="transition-colors hover:text-[#F5EFE5]">
              Archive Index
            </a>
            <button
              type="button"
              onClick={() => setAiOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B8864B]/70 bg-[#6B3E26] px-3.5 py-1.5 font-semibold text-[#F5EFE5] transition-colors hover:bg-[#E8DCC8] hover:text-[#3F5145]"
            >
              <Landmark className="h-3.5 w-3.5 text-[#E8DCC8]" />
              <span>AI Heritage Guide</span>
            </button>
          </div>
        </div>
      </footer>

      <MonumentModal
        site={modalSite}
        onClose={() => setModalSiteId(null)}
        onAskAi={handleAskAiAboutSite}
      />

      <AiHeritageGuide
        isOpen={aiOpen}
        onToggleOpen={setAiOpen}
        activeSite={activeSite}
        allSites={HERITAGE_SITES}
        onSelectSite={setActiveSiteId}
      />
    </div>
  );
}

export default App;
