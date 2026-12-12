import { Check, MessageCircle, ArrowDown } from 'lucide-react';
import { BRAND, TRANSLATIONS, buildWhatsAppUrl, type Language } from '../data/eliteContent';
import { LanguageToggle } from './LanguageToggle';

interface HeroProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function Hero({ language, onChangeLanguage }: HeroProps) {
  const t = TRANSLATIONS[language];
  const quickWhatsAppHref = buildWhatsAppUrl(t.hero.quickWhatsAppMsg);

  return (
    <section
      id="accueil"
      className="bg-white border-b border-neutral-200/80 pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top utility row inside Hero: Language switcher immediately accessible */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 sm:pb-8">
          <p className="text-sm sm:text-base font-medium tracking-wide text-[#8F691A]">
            {t.tagline}
          </p>
          <LanguageToggle language={language} onChange={onChangeLanguage} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Main Editorial Content */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-serif text-[clamp(2.15rem,4.6vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-[#0A0A0A] max-w-2xl [text-wrap:balance]">
                {t.hero.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-neutral-600 max-w-xl">
                {t.hero.subtitle}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#reserver"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#D4A647] hover:bg-[#E2B85B] active:scale-[0.98] text-[#0A0A0A] text-base font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C22]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#0A0A0A] hover:bg-neutral-800 active:scale-[0.98] text-white text-base font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <MessageCircle className="w-4 h-4 text-[#E0B75C]" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Three small badges */}
            <div className="mt-10 pt-6 border-t border-neutral-200 grid grid-cols-3 gap-4 max-w-lg">
              {t.hero.badges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FAF3E1] text-[#8F691A] shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-sm font-semibold text-[#141414] whitespace-nowrap">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Brand Frame (Flyer-Inspired Contrast Showcase) */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl bg-[#050505] text-white p-6 sm:p-8 flex flex-col justify-between border border-[#C89B3C]/30">
              <div className="flex items-center justify-between text-xs text-[#E0B75C] border-b border-white/10 pb-4">
                <span>{t.cityCountry}</span>
                <span>{t.hero.byAppointment}</span>
              </div>

              <div className="my-8 flex flex-col items-center text-center">
                <div className="p-2 rounded-2xl border border-[#C89B3C]/25 bg-black">
                  <img
                    src={BRAND.logoPath}
                    alt="Emblème Élite Clean Service"
                    className="w-44 h-44 sm:w-52 sm:h-52 object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="mt-5 font-serif text-lg text-[#EBD08A] italic">
                  « {t.footerLine} »
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between gap-4 text-sm">
                <div>
                  <p className="text-neutral-400 text-xs">{t.hero.startingRateLabel}</p>
                  <p className="font-semibold text-white tabular-nums">
                    {t.hero.startingRateValue}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-neutral-400 text-xs">{t.hero.areaLabel}</p>
                  <p className="font-medium text-[#EBD08A]">{t.hero.areaValue}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
