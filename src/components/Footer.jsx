import {
  SHOP_PHONE_DISPLAY,
  SHOP_ADDRESS,
  WHATSAPP_NUMBER,
} from '../lib/repairLogic';

export default function Footer({ locale, onToggleLocale }) {
  const isAr = locale === 'ar';

  return (
    <footer className="bg-[#0a130f] text-[#e7ebe8] pb-20 md:pb-0">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-20">
        <div className="flex flex-col justify-between gap-12 border-b border-white/12 pb-12 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#c6a87c]/40 bg-[#12221b] font-mono text-[11px] text-[#c6a87c]">
                P
              </span>
              <p className="font-display text-[30px] leading-none text-white">
                Proline
              </p>
            </div>
            <p className="mt-3 text-[14px] text-[#b8c4bd]">
              Proline Mobile Trading
            </p>
            <p className="mt-1 text-[13px] text-[#8c9b92]">{SHOP_ADDRESS}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-[#c7cfc9]"
          >
            <a href="#services" className="hover:text-white transition-colors">
              {isAr ? 'الخدمات' : 'Services'}
            </a>
            <a href="#finder" className="hover:text-white transition-colors">
              {isAr ? 'تحديد العطل' : 'Repair Finder'}
            </a>
            <a href="#workshop" className="hover:text-white transition-colors">
              {isAr ? 'الورشة' : 'Workshop'}
            </a>
            <a href="#book" className="hover:text-white transition-colors">
              {isAr ? 'الحجز والتتبع' : 'Booking & Track'}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {isAr ? 'التواصل' : 'Contact'}
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              dir="ltr"
              className="font-mono text-[13px] text-[#c6a87c] hover:text-white transition-colors tabular-nums"
            >
              {SHOP_PHONE_DISPLAY}
            </a>
          </nav>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#8c9b92]">
          <p>
            {isAr
              ? `© ${new Date().getFullYear()} برولاين لتجارة الهواتف المتحركة`
              : `© ${new Date().getFullYear()} Proline Mobile Trading`}
          </p>
          <button
            type="button"
            onClick={onToggleLocale}
            className="font-mono hover:text-white transition-colors cursor-pointer"
          >
            {isAr ? 'English' : 'العربية'}
          </button>
        </div>
      </div>
    </footer>
  );
}
