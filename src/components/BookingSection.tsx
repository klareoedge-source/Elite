import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Phone, Calendar, Clock, MapPin } from 'lucide-react';
import {
  BRAND,
  PLACE_TYPES,
  SERVICES,
  TRANSLATIONS,
  buildWhatsAppUrl,
  type Language,
  type PlaceTypeId,
  type ServiceId,
} from '../data/eliteContent';

interface BookingSectionProps {
  language: Language;
  selectedServiceId: ServiceId;
}

interface BookingFormState {
  name: string;
  phone: string;
  serviceId: ServiceId;
  placeTypeId: PlaceTypeId;
  address: string;
  date: string;
  time: string;
  notes: string;
}

export function BookingSection({ language, selectedServiceId }: BookingSectionProps) {
  const t = TRANSLATIONS[language].booking;

  const [form, setForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    serviceId: selectedServiceId || SERVICES[0].id,
    placeTypeId: PLACE_TYPES[0].id,
    address: '',
    date: '',
    time: '',
    notes: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string>('');
  const hiddenWhatsAppAnchorRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (selectedServiceId) {
      setForm((prev) => ({ ...prev, serviceId: selectedServiceId }));
      setSubmittedUrl(null);
    }
  }, [selectedServiceId]);

  useEffect(() => {
    setErrorMessage('');
  }, [language]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedAddress = form.address.trim();

    if (!trimmedName || !trimmedPhone || !trimmedAddress || !form.date || !form.time) {
      setErrorMessage(t.validationError);
      return;
    }

    const selectedServiceObj =
      SERVICES.find((s) => s.id === form.serviceId) ?? SERVICES[0];
    const selectedPlaceObj =
      PLACE_TYPES.find((p) => p.id === form.placeTypeId) ?? PLACE_TYPES[0];

    const lines = [
      t.waGreeting,
      t.waIntro,
      '',
      `• ${t.waFields.name} : ${trimmedName}`,
      `• ${t.waFields.phone} : ${trimmedPhone}`,
      `• ${t.waFields.service} : ${selectedServiceObj.title[language]}`,
      `• ${t.waFields.placeType} : ${selectedPlaceObj.label[language]}`,
      `• ${t.waFields.address} : ${trimmedAddress}`,
      `• ${t.waFields.date} : ${form.date}`,
      `• ${t.waFields.time} : ${form.time}`,
      form.notes.trim()
        ? `• ${t.waFields.notes} : ${form.notes.trim()}`
        : `• ${t.waFields.notes} : ${t.waFields.noNotes}`,
    ];

    const message = lines.join('\n');
    const url = buildWhatsAppUrl(message);

    setSubmittedSummary(message);
    setSubmittedUrl(url);

    requestAnimationFrame(() => {
      hiddenWhatsAppAnchorRef.current?.click();
    });
  };

  return (
    <section
      id="reserver"
      className="scroll-mt-16 bg-white py-14 sm:py-20 border-b border-neutral-200/80"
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

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Booking Form */}
          <div className="lg:col-span-7 bg-[#FAF8F3] rounded-2xl border border-neutral-200 p-5 sm:p-8">
            <a
              ref={hiddenWhatsAppAnchorRef}
              href={submittedUrl ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden"
              aria-hidden="true"
              tabIndex={-1}
            >
              WhatsApp
            </a>

            {submittedUrl ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white rounded-xl border border-[#C89B3C]/50 p-6 sm:p-7"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#8F691A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#0A0A0A]">
                      {t.confirmTitle}
                    </h3>
                    <p className="mt-2 text-base text-neutral-600 leading-relaxed">
                      {t.confirmBodyPrefix}{' '}
                      <span className="font-semibold text-[#0A0A0A]">{form.name}</span>.{' '}
                      {t.confirmBodySuffix}
                    </p>
                  </div>
                </div>

                <pre className="mt-5 p-4 rounded-xl bg-[#FAF8F3] border border-neutral-200 text-xs sm:text-sm text-neutral-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {submittedSummary}
                </pre>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#D4A647] hover:bg-[#E2B85B] text-[#0A0A0A] text-base font-semibold whitespace-nowrap transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>{t.sendWhatsAppBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-xl bg-white border border-neutral-300 hover:border-[#0A0A0A] text-neutral-800 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
                  >
                    {t.editBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-[#141414] mb-1.5"
                    >
                      {t.nameLabel} <span className="text-[#8F691A]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder={t.namePlaceholder}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-white border border-neutral-300 focus:border-[#C89B3C] focus:outline-2 focus:outline-[#C89B3C]/30 text-base text-[#0A0A0A] placeholder:text-neutral-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-[#141414] mb-1.5"
                    >
                      {t.phoneLabel} <span className="text-[#8F691A]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder={t.phonePlaceholder}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-white border border-neutral-300 focus:border-[#C89B3C] focus:outline-2 focus:outline-[#C89B3C]/30 text-base text-[#0A0A0A] placeholder:text-neutral-400 tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-semibold text-[#141414] mb-1.5"
                  >
                    {t.serviceLabel} <span className="text-[#8F691A]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={form.serviceId}
                    onChange={(e) =>
                      setForm({ ...form, serviceId: e.target.value as ServiceId })
                    }
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-white border border-neutral-300 focus:border-[#C89B3C] focus:outline-2 focus:outline-[#C89B3C]/30 text-base text-[#0A0A0A]"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title[language]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#141414] mb-2">
                    {t.placeTypeLabel} <span className="text-[#8F691A]">*</span>
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {PLACE_TYPES.map((place) => {
                      const active = form.placeTypeId === place.id;
                      return (
                        <button
                          key={place.id}
                          type="button"
                          onClick={() => setForm({ ...form, placeTypeId: place.id })}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0A0A0A] text-[#EBD08A] border-[#0A0A0A]'
                              : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#C89B3C]'
                          }`}
                        >
                          {place.label[language]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-sm font-semibold text-[#141414] mb-1.5"
                  >
                    {t.addressLabel} <span className="text-[#8F691A]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin
                      className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-address"
                      name="address"
                      type="text"
                      required
                      placeholder={t.addressPlaceholder}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl bg-white border border-neutral-300 focus:border-[#C89B3C] focus:outline-2 focus:outline-[#C89B3C]/30 text-base text-[#0A0A0A] placeholder:text-neutral-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-semibold text-[#141414] mb-1.5"
                    >
                      {t.dateLabel} <span className="text-[#8F691A]">*</span>
                    </label>
                    <div className="relative">
                      <Calendar
                        className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl bg-white border border-neutral-300 focus:border-[#C89B3C] focus:outline-2 focus:outline-[#C89B3C]/30 text-base text-[#0A0A0A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-sm font-semibold text-[#141414] mb-1.5"
                    >
                      {t.timeLabel} <span className="text-[#8F691A]">*</span>
                    </label>
                    <div className="relative">
                      <Clock
                        className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-time"
                        name="time"
                        type="time"
                        required
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl bg-white border border-neutral-300 focus:border-[#C89B3C] focus:outline-2 focus:outline-[#C89B3C]/30 text-base text-[#0A0A0A]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-[#141414] mb-1.5"
                  >
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    placeholder={t.notesPlaceholder}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-300 focus:border-[#C89B3C] focus:outline-2 focus:outline-[#C89B3C]/30 text-base text-[#0A0A0A] placeholder:text-neutral-400 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-[#D4A647] hover:bg-[#E2B85B] active:scale-[0.99] text-[#0A0A0A] text-base font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C22]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>{t.submitBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact & Call Now Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#0A0A0A] text-white p-6 sm:p-8 border border-[#C89B3C]/30">
              <p className="text-sm font-semibold text-[#E0B75C]">{t.directEyebrow}</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                {t.directHeading}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                {t.directBody}
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`tel:${BRAND.phoneNumberRaw}`}
                  className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#D4A647] hover:bg-[#E2B85B] active:scale-[0.98] text-[#0A0A0A] text-base font-semibold flex items-center justify-center gap-2.5 transition-all duration-200"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>{t.callNowBtn}</span>
                  <span className="tabular-nums font-bold">· {BRAND.phoneDisplay}</span>
                </a>

                <a
                  href={buildWhatsAppUrl(t.directWhatsAppMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm sm:text-base font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E0B75C]" aria-hidden="true" />
                  <span>{t.whatsappBtnLabel}</span>
                  <span className="tabular-nums">{BRAND.whatsappDisplay}</span>
                </a>
              </div>

              <div className="mt-7 pt-6 border-t border-white/10 space-y-3 text-sm text-neutral-300">
                <p className="font-semibold text-white">{t.stepsHeading}</p>
                <ol className="space-y-2 text-neutral-300">
                  {t.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="text-[#E0B75C] font-semibold tabular-nums">
                        {index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
