import { ArrowRight, PhoneCall } from 'lucide-react';
import {
  AGENCY_CONTACT,
  CARE_SERVICES,
  HERO_IMAGE,
  PROMISE_IMAGE,
  TRUST_PILLARS,
} from '../data/careData';
import { PillarIcon, ServiceIcon } from '../components/CareIcon';
import { ResilientImage } from '../components/ResilientImage';

interface LandingPageProps {
  onNavigateToServices: () => void;
  onOpenConsultation: (service?: string) => void;
}

export function LandingPage({
  onNavigateToServices,
  onOpenConsultation,
}: LandingPageProps) {
  const previewServices = CARE_SERVICES.filter((s) => s.featuredOnLanding);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-white pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#8C6A2B] mb-4">
                <span>Personalized Senior Home Care</span>
                <span aria-hidden="true">·</span>
                <span>Trusted In-Home Support</span>
              </div>

              <h1 className="font-serif text-[clamp(2.35rem,4.3vw,3.85rem)] font-semibold text-[#1B2A4A] leading-[1.1] tracking-tight max-w-xl">
                Compassionate Care. Right at Home.
              </h1>

              <p className="mt-6 text-lg text-[#1B2A4A]/80 leading-relaxed max-w-xl">
                We help older adults live safely, comfortably, and with quiet dignity in the
                familiar surroundings they love—supported by vetted, warm-hearted caregivers who
                feel like an extension of your family.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Free In-Home Care Assessment')}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#1B2A4A] hover:bg-[#131E36] text-white text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  Free Consultation
                </button>

                <button
                  type="button"
                  onClick={onNavigateToServices}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#F7E7CE] hover:bg-[#EFE0C4] text-[#1B2A4A] border border-[#C5A059]/45 text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-10 pt-6 border-t border-[#1B2A4A]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#1B2A4A]/70">
                <span>Licensed &amp; Bonded Caregivers</span>
                <span aria-hidden="true">·</span>
                <span>Flexible Hourly &amp; Daily Visits</span>
                <span aria-hidden="true">·</span>
                <span>Complimentary Home Assessment</span>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#C5A059]/35 bg-[#FBF4E8] shadow-lg">
                <ResilientImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fallbackTitle="Home Care Services"
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Preview (4-Card Grid) */}
      <section className="bg-[#FBF4E8]/70 border-y border-[#C5A059]/25 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#8C6A2B] mb-2">Our Core Care Services</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B2A4A] tracking-tight">
                Thoughtful Daily Support, Crafted Around Home Life
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#1B2A4A]/75 leading-relaxed">
                From warm companionship to attentive personal assistance, every visit is tailored to
                preserve independence and bring comfort to your family.
              </p>
            </div>

            <button
              type="button"
              onClick={onNavigateToServices}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1B2A4A] hover:bg-[#131E36] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between bg-white rounded-2xl border border-[#C5A059]/30 p-7 shadow-xs hover:shadow-md transition-shadow duration-150"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#F7E7CE]/75 border border-[#C5A059]/35 flex items-center justify-center text-[#1B2A4A]">
                      <ServiceIcon name={service.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold text-[#8C6A2B] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#1B2A4A] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[15px] text-[#1B2A4A]/75 leading-relaxed">
                    {service.previewSummary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1B2A4A]/10">
                  <button
                    type="button"
                    onClick={() => onOpenConsultation(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2A4A] hover:text-[#8C6A2B] transition-colors cursor-pointer"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us (4 Trust Pillars + Family Proof) */}
      <section id="why-choose-us" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#8C6A2B] mb-2">Why Choose Us</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B2A4A] tracking-tight">
              Built on Patience, Integrity, and Human Warmth
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#1B2A4A]/75 leading-relaxed">
              Inviting someone into a loved one’s home requires deep trust. Here is how our team
              earns that confidence every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl bg-white border border-[#1B2A4A]/12 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FBF4E8] border border-[#C5A059]/35 flex items-center justify-center text-[#8C6A2B] mb-5">
                    <PillarIcon name={pillar.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1B2A4A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-[#1B2A4A]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Adjacent Attributable Family Proof */}
          <div className="mt-10 rounded-2xl bg-[#FBF4E8]/60 border border-[#C5A059]/30 p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <blockquote className="max-w-3xl">
              <p className="font-serif text-xl sm:text-2xl text-[#1B2A4A] leading-relaxed italic">
                “Before Home Care Services stepped in, my mother felt anxious managing afternoons
                alone. Within two weeks of starting daily visits, she looked forward to morning tea
                and walks with her caregiver—and our whole family finally slept peacefully.”
              </p>
              <footer className="mt-4 text-sm font-medium text-[#1B2A4A]/75">
                Eleanor &amp; David Martin <span aria-hidden="true">·</span> Family Care Clients,
                14 Months of Care
              </footer>
            </blockquote>

            <button
              type="button"
              onClick={onNavigateToServices}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#1B2A4A]/25 bg-white hover:bg-[#F7E7CE]/50 text-[#1B2A4A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
            >
              <span>See All 7 Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Brand Promise Banner: "We Care Like Family" */}
      <section id="family-promise" className="bg-white pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden bg-[#1B2A4A] text-white border border-[#C5A059]/35 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 min-h-[260px] sm:min-h-[340px]">
              <ResilientImage
                src={PROMISE_IMAGE.src}
                alt={PROMISE_IMAGE.alt}
                fallbackTitle="We Care Like Family"
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#F7E7CE]">Our Brand Promise</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-2 tracking-tight">
                We Care Like Family
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
                Great senior care is never rushed. We listen closely to your loved one’s life story,
                cherished habits, and daily preferences—delivering gentle, consistent support that
                honors their independence and brings reassurance to every family member.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Request a Callback')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F7E7CE] hover:bg-[#EFE0C4] text-[#1B2A4A] text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>Call Today / Request Callback</span>
                </button>

                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-white/25 hover:border-[#F7E7CE]/60 text-white text-base font-medium tabular-nums transition-colors whitespace-nowrap shrink-0"
                >
                  {AGENCY_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
