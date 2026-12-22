import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MagneticButton, PRECISION_EASE } from './MotionPrimitives.jsx';

const NAV_ITEMS = [
  { id: 'services', en: 'Services', ar: 'الخدمات' },
  { id: 'finder', en: 'Repair finder', ar: 'تحديد العطل' },
  { id: 'workshop', en: 'Workshop', ar: 'الورشة' },
  { id: 'book', en: 'Track', ar: 'التتبع' },
  { id: 'contact', en: 'Contact', ar: 'التواصل' },
];

export default function Navbar({ locale, onToggleLocale, onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isAr = locale === 'ar';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#f7f5ef]/95 backdrop-blur-md border-b border-[#141916]/10'
          : 'bg-[#f7f5ef] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 md:px-10">
        {/* Flat precision brand mark */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163a2c]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0d1512] font-mono text-[12px] font-medium text-[#c9a97e]"
          >
            P
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[19px] font-medium tracking-[-0.02em] text-[#141916]">
              Proline
            </span>
            <span className="hidden sm:block text-[11px] text-[#67706a] mt-0.5">
              {isAr ? 'السطوة، دبي' : 'Al Satwa, Dubai'}
            </span>
          </span>
        </a>

        {/* Single-line navigation */}
        <nav
          aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative py-1 text-[14px] text-[#4c554f] hover:text-[#141916] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163a2c]"
            >
              {isAr ? item.ar : item.en}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left rtl:origin-right scale-x-0 bg-[#163a2c] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Language toggle & single primary CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={isAr ? 'Switch language to English' : 'Switch language to Arabic'}
            className="rounded-lg border border-[#141916]/12 bg-white px-3 py-1.5 text-[13px] font-medium text-[#4c554f] hover:border-[#163a2c]/40 hover:text-[#141916] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163a2c]"
          >
            {isAr ? 'EN' : 'عربي'}
          </button>
          <MagneticButton
            onClick={onBookClick}
            className="rounded-lg bg-[#163a2c] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#0f291f] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2c]"
          >
            {isAr ? 'احجز إصلاحاً' : 'Book repair'}
          </MagneticButton>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={isAr ? 'Switch language to English' : 'Switch language to Arabic'}
            className="rounded-lg border border-[#141916]/12 bg-white px-3 py-1.5 text-[13px] font-medium text-[#4c554f] hover:text-[#141916] whitespace-nowrap cursor-pointer min-h-[38px]"
          >
            {isAr ? 'EN' : 'عربي'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#141916]/12 bg-white text-[#141916] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a2c]"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" strokeWidth={1.5} /> : <Menu className="h-4.5 w-4.5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, opacity: scrolled ? 1 : 0 }}
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left rtl:origin-right bg-[#163a2c] transition-opacity duration-200 will-change-transform"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: PRECISION_EASE }}
            className="md:hidden border-t border-[#141916]/10 bg-[#f7f5ef] px-5 py-5 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#141916]/8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-[15px] text-[#141916] hover:text-[#163a2c] transition-colors"
                >
                  {isAr ? item.ar : item.en}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-4 w-full rounded-lg bg-[#163a2c] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#0f291f] transition-colors cursor-pointer"
            >
              {isAr ? 'احجز إصلاحاً' : 'Book repair'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
