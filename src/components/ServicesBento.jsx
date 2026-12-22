import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { buildWhatsappUrl } from '../lib/repairLogic';
import { ClipReveal, PRECISION_EASE, Reveal } from './MotionPrimitives.jsx';

const SERVICE_META = {
  'oled-display': {
    image: '/images/service-oled.webp',
    alt: 'Macro photograph of a smartphone glass OLED display assembly',
    titleAr: 'استبدال الشاشة',
    descEn: 'Display glass and screen replacements for cracked, dim, or unresponsive phones.',
    descAr: 'استبدال الشاشات الزجاجية ولوحات العرض للشاشات المكسورة أو غير المستجيبة.',
    inspectEn: 'Touch digitizer, brightness uniformity & frame seating',
    inspectAr: 'استجابة اللمس، تناسق الإضاءة، وثبات الإطار',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10] lg:aspect-auto lg:h-[310px]',
  },
  'battery-cell': {
    image: '/images/service-battery.webp',
    alt: 'Macro studio photograph of a smartphone battery cell',
    titleAr: 'استبدال البطارية',
    descEn: 'Replacement cells for rapid drain, unexpected shutdowns, or aging batteries.',
    descAr: 'استبدال البطاريات للهواتف التي تعاني من سرعة النفاد أو التوقف المفاجئ.',
    inspectEn: 'Charge cycle health, thermal behavior & connector fit',
    inspectAr: 'كفاءة الشحن، استقرار الحرارة، وسلامة الموصل',
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[310px]',
  },
  'charging-port': {
    image: '/images/service-port.webp',
    alt: 'Close-up photograph of a titanium smartphone USB-C charging port',
    titleAr: 'إصلاح منفذ الشحن',
    descEn: 'Port cleaning, inspection, and assembly replacement when cables lose connection.',
    descAr: 'تنظيف وفحص واستبدال منفذ الشحن عند ضعف التوصيل أو توقف الشحن.',
    inspectEn: 'Pin alignment, debris clearance & steady power draw',
    inspectAr: 'سلامة الأسنان الداخلية، التنظيف، وثبات تيار الشحن',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[230px]',
  },
  'liquid-recovery': {
    image: '/images/service-liquid.webp',
    alt: 'Macro photograph of water droplets on dark glass',
    titleAr: 'معالجة أضرار الماء',
    descEn: 'Careful internal inspection, cleaning, and drying after moisture exposure.',
    descAr: 'فحص داخلي دقيق وتنظيف وتجفيف للهواتف المتعرضة للماء أو الرطوبة.',
    inspectEn: 'Internal moisture traces, corrosion check & board drying',
    inspectAr: 'تتبع الرطوبة الداخلية، فحص الأكسدة، وتجفيف اللوحة',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[230px]',
  },
  'camera-optics': {
    image: '/images/service-camera.webp',
    alt: 'Close-up photograph of a flagship multi-lens smartphone camera module',
    titleAr: 'إصلاح الكاميرا',
    descEn: 'Rear lens glass and camera module replacements for cracks or focus faults.',
    descAr: 'استبدال زجاج العدسات ووحدات الكاميرا لحل مشاكل الضبابية أو الكسر.',
    inspectEn: 'Autofocus clarity, optical stabilization & lens glass seal',
    inspectAr: 'دقة التركيز التلقائي، ثبات العدسة، وإحكام الزجاج',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[230px]',
  },
  'logic-board': {
    image: '/images/service-software.webp',
    alt: 'Smartphone on pale stone showing clean diagnostic readouts',
    titleAr: 'تشخيص أعطال النظام',
    descEn: 'Troubleshooting for boot loops, update failures, freezes, and deeper board faults.',
    descAr: 'تشخيص أعطال التحديثات وتجمد النظام وإعادة التشغيل وأعطال اللوحة الدقيقة.',
    inspectEn: 'System logs, boot sequence & power rail diagnostics',
    inspectAr: 'فحص سجل النظام، تسلسل الإقلاع، ودوائر الطاقة',
    span: 'lg:col-span-12',
    aspect: 'aspect-[16/9] lg:aspect-[21/6]',
  },
};

