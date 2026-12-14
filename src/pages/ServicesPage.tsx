import { ArrowLeft, Check, PhoneCall } from 'lucide-react';
import { AGENCY_CONTACT, CARE_SERVICES } from '../data/careData';
import { ServiceIcon } from '../components/CareIcon';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenConsultation: (service?: string) => void;
}

export function ServicesPage({
  onNavigateHome,
  onOpenConsultation,
}: ServicesPageProps) {
  const firstSixServices = CARE_SERVICES.slice(0, 6);
  const seventhService = CARE_SERVICES[6];
  const featuredPhotos = CARE_SERVICES.filter((service) => Boolean(service.image));

  return (
    <div>
      {/* Header introducing personalized senior care plans */}
      <section className="bg-gradient-to-b from-[#FBF4E8] to-white border-b border-[#C5A059]/25 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B2A4A]/75 hover:text-[#1B2A4A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-[#8C6A2B] mb-2">
                Our Services <span aria-hidden="true">·</span> Tailored Senior Care Plans
              </p>
              <h1 className="font-serif text-[clamp(2.25rem,3.8vw,3.35rem)] font-semibold text-[#1B2A4A] leading-[1.12] tracking-tight">
                Personalized Care Plans Designed Around Every Routine
              </h1>
              <p className="mt-4 text-lg text-[#1B2A4A]/80 leading-relaxed max-w-2xl">
                Every older adult deserves attentive support matched to their pace, preferences, and
                health goals. Combine any of our seven core home care services into a flexible
                schedule built exclusively for your loved one.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenConsultation('Free In-Home Care Assessment')}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#1B2A4A] hover:bg-[#131E36] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                Schedule Free Assessment
              </button>
            </div>
          </div>

          {/* Warm lifestyle imagery pair showcasing everyday moments */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredPhotos.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden border border-[#C5A059]/30 bg-white shadow-xs"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={item.image!}
                    alt={item.imageAlt || item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-6 py-4 bg-white border-t border-[#1B2A4A]/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-[#8C6A2B] tabular-nums">
                      {item.number}. Featured Service
                    </span>
                    <p className="font-serif text-lg font-semibold text-[#1B2A4A]">{item.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation(item.title)}
                    className="px-4 py-2 rounded-lg bg-[#F7E7CE] hover:bg-[#EFE0C4] text-[#1B2A4A] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All 7 Core Services */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B2A4A]">
              All Seven Core Home Care Services
            </h2>
            <p className="mt-2 text-base text-[#1B2A4A]/75">
              Select any service below to open a pre-filled consultation request with our care team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {firstSixServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl bg-white border border-[#C5A059]/35 p-7 sm:p-8 shadow-xs hover:shadow-md transition-shadow duration-150"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#F7E7CE]/80 border border-[#C5A059]/35 flex items-center justify-center text-[#1B2A4A]">
                      <ServiceIcon name={service.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold text-[#8C6A2B] tabular-nums">
                      Service {service.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#1B2A4A] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-base text-[#1B2A4A]/80 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#1B2A4A]/10 pt-5">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[15px] text-[#1B2A4A]/85"
                      >
                        <Check
                          className="w-4 h-4 text-[#8C6A2B] mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#1B2A4A]/10 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#1B2A4A]/65">
                    Available hourly or daily
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation(service.title)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1B2A4A] hover:bg-[#131E36] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                  >
                    Inquire Now
                  </button>
                </div>
              </article>
            ))}

            {/* 7th Service: Full-width spotlight card for balanced grid */}
            {seventhService && (
              <article className="md:col-span-2 rounded-2xl bg-[#FBF4E8]/80 border border-[#C5A059]/40 p-7 sm:p-9 lg:p-10 shadow-xs">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white border border-[#C5A059]/40 flex items-center justify-center text-[#1B2A4A]">
                        <ServiceIcon name={seventhService.iconName} className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-semibold text-[#8C6A2B] tabular-nums">
                        Service {seventhService.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B2A4A] leading-snug">
                      {seventhService.title}
                    </h3>

                    <p className="mt-3 text-base text-[#1B2A4A]/80 leading-relaxed">
                      {seventhService.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-xl border border-[#C5A059]/30 p-6 space-y-5">
                    <ul className="space-y-2.5">
                      {seventhService.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-[15px] text-[#1B2A4A]/85"
                        >
                          <Check
                            className="w-4 h-4 text-[#8C6A2B] mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onOpenConsultation(seventhService.title)}
                      className="w-full py-3 px-6 rounded-lg bg-[#1B2A4A] hover:bg-[#131E36] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Consultation Callout */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#1B2A4A] text-white p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Not Sure Which Combination Fits Best?
              </h2>
              <p className="mt-2.5 text-base text-white/80 leading-relaxed">
                Speak directly with a care coordinator for a complimentary, no-obligation home
                consultation tailored to your loved one’s daily needs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onOpenConsultation('Free In-Home Care Assessment')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F7E7CE] hover:bg-[#EFE0C4] text-[#1B2A4A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Book Consultation</span>
              </button>
              <a
                href={AGENCY_CONTACT.phoneHref}
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-white/25 hover:border-[#F7E7CE]/60 text-white text-sm font-medium tabular-nums transition-colors whitespace-nowrap shrink-0"
              >
                {AGENCY_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
