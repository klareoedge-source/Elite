import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { PricingSection } from './components/PricingSection';
import { BookingSection } from './components/BookingSection';
import { GallerySection } from './components/GallerySection';
import { CoverageSection } from './components/CoverageSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SERVICES, TRANSLATIONS, type Language, type ServiceId } from './data/eliteContent';

const LANG_STORAGE_KEY = 'elite_clean_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access issues
  }
  return 'fr';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(SERVICES[0].id);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = TRANSLATIONS[language].pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage access issues
    }
  }, [language]);

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    const bookingEl = document.getElementById('reserver');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Header language={language} onChangeLanguage={setLanguage} />
      <main className="flex-1">
        <Hero language={language} onChangeLanguage={setLanguage} />
        <ServicesSection language={language} onSelectService={handleSelectService} />
        <WhyUsSection language={language} />
        <PricingSection language={language} />
        <BookingSection language={language} selectedServiceId={selectedServiceId} />
        <GallerySection language={language} />
        <CoverageSection language={language} />
      </main>
      <Footer language={language} onChangeLanguage={setLanguage} />
      <FloatingWhatsApp language={language} />
    </div>
  );
}
