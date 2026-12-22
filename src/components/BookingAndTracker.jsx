import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Search, AlertCircle, Loader2, QrCode, ShieldCheck } from 'lucide-react';
import { BOOKING_STAGES, BRAND_LABELS, getStageIndex } from '../lib/repairLogic';
import QrTicketCard from './QrTicketCard.jsx';
import { PRECISION_EASE, Reveal } from './MotionPrimitives.jsx';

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

  const [trackCode, setTrackCode] = useState('');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState('');
  const [trackedBooking, setTrackedBooking] = useState(null);

  const handleLookup = async (codeOverride) => {
    const code = (codeOverride ?? trackCode).trim().toUpperCase();
    setTrackingError('');
    setTrackedBooking(null);
    if (!code) {
      setTrackingError(
        isAr ? 'أدخل رمز التذكرة الخاص بك (مثال: PL-XXXX).' : 'Enter your booking code (for example, PL-XXXX).'
      );
      return;
    }
    setTrackCode(code);
    setTrackingLoading(true);
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(code)}`);
      const data = await res.json();
      if (!res.ok || !data.booking) {
        setTrackingError(
          data.error ||
            (isAr ? `لم يتم العثور على تذكرة بالرمز ${code}.` : `No ticket found for ${code}.`)
        );
        return;
      }
      setTrackedBooking(data.booking);
    } catch {
      setTrackingError(
        isAr ? 'تعذر الاتصال بخادم التتبع حالياً.' : 'Unable to reach the tracking server right now.'
      );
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
        setBookingError(
          data.error || (isAr ? 'يرجى التحقق من بيانات الحجز.' : 'Please check your booking details.')
        );
        return;
      }
      setCreatedBooking(data.booking);
      setTrackCode(data.booking.code);
      setCustomerName('');
      setPhone('');
      setNotes('');
    } catch {
      setBookingError(
        isAr
          ? 'حدث خطأ في الشبكة أثناء حفظ الحجز. يرجى المحاولة مرة أخرى.'
          : 'Network error while saving your booking. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const currentStageIndex = trackedBooking ? getStageIndex(trackedBooking.status) : -1;

  return (
    <section
      id="book"
      className="scroll-mt-16 border-t border-[#141916]/8 bg-[#efeae0] py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal className="mb-10">
          <p className="mb-2 text-[13px] font-medium text-[#163a2c]">
            {isAr ? 'الحجز والتتبع المباشر' : 'Booking and tracking'}
          </p>
          <h2 className="font-display max-w-[20ch] text-[clamp(1.95rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.02em] text-[#141916]">
            {isAr
              ? 'احجز تذكرة فحص أو تتبّع جهازك'
              : 'Book a check-in pass or track your repair'}
          </h2>
        </Reveal>

        {/* Visually distinct split: Light Booking Card vs Dark Obsidian Tracking Console */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Ivory/White Booking Form + Sample Digital Pass Preview */}
          <Reveal
            delay={0.04}
            className="lg:col-span-7 rounded-2xl border border-[#141916]/10 bg-white p-6 md:p-8 shadow-[0_1px_3px_rgba(13,21,18,0.05)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#141916]/8 pb-4">
              <div>
                <h3 className="font-display text-[23px] leading-[1.2] text-[#141916]">
                  {t.booking.formTitle}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#4c554f]">
                  {isAr
                    ? 'يسجّل طلبك ويصدر بطاقة QR فورية لتأكيد الموعد عبر واتساب.'
                    : 'Logs your device request and issues a QR pass to confirm on WhatsApp.'}
                </p>
              </div>
              <ShieldCheck className="h-5 w-5 text-[#163a2c] shrink-0 mt-1" strokeWidth={1.5} />
            </div>

            <AnimatePresence mode="wait">
              {createdBooking ? (
                <motion.div
                  key="ticket-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: PRECISION_EASE }}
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
                  className="mt-6 space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="block text-[12.5px] font-medium text-[#4c554f] mb-1.5">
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
                        className="w-full rounded-lg border border-[#141916]/15 bg-[#f7f5ef] px-3.5 py-2.5 text-[14px] text-[#141916] placeholder:text-[#67706a] focus:border-[#163a2c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#163a2c]/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="block text-[12.5px] font-medium text-[#4c554f] mb-1.5">
                        {t.booking.phoneLabel}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 50 123 4567"
                        maxLength={24}
                        className="w-full rounded-lg border border-[#141916]/15 bg-[#f7f5ef] px-3.5 py-2.5 text-[14px] text-[#141916] placeholder:text-[#67706a] focus:border-[#163a2c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#163a2c]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-brand" className="block text-[12.5px] font-medium text-[#4c554f] mb-1.5">
                        {t.booking.brandLabel}
                      </label>
                      <select
                        id="booking-brand"
                        value={selectedBrand}
                        onChange={(e) => onSelectBrand(e.target.value)}
                        className="w-full rounded-lg border border-[#141916]/15 bg-[#f7f5ef] px-3.5 py-2.5 text-[14px] text-[#141916] focus:border-[#163a2c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#163a2c]/15"
                      >
                        {Object.keys(BRAND_LABELS).map((b) => (
                          <option key={b} value={b}>
                            {BRAND_LABELS[b]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-model" className="block text-[12.5px] font-medium text-[#4c554f] mb-1.5">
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
                        className="w-full rounded-lg border border-[#141916]/15 bg-[#f7f5ef] px-3.5 py-2.5 text-[14px] text-[#141916] placeholder:text-[#67706a] focus:border-[#163a2c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#163a2c]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-service" className="block text-[12.5px] font-medium text-[#4c554f] mb-1.5">
                        {t.booking.serviceLabel}
                      </label>
                      <select
                        id="booking-service"
                        value={selectedServiceId}
                        onChange={(e) => onSelectService(e.target.value)}
                        className="w-full rounded-lg border border-[#141916]/15 bg-[#f7f5ef] px-3.5 py-2.5 text-[14px] text-[#141916] focus:border-[#163a2c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#163a2c]/15"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-urgency" className="block text-[12.5px] font-medium text-[#4c554f] mb-1.5">
                        {t.booking.speedLabel}
                      </label>
                      <select
                        id="booking-urgency"
                        value={selectedUrgency}
                        onChange={(e) => onSelectUrgency(e.target.value)}
                        className="w-full rounded-lg border border-[#141916]/15 bg-[#f7f5ef] px-3.5 py-2.5 text-[14px] text-[#141916] focus:border-[#163a2c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#163a2c]/15"
                      >
                        <option value="standard">{isAr ? 'عادي' : 'Standard'}</option>
                        <option value="express">{isAr ? 'أولوية' : 'Priority'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-[12.5px] font-medium text-[#4c554f] mb-1.5">
                      {t.booking.notesLabel}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.notesPlaceholder}
                      maxLength={280}
                      className="w-full resize-none rounded-lg border border-[#141916]/15 bg-[#f7f5ef] px-3.5 py-2.5 text-[14px] text-[#141916] placeholder:text-[#67706a] focus:border-[#163a2c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#163a2c]/15"
                    />
                  </div>

                  {/* Preview of what the generated digital pass looks like */}
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-[#163a2c]/25 bg-[#f7f5ef] px-4 py-3">
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-[#163a2c]">
                        {isAr ? 'معاينة البطاقة الرقمية' : 'Digital pass preview'}
                      </p>
                      <p className="font-mono text-[13px] text-[#141916] tabular-nums" dir="ltr">
                        PL-•••• · {deviceModel || 'Your device'}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#141916]/12 bg-white text-[#163a2c]">
                      <QrCode className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                  </div>

                  {bookingError && (
                    <p role="alert" className="flex items-center gap-2 text-[12.5px] font-medium text-[#b91c1c]">
                      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                      {bookingError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-shine inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#163a2c] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#0f291f] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? t.booking.submittingBtn : t.booking.submitBtn}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          {/* RIGHT: Distinct Dark Obsidian Live Tracking Console */}
          <Reveal
            delay={0.1}
            className="lg:col-span-5 rounded-2xl border border-[#141916]/12 bg-[#0d1512] p-6 md:p-8 text-white shadow-[0_24px_60px_-28px_rgba(13,21,18,0.45)]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] font-medium text-[#e5c99c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                <span>{isAr ? 'متابعة الحالة' : 'Live tracker'}</span>
              </span>
            </div>
            <h3 className="font-display mt-3 text-[24px] leading-[1.2] text-white">
              {t.booking.trackerTitle}
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#c5d2cb]">
              {t.booking.trackerSub}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleLookup();
              }}
              className="mt-6 flex gap-2.5"
            >
              <label htmlFor="tracker-code" className="sr-only">
                {isAr ? 'رمز التذكرة' : 'Booking code'}
              </label>
              <input
                id="tracker-code"
                type="text"
                dir="ltr"
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value.toUpperCase())}
                placeholder="PL-XXXX"
                maxLength={10}
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#131d19] px-4 py-2.5 font-mono text-[14px] text-white placeholder:text-[#8ea197] focus:border-[#34d399] focus:outline-none focus:ring-2 focus:ring-[#34d399]/25"
              />
              <button
                type="submit"
                disabled={trackingLoading}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e5c99c] px-5 py-2.5 text-[13px] font-medium text-[#0d1512] hover:bg-[#f0d9b3] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                {trackingLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" strokeWidth={1.75} />
                )}
                {t.booking.lookupBtn}
              </button>
            </form>

            <AnimatePresence mode="wait">
              {trackingError && (
                <motion.p
                  key="track-err"
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-center gap-2 text-[13px] text-[#fca5a5]"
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
                  transition={{ duration: 0.25, ease: PRECISION_EASE }}
                  className="mt-6 border-t border-white/12 pt-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-mono text-[13px] font-medium text-[#34d399] tabular-nums">
                        <bdi dir="ltr">{trackedBooking.code}</bdi>
                      </p>
                      <h4 className="font-display text-[21px] text-white">
                        {trackedBooking.deviceModel}
                      </h4>
                    </div>
                    <p className="text-[12px] text-[#b5c4bc]">
                      {trackedBooking.serviceTitle} ·{' '}
                      <span className="font-mono tabular-nums">
                        <bdi dir="ltr">{trackedBooking.phoneMasked}</bdi>
                      </span>
                    </p>
                  </div>

                  {trackedBooking.technicianNote && (
                    <div className="mt-4 rounded-xl border border-white/12 bg-[#131d19] px-4 py-3 text-[13px]">
                      <p className="font-medium text-[#e5c99c]">
                        {t.booking.techNoteLabel}
                      </p>
                      <p className="mt-0.5 text-[#dce6e0]">
                        {trackedBooking.technicianNote}
                      </p>
                    </div>
                  )}

                  <ol className="relative mt-5 space-y-3.5">
                    {BOOKING_STAGES.map((stage, idx) => {
                      const done = idx < currentStageIndex;
                      const current = idx === currentStageIndex;
                      const localized = t.booking.stageLabels[stage.key] ?? {
                        label: stage.label,
                        detail: stage.detail,
                      };
                      return (
                        <li key={stage.key} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] ${
                              done
                                ? 'border-[#34d399] bg-[#34d399] text-[#0d1512]'
                                : current
                                  ? 'border-[#e5c99c] bg-[#e5c99c] text-[#0d1512]'
                                  : 'border-white/20 text-[#9fb1a7]'
                            }`}
                          >
                            {done ? <Check className="h-3 w-3" strokeWidth={2.5} /> : idx + 1}
                          </span>
                          <div>
                            <p
                              className={`text-[14px] ${
                                done || current ? 'font-medium text-white' : 'text-[#9fb1a7]'
                              }`}
                            >
                              {localized.label}
                              {current && (
                                <span className="ms-2 text-[12px] font-normal text-[#34d399]">
                                  · {t.booking.currentStage}
                                </span>
                              )}
                            </p>
                            <p className="text-[12px] text-[#b5c4bc]">{localized.detail}</p>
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
                  className="mt-6 border-t border-white/12 pt-5"
                >
                  <p className="text-[13.5px] leading-[1.6] text-[#c5d2cb]">
                    {isAr
                      ? 'أدخل الرمز الذي تحصل عليه بعد الحجز لمتابعة المراحل الخمس:'
                      : 'Enter your ticket code after booking to view progress across all five stages:'}
                  </p>
                  <ol className="mt-4 space-y-2">
                    {BOOKING_STAGES.map((s, idx) => (
                      <li key={s.key} className="flex items-center gap-3 text-[13px] text-[#dce6e0]">
                        <span className="font-mono text-[11px] text-[#e5c99c] w-5 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{t.booking.stageLabels[s.key]?.label ?? s.label}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
