import { MessageCircle } from 'lucide-react';
import { TRANSLATIONS, buildWhatsAppUrl, type Language } from '../data/eliteContent';

interface FloatingWhatsAppProps {
  language: Language;
}

export function FloatingWhatsApp({ language }: FloatingWhatsAppProps) {
  const t = TRANSLATIONS[language].floatingWhatsApp;
  const href = buildWhatsAppUrl(t.msg);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.ariaLabel}
      className="fixed bottom-4 right-4 z-50 h-11 sm:h-12 px-3.5 sm:px-4 rounded-full bg-[#0A0A0A] hover:bg-[#1A1A1A] text-white border border-[#D4A647] shadow-lg flex items-center gap-2 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A647]"
    >
      <MessageCircle className="w-5 h-5 text-[#E0B75C] shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold whitespace-nowrap text-[#F5E6C4]">
        {t.label}
      </span>
    </a>
  );
}
