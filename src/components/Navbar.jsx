import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PRECISION_EASE } from './MotionPrimitives.jsx';

const NAV_ITEMS = [
  { id: 'top', en: 'Home', ar: 'الرئيسية' },
  { id: 'services', en: 'Repairs', ar: 'الإصلاحات' },
  { id: 'workshop', en: 'Workshop', ar: 'الورشة' },
  { id: 'why', en: 'Why Proline', ar: 'لماذا برولاين' },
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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isAr = locale === 'ar';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#fafafa]/95 backdrop-blur-sm border-b border-[#e2e4e0]'
          : 'bg-[#fafafa] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="font-display text-[21px] font-medium tracking-[-0.02em] text-[#111312] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b4332]"
        >
          Proline
        </a>

        {/* Zone 2: Clean single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative py-1 text-[14px] text-[#5a605c] hover:text-[#111312] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b4332]"
            >
              {isAr ? item.ar : item.en}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left rtl:origin-right scale-x-0 bg-[#1b4332] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Quiet language toggle + single primary action */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={isAr ? 'Switch language to English' : 'Switch language to Arabic'}
            className="text-[13px] text-[#5a605c] hover:text-[#111312] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b4332]"
          >
            {isAr ? 'EN' : 'عربي'}
          </button>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.14 }}
            onClick={onBookClick}
            className="rounded-[2px] bg-[#1b4332] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b4332]"
          >
            {isAr ? 'احجز إصلاحاً' : 'Book repair'}
          </motion.button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={isAr ? 'Switch language to English' : 'Switch language to Arabic'}
            className="text-[13px] text-[#5a605c] hover:text-[#111312] whitespace-nowrap cursor-pointer min-h-[40px] px-1"
          >
            {isAr ? 'EN' : 'عربي'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center text-[#111312] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b4332]"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Subtle cypress reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, opacity: scrolled ? 1 : 0 }}
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] origin-left rtl:origin-right bg-[#1b4332] transition-opacity duration-200 will-change-transform"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: PRECISION_EASE }}
            className="md:hidden border-t border-[#e2e4e0] bg-[#fafafa] px-6 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#e2e4e0]">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, x: isAr ? 8 : -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.035, ease: PRECISION_EASE }}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-[15px] text-[#111312] hover:text-[#1b4332] transition-colors"
                >
                  {isAr ? item.ar : item.en}
                </motion.a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-5 w-full rounded-[2px] bg-[#1b4332] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#133124] transition-colors cursor-pointer"
            >
              {isAr ? 'احجز إصلاحاً' : 'Book repair'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
