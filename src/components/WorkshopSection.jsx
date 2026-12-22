import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRECISION_EASE, Reveal } from './MotionPrimitives.jsx';

const STAGES = [
  {
    id: 'diagnose',
    index: '01',
    en: 'Diagnose',
    ar: 'التشخيص',
    roleEn: 'Diagnostics bench',
    roleAr: 'منصة الفحص',
    descEn: 'Visual and electrical inspection to identify the exact fault before any work begins.',
    descAr: 'فحص بصري وكهربائي دقيق لتحديد العطل الفعلي قبل بدء أي عمل.',
    image: '/images/workshop-bench.webp',
    alt: 'Daylight hardware inspection workbench',
  },
  {
    id: 'open',
    index: '02',
    en: 'Open',
    ar: 'الفتح الدقيق',
    roleEn: 'Frame & seal technician',
    roleAr: 'فني الهيكل والعزل',
    descEn: 'Controlled opening of the chassis while protecting delicate internal flex cables.',
    descAr: 'فتح منظم لهيكل الهاتف مع حماية الكابلات الداخلية الدقيقة.',
    image: '/images/workshop-craft.webp',
    alt: 'Precision screwdriver work on a smartphone chassis',
  },
  {
    id: 'replace',
    index: '03',
    en: 'Replace',
    ar: 'الاستبدال',
    roleEn: 'Component specialist',
    roleAr: 'مختص القطع',
    descEn: 'Clean seating of the replacement screen, battery, port, camera, or board component.',
    descAr: 'تركيب نظيف للشاشة أو البطارية أو منفذ الشحن أو الكاميرا أو مكونات اللوحة.',
    image: '/images/workshop-board.webp',
    alt: 'Macro view of smartphone logic board circuitry',
  },
  {
    id: 'test',
    index: '04',
    en: 'Test',
    ar: 'الاختبار',
    roleEn: 'Quality check',
    roleAr: 'فحص الجودة',
    descEn: 'Functional verification of touch, charging, cameras, and audio after assembly.',
    descAr: 'التحقق العملي من اللمس والشحن والكاميرا والصوت بعد التركيب.',
    image: '/images/service-software.webp',
    alt: 'Smartphone diagnostic readout',
  },
  {
    id: 'ready',
    index: '05',
    en: 'Ready',
    ar: 'جاهز للتسليم',
    roleEn: 'Al Satwa handover',
    roleAr: 'تسليم السطوة',
    descEn: 'Cleared for pickup with your digital tracking pass updated.',
    descAr: 'الجهاز جاهز للاستلام مع تحديث حالة التذكرة الرقمية.',
    image: '/images/workshop-lab.webp',
    alt: 'Clean repair studio surface',
  },
];

export default function WorkshopSection({ locale }) {
  const isAr = locale === 'ar';
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = STAGES[activeIdx];

  const handlePrev = () => setActiveIdx((i) => (i === 0 ? STAGES.length - 1 : i - 1));
  const handleNext = () => setActiveIdx((i) => (i === STAGES.length - 1 ? 0 : i + 1));

  return (
    <section
      id="workshop"
      className="scroll-mt-16 border-t border-[#141916]/10 bg-[#0d1512] py-14 md:py-20 text-white"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-[13px] font-medium text-[#e5c99c]">
              {isAr ? 'الورشة والحرفة' : 'Workshop process'}
            </p>
            <h2 className="font-display max-w-[18ch] text-[clamp(1.95rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.02em] text-white">
              {isAr
                ? 'خمس مراحل دقيقة من الفحص حتى التسليم'
                : 'Five disciplined stages from bench check to handover'}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-[12px] text-[#e5c99c] tabular-nums">
              <bdi dir="ltr">{activeStage.index} / 05</bdi>
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={isAr ? 'المرحلة السابقة' : 'Previous stage'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#131d19] text-white hover:border-[#e5c99c]/60 transition-colors cursor-pointer"
            >
              <ArrowLeft className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={isAr ? 'المرحلة التالية' : 'Next stage'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#131d19] text-white hover:border-[#e5c99c]/60 transition-colors cursor-pointer"
            >
              <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} strokeWidth={1.5} />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: 01 to 05 vertical progress rail */}
          <div className="lg:col-span-5" role="tablist" aria-label={isAr ? 'مراحل الصيانة' : 'Workshop stages'}>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative w-full py-4 px-3 text-start transition-colors cursor-pointer flex items-start gap-4 ${
                      isActive ? 'bg-[#131d19]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 start-0 w-[2px] transition-colors ${
                        isActive ? 'bg-[#34d399]' : 'bg-transparent'
                      }`}
                    />
                    <span
                      className={`font-mono text-[12px] font-medium tabular-nums mt-0.5 shrink-0 ${
                        isActive ? 'text-[#e5c99c]' : 'text-[#9fb1a7]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-[20px] leading-tight ${
                            isActive ? 'text-white' : 'text-[#c5d2cb]'
                          }`}
                        >
                          {isAr ? stage.ar : stage.en}
                        </span>
                        <span className="font-mono text-[11px] text-[#b5c4bc]">
                          {isAr ? stage.roleAr : stage.roleEn}
                        </span>
                      </div>
                      {isActive && (
                        <motion.p
                          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
                          className="mt-2 text-[13.5px] leading-[1.6] text-[#c5d2cb]"
                        >
                          {isAr ? stage.descAr : stage.descEn}
                        </motion.p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[11.5px] text-[#b5c4bc]">
              {isAr
                ? 'صور تمثيلية للورشة وليست صوراً داخلية فعلية للمحل.'
                : 'Representative editorial photography — not actual shop interior photos.'}
            </p>
          </div>

          {/* Right: Sticky crossfading editorial frame */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#131d19] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.65)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStage.id}
                  src={activeStage.image}
                  alt={activeStage.alt}
                  loading="lazy"
                  decoding="async"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: prefersReduced ? 0 : 0.35, ease: PRECISION_EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 editorial-grain" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1512]/90 via-[#0d1512]/35 to-transparent p-5 sm:p-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[12px] font-medium text-[#e5c99c]">
                    <bdi dir="ltr">{activeStage.index}</bdi> · {isAr ? activeStage.roleAr : activeStage.roleEn}
                  </p>
                  <p className="font-display mt-1 text-[22px] text-white">
                    {isAr ? activeStage.ar : activeStage.en}
                  </p>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#34d399]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
