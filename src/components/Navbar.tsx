import React, { useState } from 'react';
import { Menu, MessageSquareText, X, Landmark } from 'lucide-react';
import logoImg from '../assets/images/logo.jpg';
import type { HeritageSite } from '../types/heritage';

interface NavbarProps {
  activeSite: HeritageSite;
  onOpenAiGuide: () => void;
  onOpenActiveArchive: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSite,
  onOpenAiGuide,
  onOpenActiveArchive,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Gateway', href: '#gateway' },
    { label: 'Heritage Map', href: '#heritage-map' },
    { label: 'Then vs. Now', href: '#then-vs-now' },
    { label: 'Archive Index', href: '#archive-collection' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E8DCC8] bg-[#F5EFE5]/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Emblem */}
        <a
          href="#gateway"
          className="group flex items-center gap-3 rounded-lg pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5145]"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#B8864B]/80 bg-[#F5EFE5] shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
            <img
              src={logoImg}
              alt="SmritiTech — Digital Archiving for Indian Heritage Sites"
              className="h-full w-full scale-[1.06] object-cover"
            />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-[#3F5145] sm:text-2xl">
              SmritiTech
            </span>
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B3E26] sm:block">
              Digital Archiving for Indian Heritage Sites
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#3F5145] transition-colors hover:text-[#6B3E26] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#B8864B] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenActiveArchive}
            title={`Open virtual archive for ${activeSite.name}`}
            className="flex items-center gap-2 rounded-full border border-[#B8864B]/50 bg-[#E8DCC8]/75 px-3.5 py-1.5 text-xs font-semibold text-[#3F5145] transition-all hover:border-[#6B3E26] hover:bg-[#E8DCC8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5145]"
          >
            <Landmark className="h-3.5 w-3.5 text-[#6B3E26]" />
            <span className="max-w-[150px] truncate">{activeSite.shortName}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAiGuide}
            className="inline-flex items-center gap-2 rounded-full bg-[#3F5145] px-4 py-2 text-xs font-semibold tracking-wide text-[#F5EFE5] shadow-sm transition-all hover:bg-[#6B3E26] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8864B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE5]"
          >
            <MessageSquareText className="h-4 w-4 text-[#E8DCC8]" />
            <span>Ask SmritiTech</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenAiGuide}
            aria-label="Open SmritiTech AI Guide"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3F5145] px-3 py-1.5 text-xs font-semibold text-[#F5EFE5]"
          >
            <MessageSquareText className="h-3.5 w-3.5 text-[#E8DCC8]" />
            <span>AI Guide</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="rounded-lg border border-[#E8DCC8] bg-[#F5EFE5] p-2 text-[#3F5145] hover:bg-[#E8DCC8]/60"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E8DCC8] bg-[#F5EFE5] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#3F5145] transition-colors hover:bg-[#E8DCC8]/70 hover:text-[#6B3E26]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenActiveArchive();
              }}
              className="mt-1 flex items-center justify-between rounded-lg border border-[#B8864B]/50 bg-[#E8DCC8]/65 px-3 py-2.5 text-left text-xs font-semibold text-[#3F5145]"
            >
              <span>Active Dossier: {activeSite.shortName}</span>
              <span className="text-[#6B3E26] underline">Enter Archive</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