function ScreenComparisonSlider({ isAr }) {
  const [position, setPosition] = useState(50);
  const prefersReduced = useReducedMotion();
  const sliderRef = useRef(null);
  const inView = useInView(sliderRef, { once: true, amount: 0.4 });
  const nudgedRef = useRef(false);

  // One-time gentle nudge hint when entering viewport
  useEffect(() => {
    if (!inView || prefersReduced || nudgedRef.current) return;
    nudgedRef.current = true;
    const t1 = window.setTimeout(() => setPosition(58), 250);
    const t2 = window.setTimeout(() => setPosition(44), 700);
    const t3 = window.setTimeout(() => setPosition(50), 1150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [inView, prefersReduced]);

  return (
    <div
      ref={sliderRef}
      className="mb-10 rounded-2xl border border-[#141916]/12 bg-[#0d1512] p-5 sm:p-7 text-white shadow-[0_24px_60px_-28px_rgba(13,21,18,0.45)]"
    >
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="font-mono text-[12px] font-medium text-[#e5c99c]">
            {isAr ? 'مقارنة تفاعلية' : 'Before and after'}
          </p>
          <h3 className="font-display mt-3 text-[26px] leading-[1.18] text-white">
            {isAr
              ? 'من شاشة متصدعة إلى وضوح كامل'
              : 'From cracked glass to restored clarity'}
          </h3>
          <p className="mt-3 text-[14px] leading-[1.65] text-[#c5d2cb]">
            {isAr
              ? 'اسحب الفاصل أو استخدم أسهم لوحة المفاتيح للمقارنة بين الزجاج المتصدع والشاشة السليمة.'
              : 'Drag the divider or use left and right arrow keys to compare a cracked glass panel with a restored display.'}
          </p>
          {/* External technical captions — clean separation from slider visual */}
          <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/12 pt-4 text-[12.5px]">
            <div>
              <dt className="font-mono text-[11px] text-[#e5c99c]">
                {isAr ? 'قبل' : 'Before'}
              </dt>
              <dd className="mt-0.5 text-[#eef2ef]">
                {isAr ? 'زجاج متصدع واستجابة متقطعة' : 'Fractured glass & uneven touch'}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[#34d399]">
                {isAr ? 'بعد' : 'After'}
              </dt>
              <dd className="mt-0.5 text-[#eef2ef]">
                {isAr ? 'زجاج نظيف ومعايرة كاملة' : 'Clean glass & calibrated touch'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          {/* Interactive comparison surface — ONLY clean BEFORE and AFTER chips inside */}
          <div
            className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-xl border border-white/15 bg-[#111c17] focus-within:ring-2 focus-within:ring-[#34d399] focus-within:ring-offset-2 focus-within:ring-offset-[#0d1512]"
            dir="ltr"
          >
            {/* AFTER layer (pristine deep-emerald OLED glass surface) */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1f4d3a] via-[#10261d] to-[#0a130f]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 65% 55% at 58% 42%, rgba(52,211,153,0.18), transparent 70%)',
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-6 left-1/2 -translate-x-1/2 w-[58%] max-w-[300px] rounded-[24px] border border-[#e5c99c]/45 bg-gradient-to-b from-[#1a4030] to-[#0c1813] shadow-2xl"
              >
                <div className="mx-auto mt-3 h-1.5 w-14 rounded-full bg-white/25" />
                <div className="mx-auto mt-auto absolute bottom-3 inset-x-0 flex justify-center">
                  <span className="h-1 w-20 rounded-full bg-white/25" />
                </div>
              </div>
              <span className="absolute top-3.5 right-3.5 rounded-lg border border-[#34d399]/40 bg-[#0d1512]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#34d399]">
                {isAr ? 'بعد' : 'AFTER'}
              </span>
            </div>

            {/* BEFORE layer (fractured dark glass) */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#232725] via-[#151817] to-[#0c0e0d]"
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
                transition: nudgedRef.current ? 'clip-path 0.35s cubic-bezier(0.22,1,0.36,1)' : undefined,
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-y-6 left-1/2 -translate-x-1/2 w-[58%] max-w-[300px] rounded-[24px] border border-white/20 bg-[#191c1b] overflow-hidden shadow-2xl"
              >
                <svg
                  viewBox="0 0 300 220"
                  className="h-full w-full opacity-90"
                  fill="none"
                >
                  <path
                    d="M110 26 L142 78 L118 128 L168 178 L205 214"
                    stroke="rgba(255,255,255,0.82)"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M142 78 L215 48 L272 72"
                    stroke="rgba(255,255,255,0.62)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M142 78 L62 104 L18 142"
                    stroke="rgba(255,255,255,0.52)"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M118 128 L56 172"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="0.95"
                  />
                  <path
                    d="M142 78 L188 126 L258 148"
                    stroke="rgba(255,255,255,0.38)"
                    strokeWidth="0.9"
                  />
                  <circle cx="142" cy="78" r="6" fill="rgba(255,255,255,0.22)" />
                </svg>
                <div className="mx-auto mt-3 absolute top-0 inset-x-0 flex justify-center">
                  <span className="h-1.5 w-14 rounded-full bg-white/15" />
                </div>
              </div>
              <span className="absolute top-3.5 left-3.5 rounded-lg border border-[#e5c99c]/45 bg-[#0d1512]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#e5c99c]">
                {isAr ? 'قبل' : 'BEFORE'}
              </span>
            </div>

            {/* Divider line & tactile handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#e5c99c] shadow-[0_0_12px_rgba(229,201,156,0.65)]"
              style={{
                left: `${position}%`,
                transition: nudgedRef.current ? 'left 0.35s cubic-bezier(0.22,1,0.36,1)' : undefined,
              }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#e5c99c] bg-[#0d1512] text-[#e5c99c] shadow-lg">
                <MoveHorizontal className="h-4 w-4" strokeWidth={1.75} />
              </div>
            </div>

            {/* Native accessible keyboard & drag range input */}
            <input
              type="range"
              min={8}
              max={92}
              value={position}
              onChange={(e) => {
                nudgedRef.current = true;
                setPosition(Number(e.target.value));
              }}
              aria-label={
                isAr
                  ? 'شريط مقارنة الشاشة المكسورة والشاشة المصلحة'
                  : 'Compare cracked screen before and repaired screen after'
              }
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mt-2.5 text-end font-mono text-[11px] text-[#b5c4bc] tabular-nums">
            <bdi dir="ltr">{position}%</bdi> · {isAr ? 'صورة تمثيلية للمقارنة' : 'Illustrative comparison'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ServiceTile({ service, idx, meta, isAr, onSelectForFinder }) {
  const prefersReduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  const title = isAr ? meta.titleAr : service.title;
  const description = isAr ? meta.descAr : meta.descEn;
  const inspectNote = isAr ? meta.inspectAr : meta.inspectEn;
  const waText = isAr
    ? `مرحباً برولاين لتجارة الهواتف المتحركة، أود الاستفسار عن ${meta.titleAr} لهاتفي [نوع الهاتف].`
    : `Hello Proline Mobile Trading, I would like to inquire about ${service.title} for my [Phone Model].`;
  const isWide = service.id === 'logic-board';

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: prefersReduced ? 0 : 0.45,
        delay: (idx % 3) * 0.06,
        ease: PRECISION_EASE,
      }}
      onClick={() => setExpanded((prev) => !prev)}
      className={`${meta.span} group relative flex flex-col rounded-2xl border border-[#141916]/9 bg-white p-4 sm:p-5 shadow-[0_1px_3px_rgba(13,21,18,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#163a2c]/35 hover:shadow-[0_16px_40px_-20px_rgba(22,58,44,0.22)]`}
    >
      <ClipReveal className={`relative w-full overflow-hidden rounded-xl bg-[#efeae0] ${meta.aspect}`}>
        <img
          src={meta.image}
          alt={meta.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 editorial-grain" />
      </ClipReveal>

      <div
        className={`relative z-10 mt-4 flex flex-1 flex-col justify-between gap-4 ${
          isWide ? 'md:flex-row md:items-end' : ''
        }`}
      >
        <div className="min-w-0">
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[12px] font-medium text-[#163a2c] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-[21px] leading-[1.2] text-[#141916]">
                {title}
              </h3>
            </div>
            <span className="text-[11.5px] font-medium text-[#4c554f] bg-[#f7f5ef] border border-[#141916]/8 px-2.5 py-0.5 rounded-lg shrink-0">
              {service.componentTier}
            </span>
          </div>

          <p className="max-w-[54ch] text-[14px] leading-[1.6] text-[#4c554f]">
            {description}
          </p>

          <div
            className={`mt-2.5 overflow-hidden transition-[max-height,opacity] duration-200 ${
              expanded ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100'
            }`}
          >
            <p className="border-t border-[#141916]/8 pt-2 text-[12.5px] text-[#163a2c]">
              <span className="text-[#4c554f]">{isAr ? 'الفحص: ' : 'Bench check: '}</span>
              {inspectNote}
            </p>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-3 pt-1 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={buildWhatsappUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="group/wa inline-flex items-center gap-1.5 rounded-lg bg-[#163a2c] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#0f291f] transition-colors whitespace-nowrap"
          >
            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </a>
          <button
            type="button"
            onClick={() => onSelectForFinder(service.id)}
            aria-label={`Select ${service.title} in repair finder`}
            className="rounded-lg border border-[#141916]/12 bg-[#f7f5ef] px-3.5 py-2 text-[13px] font-medium text-[#141916] hover:border-[#163a2c]/45 hover:text-[#163a2c] transition-colors whitespace-nowrap cursor-pointer"
          >
            {isAr ? 'اختر في الأداة' : 'Select in finder'}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ServicesBento({ locale, services, onSelectForFinder }) {
  const isAr = locale === 'ar';

  return (
    <section
      id="services"
      className="scroll-mt-16 border-t border-[#141916]/8 bg-[#f7f5ef] py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-[13px] font-medium text-[#163a2c]">
              {isAr ? 'خدمات الصيانة' : 'Repair services'}
            </p>
            <h2 className="font-display max-w-[18ch] text-[clamp(1.95rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.02em] text-[#141916]">
              {isAr ? 'عناية دقيقة لكل مكوّن أساسي' : 'Careful work for every core component'}
            </h2>
          </div>
          <p className="max-w-[40ch] text-[14px] leading-[1.6] text-[#4c554f]">
            {isAr
              ? 'اختر أي خدمة للاستفسار المباشر عبر واتساب أو لإعداد رسالتك في أداة تحديد العطل.'
              : 'Select any service to ask on WhatsApp or load it directly into the repair finder.'}
          </p>
        </Reveal>

        <ScreenComparisonSlider isAr={isAr} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {services.map((service, idx) => {
            const meta = SERVICE_META[service.id] ?? {
              image: '/images/service-oled.webp',
              alt: service.title,
              titleAr: service.title,
              descEn: service.description,
              descAr: service.description,
              inspectEn: 'Physical bench inspection',
              inspectAr: 'فحص عملي على المنصة',
              span: 'lg:col-span-4',
              aspect: 'aspect-[4/3]',
            };

            return (
              <ServiceTile
                key={service.id}
                service={service}
                idx={idx}
                meta={meta}
                isAr={isAr}
                onSelectForFinder={onSelectForFinder}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
