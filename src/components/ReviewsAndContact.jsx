import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { AlertCircle, ExternalLink, Loader2, MessageCircle, Phone, Plus, Star } from 'lucide-react';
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
import { Reveal } from './MotionPrimitives.jsx';

function CountUpNumber({ target }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 24;
    const start = Math.max(0, target - 60);
    const id = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(start + (target - start) * eased));
      if (progress >= 1) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
    </span>
  );
}

export default function ReviewsAndContact({
  locale,
  reviews,
  services,
  onReviewAdded,
}) {
  const isAr = locale === 'ar';
  const [formOpen, setFormOpen] = useState(false);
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

  return (
    <>
      <section
        id="reviews"
        className="scroll-mt-16 border-t border-[#e2e4e0] bg-[#fafafa] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 border-b border-[#e2e4e0] pb-14 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-6">
              <p className="mb-3 text-[13px] text-[#5a605c]">
                {isAr ? 'تقييمات العملاء' : 'Verified Google reviews'}
              </p>
              <h2 className="font-display max-w-[16ch] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
                {isAr
                  ? 'ثقة عملائنا في السطوة.'
                  : 'Trusted by customers across Al Satwa.'}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#5a605c]">
                {isAr
                  ? 'يمكنك الاطلاع مباشرة على المراجعات الحقيقية الموثّقة على خرائط قوقل أو مشاركة تجربتك معنا.'
                  : 'Browse genuine customer reviews directly on Google Maps, or share a note from your own repair visit.'}
              </p>
            </Reveal>

            {/* Quiet typographic rating display */}
            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col gap-6 lg:items-end">
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
                <div className="flex items-baseline gap-2" dir="ltr">
                  <span className="font-display text-[clamp(3.2rem,5vw,4.5rem)] leading-none text-[#111312] tabular-nums">
                    {VERIFIED_RATING}
                  </span>
                  <span className="font-mono text-[15px] text-[#5a605c]">/ 5</span>
                </div>
                <div className="border-s border-[#d5d9d3] ps-6">
                  <p className="font-mono text-[26px] leading-none text-[#111312]">
                    <CountUpNumber target={VERIFIED_REVIEW_COUNT} />
                  </p>
                  <p className="mt-1.5 text-[13px] text-[#5a605c]">
                    {isAr ? 'مراجعة موثقة على قوقل' : 'Google reviews'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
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
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d5d9d3] bg-white px-5 py-2.5 text-[13px] font-medium text-[#111312] hover:border-[#111312] transition-colors whitespace-nowrap cursor-pointer"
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
                className="mt-8 rounded-[2px] border border-[#d5d9d3] bg-white p-6 md:p-8 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="rev-name" className="block text-[12px] text-[#5a605c] mb-1.5">
                      {isAr ? 'اسمك' : 'Your name'}
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      maxLength={60}
                      className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-device" className="block text-[12px] text-[#5a605c] mb-1.5">
                      {isAr ? 'طراز الهاتف' : 'Device model'}
                    </label>
                    <input
                      id="rev-device"
                      type="text"
                      required
                      value={deviceModel}
                      onChange={(e) => setDeviceModel(e.target.value)}
                      maxLength={60}
                      className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-service" className="block text-[12px] text-[#5a605c] mb-1.5">
                      {isAr ? 'الخدمة' : 'Service'}
                    </label>
                    <select
                      id="rev-service"
                      value={serviceTitle}
                      onChange={(e) => setServiceTitle(e.target.value)}
                      className="w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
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
                  <span className="block text-[12px] text-[#5a605c] mb-1.5">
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
                  <label htmlFor="rev-comment" className="block text-[12px] text-[#5a605c] mb-1.5">
                    {isAr ? 'ملاحظتك' : 'Your review'}
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={2}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    maxLength={320}
                    className="w-full resize-none rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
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

          {reviews.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {reviews.slice(0, 6).map((rev) => (
                <article
                  key={rev._id}
                  className="flex flex-col justify-between gap-6 border-b border-[#e2e4e0] pb-6"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#1b4332]" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                      ))}
                    </div>
                    <p className="mt-4 text-[15px] leading-[1.65] text-[#111312]">
                      “{rev.comment}”
                    </p>
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#111312]">{rev.authorName}</p>
                    <p className="mt-0.5 text-[12px] text-[#5a605c]">
                      {rev.deviceModel} · {rev.serviceTitle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-[14px] text-[#5a605c]">
              {isAr
                ? 'لا توجد ملاحظات مضافة عبر الموقع بعد. اقرأ تقييمات العملاء الحقيقية على خرائط قوقل أو أضف تجربتك أعلاه.'
                : 'No website notes have been submitted yet. Read verified customer reviews on Google Maps above, or share your experience.'}
            </p>
          )}
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-16 border-t border-[#e2e4e0] bg-[#f1f2f0] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5">
              <div>
                <p className="mb-3 text-[13px] text-[#5a605c]">
                  {isAr ? 'الموقع والتواصل' : 'Location and contact'}
                </p>
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
                  {isAr ? 'زوروا برولاين في السطوة.' : 'Visit Proline Mobile Trading.'}
                </h2>
              </div>

              <div className="divide-y divide-[#d5d9d3] border-t border-b border-[#d5d9d3]">
                <div className="py-5">
                  <p className="text-[12px] text-[#5a605c]">
                    {isAr ? 'العنوان' : 'Workshop address'}
                  </p>
                  <p className="mt-1 text-[16px] text-[#111312]">
                    Proline Mobile Trading
                    <br />
                    {SHOP_ADDRESS}
                  </p>
                </div>

                <div className="py-5">
                  <p className="text-[12px] text-[#5a605c]">
                    {isAr ? 'الهاتف وواتساب' : 'Call or WhatsApp'}
                  </p>
                  <a
                    href="tel:+971564012170"
                    dir="ltr"
                    className="mt-1 inline-block font-mono text-[16px] text-[#111312] hover:text-[#1b4332] transition-colors tabular-nums"
                  >
                    {SHOP_PHONE_DISPLAY}
                  </a>
                </div>

                <div className="py-5">
                  <p className="text-[12px] text-[#5a605c]">
                    {isAr ? 'ساعات العمل' : 'Business hours'}
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[#5a605c]">
                    {isAr
                      ? 'يرجى التحقق من أوقات العمل المحدثة على خرائط قوقل أو تأكيدها عبر واتساب قبل الزيارة.'
                      : 'Check live opening hours on Google Maps or confirm directly on WhatsApp before visiting.'}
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
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#1b4332] px-5 py-3 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  {isAr ? 'الحجز عبر واتساب' : 'Book on WhatsApp'}
                </a>
                <a
                  href="tel:+971564012170"
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#111312] px-5 py-3 text-[13px] font-medium text-white hover:bg-[#2a2e2b] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  {isAr ? 'اتصال مباشر' : 'Call now'}
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#c8cdc7] bg-white px-5 py-3 text-[13px] font-medium text-[#111312] hover:border-[#111312] transition-colors whitespace-nowrap"
                >
                  {isAr ? 'الاتجاهات' : 'Directions'}
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="min-h-[380px] overflow-hidden rounded-[2px] border border-[#d5d9d3] bg-white lg:col-span-7">
              <iframe
                title="Proline Mobile Trading location map in Al Satwa, Dubai"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
