import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsappUrl } from '../lib/repairLogic';
import { PRECISION_EASE, Reveal } from './MotionPrimitives.jsx';
import oledImg from '../assets/images/service_oled_display_1797860973800.jpg';
import batteryImg from '../assets/images/service_battery_cell_1797859740217.jpg';
import portImg from '../assets/images/service_charging_port_1797863135098.jpg';
import liquidImg from '../assets/images/service_liquid_recovery_1797863135285.jpg';
import cameraImg from '../assets/images/service_camera_optics_1797863019909.jpg';
import softwareImg from '../assets/images/software_diagnostics_macro_1797866458638.jpg';

const SERVICE_META = {
  'oled-display': {
    image: oledImg,
    alt: 'Macro photograph of a smartphone glass OLED display assembly',
    titleAr: 'استبدال الشاشة',
    descEn: 'Display glass and screen replacements for cracked, dim, or unresponsive phones.',
    descAr: 'استبدال الشاشات الزجاجية ولوحات العرض للشاشات المكسورة أو غير المستجيبة.',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10] lg:aspect-auto lg:h-[420px]',
  },
  'battery-cell': {
    image: batteryImg,
    alt: 'Macro studio photograph of a smartphone battery cell',
    titleAr: 'استبدال البطارية',
    descEn: 'Replacement cells for rapid drain, unexpected shutdowns, or aging batteries.',
    descAr: 'استبدال البطاريات للهواتف التي تعاني من سرعة النفاد أو التوقف المفاجئ.',
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[420px]',
  },
  'charging-port': {
    image: portImg,
    alt: 'Close-up photograph of a titanium smartphone USB-C charging port',
    titleAr: 'إصلاح منفذ الشحن',
    descEn: 'Port cleaning, inspection, and assembly replacement when cables lose connection.',
    descAr: 'تنظيف وفحص واستبدال منفذ الشحن عند ضعف التوصيل أو توقف الشحن.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[270px]',
  },
  'liquid-recovery': {
    image: liquidImg,
    alt: 'Macro photograph of water droplets on dark glass',
    titleAr: 'معالجة أضرار الماء',
    descEn: 'Careful internal inspection, cleaning, and drying after moisture exposure.',
    descAr: 'فحص داخلي دقيق وتنظيف وتجفيف للهواتف المتعرضة للماء أو الرطوبة.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[270px]',
  },
  'camera-optics': {
    image: cameraImg,
    alt: 'Close-up photograph of a flagship multi-lens smartphone camera module',
    titleAr: 'إصلاح الكاميرا',
    descEn: 'Rear lens glass and camera module replacements for cracks or focus faults.',
    descAr: 'استبدال زجاج العدسات ووحدات الكاميرا لحل مشاكل الضبابية أو الكسر.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-[270px]',
  },
  'logic-board': {
    image: softwareImg,
    alt: 'Smartphone on pale stone showing clean diagnostic readouts',
    titleAr: 'تشخيص أعطال النظام',
    descEn: 'Troubleshooting for boot loops, update failures, freezes, and deeper board faults.',
    descAr: 'تشخيص أعطال التحديثات وتجمد النظام وإعادة التشغيل وأعطال اللوحة الدقيقة.',
    span: 'lg:col-span-12',
    aspect: 'aspect-[16/9] lg:aspect-[21/7]',
  },
};

export default function ServicesBento({ locale, services, onSelectForFinder }) {
  const isAr = locale === 'ar';

  return (
    <section
      id="services"
      className="border-t border-[#e2e4e0] bg-[#fafafa] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[13px] text-[#5a605c]">
              {isAr ? 'خدمات الإصلاح' : 'Repair services'}
            </p>
            <h2 className="font-display max-w-[18ch] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
              {isAr ? 'عناية متقنة لكل مكوّن أساسي.' : 'Careful work for every core component.'}
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14px] leading-[1.6] text-[#5a605c]">
            {isAr
              ? 'اختر أي خدمة للاستفسار مباشرة عبر واتساب أو لتجهيز رسالتك في أداة تحديد العطل.'
              : 'Select any service to inquire directly on WhatsApp or load it into the repair finder.'}
          </p>
        </Reveal>

        {/* Open gallery grid — no boxy card wrappers, hairline separation only */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12">
          {services.map((service, idx) => {
            const meta = SERVICE_META[service.id] ?? {
              image: oledImg,
              alt: service.title,
              titleAr: service.title,
              descEn: service.description,
              descAr: service.description,
              span: 'lg:col-span-4',
              aspect: 'aspect-[4/3]',
            };

            const title = isAr ? meta.titleAr : service.title;
            const description = isAr ? meta.descAr : meta.descEn;
            const waText = isAr
              ? `مرحباً برولاين لتجارة الهواتف المتحركة، أود الاستفسار عن ${meta.titleAr} لهاتفي [نوع الهاتف].`
              : `Hello Proline Mobile Trading, I would like to inquire about ${service.title} for my [Phone Model].`;
            const isWide = service.id === 'logic-board';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.58,
                  delay: (idx % 3) * 0.06,
                  ease: PRECISION_EASE,
                }}
                className={`${meta.span} group flex flex-col border-b border-[#e2e4e0] pb-7`}
              >
                <div className={`w-full overflow-hidden rounded-[2px] bg-[#f1f2f0] ${meta.aspect}`}>
                  <img
                    src={meta.image}
                    alt={meta.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                </div>

                <div
                  className={`mt-5 flex flex-1 flex-col justify-between gap-4 ${
                    isWide ? 'md:flex-row md:items-end' : ''
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-baseline gap-3">
                      <span className="font-mono text-[12px] text-[#5a605c] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-[22px] leading-[1.2] text-[#111312]">
                        {title}
                      </h3>
                    </div>
                    <p className="max-w-[52ch] text-[14px] leading-[1.6] text-[#5a605c]">
                      {description}
                    </p>
                  </div>

                  <div className="flex items-center gap-6 pt-1 shrink-0">
                    <a
                      href={buildWhatsappUrl(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/wa inline-flex items-center gap-1.5 border-b border-[#1b4332] pb-0.5 text-[13px] font-medium text-[#1b4332] hover:text-[#111312] hover:border-[#111312] transition-colors whitespace-nowrap"
                    >
                      <span>{isAr ? 'اسأل عبر واتساب' : 'Ask on WhatsApp'}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectForFinder(service.id)}
                      aria-label={`Select ${service.title} in repair finder`}
                      className="text-[13px] text-[#5a605c] hover:text-[#111312] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {isAr ? 'اختيار' : 'Select'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
