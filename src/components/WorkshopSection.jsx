import { ParallaxImageFrame, Reveal } from './MotionPrimitives.jsx';
import daylightBenchImg from '../assets/images/workshop_daylight_bench_1797866991790.jpg';
import precisionBenchImg from '../assets/images/craft_precision_bench_1797863009139.jpg';
import logicBoardImg from '../assets/images/service_logic_board_1797859741727.jpg';

export default function WorkshopSection({ locale }) {
  const isAr = locale === 'ar';

  return (
    <section
      id="workshop"
      className="border-t border-[#e2e4e0] bg-[#fafafa] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <Reveal className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 text-[13px] text-[#5a605c]">
              {isAr ? 'الورشة والحرفة' : 'Workshop and craft'}
            </p>
            <h2 className="font-display max-w-[18ch] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#111312]">
              {isAr
                ? 'أدوات دقيقة وفحص هادئ لكل جهاز.'
                : 'Built around precision tools and patient inspection.'}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] text-[14px] leading-[1.65] text-[#5a605c]">
              {isAr
                ? 'كل جهاز يحصل على عناية متأنية، بدءاً من الموصلات الداخلية الدقيقة واللوحة الأم وصولاً إلى ضبط الشاشة والفحص النهائي.'
                : 'Every device deserves careful handling—from delicate internal connectors and logic boards to display alignment and final checks.'}
            </p>
            <p className="mt-3 text-[12px] leading-[1.55] text-[#707773]">
              {isAr
                ? 'ملاحظة: الصور في هذا القسم تمثيلية وتوضيحية وليست صوراً فعلية لمقر المحل أو الموظفين.'
                : 'Note: Imagery in this section is representative hardware photography rather than photographs of our physical premises or staff.'}
            </p>
          </div>
        </Reveal>

        {/* Wide lead bench photograph with smooth optical scroll parallax */}
        <Reveal y={26}>
          <figure className="mb-8">
            <ParallaxImageFrame
              src={daylightBenchImg}
              alt="Representative minimalist daylight hardware repair workbench with stereo microscope and dark forest-green mat"
              className="aspect-[16/9] max-h-[540px] w-full rounded-[2px] bg-[#f1f2f0]"
              distance={26}
              scaleFrom={1.08}
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-[12px] text-[#5a605c]">
              <span>{isAr ? 'بيئة عمل منظمة ومضاءة' : 'Minimalist daylight inspection bench'}</span>
              <span>{isAr ? 'صورة توضيحية' : 'Illustrative'}</span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Secondary asymmetric pair with staggered scroll reveal */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <Reveal delay={0.05} className="md:col-span-7">
            <figure className="group">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#f1f2f0]">
                <img
                  src={precisionBenchImg}
                  alt="Representative close-up of gloved hands working with a precision screwdriver under bench lighting"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-[12px] text-[#5a605c]">
                <span>{isAr ? 'فحص وتجميع دقيق للأجزاء' : 'Precision bench assembly and toolwork'}</span>
                <span>{isAr ? 'صورة توضيحية' : 'Illustrative'}</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.14} className="md:col-span-5">
            <figure className="group">
              <div className="aspect-[16/10] md:aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#f1f2f0]">
                <img
                  src={logicBoardImg}
                  alt="Macro photograph of smartphone logic board circuitry and fine gold connectors"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-[12px] text-[#5a605c]">
                <span>{isAr ? 'تفاصيل اللوحة الأم والمكونات' : 'Logic board and micro-component detail'}</span>
                <span>{isAr ? 'صورة توضيحية' : 'Illustrative'}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
