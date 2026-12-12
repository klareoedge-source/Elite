import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, TRANSLATIONS, type Language } from '../data/eliteContent';
import { LanguageToggle } from './LanguageToggle';

interface HeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function Header({ language, onChangeLanguage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-40 bg-[#050505] text-white border-b border-[#C89B3C]/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#accueil"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A647] rounded"
          aria-label={t.header.backToTopAria}
        >
          <img
            src={BRAND.logoPath}
            alt="Logo Élite Clean Service"
            className="h-10 w-10 md:h-11 md:w-11 object-contain bg-black rounded"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#F5E6C4]">
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          {t.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4A647] hover:text-[#EBD08A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A647]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#reserver"
            className="inline-flex items-center justify-center min-h-[40px] px-4 sm:px-5 py-2 rounded-lg bg-[#D4A647] hover:bg-[#E2B85B] active:scale-[0.98] text-[#0A0A0A] text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD08A]"
          >
            {t.header.reserveCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-neutral-200 hover:text-[#EBD08A] transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A647]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? t.header.closeMenuAria : t.header.openMenuAria}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigation mobile"
          className="md:hidden bg-[#0A0A0A] border-t border-[#C89B3C]/20 px-4 py-3"
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {t.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between min-h-[46px] text-base font-medium text-neutral-100 hover:text-[#EBD08A] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-[#C89B3C]" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-neutral-400">
              {t.header.languageLabel}
            </span>
            <LanguageToggle
              language={language}
              onChange={(lang) => {
                onChangeLanguage(lang);
                setMobileMenuOpen(false);
              }}
              variant="dark"
            />
          </div>
        </nav>
      )}
    </header>
  );
}
