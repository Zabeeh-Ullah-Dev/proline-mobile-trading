import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const BRANDS = [
  { name: 'iPhone', ar: 'آيفون' },
  { name: 'Samsung', ar: 'سامسونج' },
  { name: 'Pixel', ar: 'بيكسل' },
  { name: 'Xiaomi', ar: 'شاومي' },
  { name: 'OnePlus', ar: 'ون بلس' },
  { name: 'Oppo', ar: 'أوبو' },
  { name: 'Vivo', ar: 'فيفو' },
];

export default function BrandMarquee({ locale }) {
  const isAr = locale === 'ar';
  const [paused, setPaused] = useState(false);

  const items = [...BRANDS, ...BRANDS];

  return (
    <section
      aria-label={isAr ? 'العلامات التجارية المدعومة' : 'Supported smartphone brands'}
      className="border-y border-[#141916]/8 bg-[#efeae0] py-4 overflow-hidden"
    >
      <div className="mx-auto flex max-w-[1320px] items-center gap-4 px-5 md:px-10">
        <span className="hidden sm:inline-block shrink-0 text-[12px] font-medium text-[#67706a]">
          {isAr ? 'الأجهزة' : 'Devices'}
        </span>

        <div className="marquee-wrapper relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="marquee-track items-center" data-paused={paused ? 'true' : 'false'}>
            {items.map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className="flex items-center gap-6 px-5 shrink-0"
              >
                <span className="font-display text-[17px] tracking-[-0.01em] text-[#141916]">
                  {brand.name}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[#c9a97e]"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={
            paused
              ? isAr
                ? 'تشغيل شريط العلامات'
                : 'Play brand marquee'
              : isAr
                ? 'إيقاف شريط العلامات'
                : 'Pause brand marquee'
          }
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#141916]/12 bg-white text-[#4c554f] hover:border-[#163a2c]/40 hover:text-[#141916] transition-colors cursor-pointer"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
          ) : (
            <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
          )}
        </button>
      </div>
    </section>
  );
}
