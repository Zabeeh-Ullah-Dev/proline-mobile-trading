import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronDown, MessageCircle } from 'lucide-react';
import {
  MODEL_TIERS,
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
  { value: 'other', labelEn: 'Xiaomi / OnePlus / Oppo / Vivo', labelAr: 'شاومي / ون بلس / أوبو / فيفو' },
];

function LivePhoneIllustration({ problemId, isAr }) {
  const highlights = {
    'cracked-screen': { labelEn: 'OLED DISPLAY', labelAr: 'الشاشة', zone: 'screen' },
    'battery-problem': { labelEn: 'POWER CELL', labelAr: 'البطارية', zone: 'battery' },
    'charging-problem': { labelEn: 'USB-C PORT', labelAr: 'منفذ الشحن', zone: 'port' },
    'water-damage': { labelEn: 'MOISTURE CHECK', labelAr: 'فحص الرطوبة', zone: 'liquid' },
    'camera-issue': { labelEn: 'CAMERA OPTICS', labelAr: 'الكاميرا', zone: 'camera' },
    'software-problem': { labelEn: 'LOGIC & OS', labelAr: 'اللوحة والنظام', zone: 'board' },
    other: { labelEn: 'FULL BENCH CHECK', labelAr: 'فحص شامل', zone: 'board' },
  };
  const current = highlights[problemId] ?? highlights['cracked-screen'];

  return (
    <div className="flex flex-col items-center justify-center rounded-[4px] border border-[#22382c] bg-[#0a130f] p-6 text-white">
      <div className="mb-4 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#c6a87c]">
        <span>{isAr ? 'تحديد المكوّن' : 'COMPONENT TARGET'}</span>
        <span className="text-[#34d399]">{isAr ? current.labelAr : current.labelEn}</span>
      </div>

      {/* Precision schematic phone SVG */}
      <div className="relative h-[220px] w-[124px] rounded-[20px] border border-[#c6a87c]/45 bg-[#102019] p-2.5 shadow-inner">
        {/* Camera module */}
        <motion.div
          animate={{
            borderColor: current.zone === 'camera' ? '#34d399' : 'rgba(198,168,124,0.3)',
            backgroundColor: current.zone === 'camera' ? 'rgba(52,211,153,0.18)' : 'rgba(10,19,15,0.8)',
          }}
          className="h-10 w-10 rounded-[10px] border p-1.5 grid grid-cols-2 gap-1"
        >
          <span className="rounded-full border border-white/30" />
          <span className="rounded-full border border-white/30" />
          <span className="rounded-full border border-white/30" />
        </motion.div>

        {/* Screen / Liquid overlay */}
        <motion.div
          animate={{
            opacity: current.zone === 'screen' || current.zone === 'liquid' ? 1 : 0.35,
            borderColor:
              current.zone === 'screen'
                ? '#34d399'
                : current.zone === 'liquid'
                  ? '#60a5fa'
                  : 'rgba(255,255,255,0.12)',
          }}
          className="mt-2 h-[88px] w-full rounded-[8px] border bg-[#142a20]/60 flex items-center justify-center p-2"
        >
          {/* Battery */}
          <motion.div
            animate={{
              borderColor: current.zone === 'battery' ? '#34d399' : 'rgba(255,255,255,0.2)',
              backgroundColor: current.zone === 'battery' ? 'rgba(52,211,153,0.22)' : 'transparent',
            }}
            className="h-14 w-9 rounded-[4px] border flex items-center justify-center font-mono text-[8px] text-[#c6a87c]"
          >
            BAT
          </motion.div>
        </motion.div>

        {/* Logic board */}
        <motion.div
          animate={{
            borderColor: current.zone === 'board' ? '#34d399' : 'rgba(198,168,124,0.25)',
            backgroundColor: current.zone === 'board' ? 'rgba(52,211,153,0.16)' : 'rgba(10,19,15,0.5)',
          }}
          className="mt-2 h-7 w-full rounded-[4px] border flex items-center justify-center font-mono text-[8px] text-[#9db4a7]"
        >
          LOGIC / OS
        </motion.div>

        {/* Charging port */}
        <motion.div
          animate={{
            borderColor: current.zone === 'port' ? '#34d399' : 'rgba(255,255,255,0.25)',
            backgroundColor: current.zone === 'port' ? '#34d399' : 'transparent',
          }}
          className="mx-auto mt-2.5 h-2 w-8 rounded-full border"
        />
      </div>
    </div>
  );
}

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
  const [step, setStep] = useState(1);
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
        deviceModel,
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

  const steps = [
    { num: 1, en: 'Issue', ar: 'المشكلة' },
    { num: 2, en: 'Brand', ar: 'الشركة' },
    { num: 3, en: 'Model', ar: 'الطراز' },
    { num: 4, en: 'Summary', ar: 'الملخص' },
  ];

  const brandModels = MODEL_TIERS[selectedBrand] ?? [];

  return (
    <section
      id="finder"
      className="scroll-mt-16 border-t border-[#141916]/8 bg-[#efeae0] py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal className="mb-8">
          <p className="mb-2 text-[13px] font-medium text-[#163a2c]">
            {isAr ? 'أداة تحديد العطل' : 'Repair finder'}
          </p>
          <h2 className="font-display max-w-[20ch] text-[clamp(1.95rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.02em] text-[#141916]">
            {isAr ? 'جهّز رسالتك في أربع خطوات' : 'Build your repair request in four steps'}
          </h2>
        </Reveal>

        {/* Step progress bar */}
        <div className="mb-8 grid grid-cols-4 gap-2 sm:gap-4" role="tablist" aria-label="Repair finder steps">
          {steps.map((s) => {
            const isCurrent = step === s.num;
            const isDone = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setStep(s.num)}
                className={`flex items-center gap-2.5 rounded-[2px] border px-3 py-2.5 text-start transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-[#1b4332] bg-[#1b4332] text-white'
                    : isDone
                      ? 'border-[#1b4332]/40 bg-white text-[#111312]'
                      : 'border-[#d6d2c8] bg-white/60 text-[#525954] hover:bg-white'
                }`}
              >
                <span className="font-mono text-[11px] shrink-0">
                  {isDone ? <Check className="h-3.5 w-3.5 text-[#1b4332]" /> : `0${s.num}`}
                </span>
                <span className="text-[12.5px] font-medium truncate">
                  {isAr ? s.ar : s.en}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Animated Step Content */}
          <div className="lg:col-span-7 rounded-2xl border border-[#141916]/10 bg-white p-6 md:p-8 min-h-[360px] flex flex-col justify-between shadow-[0_1px_3px_rgba(13,21,18,0.04)]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: isAr ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isAr ? 12 : -12 }}
                  transition={{ duration: 0.24, ease: PRECISION_EASE }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                    {isAr ? 'الخطوة ١ · ما المشكلة؟' : 'STEP 01 · SELECT THE ISSUE'}
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {REPAIR_FINDER_OPTIONS.map((opt) => {
                      const active = problemId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleSelectProblem(opt.id, opt.serviceId)}
                          className={`flex items-center justify-between rounded-[2px] border px-4 py-3.5 text-start text-[14.5px] transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1b4332] bg-[#e8efea] font-medium text-[#1b4332]'
                              : 'border-[#e2dfd7] bg-[#faf9f6] text-[#111312] hover:border-[#1b4332]/50'
                          }`}
                        >
                          <span>{isAr ? (PROBLEM_LABELS_AR[opt.id] ?? opt.label) : opt.label}</span>
                          <span
                            className={`h-2 w-2 rounded-[1px] ${
                              active ? 'bg-[#1b4332]' : 'border border-[#b4bab4]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: isAr ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isAr ? 12 : -12 }}
                  transition={{ duration: 0.24, ease: PRECISION_EASE }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                    {isAr ? 'الخطوة ٢ · اختر العلامة التجارية' : 'STEP 02 · SELECT BRAND'}
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {BRAND_OPTIONS.map((b) => {
                      const active = selectedBrand === b.value;
                      return (
                        <button
                          key={b.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onSelectBrand(b.value)}
                          className={`flex items-center justify-between rounded-[2px] border px-4 py-4 text-start text-[15px] transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1b4332] bg-[#e8efea] font-medium text-[#1b4332]'
                              : 'border-[#e2dfd7] bg-[#faf9f6] text-[#111312] hover:border-[#1b4332]/50'
                          }`}
                        >
                          <span>{isAr ? b.labelAr : b.labelEn}</span>
                          <span
                            className={`h-2 w-2 rounded-[1px] ${
                              active ? 'bg-[#1b4332]' : 'border border-[#b4bab4]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: isAr ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isAr ? 12 : -12 }}
                  transition={{ duration: 0.24, ease: PRECISION_EASE }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                    {isAr ? 'الخطوة ٣ · طراز الهاتف' : 'STEP 03 · PHONE MODEL'}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {brandModels.map((m) => (
                      <button
                        key={m.name}
                        type="button"
                        onClick={() => onDeviceModelChange(m.name)}
                        className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors cursor-pointer ${
                          deviceModel === m.name
                            ? 'border-[#1b4332] bg-[#1b4332] text-white'
                            : 'border-[#d6d2c8] bg-[#faf9f6] text-[#111312] hover:border-[#1b4332]'
                        }`}
                      >
                        {m.name}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5">
                    <label htmlFor="finder-model-input" className="block text-[13px] text-[#525954]">
                      {isAr ? 'أو اكتب اسم الطراز يدوياً' : 'Or type your exact model'}
                    </label>
                    <input
                      id="finder-model-input"
                      type="text"
                      value={deviceModel}
                      onChange={(e) => onDeviceModelChange(e.target.value)}
                      placeholder={isAr ? 'مثال: iPhone 15 Pro أو Galaxy S24' : 'e.g. iPhone 15 Pro, Galaxy S24'}
                      className="mt-2 w-full rounded-[2px] border border-[#d6d2c8] bg-[#faf9f6] px-4 py-3 text-[15px] text-[#111312] placeholder:text-[#868c88] focus:border-[#1b4332] focus:outline-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: isAr ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isAr ? 12 : -12 }}
                  transition={{ duration: 0.24, ease: PRECISION_EASE }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525954]">
                    {isAr ? 'الخطوة ٤ · الملخص والرسالة الجاهزة' : 'STEP 04 · READY SUMMARY'}
                  </p>

                  <div className="mt-4 rounded-[2px] border border-[#e2dfd7] bg-[#faf9f6] p-5">
                    <p className="text-[15.5px] leading-[1.65] text-[#111312]">
                      “{message}”
                    </p>
                  </div>

                  {/* Optional guide range */}
                  <div className="mt-5 border-t border-[#e2dfd7] pt-4">
                    <button
                      type="button"
                      aria-expanded={showEstimator}
                      onClick={() => setShowEstimator((prev) => !prev)}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1b4332] hover:text-[#111312] transition-colors cursor-pointer"
                    >
                      <span>
                        {isAr
                          ? 'عرض النطاق التقديري (يُؤكد السعر بعد الفحص)'
                          : 'View indicative guide range (final price confirmed after inspection)'}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${showEstimator ? 'rotate-180' : ''}`}
                        strokeWidth={1.5}
                      />
                    </button>

                    {showEstimator && (
                      <div className="mt-3 rounded-[2px] border border-[#e2dfd7] bg-[#faf9f6] p-4">
                        <div className="flex items-center justify-between gap-4">
                          <select
                            aria-label={isAr ? 'الأولوية' : 'Turnaround preference'}
                            value={selectedUrgency}
                            onChange={(e) => onSelectUrgency(e.target.value)}
                            className="rounded-[2px] border border-[#d6d2c8] bg-white px-3 py-1.5 text-[13px]"
                          >
                            <option value="standard">{isAr ? 'عادي' : 'Standard'}</option>
                            <option value="express">{isAr ? 'أولوية' : 'Priority'}</option>
                          </select>
                          <span className="font-mono text-[16px] font-medium text-[#111312]" dir="ltr">
                            {loadingEstimate
                              ? '...'
                              : estimate
                                ? `AED ${estimate.minAed} – ${estimate.maxAed}`
                                : '—'}
                          </span>
                        </div>
                        <p className="mt-2 text-[12px] text-[#525954]">
                          {isAr
                            ? 'هذا نطاق إرشادي فقط؛ يتم تأكيد السعر النهائي بعد فحص الجهاز.'
                            : 'Indicative guide range only. Final price is confirmed after physical inspection at Al Satwa.'}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step navigation footer */}
            <div className="mt-8 flex items-center justify-between border-t border-[#e2dfd7] pt-5">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#525954] hover:text-[#111312] disabled:opacity-35 cursor-pointer disabled:cursor-default"
              >
                <ArrowLeft className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                <span>{isAr ? 'السابق' : 'Back'}</span>
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#1b4332] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'التالي' : 'Continue'}</span>
                  <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#1b4332] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isAr ? 'أرسل عبر واتساب' : 'Send on WhatsApp'}</span>
                </a>
              )}
            </div>
          </div>

          {/* Right: Live Phone Illustration + Direct WhatsApp Card */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <LivePhoneIllustration problemId={problemId} isAr={isAr} />

            <div className="rounded-2xl border border-[#141916]/10 bg-white p-6 shadow-[0_1px_3px_rgba(13,21,18,0.04)]">
              <p className="text-[12px] font-medium text-[#67706a]">
                {isAr ? 'رسالة واتساب جاهزة' : 'Ready WhatsApp message'}
              </p>
              <motion.p
                key={message}
                initial={{ opacity: 0.45, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 text-[13.5px] leading-[1.6] text-[#141916]"
              >
                “{message}”
              </motion.p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#1b4332] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#133124] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <span>{isAr ? 'أرسل عبر واتساب الآن' : 'Send on WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={onLockBooking}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#d6d2c8] bg-[#faf9f6] px-4 py-2 text-[13px] font-medium text-[#111312] hover:border-[#1b4332] transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'أو أنشئ تذكرة فحص إلكترونية' : 'Or create a digital check-in pass'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
