import { MessageCircle } from 'lucide-react';
import { TRANSLATIONS, buildWhatsAppUrl, type Language } from '../data/eliteContent';

interface PricingSectionProps {
  language: Language;
}

export function PricingSection({ language }: PricingSectionProps) {
  const t = TRANSLATIONS[language].pricing;
  const launchOfferHref = buildWhatsAppUrl(t.offerWhatsAppMsg);

  return (
    <section id="tarifs" className="scroll-mt-16 bg-white py-14 sm:py-20 border-b border-neutral-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-[#8F691A] mb-2">{t.eyebrow}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0A0A0A] tracking-tight [text-wrap:balance]">
            {t.heading}
          </h2>

          <p className="mt-4 text-2xl sm:text-3xl font-serif font-semibold text-[#0A0A0A] tabular-nums">
            {t.fromLabel} <span className="text-[#9A721E]">{t.startingPrice}</span>
          </p>

          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
            {t.body}
          </p>
        </div>

        {/* Offre spéciale lancement / Special Launch Offer */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#C89B3C]/45 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#8F691A]">
              {t.offerBadge}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0A0A0A]">
              {t.offerTitle}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
              {t.offerBody}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={launchOfferHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#D4A647] hover:bg-[#E2B85B] active:scale-[0.98] text-[#0A0A0A] text-sm sm:text-base font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C22]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.offerCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
