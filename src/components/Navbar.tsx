import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AGENCY_CONTACT, PageRoute } from '../data/careData';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenConsultation: (service?: string) => void;
}

export function Navbar({ activePage, onNavigate, onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#1B2A4A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1B2A4A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] rounded-sm"
        >
          {AGENCY_CONTACT.brandName}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[15px] font-medium text-[#1B2A4A]/80"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] ${
              activePage === 'home'
                ? 'text-[#1B2A4A] font-semibold'
                : 'hover:text-[#1B2A4A]'
            }`}
          >
            Home
            {activePage === 'home' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#C5A059] rounded-full"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('services')}
            className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] ${
              activePage === 'services'
                ? 'text-[#1B2A4A] font-semibold'
                : 'hover:text-[#1B2A4A]'
            }`}
          >
            Our Services
            {activePage === 'services' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#C5A059] rounded-full"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('home', 'why-choose-us')}
            className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#1B2A4A] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
          >
            Why Choose Us
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('home', 'family-promise')}
            className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#1B2A4A] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
          >
            Our Promise
          </button>
        </nav>

        {/* Zone 3: Single primary action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenConsultation('Free In-Home Care Assessment')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1B2A4A] hover:bg-[#131E36] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1B2A4A] hover:bg-[#FBF4E8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#1B2A4A]/10 px-4 py-4 space-y-2 shadow-lg">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
              activePage === 'home'
                ? 'bg-[#FBF4E8] text-[#1B2A4A] font-semibold'
                : 'text-[#1B2A4A]/80 hover:bg-[#FBF4E8]/60'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('services')}
            className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
              activePage === 'services'
                ? 'bg-[#FBF4E8] text-[#1B2A4A] font-semibold'
                : 'text-[#1B2A4A]/80 hover:bg-[#FBF4E8]/60'
            }`}
          >
            Our Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'why-choose-us')}
            className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#1B2A4A]/80 hover:bg-[#FBF4E8]/60 transition-colors"
          >
            Why Choose Us
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'family-promise')}
            className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#1B2A4A]/80 hover:bg-[#FBF4E8]/60 transition-colors"
          >
            Our Promise
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation('Free In-Home Care Assessment');
              }}
              className="w-full py-3 px-5 rounded-lg bg-[#1B2A4A] text-white text-base font-semibold hover:bg-[#131E36] transition-colors"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
