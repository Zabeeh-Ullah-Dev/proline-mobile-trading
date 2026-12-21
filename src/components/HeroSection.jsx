import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { VERIFIED_RATING, VERIFIED_REVIEW_COUNT } from '../lib/repairLogic';
import { PRECISION_EASE } from './MotionPrimitives.jsx';
import heroSwissFlatlay from '../assets/images/hero_swiss_flatlay_1797866998705.jpg';

export default function HeroSection({ locale, onBookRepair, onExploreServices }) {
  const isAr = locale === 'ar';
  const figureRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section id="top" className="bg-[#fafafa] pt-10 pb-20 md:pt-14 md:pb-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Asymmetric editorial headline band sitting above full-width daylight photograph */}
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: PRECISION_EASE }}
              className="mb-4 text-[13px] text-[#5a605c]"
            >
              {isAr ? 'السطوة، دبي · 25 شارع الحديبة' : 'Al Satwa, Dubai · 25 Al Hudaiba Rd'}
            </motion.p>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: '28%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: PRECISION_EASE }}
                className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.025em] text-[#111312]"
              >
                {isAr ? 'هاتفك يستحق حياة ثانية.' : 'Your phone deserves a second life.'}
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: PRECISION_EASE }}
            className="flex flex-col items-start gap-6 lg:col-span-5 lg:pb-1"
          >
            <p className="max-w-[44ch] text-[15px] leading-[1.65] text-[#5a605c]">
              {isAr
                ? 'إصلاحات دقيقة للهواتف الذكية وتشخيص متقن وخدمة موثوقة في قلب السطوة، دبي.'
                : 'Precision smartphone repairs, expert diagnostics and dependable service in the heart of Al Satwa, Dubai.'}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={onBookRepair}
                className="rounded-[2px] bg-[#1b4332] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#133124] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b4332]"
              >
                {isAr ? 'احجز إصلاحاً' : 'Book a repair'}
              </motion.button>

              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center gap-2 border-b border-[#111312] pb-1 text-[14px] font-medium text-[#111312] hover:text-[#1b4332] hover:border-[#1b4332] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b4332]"
              >
                <span>{isAr ? 'استكشف الخدمات' : 'Explore services'}</span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isAr
                      ? 'rotate-180 group-hover:-translate-x-1'
                      : 'group-hover:translate-x-1'
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex items-center gap-2 pt-1 text-[13px] text-[#5a605c]"
            >
              <span className="font-mono font-medium text-[#111312] tabular-nums" dir="ltr">
                {VERIFIED_RATING} / 5
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isAr
                  ? `من ${VERIFIED_REVIEW_COUNT} تقييماً على جوجل`
                  : `from ${VERIFIED_REVIEW_COUNT} verified Google reviews`}
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width architectural daylight photograph with optical scroll parallax */}
        <figure ref={figureRef} className="pt-6">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: PRECISION_EASE }}
            aria-hidden="true"
            className="mb-6 h-px w-full origin-left rtl:origin-right bg-[#e2e4e0] will-change-transform"
          />
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.85, delay: 0.18, ease: PRECISION_EASE }}
            className="aspect-[16/9] max-h-[560px] w-full overflow-hidden rounded-[2px] bg-[#f1f2f0]"
          >
            <motion.img
              src={heroSwissFlatlay}
              alt="Overhead studio photograph of a disassembled titanium smartphone alongside brushed steel tools on a deep forest-green mat"
              referrerPolicy="no-referrer"
              style={{ y: imageY, scale: imageScale }}
              className="h-full w-full object-cover object-center will-change-transform"
            />
          </motion.div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5a605c]">
            <span>
              {isAr ? 'برولاين لتجارة الهواتف المتحركة' : 'Proline Mobile Trading'}
            </span>
            <span>
              {isAr ? 'تصوير تحريري توضيحي للأجهزة' : 'Illustrative hardware editorial photography'}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
