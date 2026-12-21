import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import {
  REPAIR_FINDER_OPTIONS,
  buildRepairFinderMessage,
  buildWhatsappUrl,
  calculateEstimate,
} from '../lib/repairLogic';
import { PRECISION_EASE, Reveal } from './MotionPrimitives.jsx';

const SERVICE_TO_PROBLEM = {
  'oled-display': 'cracked-screen',
  'battery-cell': 'battery-problem',
  'charging-port': 'charging-problem',
  'liquid-recovery': 'water-damage',
  'camera-optics': 'camera-issue',
  'logic-board': 'software-problem',
};

const PROBLEM_LABELS_AR = {
  'cracked-screen': 'شاشة مكسورة',
  'battery-problem': 'مشكلة في البطارية',
  'charging-problem': 'مشكلة في الشحن',
  'water-damage': 'تلف بسبب الماء',
  'camera-issue': 'مشكلة في الكاميرا',
  'software-problem': 'مشكلة برمجية',
  other: 'مشكلة أخرى',
};

const BRAND_OPTIONS = [
  { value: 'iphone', labelEn: 'iPhone', labelAr: 'آيفون' },
  { value: 'samsung', labelEn: 'Samsung', labelAr: 'سامسونج' },
  { value: 'pixel', labelEn: 'Pixel', labelAr: 'بيكسل' },
  { value: 'other', labelEn: 'Other', labelAr: 'أخرى' },
];

