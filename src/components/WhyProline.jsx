import { Reveal, RuleDraw } from './MotionPrimitives.jsx';

const PILLARS = [
  {
    index: '01',
    titleEn: 'Skilled technicians',
    titleAr: 'فنيون متمرسون',
    bodyEn:
      'Hands-on experience across everyday smartphone issues, from cracked displays and worn batteries to charging port and camera faults.',
    bodyAr:
      'خبرة عملية في إصلاح الأعطال اليومية للهواتف، من الشاشات المكسورة والبطاريات إلى منافذ الشحن والكاميرات.',
  },
  {
    index: '02',
    titleEn: 'Careful diagnostics',
    titleAr: 'تشخيص دقيق قبل البدء',
    bodyEn:
      'Every device is inspected before repair work begins so you understand the issue and decide how you would like to proceed.',
    bodyAr:
      'يتم فحص الجهاز بعناية قبل أي عمل لتوضيح المشكلة وتأكيد التفاصيل معك أولاً.',
  },
  {
    index: '03',
    titleEn: 'Direct WhatsApp communication',
    titleAr: 'تواصل مباشر عبر واتساب',
    bodyEn:
      'Message our team directly on WhatsApp to describe your phone problem, share the model, and coordinate your visit.',
    bodyAr:
      'تواصل مع فريقنا مباشرة عبر واتساب لمشاركة نوع الهاتف والمشكلة وتنسيق زيارتك بسهولة.',
  },
  {
    index: '04',
    titleEn: 'Local Al Satwa presence',
    titleAr: 'موقع معروف في السطوة',
    bodyEn:
      "Visit our shop at 25 Al Hudaiba Rd, Al Bada', Dubai — straightforward to reach with direct Google Maps navigation.",
    bodyAr:
      'تفضل بزيارتنا في 25 شارع الحديبة، البدع، السطوة، دبي مع سهولة الوصول عبر خرائط جوجل.',
  },
];

export default function WhyProline({ locale }) {
  const isAr = locale === 'ar';

  return (
    <section
      id="why"
      className="border-t border-[#e2e4e0] bg-[#f1f2f0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal className="mb-12">
          <p className="mb-3 text-[13px] text-[#5a605c]">
            {isAr ? 'لماذا برولاين' : 'Why Proline'}
          </p>
          <h2 className="font-display max-w-[18ch] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
            {isAr ? 'أساسيات متينة بدون تعقيد.' : 'Dependable fundamentals, done right.'}
          </h2>
        </Reveal>

        {/* Architectural hairline ledger with animated rule draws */}
        <div>
          <RuleDraw className="h-px w-full bg-[#d5d9d3]" />
          {PILLARS.map((item, idx) => (
            <div key={item.index}>
              <Reveal
                delay={idx * 0.06}
                y={16}
                className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-mono text-[13px] text-[#5a605c] tabular-nums md:col-span-1">
                  {item.index}
                </span>
                <h3 className="font-display text-[22px] leading-[1.25] text-[#111312] md:col-span-4">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="max-w-[56ch] text-[15px] leading-[1.65] text-[#5a605c] md:col-span-7">
                  {isAr ? item.bodyAr : item.bodyEn}
                </p>
              </Reveal>
              <RuleDraw delay={idx * 0.06 + 0.08} className="h-px w-full bg-[#d5d9d3]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
