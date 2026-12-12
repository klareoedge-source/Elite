import { Globe } from 'lucide-react';
import type { Language } from '../data/eliteContent';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
  variant?: 'light' | 'dark';
}

export function LanguageToggle({
  language,
  onChange,
  variant = 'light',
}: LanguageToggleProps) {
  const isDark = variant === 'dark';

  return (
    <div
      role="group"
      aria-label={language === 'fr' ? 'Choisir la langue' : 'Choose language'}
      className={`inline-flex items-center gap-1 p-1 rounded-xl border ${
        isDark
          ? 'bg-[#121212] border-white/15'
          : 'bg-[#FAF8F3] border-neutral-200'
      }`}
    >
      <Globe
        className={`w-3.5 h-3.5 ml-2 mr-1 shrink-0 ${
          isDark ? 'text-[#E0B75C]' : 'text-[#8F691A]'
        }`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => onChange('fr')}
        aria-pressed={language === 'fr'}
        className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
          language === 'fr'
            ? isDark
              ? 'bg-[#D4A647] text-[#0A0A0A]'
              : 'bg-[#0A0A0A] text-[#EBD08A]'
            : isDark
              ? 'text-neutral-300 hover:text-white'
              : 'text-neutral-600 hover:text-[#0A0A0A]'
        }`}
      >
        FR · Français
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
          language === 'en'
            ? isDark
              ? 'bg-[#D4A647] text-[#0A0A0A]'
              : 'bg-[#0A0A0A] text-[#EBD08A]'
            : isDark
              ? 'text-neutral-300 hover:text-white'
              : 'text-neutral-600 hover:text-[#0A0A0A]'
        }`}
      >
        EN · English
      </button>
    </div>
  );
}
