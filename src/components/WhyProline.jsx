import { Reveal, RuleDraw } from './MotionPrimitives.jsx';

const PILLARS = [
  {
    index: '01',
    titleEn: 'Skilled technicians',
    titleAr: 'فنيون متمرسون',
    bodyEn: 'Hands-on experience across displays, batteries, ports, cameras, and software.',
    bodyAr: 'خبرة عملية في الشاشات والبطاريات ومنافذ الشحن والكاميرات والنظام.',
  },
  {
    index: '02',
    titleEn: 'Careful diagnostics',
    titleAr: 'تشخيص قبل البدء',
    bodyEn: 'Every phone is inspected first so you confirm details before repair work starts.',
    bodyAr: 'يتم فحص الهاتف أولاً لتوضيح المشكلة وتأكيد التفاصيل قبل أي عمل.',
  },
  {
    index: '03',
    titleEn: 'Direct WhatsApp',
    titleAr: 'تواصل عبر واتساب',
    bodyEn: 'Share your model and fault directly with our Al Satwa team to coordinate your visit.',
    bodyAr: 'شارك نوع هاتفك والمشكلة مباشرة مع فريق السطوة لتنسيق زيارتك.',
  },
  {
    index: '04',
    titleEn: 'Al Satwa location',
    titleAr: 'موقع في السطوة',
    bodyEn: "25 Al Hudaiba Rd, Al Bada', Dubai — easy to reach via Google Maps.",
    bodyAr: '25 شارع الحديبة، البدع، دبي مع سهولة الوصول عبر خرائط قوقل.',
  },
];

export default function WhyProline({ locale }) {
  const isAr = locale === 'ar';

  return (
    <section
      id="why"
      className="border-t border-[#141916]/8 bg-[#efeae0] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-[13px] font-medium text-[#163a2c]">
              {isAr ? 'لماذا برولاين' : 'Why Proline'}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.02em] text-[#141916]">
              {isAr ? 'أساسيات متينة بدون تعقيد' : 'Dependable fundamentals, done right'}
            </h2>
          </div>
        </Reveal>

        <RuleDraw className="h-px w-full bg-[#141916]/12" />
        <div className="grid grid-cols-1 divide-y divide-[#141916]/10 md:grid-cols-2 md:divide-y-0 md:gap-x-12">
          {PILLARS.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.05}
              y={12}
              className="flex items-start gap-4 py-5 md:border-b md:border-[#141916]/10"
            >
              <span className="font-mono text-[12px] font-medium text-[#163a2c] tabular-nums mt-1 shrink-0">
                {item.index}
              </span>
              <div>
                <h3 className="font-display text-[20px] leading-[1.25] text-[#141916]">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#4c554f]">
                  {isAr ? item.bodyAr : item.bodyEn}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
