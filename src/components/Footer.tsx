import { Phone, Mail, Clock } from 'lucide-react';
import { AGENCY_CONTACT, PageRoute } from '../data/careData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenConsultation: (service?: string) => void;
}

export function Footer({ onNavigate, onOpenConsultation }: FooterProps) {
  return (
    <footer className="bg-[#1B2A4A] text-white border-t border-[#C5A059]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white">
              {AGENCY_CONTACT.brandName}
            </h2>
            <p className="text-[#F7E7CE] text-base font-medium">
              {AGENCY_CONTACT.tagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              Dedicated to helping older adults live safely, comfortably, and with dignity in the
              homes they love—supported by caregivers chosen for warmth and reliability.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F7E7CE]">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#F7E7CE] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#F7E7CE] transition-colors cursor-pointer"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'why-choose-us')}
                  className="hover:text-[#F7E7CE] transition-colors cursor-pointer"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Free In-Home Care Assessment')}
                  className="hover:text-[#F7E7CE] transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#F7E7CE]">Speak With Our Care Team</h3>
            <div className="space-y-3 text-sm text-white/85">
              <a
                href={AGENCY_CONTACT.phoneHref}
                className="flex items-center gap-3 hover:text-[#F7E7CE] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                <span className="tabular-nums font-medium">{AGENCY_CONTACT.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenConsultation('Request a Callback')}
                className="flex items-center gap-3 hover:text-[#F7E7CE] transition-colors cursor-pointer text-left"
              >
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                <span>Request a Free Consultation</span>
              </button>
              <div className="flex items-center gap-3 text-white/75">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                <span>{AGENCY_CONTACT.hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {AGENCY_CONTACT.brandName}. All rights reserved.</p>
          <p>Personalized Senior Home Care · Licensed, Bonded & Insured Caregivers</p>
        </div>
      </div>
    </footer>
  );
}
