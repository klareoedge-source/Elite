import { TRANSLATIONS, type Language } from '../data/eliteContent';

interface WhyUsSectionProps {
  language: Language;
}

export function WhyUsSection({ language }: WhyUsSectionProps) {
  const t = TRANSLATIONS[language].whyUs;

  return (
    <section id="pourquoi-nous" className="scroll-mt-16 bg-[#0A0A0A] text-white py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#E0B75C] mb-2">{t.eyebrow}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight [text-wrap:balance]">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-neutral-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {t.pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-2xl bg-[#121212] border border-white/12 hover:border-[#C89B3C]/60 p-6 sm:p-7 transition-colors duration-200"
            >
              <span className="font-serif text-2xl font-semibold text-[#E0B75C] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
