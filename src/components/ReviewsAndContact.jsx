import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Plus,
  Star,
} from 'lucide-react';
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEWS_URL,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  VERIFIED_RATING,
  VERIFIED_REVIEW_COUNT,
  buildWhatsappUrl,
} from '../lib/repairLogic';
import { CountUp, Reveal } from './MotionPrimitives.jsx';

const FAQ_ITEMS = [
  {
    qEn: 'How do I get a price estimate for my phone?',
    qAr: 'كيف أحصل على تقدير لتكلفة صيانة هاتفي؟',
    aEn: 'Use the Repair Finder above to select your issue and model, then send the prepared message on WhatsApp. Final pricing is confirmed after physical inspection.',
    aAr: 'استخدم أداة تحديد العطل أعلاه لاختيار المشكلة والطراز وإرسال الرسالة عبر واتساب. يتم تأكيد السعر النهائي بعد الفحص الفعلي.',
  },
  {
    qEn: 'What are your opening hours in Al Satwa?',
    qAr: 'ما هي ساعات العمل في فرع السطوة؟',
    aEn: 'Ask on WhatsApp for confirmation or check our live listing on Google Maps before visiting.',
    aAr: 'اسأل عبر واتساب للتأكيد أو راجع أوقات العمل المحدثة على خرائط قوقل قبل الزيارة.',
  },
  {
    qEn: 'How long will my repair take?',
    qAr: 'كم تستغرق عملية الصيانة؟',
    aEn: 'Turnaround depends on the device model, fault, and parts availability. Ask on WhatsApp for confirmation for your specific phone.',
    aAr: 'تعتمد المدة على طراز الهاتف ونوع العطل وتوفر القطع. اسأل عبر واتساب للتأكيد حسب جهازك.',
  },
  {
    qEn: 'Do repairs include a warranty?',
    qAr: 'هل تشمل الصيانة ضماناً؟',
    aEn: 'Warranty terms vary by repair type and component. Ask on WhatsApp for confirmation before your repair begins.',
    aAr: 'تختلف شروط الضمان حسب نوع الإصلاح والقطعة. اسأل عبر واتساب للتأكيد قبل بدء الصيانة.',
  },
  {
    qEn: 'What does creating a booking ticket do?',
    qAr: 'ماذا يعني إنشاء تذكرة حجز؟',
    aEn: 'It logs your device details, generates a PL-XXXX tracking code and QR pass, and lets you confirm your visit directly on WhatsApp.',
    aAr: 'يقوم بتسجيل بيانات جهازك وإصدار رمز تتبع PL-XXXX وبطاقة QR، لتأكيد زيارتك مباشرة عبر واتساب.',
  },
];

