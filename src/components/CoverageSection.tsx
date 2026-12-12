import { MapPin, Clock, Mail, Navigation } from 'lucide-react';
import { BRAND, TRANSLATIONS, type Language } from '../data/eliteContent';

interface CoverageSectionProps {
  language: Language;
}

export function CoverageSection({ language }: CoverageSectionProps) {
  const rootT = TRANSLATIONS[language];
  const t = rootT.coverage;

  return (
    <section id="contact" className="scroll-mt-16 bg-white py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Zone d'intervention & Coordonnées */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <p className="text-sm font-semibold text-[#8F691A] mb-2">{t.eyebrow}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0A0A0A] tracking-tight [text-wrap:balance]">
              {t.heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              {t.body}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#8F691A]">
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>{t.fastDispatch}</span>
            </p>
          </div>

          <div className="mt-8 space-y-4 border-t border-neutral-200 pt-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#A67C22] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#0A0A0A]">{t.addressLabel}</p>
                <p className="text-base text-neutral-700">{BRAND.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#A67C22] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#0A0A0A]">{t.hoursLabel}</p>
                <p className="text-sm text-neutral-500 italic">{rootT.hoursPlaceholder}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#A67C22] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#0A0A0A]">{t.emailLabel}</p>
                <p className="text-sm text-neutral-500 italic">{rootT.emailPlaceholder}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Emplacement carte simple */}
        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] rounded-2xl bg-[#FAF8F3] border border-dashed border-[#C89B3C]/60 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <svg
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern id="map-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path
                    d="M 36 0 L 0 0 0 36"
                    fill="none"
                    stroke="#C89B3C"
                    strokeWidth="0.7"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#map-grid)" />
            </svg>

            <div className="relative z-10 flex items-center justify-between text-xs font-medium text-[#8F691A]">
              <span>{t.mapPlaceholderTag}</span>
              <span>{rootT.cityCountry}</span>
            </div>

            <div className="relative z-10 my-8 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#0A0A0A] text-[#EBD08A] flex items-center justify-center border border-[#C89B3C]/50">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-3 font-serif text-xl font-semibold text-[#0A0A0A]">
                {BRAND.address}
              </p>
              <p className="mt-1 text-sm text-neutral-600">{t.mapSubtext}</p>
            </div>

            <div className="relative z-10 text-center text-xs text-neutral-500 border-t border-[#C89B3C]/25 pt-3">
              {t.mapFooter}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
