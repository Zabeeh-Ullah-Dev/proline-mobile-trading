import { Reveal, RuleDraw } from './MotionPrimitives.jsx';

const STEPS = [
  {
    index: '01',
    titleEn: 'Contact us on WhatsApp.',
    titleAr: 'تواصل معنا عبر واتساب.',
    bodyEn:
      'Share your phone model and the issue using our quick message builder or direct chat.',
    bodyAr:
      'شارك نوع هاتفك والمشكلة عبر أداة تجهيز الرسالة أو المحادثة المباشرة.',
  },
  {
    index: '02',
    titleEn: 'Confirm repair details.',
    titleAr: 'أكد تفاصيل الإصلاح.',
    bodyEn:
      'Our team replies with next steps, availability, and what to expect before you visit.',
    bodyAr:
      'نرد عليك بالخطوات التالية والتوافر وكل ما تحتاج معرفته قبل الحضور.',
  },
  {
    index: '03',
    titleEn: 'Visit our workshop.',
    titleAr: 'تفضل بزيارة الورشة.',
    bodyEn:
      "Bring your device to 25 Al Hudaiba Rd, Al Bada', Dubai for careful inspection and service.",
    bodyAr:
      'أحضر هاتفك إلى 25 شارع الحديبة، البدع، دبي للفحص الدقيق وتقديم الخدمة.',
  },
];

export default function HowItWorks({ locale }) {
  const isAr = locale === 'ar';

  return (
    <section
      id="how-it-works"
      className="border-t border-[#e2e4e0] bg-[#fafafa] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal className="mb-14">
          <p className="mb-3 text-[13px] text-[#5a605c]">
            {isAr ? 'طريقة العمل' : 'How it works'}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
            {isAr ? 'ثلاث خطوات واضحة.' : 'Three straightforward steps.'}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {STEPS.map((step, idx) => (
            <div key={step.index}>
              <RuleDraw delay={idx * 0.1} className="h-px w-full bg-[#111312]" />
              <Reveal delay={idx * 0.1 + 0.08} y={16} className="pt-6">
                <span className="font-mono text-[13px] text-[#1b4332] tabular-nums">
                  {step.index}
                </span>
                <h3 className="font-display mt-3 text-[23px] leading-[1.22] text-[#111312]">
                  {isAr ? step.titleAr : step.titleEn}
                </h3>
                <p className="mt-3 max-w-[36ch] text-[14px] leading-[1.65] text-[#5a605c]">
                  {isAr ? step.bodyAr : step.bodyEn}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
