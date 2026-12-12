import { MessageCircle, Phone, MapPin } from 'lucide-react';
import { BRAND, TRANSLATIONS, buildWhatsAppUrl, type Language } from '../data/eliteContent';
import { LanguageToggle } from './LanguageToggle';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function Footer({ language, onChangeLanguage }: FooterProps) {
  const rootT = TRANSLATIONS[language];
  const t = rootT.footer;

  return (
    <footer className="bg-black text-white border-t border-[#C89B3C]/30 pt-12 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Logo & Slogan */}
          <div className="md:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3">
              <img
                src={BRAND.logoPath}
                alt="Logo Élite Clean Service"
                className="w-16 h-16 object-contain bg-black"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-serif text-xl font-semibold text-[#F5E6C4]">{BRAND.name}</p>
                <p className="text-xs text-neutral-400 mt-0.5">{rootT.tagline}</p>
              </div>
            </div>
            <p className="mt-5 font-serif text-lg italic text-[#EBD08A]">
              « {rootT.footerLine} »
            </p>
            <div className="mt-5">
              <LanguageToggle language={language} onChange={onChangeLanguage} variant="dark" />
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-[#E0B75C] mb-3">{t.navTitle}</p>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {rootT.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#EBD08A] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[#E0B75C] mb-3">{t.contactTitle}</p>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href={buildWhatsAppUrl(t.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#EBD08A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E0B75C] shrink-0" aria-hidden="true" />
                  <span>
                    {t.whatsappLabel}{' '}
                    <span className="tabular-nums font-medium">{BRAND.whatsappDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND.phoneNumberRaw}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#EBD08A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E0B75C] shrink-0" aria-hidden="true" />
                  <span>
                    {t.callLabel}{' '}
                    <span className="tabular-nums font-medium">{BRAND.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E0B75C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.address}</span>
              </li>
              <li className="text-xs text-neutral-500 pt-1">
                {t.hoursLabel} {rootT.hoursPlaceholder}
              </li>
              <li className="text-xs text-neutral-500">
                {t.emailLabel} {rootT.emailPlaceholder}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-400">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. {t.copyrightSuffix}
          </p>
          <p className="text-[#E0B75C]">{rootT.footerLine}</p>
        </div>
      </div>
    </footer>
  );
}
