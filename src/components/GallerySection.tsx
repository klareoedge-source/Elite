import { ImageIcon } from 'lucide-react';
import { GALLERY_PLACEHOLDERS, TRANSLATIONS, type Language } from '../data/eliteContent';

interface GallerySectionProps {
  language: Language;
}

export function GallerySection({ language }: GallerySectionProps) {
  const t = TRANSLATIONS[language].gallery;

  return (
    <section
      id="realisations"
      className="scroll-mt-16 bg-[#FAF8F3] py-14 sm:py-20 border-b border-neutral-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#8F691A] mb-2">{t.eyebrow}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0A0A0A] tracking-tight">
              {t.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base font-medium text-neutral-600">
            {t.comingSoon}
          </p>
        </div>

        {/* Emplacements photos prêts à être remplacés dans src/data/eliteContent.ts */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {GALLERY_PLACEHOLDERS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-dashed border-[#C89B3C]/60 overflow-hidden"
            >
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.label[language]}
                  className="w-full aspect-[4/3] object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="aspect-[4/3] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#FAF8F3] to-white">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF3E1] border border-[#C89B3C]/30 flex items-center justify-center mb-3">
                    <ImageIcon className="w-5 h-5 text-[#A67C22]" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-[#141414]">
                    {item.label[language]}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {item.placeholderNote[language]}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
