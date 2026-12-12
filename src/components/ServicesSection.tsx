import { useState } from 'react';
import { Building2, Home, HardHat, SprayCan, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { SERVICES, TRANSLATIONS, type Language, type ServiceId, type ServiceItem } from '../data/eliteContent';

interface ServicesSectionProps {
  language: Language;
  onSelectService: (serviceId: ServiceId) => void;
}

function ServiceIcon({ iconName }: { iconName: ServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#A67C22]';
  switch (iconName) {
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'home':
      return <Home className={iconClass} aria-hidden="true" />;
    case 'hardhat':
      return <HardHat className={iconClass} aria-hidden="true" />;
    case 'spray':
      return <SprayCan className={iconClass} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ language, onSelectService }: ServicesSectionProps) {
  const t = TRANSLATIONS[language].services;
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-[#FAF8F3] py-14 sm:py-20 border-b border-neutral-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#8F691A] mb-2">{t.eyebrow}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0A0A0A] tracking-tight [text-wrap:balance]">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {SERVICES.map((service, idx) => {
            const colSpanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const hasFailed = Boolean(failedImages[service.id]);

            return (
              <div
                key={service.id}
                className={`${colSpanClass} group bg-white rounded-2xl overflow-hidden border border-neutral-200 hover:border-[#C89B3C] transition-colors duration-200 flex flex-col justify-between`}
              >
                <div>
                  {/* 4:3 Service Image with CSS fallback */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF3E1] border-b border-neutral-100">
                    {!hasFailed ? (
                      <img
                        src={service.imageUrl}
                        alt={service.title[language]}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF3E1] to-[#F3E6C3]">
                        <div className="w-12 h-12 rounded-xl bg-white border border-[#C89B3C]/40 flex items-center justify-center mb-2">
                          <ServiceIcon iconName={service.iconName} />
                        </div>
                        <span className="text-xs font-medium text-[#8F691A]">
                          {service.title[language]}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 pb-0">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF3E1] border border-[#C89B3C]/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#F5E8C7] transition-colors duration-200">
                        <ServiceIcon iconName={service.iconName} />
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-[#0A0A0A] leading-snug">
                        {service.title[language]}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {service.shortDescription[language]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 mt-5 pt-4 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#8F691A] hover:text-[#0A0A0A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C] rounded"
                  >
                    <span>{t.cardCta}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
