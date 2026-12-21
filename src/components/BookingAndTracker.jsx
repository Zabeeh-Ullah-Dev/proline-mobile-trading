import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Search, AlertCircle, Loader2 } from 'lucide-react';
import { BOOKING_STAGES, BRAND_LABELS, getStageIndex } from '../lib/repairLogic';
import QrTicketCard from './QrTicketCard.jsx';
import { Reveal } from './MotionPrimitives.jsx';

export default function BookingAndTracker({
  locale,
  t,
  services,
  selectedServiceId,
  selectedBrand,
  selectedUrgency,
  deviceModel,
  onSelectService,
  onSelectBrand,
  onSelectUrgency,
  onDeviceModelChange,
}) {
  const isAr = locale === 'ar';
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [createdBooking, setCreatedBooking] = useState(null);

  const [trackCode, setTrackCode] = useState('PL-2050');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState('');
  const [trackedBooking, setTrackedBooking] = useState(null);

  const handleLookup = async (codeOverride) => {
    const code = (codeOverride ?? trackCode).trim().toUpperCase();
    setTrackingError('');
    setTrackedBooking(null);
    if (!code) {
      setTrackingError('Enter your booking code (for example, PL-2050).');
      return;
    }
    setTrackCode(code);
    setTrackingLoading(true);
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(code)}`);
      const data = await res.json();
      if (!res.ok || !data.booking) {
        setTrackingError(data.error || `No ticket found for ${code}.`);
        return;
      }
      setTrackedBooking(data.booking);
    } catch {
      setTrackingError('Unable to reach the tracking server right now.');
    } finally {
      setTrackingLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ticketParam = params.get('ticket');
    if (ticketParam && /^PL-\d{4}$/i.test(ticketParam.trim())) {
      void handleLookup(ticketParam.trim().toUpperCase());
    }
  }, []);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          deviceModel,
          brand: selectedBrand,
          serviceId: selectedServiceId,
          urgency: selectedUrgency,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.booking) {
        setBookingError(data.error || 'Please check your booking details.');
        return;
      }
      setCreatedBooking(data.booking);
      setTrackCode(data.booking.code);
      setCustomerName('');
      setPhone('');
      setNotes('');
    } catch {
      setBookingError('Network error while saving your booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const currentStageIndex = trackedBooking ? getStageIndex(trackedBooking.status) : -1;

  return (
    <section
      id="book"
      className="scroll-mt-16 border-t border-[#e2e4e0] bg-[#f1f2f0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal className="mb-14">
          <p className="mb-3 text-[13px] text-[#5a605c]">
            {isAr ? 'الحجز والتتبع' : 'Booking and tracking'}
          </p>
          <h2 className="font-display max-w-[20ch] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
            {isAr
              ? 'احجز تذكرة فحص أو تتبّع جهازك.'
              : 'Book a check-in or track your device.'}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Booking sheet */}
          <Reveal delay={0.05} className="lg:col-span-6 rounded-[2px] border border-[#d5d9d3] bg-white p-7 md:p-9">
            <h3 className="font-display text-[24px] leading-[1.2] text-[#111312]">
              {isAr ? 'إنشاء تذكرة حجز' : 'Book a repair ticket'}
            </h3>
            <p className="mt-2 text-[14px] text-[#5a605c]">
              {isAr
                ? 'احصل على رمز PL-XXXX وبطاقة QR لمتابعة حالة الجهاز.'
                : 'Receive a PL-XXXX ticket code and printable QR status pass.'}
            </p>

            <AnimatePresence mode="wait">
              {createdBooking ? (
                <motion.div
                  key="ticket-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  <QrTicketCard
                    booking={createdBooking}
                    locale={locale}
                    t={t}
                    onTrackLive={(code) => void handleLookup(code)}
                    onBookAnother={() => setCreatedBooking(null)}
                  />
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleBookingSubmit}
                  className="mt-7 space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="block text-[12px] text-[#5a605c] mb-1.5">
                        {t.booking.nameLabel}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={isAr ? 'الاسم الكامل' : 'Your full name'}
                        maxLength={80}
                        className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] placeholder:text-[#868c88] focus:border-[#1b4332] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="block text-[12px] text-[#5a605c] mb-1.5">
                        {t.booking.phoneLabel}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 50 123 4567"
                        maxLength={24}
                        className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] placeholder:text-[#868c88] focus:border-[#1b4332] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-brand" className="block text-[12px] text-[#5a605c] mb-1.5">
                        {t.booking.brandLabel}
                      </label>
                      <select
                        id="booking-brand"
                        value={selectedBrand}
                        onChange={(e) => onSelectBrand(e.target.value)}
                        className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                      >
                        {Object.keys(BRAND_LABELS).map((b) => (
                          <option key={b} value={b}>
                            {BRAND_LABELS[b]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-model" className="block text-[12px] text-[#5a605c] mb-1.5">
                        {t.booking.modelLabel}
                      </label>
                      <input
                        id="booking-model"
                        type="text"
                        required
                        value={deviceModel}
                        onChange={(e) => onDeviceModelChange(e.target.value)}
                        placeholder="iPhone 15 Pro"
                        maxLength={80}
                        className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] placeholder:text-[#868c88] focus:border-[#1b4332] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-service" className="block text-[12px] text-[#5a605c] mb-1.5">
                        {t.booking.serviceLabel}
                      </label>
                      <select
                        id="booking-service"
                        value={selectedServiceId}
                        onChange={(e) => onSelectService(e.target.value)}
                        className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-urgency" className="block text-[12px] text-[#5a605c] mb-1.5">
                        {isAr ? 'الأولوية' : 'Preference'}
                      </label>
                      <select
                        id="booking-urgency"
                        value={selectedUrgency}
                        onChange={(e) => onSelectUrgency(e.target.value)}
                        className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                      >
                        <option value="standard">{isAr ? 'عادي' : 'Standard'}</option>
                        <option value="express">{isAr ? 'أولوية' : 'Priority'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-[12px] text-[#5a605c] mb-1.5">
                      {t.booking.notesLabel}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.notesPlaceholder}
                      maxLength={280}
                      className="w-full resize-none rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] placeholder:text-[#868c88] focus:border-[#1b4332] focus:outline-none"
                    />
                  </div>

                  {bookingError && (
                    <p role="alert" className="flex items-center gap-2 text-[12px] font-medium text-[#991b1b]">
                      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                      {bookingError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#1b4332] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#133124] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? t.booking.submittingBtn : t.booking.submitBtn}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          {/* Tracker sheet */}
          <Reveal delay={0.12} className="lg:col-span-6 rounded-[2px] border border-[#d5d9d3] bg-white p-7 md:p-9">
            <h3 className="font-display text-[24px] leading-[1.2] text-[#111312]">
              {t.booking.trackerTitle}
            </h3>
            <p className="mt-2 text-[14px] text-[#5a605c]">
              {t.booking.trackerSub}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleLookup();
              }}
              className="mt-7 flex gap-2.5"
            >
              <label htmlFor="tracker-code" className="sr-only">
                Booking code
              </label>
              <input
                id="tracker-code"
                type="text"
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value.toUpperCase())}
                placeholder="PL-2050"
                maxLength={10}
                className="min-w-0 flex-1 rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-4 py-2.5 font-mono text-[14px] text-[#111312] placeholder:text-[#868c88] focus:border-[#1b4332] focus:outline-none"
              />
              <button
                type="submit"
                disabled={trackingLoading}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] bg-[#111312] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#1b4332] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                {trackingLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" strokeWidth={1.5} />
                )}
                {t.booking.lookupBtn}
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#5a605c]">
              <span>{isAr ? 'أمثلة تجريبية:' : 'Demo tickets:'}</span>
              {['PL-2050', 'PL-4190'].map((code, idx) => (
                <span key={code} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <button
                    type="button"
                    onClick={() => void handleLookup(code)}
                    className="font-mono text-[#111312] hover:text-[#1b4332] underline underline-offset-2 cursor-pointer"
                  >
                    {code}
                  </button>
                </span>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {trackingError && (
                <motion.p
                  key="track-err"
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 flex items-center gap-2 text-[13px] font-medium text-[#991b1b]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  {trackingError}
                </motion.p>
              )}

              {trackedBooking && (
                <motion.div
                  key={trackedBooking.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-7 border-t border-[#e2e4e0] pt-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-mono text-[13px] font-medium text-[#1b4332] tabular-nums">
                        {trackedBooking.code}
                      </p>
                      <h4 className="font-display text-[22px] text-[#111312]">
                        {trackedBooking.deviceModel}
                      </h4>
                    </div>
                    <p className="text-[12px] text-[#5a605c]">
                      {trackedBooking.serviceTitle} ·{' '}
                      <span className="font-mono tabular-nums">
                        {trackedBooking.phoneMasked}
                      </span>
                    </p>
                  </div>

                  {trackedBooking.technicianNote && (
                    <div className="mt-4 rounded-[2px] border border-[#e2e4e0] bg-[#fafafa] px-4 py-3 text-[13px]">
                      <p className="font-medium text-[#111312]">
                        {t.booking.techNoteLabel}
                      </p>
                      <p className="mt-0.5 text-[#5a605c]">
                        {trackedBooking.technicianNote}
                      </p>
                    </div>
                  )}

                  <ol className="mt-6 space-y-4">
                    {BOOKING_STAGES.map((stage, idx) => {
                      const done = idx < currentStageIndex;
                      const current = idx === currentStageIndex;
                      return (
                        <li key={stage.key} className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border font-mono text-[11px] ${
                              done
                                ? 'border-[#111312] bg-[#111312] text-white'
                                : current
                                  ? 'border-[#1b4332] bg-[#1b4332] text-white'
                                  : 'border-[#c8cdc7] text-[#5a605c]'
                            }`}
                          >
                            {done ? <Check className="h-3 w-3" strokeWidth={2} /> : idx + 1}
                          </span>
                          <div>
                            <p
                              className={`text-[14px] ${
                                done || current ? 'font-medium text-[#111312]' : 'text-[#5a605c]'
                              }`}
                            >
                              {stage.label}
                              {current && (
                                <span className="ms-2 text-[12px] font-normal text-[#1b4332]">
                                  · {t.booking.currentStage}
                                </span>
                              )}
                            </p>
                            <p className="text-[12px] text-[#5a605c]">{stage.detail}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </motion.div>
              )}

              {!trackingError && !trackedBooking && (
                <motion.div
                  key="track-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 border-t border-[#e2e4e0] pt-6 text-[14px] leading-[1.6] text-[#5a605c]"
                >
                  {isAr
                    ? 'أدخل رمز التذكرة أعلاه أو جرّب إحدى التذاكر التجريبية لمتابعة الحالة.'
                    : 'Enter your PL-XXXX code above or select a demo ticket to inspect the live repair timeline.'}
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