export default function ReviewsAndContact({
  locale,
  reviews,
  services,
  onReviewAdded,
  onBookClick,
}) {
  const isAr = locale === 'ar';
  const [formOpen, setFormOpen] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [deviceModel, setDeviceModel] = useState('');
  const [serviceTitle, setServiceTitle] = useState(
    services[0]?.title ?? 'Screen Replacement'
  );
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName,
          deviceModel,
          serviceTitle,
          rating,
          comment,
          turnaroundLabel: 'Customer note',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.review) {
        setReviewError(data.error || 'Could not publish your note.');
        return;
      }
      onReviewAdded(data.review);
      setAuthorName('');
      setDeviceModel('');
      setComment('');
      setRating(5);
      setFormOpen(false);
    } catch {
      setReviewError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const marqueeReviews = reviews.length > 0 ? [...reviews, ...reviews] : [];

  return (
    <>
      {/* Reviews Section */}
      <section
        id="reviews"
        className="scroll-mt-16 border-t border-[#141916]/8 bg-[#f7f5ef] py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-[#e2dfd7] pb-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-6">
              <p className="mb-3 text-[13px] font-medium text-[#163a2c]">
                {isAr ? 'تقييمات العملاء' : 'Google reviews'}
              </p>
              <h2 className="font-display max-w-[16ch] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] tracking-[-0.02em] text-[#141916]">
                {isAr
                  ? 'ثقة عملائنا في السطوة'
                  : 'Trusted by customers across Al Satwa'}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#525954]">
                {isAr
                  ? 'اطلع على تقييمات العملاء الحقيقية على خرائط قوقل أو أضف ملاحظتك بعد زيارة الورشة.'
                  : 'Browse genuine customer feedback directly on Google Maps, or share a note from your own visit.'}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col gap-6 lg:items-end">
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
                <div className="flex items-baseline gap-2" dir="ltr">
                  <span className="font-display text-[clamp(3.2rem,5vw,4.5rem)] leading-none text-[#111312] tabular-nums">
                    <CountUp target={4.9} decimals={1} />
                  </span>
                  <span className="font-mono text-[15px] text-[#525954]">/ 5</span>
                </div>
                <div className="border-s border-[#d6d2c8] ps-6">
                  <p className="font-mono text-[28px] leading-none text-[#111312]">
                    <CountUp target={VERIFIED_REVIEW_COUNT} />
                  </p>
                  <p className="mt-1.5 text-[13px] text-[#525954]">
                    {isAr ? 'تقييماً موثقاً على قوقل' : 'Google reviews'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#1b4332] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? 'اقرأ المراجعات على قوقل' : 'Read Google reviews'}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
                <button
                  type="button"
                  onClick={() => setFormOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d6d2c8] bg-white px-5 py-2.5 text-[13px] font-medium text-[#111312] hover:border-[#1b4332] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Plus
                    className={`h-3.5 w-3.5 transition-transform ${formOpen ? 'rotate-45' : ''}`}
                    strokeWidth={1.5}
                  />
                  <span>{formOpen ? (isAr ? 'إغلاق' : 'Close') : (isAr ? 'أضف ملاحظتك' : 'Add your note')}</span>
                </button>
              </div>
            </Reveal>
          </div>

          <AnimatePresence>
            {formOpen && (
              <motion.form
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                onSubmit={handleSubmitReview}
                noValidate
                className="mt-8 rounded-[4px] border border-[#d6d2c8] bg-white p-6 md:p-8 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="rev-name" className="block text-[12px] text-[#525954] mb-1.5">
                      {isAr ? 'اسمك' : 'Your name'}
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      maxLength={60}
                      className="w-full rounded-[2px] border border-[#d6d2c8] bg-[#faf9f6] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-device" className="block text-[12px] text-[#525954] mb-1.5">
                      {isAr ? 'طراز الهاتف' : 'Device model'}
                    </label>
                    <input
                      id="rev-device"
                      type="text"
                      required
                      value={deviceModel}
                      onChange={(e) => setDeviceModel(e.target.value)}
                      maxLength={60}
                      className="w-full rounded-[2px] border border-[#d6d2c8] bg-[#faf9f6] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-service" className="block text-[12px] text-[#525954] mb-1.5">
                      {isAr ? 'الخدمة' : 'Service'}
                    </label>
                    <select
                      id="rev-service"
                      value={serviceTitle}
                      onChange={(e) => setServiceTitle(e.target.value)}
                      className="w-full rounded-[2px] border border-[#d6d2c8] bg-[#faf9f6] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-[12px] text-[#525954] mb-1.5">
                    {isAr ? 'التقييم' : 'Rating'}
                  </span>
                  <div className="inline-flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        aria-label={`Rate ${starVal} out of 5 stars`}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            starVal <= rating
                              ? 'text-[#1b4332] fill-current'
                              : 'text-[#c8cdc7]'
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="rev-comment" className="block text-[12px] text-[#525954] mb-1.5">
                    {isAr ? 'ملاحظتك' : 'Your review'}
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={2}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    maxLength={320}
                    className="w-full resize-none rounded-[2px] border border-[#d6d2c8] bg-[#faf9f6] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                  />
                </div>

                {reviewError && (
                  <p role="alert" className="flex items-center gap-2 text-[12px] font-medium text-[#991b1b]">
                    <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    {reviewError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#1b4332] px-6 py-2.5 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isAr ? 'نشر الملاحظة' : 'Publish review'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Auto-scrolling review marquee when real reviews exist; clean Google Maps proof banner otherwise */}
          {marqueeReviews.length > 0 ? (
            <div className="mt-10">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                  {isAr ? 'مراجعات العملاء' : 'CUSTOMER REVIEWS'}
                </span>
                <button
                  type="button"
                  onClick={() => setMarqueePaused((p) => !p)}
                  aria-label={marqueePaused ? 'Play reviews marquee' : 'Pause reviews marquee'}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d6d2c8] bg-white px-3 py-1.5 font-mono text-[11px] text-[#525954] hover:border-[#1b4332] hover:text-[#111312] cursor-pointer"
                >
                  {marqueePaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  <span>{marqueePaused ? (isAr ? 'تشغيل' : 'Play') : (isAr ? 'إيقاف' : 'Pause')}</span>
                </button>
              </div>
              <div className="marquee-wrapper overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
                <div className="marquee-track gap-6" data-paused={marqueePaused ? 'true' : 'false'}>
                  {marqueeReviews.map((rev, idx) => (
                    <article
                      key={`${rev._id}-${idx}`}
                      className="w-[320px] shrink-0 flex flex-col justify-between gap-5 rounded-[4px] border border-[#e2dfd7] bg-white p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5 text-[#1b4332]" aria-label={`${rev.rating} out of 5 stars`}>
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                            ))}
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#525954]">
                            {rev.serviceTitle}
                          </span>
                        </div>
                        <p className="mt-4 text-[14.5px] leading-[1.65] text-[#111312]">
                          “{rev.comment}”
                        </p>
                      </div>
                      <div className="border-t border-[#e2dfd7] pt-3">
                        <p className="text-[13.5px] font-medium text-[#111312]">{rev.authorName}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#525954]">{rev.deviceModel}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-[#141916]/10 bg-[#0d1512] p-6 sm:p-8 text-white">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-[56ch]">
                  <p className="font-mono text-[12px] font-medium text-[#e5c99c]">
                    {isAr ? 'مراجعات قوقل الموثقة' : 'Google reviews carousel'}
                  </p>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#dce6e0]">
                    {isAr
                      ? 'لا نعرض اقتباسات غير موثقة أو أسماء وهمية. يمكنك قراءة تجارب العملاء الحقيقية مباشرة على خرائط قوقل أو إضافة ملاحظتك أعلاه.'
                      : 'We never publish invented quotes or placeholder names. Read verified customer feedback directly on Google Maps, or share a real note from your repair visit above.'}
                  </p>
                </div>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e5c99c] px-5 py-3 text-[13px] font-medium text-[#0d1512] hover:bg-[#f0d9b3] transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? 'فتح خرائط قوقل' : 'Open Google Maps'}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact, Dark Emerald Map Panel & FAQ */}
      <section
        id="contact"
        className="scroll-mt-16 border-t border-[#141916]/8 bg-[#efeae0] py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <Reveal className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <p className="mb-3 text-[13px] font-medium text-[#163a2c]">
                  {isAr ? 'الموقع والتواصل' : 'Location and contact'}
                </p>
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] tracking-[-0.02em] text-[#141916]">
                  {isAr ? 'زوروا برولاين في السطوة' : 'Visit Proline Mobile Trading'}
                </h2>
              </div>

              <div className="divide-y divide-[#d6d2c8] border-y border-[#d6d2c8]">
                <div className="py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                    {isAr ? 'العنوان' : 'Workshop address'}
                  </p>
                  <p className="mt-1.5 text-[16px] text-[#111312]">
                    Proline Mobile Trading
                    <br />
                    {SHOP_ADDRESS}
                  </p>
                </div>

                <div className="py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                    {isAr ? 'الهاتف وواتساب' : 'Call or WhatsApp'}
                  </p>
                  <a
                    href="tel:+971564012170"
                    dir="ltr"
                    className="mt-1.5 inline-block font-mono text-[16px] text-[#111312] hover:text-[#1b4332] transition-colors tabular-nums"
                  >
                    {SHOP_PHONE_DISPLAY}
                  </a>
                </div>

                <div className="py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                    {isAr ? 'ساعات العمل' : 'Opening hours'}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#525954]">
                    {isAr
                      ? 'اسأل عبر واتساب للتأكيد أو راجع خرائط قوقل قبل الزيارة.'
                      : 'Ask on WhatsApp for confirmation or check live hours on Google Maps before visiting.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsappUrl(
                    'Hello Proline Mobile Trading, I would like to book a phone repair at your Al Satwa workshop.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#1b4332] px-5 py-3 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  {isAr ? 'واتساب' : 'Book on WhatsApp'}
                </a>
                <a
                  href="tel:+971564012170"
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#111312] px-5 py-3 text-[13px] font-medium text-white hover:bg-[#2a2e2b] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  {isAr ? 'اتصال' : 'Call now'}
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#c8cdc7] bg-white px-5 py-3 text-[13px] font-medium text-[#111312] hover:border-[#1b4332] transition-colors whitespace-nowrap"
                >
                  {isAr ? 'الاتجاهات' : 'Directions'}
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </Reveal>

            {/* Custom Dark Emerald Map Panel */}
            <Reveal
              delay={0.12}
              className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-[#141916]/12 bg-[#0d1512] p-4 sm:p-5 text-white shadow-[0_24px_60px_-28px_rgba(13,21,18,0.45)]"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#c6a87c]/40 bg-[#12221b] text-[#c6a87c]">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#c6a87c]">
                      {isAr ? 'خريطة السطوة، دبي' : 'AL SATWA · DUBAI MAP'}
                    </p>
                    <p className="text-[12px] text-[#9db4a7]">{SHOP_ADDRESS}</p>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#34d399]" dir="ltr">
                  25.2415° N, 55.2768° E
                </span>
              </div>

              <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-[2px] border border-white/10 bg-[#111d17]">
                <iframe
                  title="Proline Mobile Trading location map in Al Satwa, Dubai"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0"
                />
              </div>
            </Reveal>
          </div>

          {/* Honest FAQ Accordion */}
          <div className="mt-20 border-t border-[#d6d2c8] pt-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1b4332]">
                  {isAr ? 'الأسئلة الشائعة' : 'FAQ'}
                </p>
                <h3 className="font-display text-[28px] leading-[1.15] text-[#111312]">
                  {isAr ? 'إجابات واضحة وصادقة.' : 'Honest answers before you visit.'}
                </h3>
              </Reveal>

              <div className="faq-accordion lg:col-span-8 border-t border-[#e2dfd7]">
                {FAQ_ITEMS.map((item, idx) => (
                  <details key={idx}>
                    <summary className="text-[16px] font-medium text-[#111312] hover:text-[#1b4332] transition-colors">
                      <span>{isAr ? item.qAr : item.qEn}</span>
                    </summary>
                    <p className="pb-5 text-[14.5px] leading-[1.65] text-[#525954]">
                      {isAr ? item.aAr : item.aEn}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile Bottom Bar */}
      <div
        className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#22382c] bg-[#0a130f]/95 backdrop-blur-md px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
        role="region"
        aria-label={isAr ? 'إجراءات سريعة' : 'Quick contact actions'}
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href="tel:+971564012170"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[2px] border border-white/15 bg-white/5 text-[12.5px] font-medium text-white"
          >
            <Phone className="h-3.5 w-3.5 text-[#c6a87c]" />
            <span>{isAr ? 'اتصال' : 'Call'}</span>
          </a>
          <a
            href={buildWhatsappUrl(
              isAr
                ? 'مرحباً برولاين لتجارة الهواتف المتحركة، أود الاستفسار عن صيانة هاتفي في السطوة.'
                : 'Hello Proline Mobile Trading, I would like to book a repair in Al Satwa.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[2px] bg-[#1b4332] text-[12.5px] font-medium text-white"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#34d399]" />
            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 text-[12.5px] font-medium text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#e5c99c]" />
            <span>{isAr ? 'احجز' : 'Book'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