export default function RepairFinder({
  locale,
  services,
  selectedServiceId,
  selectedBrand,
  selectedUrgency,
  deviceModel,
  onSelectService,
  onSelectBrand,
  onSelectUrgency,
  onDeviceModelChange,
  onLockBooking,
}) {
  const isAr = locale === 'ar';
  const [problemId, setProblemId] = useState(
    SERVICE_TO_PROBLEM[selectedServiceId] ?? 'cracked-screen'
  );
  const [showEstimator, setShowEstimator] = useState(false);
  const [estimate, setEstimate] = useState(null);
  const [loadingEstimate, setLoadingEstimate] = useState(false);

  useEffect(() => {
    const mapped = SERVICE_TO_PROBLEM[selectedServiceId];
    if (mapped) setProblemId(mapped);
  }, [selectedServiceId]);

  useEffect(() => {
    if (!showEstimator) return;
    const service = services.find((s) => s.id === selectedServiceId) ?? services[0];
    if (!service) return;

    const controller = new AbortController();
    setLoadingEstimate(true);
    fetch('/api/diagnostics/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceId: service.id,
        brand: selectedBrand,
        model: deviceModel,
        urgency: selectedUrgency,
      }),
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.estimate) {
          setEstimate(data.estimate);
        } else {
          setEstimate(calculateEstimate(service, selectedBrand, selectedUrgency, deviceModel));
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setEstimate(calculateEstimate(service, selectedBrand, selectedUrgency, deviceModel));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingEstimate(false);
      });

    return () => controller.abort();
  }, [showEstimator, services, selectedServiceId, selectedBrand, deviceModel, selectedUrgency]);

  const handleSelectProblem = (optId, mappedServiceId) => {
    setProblemId(optId);
    if (mappedServiceId && optId !== 'other') {
      onSelectService(mappedServiceId);
    }
  };

  const activeProblem =
    REPAIR_FINDER_OPTIONS.find((opt) => opt.id === problemId) ?? REPAIR_FINDER_OPTIONS[0];
  const message = isAr
    ? `مرحباً برولاين لتجارة الهواتف المتحركة، أحتاج مساعدة بخصوص ${PROBLEM_LABELS_AR[activeProblem.id] ?? activeProblem.label} لهاتفي ${deviceModel.trim() || '[نوع الهاتف]'}. يرجى مشاركة التفاصيل والتوافر في السطوة.`
    : buildRepairFinderMessage(activeProblem.problemText, deviceModel);
  const waUrl = buildWhatsappUrl(message);

  return (
    <section
      id="finder"
      className="border-t border-[#e2e4e0] bg-[#f1f2f0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left: quiet editorial issue list with smooth sliding cypress highlight */}
          <Reveal className="lg:col-span-7">
            <p className="mb-3 text-[13px] text-[#5a605c]">
              {isAr ? 'أداة تحديد العطل' : 'Interactive repair finder'}
            </p>
            <h2 className="font-display max-w-[18ch] text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
              {isAr ? 'أخبرنا بما حدث لهاتفك.' : 'Tell us what happened to your phone.'}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.6] text-[#5a605c]">
              {isAr
                ? 'اختر نوع المشكلة أدناه لنجهز لك رسالة واتساب جاهزة لإرسالها مباشرة إلى فريقنا في السطوة.'
                : 'Choose an issue below and we will prepare a ready-to-send WhatsApp message for our technicians in Al Satwa.'}
            </p>

            {/* Hairline selector list with layoutId sliding highlight */}
            <div
              role="group"
              aria-label={isAr ? 'اختر مشكلة الهاتف' : 'Select your phone problem'}
              className="mt-8 grid grid-cols-1 border-t border-[#d5d9d3] sm:grid-cols-2 sm:gap-x-8"
            >
              {REPAIR_FINDER_OPTIONS.map((opt) => {
                const active = problemId === opt.id;
                const isLastOdd = opt.id === 'other';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectProblem(opt.id, opt.serviceId)}
                    className={`relative flex items-center justify-between border-b border-[#d5d9d3] px-3 py-4 text-start text-[15px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1b4332] ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    } ${
                      active
                        ? 'font-medium text-[#1b4332]'
                        : 'text-[#111312] hover:bg-black/[0.025] hover:text-[#1b4332]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="finder-active-highlight"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                        className="absolute inset-0 bg-[#e8efea]"
                      />
                    )}
                    <span className="relative z-10">
                      {isAr ? (PROBLEM_LABELS_AR[opt.id] ?? opt.label) : opt.label}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: active ? 1 : 0.85 }}
                      transition={{ duration: 0.18 }}
                      className={`relative z-10 h-2 w-2 rounded-[1px] transition-colors ${
                        active ? 'bg-[#1b4332]' : 'border border-[#b4bab4] bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Flat model input */}
            <div className="mt-8 max-w-md">
              <label
                htmlFor="finder-model-input"
                className="block text-[13px] text-[#5a605c]"
              >
                {isAr ? 'نوع الهاتف (اختياري)' : 'Phone model (optional)'}
              </label>
              <input
                id="finder-model-input"
                type="text"
                value={deviceModel}
                onChange={(e) => onDeviceModelChange(e.target.value)}
                placeholder={isAr ? 'مثال: iPhone 15 Pro أو Galaxy S24' : 'e.g. iPhone 15 Pro, Galaxy S24'}
                className="mt-2 w-full rounded-[2px] border border-[#d5d9d3] bg-white px-4 py-3 text-[15px] text-[#111312] placeholder:text-[#868c88] transition-colors focus:border-[#1b4332] focus:outline-none"
              />
            </div>

            {/* Optional backend-powered guide estimator */}
            <div className="mt-8 border-t border-[#d5d9d3] pt-5">
              <button
                type="button"
                aria-expanded={showEstimator}
                onClick={() => setShowEstimator((prev) => !prev)}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1b4332] hover:text-[#111312] transition-colors cursor-pointer"
              >
                <span>
                  {isAr
                    ? 'عرض الدليل التقريبي حسب الموديل (اختياري)'
                    : 'Open model guide estimator (optional)'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    showEstimator ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              <AnimatePresence initial={false}>
                {showEstimator && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: PRECISION_EASE }}
                    className="mt-5 rounded-[2px] border border-[#d5d9d3] bg-white p-5"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="finder-brand" className="block text-[12px] text-[#5a605c]">
                          {isAr ? 'الشركة' : 'Brand'}
                        </label>
                        <select
                          id="finder-brand"
                          value={selectedBrand}
                          onChange={(e) => onSelectBrand(e.target.value)}
                          className="mt-1.5 w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                        >
                          {BRAND_OPTIONS.map((b) => (
                            <option key={b.value} value={b.value}>
                              {isAr ? b.labelAr : b.labelEn}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="finder-urgency" className="block text-[12px] text-[#5a605c]">
                          {isAr ? 'الأولوية' : 'Preference'}
                        </label>
                        <select
                          id="finder-urgency"
                          value={selectedUrgency}
                          onChange={(e) => onSelectUrgency(e.target.value)}
                          className="mt-1.5 w-full rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                        >
                          <option value="standard">{isAr ? 'عادي' : 'Standard'}</option>
                          <option value="express">{isAr ? 'مستعجل' : 'Priority'}</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#e2e4e0] pt-4">
                      <span className="text-[13px] text-[#5a605c]">
                        {isAr ? 'نطاق إرشادي قبل الفحص' : 'Guide range prior to inspection'}
                      </span>
                      <motion.span
                        key={loadingEstimate ? 'loading' : `${estimate?.minAed}-${estimate?.maxAed}`}
                        initial={{ opacity: 0.4, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="font-mono text-[18px] font-medium text-[#111312] tabular-nums"
                        dir="ltr"
                      >
                        {loadingEstimate
                          ? 'Calculating...'
                          : estimate
                            ? `AED ${estimate.minAed} – ${estimate.maxAed}`
                            : '—'}
                      </motion.span>
                    </div>
                    <p className="mt-2 text-[12px] leading-[1.55] text-[#5a605c]">
                      {isAr
                        ? 'الأسعار والمدة النهائية يتم تأكيدها بعد الفحص الفعلي للهاتف.'
                        : 'Final price and repair timeline are confirmed only after physical inspection.'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Right: Crisp white sheet previewing the exact WhatsApp message */}
          <Reveal delay={0.1} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[2px] border border-[#d5d9d3] bg-white p-7 md:p-8">
              <p className="text-[13px] text-[#5a605c]">
                {isAr ? 'معاينة رسالة واتساب' : 'Prepared WhatsApp message'}
              </p>

              <div className="mt-5 min-h-[126px] border-t border-b border-[#e2e4e0] py-6">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={message}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: PRECISION_EASE }}
                    className="text-[16px] leading-[1.65] text-[#111312]"
                  >
                    “{message}”
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <motion.a
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.14 }}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[2px] bg-[#1b4332] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#133124] transition-colors duration-150"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <span>{isAr ? 'أرسل عبر واتساب' : 'Send on WhatsApp'}</span>
                </motion.a>

                <button
                  type="button"
                  onClick={onLockBooking}
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-5 py-2.5 text-[13px] font-medium text-[#111312] hover:border-[#111312] transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'أو أنشئ تذكرة حجز إلكترونية' : 'Or create a check-in ticket'}</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isAr
                        ? 'rotate-180 group-hover:-translate-x-1'
                        : 'group-hover:translate-x-1'
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
