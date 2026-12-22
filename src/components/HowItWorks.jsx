import { motion, useReducedMotion } from 'framer-motion';
import { PRECISION_EASE, Reveal } from './MotionPrimitives.jsx';

const STEPS = [
  {
    index: '01',
    titleEn: 'Message on WhatsApp',
    titleAr: 'تواصل عبر واتساب',
    bodyEn: 'Send your phone model and issue from the Repair Finder or direct chat.',
    bodyAr: 'أرسل نوع الهاتف والمشكلة عبر أداة تحديد العطل أو المحادثة المباشرة.',
  },
  {
    index: '02',
    titleEn: 'Confirm details',
    titleAr: 'تأكيد التفاصيل',
    bodyEn: 'We confirm availability, inspection steps, and what to expect before you visit.',
    bodyAr: 'نؤكد التوافر وخطوات الفحص وكل ما تحتاج معرفته قبل الحضور.',
  },
  {
    index: '03',
    titleEn: 'Visit Al Satwa',
    titleAr: 'زيارة السطوة',
    bodyEn: "Bring your phone to 25 Al Hudaiba Rd, Al Bada', Dubai for inspection and repair.",
    bodyAr: 'أحضر هاتفك إلى 25 شارع الحديبة، البدع، دبي للفحص والصيانة.',
  },
];

export default function HowItWorks({ locale }) {
  const isAr = locale === 'ar';
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="border-t border-[#141916]/8 bg-[#f7f5ef] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal className="mb-10">
          <p className="mb-2 text-[13px] font-medium text-[#163a2c]">
            {isAr ? 'طريقة العمل' : 'How it works'}
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.02em] text-[#141916]">
            {isAr ? 'ثلاث خطوات واضحة' : 'Three straightforward steps'}
          </h2>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[18px] inset-x-0 h-px bg-[#141916]/12"
          >
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: prefersReduced ? 0 : 0.9, ease: PRECISION_EASE }}
              className="h-full w-full origin-left rtl:origin-right bg-[#163a2c]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {STEPS.map((step, idx) => (
              <Reveal key={step.index} delay={idx * 0.08} y={12} className="relative">
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#163a2c]/30 bg-[#f7f5ef] font-mono text-[12px] font-medium text-[#163a2c] tabular-nums">
                    {step.index}
                  </span>
                  <span className="md:hidden h-px flex-1 bg-[#141916]/12" aria-hidden="true" />
                </div>

                <h3 className="font-display mt-4 text-[21px] leading-[1.22] text-[#141916]">
                  {isAr ? step.titleAr : step.titleEn}
                </h3>
                <p className="mt-2 max-w-[36ch] text-[14px] leading-[1.6] text-[#4c554f]">
                  {isAr ? step.bodyAr : step.bodyEn}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
