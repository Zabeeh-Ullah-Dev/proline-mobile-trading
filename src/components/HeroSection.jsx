import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import {
  VERIFIED_RATING,
  VERIFIED_REVIEW_COUNT,
  buildWhatsappUrl,
} from '../lib/repairLogic';
import {
  BlurWordReveal,
  CountUp,
  MagneticButton,
  PRECISION_EASE,
} from './MotionPrimitives.jsx';

const LAYER_LABELS = [
  { num: '01', en: 'OLED Display', ar: 'شاشة OLED' },
  { num: '02', en: 'Camera Optics', ar: 'وحدة الكاميرا' },
  { num: '03', en: 'Battery Cell', ar: 'خلية البطارية' },
  { num: '04', en: 'Motherboard', ar: 'اللوحة الأم' },
  { num: '05', en: 'Titanium Frame', ar: 'الإطار المعدني' },
];

export default function HeroSection({ locale, onBookRepair }) {
  const isAr = locale === 'ar';
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-driven horizontal & vertical separation across the 5 layers
  const sFrameY = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const sBoardY = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const sBattY = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const sCamY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const sOledY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  // Smooth pointer tilt (2-4 deg) & layered parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 22 });

  const tiltY = useTransform(smoothX, [-1, 1], [-4, 4]);
  const tiltX = useTransform(smoothY, [-1, 1], [3, -3]);

  const l1X = useTransform(smoothX, [-1, 1], [-3, 3]);
  const l1Y = useTransform(smoothY, [-1, 1], [-3, 3]);
  const l2X = useTransform(smoothX, [-1, 1], [-7, 7]);
  const l2Y = useTransform(smoothY, [-1, 1], [-6, 6]);
  const l3X = useTransform(smoothX, [-1, 1], [-12, 12]);
  const l3Y = useTransform(smoothY, [-1, 1], [-9, 9]);
  const l4X = useTransform(smoothX, [-1, 1], [-17, 17]);
  const l4Y = useTransform(smoothY, [-1, 1], [-12, 12]);
  const l5X = useTransform(smoothX, [-1, 1], [-22, 22]);
  const l5Y = useTransform(smoothY, [-1, 1], [-15, 15]);

  const handlePointerMove = (e) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, nx)));
    mouseY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const headline = isAr
    ? 'صيانة هواتف دقيقة بمعيار مختبر المستقبل'
    : 'Precision phone repair, built for what comes next';

  const waHeroUrl = buildWhatsappUrl(
    isAr
      ? 'مرحباً برولاين لتجارة الهواتف المتحركة، أود حجز فحص وصيانة لهاتفي في السطوة.'
      : 'Hello Proline Mobile Trading, I would like to book a phone inspection and repair in Al Satwa.'
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="bg-[#f7f5ef] pt-6 pb-12 md:pt-10 md:pb-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Text column — staggered rise sequence */}
          <div className="lg:col-span-5">
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: PRECISION_EASE }}
              className="mb-4 inline-flex items-center gap-2 text-[13px] font-medium text-[#4c554f]"
            >
              <span className="h-2 w-2 rounded-full bg-[#34d399]" aria-hidden="true" />
              <span>
                {isAr ? 'السطوة، دبي · 25 شارع الحديبة' : 'Al Satwa, Dubai · 25 Al Hudaiba Rd'}
              </span>
            </motion.p>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.06] tracking-[-0.028em] text-[#141916]">
              <BlurWordReveal text={headline} delay={0.05} />
            </h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.28, ease: PRECISION_EASE }}
              className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.65] text-[#4c554f]"
            >
              {isAr
                ? 'تشخيص دقيق، قطع مختارة بعناية، وحجز مباشر عبر واتساب في قلب السطوة، دبي.'
                : 'Careful component diagnostics, precision smartphone repair, and direct WhatsApp booking in Al Satwa, Dubai.'}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.38, ease: PRECISION_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                onClick={onBookRepair}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#163a2c] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#0f291f] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2c]"
              >
                <span>{isAr ? 'احجز إصلاحاً' : 'Book a repair'}</span>
                <ArrowRight
                  className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`}
                  strokeWidth={1.5}
                />
              </MagneticButton>

              <a
                href={waHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#141916]/15 bg-white px-6 py-3 text-[14px] font-medium text-[#141916] hover:border-[#163a2c]/50 hover:text-[#163a2c] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#163a2c]" strokeWidth={1.5} />
                <span>{isAr ? 'واتساب مباشر' : 'WhatsApp booking'}</span>
              </a>
            </motion.div>

            {/* Verified aggregate proof */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.48 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#141916]/10 pt-5 text-[13.5px] text-[#4c554f]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#141916] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#163a2c] text-[#163a2c]" strokeWidth={1.5} />
                <bdi dir="ltr">
                  <CountUp target={4.9} decimals={1} /> / 5
                </bdi>
              </span>
              <span className="text-[#67706a]" aria-hidden="true">·</span>
              <span>
                <span className="font-mono font-medium text-[#141916] tabular-nums">
                  <CountUp target={VERIFIED_REVIEW_COUNT} />
                </span>{' '}
                {isAr ? 'تقييماً موثقاً على خرائط قوقل' : 'verified Google reviews'}
              </span>
            </motion.div>
          </div>

          {/* Right column: Wide, clearly fanned-out 5-layer exploded phone instrument */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-7"
          >
            <div className="relative rounded-2xl border border-[#141916]/12 bg-[#0d1512] p-5 sm:p-7 shadow-[0_28px_72px_-26px_rgba(13,21,18,0.48)] overflow-hidden">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 editorial-grain" />

              {/* Header telemetry bar */}
              <div className="relative z-10 mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#e5c99c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                  <span>{isAr ? 'تشريح طبقات الهاتف' : 'Exploded hardware architecture'}</span>
                </div>
                <span className="font-mono text-[11.5px] text-[#b5c4bc] tabular-nums">
                  <bdi dir="ltr">{VERIFIED_RATING} ★ · {VERIFIED_REVIEW_COUNT}</bdi>
                </span>
              </div>

              {/* Fanned 5-layer stage + legible 01-05 index legend */}
              <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                {/* Exploded 5-layer visual — wide diagonal spread so EVERY layer shows clearly */}
                <motion.div
                  style={
                    prefersReduced
                      ? undefined
                      : {
                          rotateX: tiltX,
                          rotateY: tiltY,
                          transformPerspective: 1000,
                        }
                  }
                  className="sm:col-span-8 relative mx-auto h-[290px] w-full max-w-[390px] sm:h-[310px]"
                  aria-label={
                    isAr
                      ? 'رسم تفاعلي مفكك يظهر الشاشة، الكاميرا، البطارية، اللوحة الأم، والإطار المعدني'
                      : 'Interactive exploded view showing OLED Display, Camera Optics, Battery Cell, Motherboard, and Titanium Frame'
                  }
                >
                  {/* 05 Titanium Frame (back-most, shifted far right/bottom) */}
                  <motion.div
                    style={prefersReduced ? undefined : { x: l1X, y: l1Y, translateY: sFrameY }}
                    className="absolute bottom-2 end-2 h-[210px] w-[124px] sm:h-[228px] sm:w-[136px] rounded-[22px] border border-[#e5c99c]/55 bg-[#121e19] p-2.5 flex flex-col justify-between shadow-lg"
                  >
                    <span className="font-mono text-[11px] font-medium text-[#e5c99c] self-end">05</span>
                    <div className="my-auto mx-1 h-24 rounded-[14px] border border-white/12 bg-[#0d1512]/70" />
                    <span className="font-mono text-[10.5px] text-[#e5c99c] self-end">
                      {isAr ? 'الإطار' : 'Frame'}
                    </span>
                  </motion.div>

                  {/* 04 Motherboard / Logic Board */}
                  <motion.div
                    style={prefersReduced ? undefined : { x: l2X, y: l2Y, translateY: sBoardY }}
                    className="absolute bottom-5 end-[58px] sm:end-[72px] h-[204px] w-[120px] sm:h-[220px] sm:w-[130px] rounded-[20px] border border-[#34d399]/40 bg-[#11241c] p-2.5 flex flex-col justify-between shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-[#34d399]">04</span>
                      <span className="h-2 w-2 rounded-full bg-[#34d399]/70" />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 my-auto">
                      <div className="col-span-2 h-9 rounded-md border border-[#e5c99c]/45 bg-[#0d1512] flex items-center justify-center font-mono text-[10px] text-[#e5c99c]">
                        SoC
                      </div>
                      <div className="h-8 rounded-md border border-white/15 bg-[#0d1512]/80" />
                      <div className="h-8 rounded-md border border-white/15 bg-[#0d1512]/80" />
                    </div>
                    <span className="font-mono text-[10.5px] text-[#cfe0d7]">
                      {isAr ? 'اللوحة' : 'Board'}
                    </span>
                  </motion.div>

                  {/* 03 Battery Cell */}
                  <motion.div
                    style={prefersReduced ? undefined : { x: l3X, y: l3Y, translateY: sBattY }}
                    className="absolute bottom-9 end-[114px] sm:end-[138px] h-[196px] w-[114px] sm:h-[212px] sm:w-[122px] rounded-[18px] border border-[#e5c99c]/55 bg-[#183025] p-2.5 flex flex-col justify-between shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-[#e5c99c]">03</span>
                      <span className="font-mono text-[9.5px] text-[#34d399]">Li-ion</span>
                    </div>
                    <div className="my-auto flex h-12 w-full items-center justify-center rounded-lg border border-[#e5c99c]/30 bg-[#0d1512]/50 font-mono text-[11px] text-[#e5c99c]">
                      + / −
                    </div>
                    <span className="font-mono text-[10.5px] text-[#f2ece0]">
                      {isAr ? 'البطارية' : 'Battery'}
                    </span>
                  </motion.div>

                  {/* 02 Camera Optics Module */}
                  <motion.div
                    style={prefersReduced ? undefined : { x: l4X, y: l4Y, translateY: sCamY }}
                    className="absolute top-3 start-[78px] sm:start-[86px] h-[94px] w-[94px] rounded-[18px] border border-[#e5c99c]/65 bg-[#101c17] p-2 shadow-2xl flex flex-col justify-between z-20"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-medium text-[#e5c99c]">02</span>
                      <span className="font-mono text-[9.5px] text-[#b5c4bc]">Optics</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 w-full">
                      <div className="aspect-square rounded-full border border-[#e5c99c]/60 bg-[#070d0a] flex items-center justify-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-[#34d399]/50" />
                      </div>
                      <div className="aspect-square rounded-full border border-[#e5c99c]/60 bg-[#070d0a]" />
                    </div>
                  </motion.div>

                  {/* 01 OLED Display (front-left, leaving all 4 layers behind it exposed!) */}
                  <motion.div
                    style={prefersReduced ? undefined : { x: l5X, y: l5Y, translateY: sOledY }}
                    className="absolute top-8 start-1 h-[214px] w-[122px] sm:h-[228px] sm:w-[132px] rounded-[22px] border border-white/25 bg-gradient-to-b from-[#1e4232] via-[#12271e] to-[#0d1512] p-3 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between z-30"
                  >
                    <div
                      aria-hidden="true"
                      className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#34d399] to-transparent shadow-[0_0_14px_#34d399]"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-[#34d399]">01</span>
                      <span className="font-mono text-[10px] text-[#e5c99c]">OLED</span>
                    </div>
                    <div className="my-auto border-y border-white/12 py-3">
                      <p className="font-display text-[17px] leading-tight text-white">Proline</p>
                      <p className="mt-1 text-[11px] text-[#cfe0d7]">
                        {isAr ? 'جاهز للفحص' : 'Scan active'}
                      </p>
                    </div>
                    <span className="font-mono text-[10.5px] text-[#b5c4bc]">
                      {isAr ? 'الشاشة' : 'Display'}
                    </span>
                  </motion.div>
                </motion.div>

                {/* Crisp, unobstructed 01-05 layer index */}
                <ol className="sm:col-span-4 space-y-2.5 border-t border-white/10 pt-4 sm:border-t-0 sm:border-s sm:ps-5 sm:pt-0">
                  {LAYER_LABELS.map((layer, idx) => (
                    <motion.li
                      key={layer.num}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: isAr ? -8 : 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.25 + idx * 0.07, ease: PRECISION_EASE }}
                      className="flex items-center gap-3 text-[13px]"
                    >
                      <span className="font-mono text-[12px] font-medium text-[#e5c99c] tabular-nums w-6 shrink-0">
                        {layer.num}
                      </span>
                      <span className="text-[#eef2ef]">{isAr ? layer.ar : layer.en}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Fast-loading LCP Studio Flatlay Showcase — tighter editorial framing */}
        <figure className="mt-8 md:mt-10">
          <div className="relative aspect-[16/9] max-h-[380px] w-full overflow-hidden rounded-2xl border border-[#141916]/12 bg-[#131d19] shadow-[0_18px_48px_-24px_rgba(13,21,18,0.3)]">
            <picture>
              <source srcSet="/images/hero-flatlay-1200.avif" type="image/avif" />
              <source
                srcSet="/images/hero-flatlay-640.webp 640w, /images/hero-flatlay-1200.webp 1200w"
                sizes="(max-width: 768px) 100vw, 1320px"
                type="image/webp"
              />
              <img
                src="/images/hero-flatlay-1200.webp"
                alt="Overhead studio photograph of a disassembled titanium smartphone alongside precision tools on a deep forest-green mat"
                width={1200}
                height={675}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center scale-[1.03]"
              />
            </picture>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 editorial-grain" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1512]/80 via-[#0d1512]/15 to-transparent px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="font-medium text-[#e5c99c]">
                {isAr ? 'برولاين · السطوة، دبي' : 'Proline Mobile Trading · Al Satwa, Dubai'}
              </span>
              <span className="text-[#d4dfd8]">
                {isAr ? 'صورة توضيحية' : 'Illustrative imagery'}
              </span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
