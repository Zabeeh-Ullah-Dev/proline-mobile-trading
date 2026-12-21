import {
  SHOP_PHONE_DISPLAY,
  SHOP_ADDRESS,
  WHATSAPP_NUMBER,
} from '../lib/repairLogic';

export default function Footer({ locale, onToggleLocale, onOpenStaff }) {
  const isAr = locale === 'ar';

  return (
    <footer className="bg-[#111814] text-[#e7ebe8]">
      <div className="mx-auto max-w-[1320px] px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col justify-between gap-12 border-b border-white/12 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-display text-[32px] leading-none text-white">
              Proline
            </p>
            <p className="mt-3 text-[14px] text-[#a9b3ac]">
              Proline Mobile Trading
            </p>
            <p className="mt-1 text-[13px] text-[#8c968f]">{SHOP_ADDRESS}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-[#c7cfc9]"
          >
            <a href="#services" className="hover:text-white transition-colors">
              {isAr ? 'الإصلاحات' : 'Repairs'}
            </a>
            <a href="#workshop" className="hover:text-white transition-colors">
              {isAr ? 'الورشة' : 'Workshop'}
            </a>
            <a href="#why" className="hover:text-white transition-colors">
              {isAr ? 'لماذا برولاين' : 'Why Proline'}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {isAr ? 'التواصل' : 'Contact'}
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              dir="ltr"
              className="font-mono text-[13px] hover:text-white transition-colors tabular-nums"
            >
              {SHOP_PHONE_DISPLAY}
            </a>
          </nav>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#8c968f]">
          <p>
            {isAr
              ? `© ${new Date().getFullYear()} برولاين لتجارة الهواتف المتحركة`
              : `© ${new Date().getFullYear()} Proline Mobile Trading`}
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onToggleLocale}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {isAr ? 'English' : 'العربية'}
            </button>
            <button
              type="button"
              onClick={onOpenStaff}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {isAr ? 'لوحة الفريق' : 'Staff board'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
