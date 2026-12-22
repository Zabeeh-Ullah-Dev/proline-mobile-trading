import { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import BrandMarquee from './components/BrandMarquee.jsx';
import { TRANSLATIONS } from './lib/i18n';
import { DEFAULT_SERVICES } from './lib/repairLogic';

const ServicesBento = lazy(() => import('./components/ServicesBento.jsx'));
const RepairFinder = lazy(() => import('./components/RepairFinder.jsx'));
const WorkshopSection = lazy(() => import('./components/WorkshopSection.jsx'));
const WhyProline = lazy(() => import('./components/WhyProline.jsx'));
const HowItWorks = lazy(() => import('./components/HowItWorks.jsx'));
const BookingAndTracker = lazy(() => import('./components/BookingAndTracker.jsx'));
const ReviewsAndContact = lazy(() => import('./components/ReviewsAndContact.jsx'));
const Footer = lazy(() => import('./components/Footer.jsx'));

function SectionFallback({ minHeight = '220px' }) {
  return <div aria-hidden="true" style={{ minHeight }} className="w-full bg-transparent" />;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function App() {
  const [locale, setLocale] = useState('en');

  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [reviews, setReviews] = useState([]);

  const [selectedServiceId, setSelectedServiceId] = useState('oled-display');
  const [selectedBrand, setSelectedBrand] = useState('iphone');
  const [selectedUrgency, setSelectedUrgency] = useState('standard');
  const [deviceModel, setDeviceModel] = useState('iPhone 15 Pro');

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/services').then((r) => (r.ok ? r.json() : null)),
      fetch('/api/reviews').then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([svcData, revData]) => {
        if (!active) return;
        if (svcData?.services?.length) {
          setServices(svcData.services);
        }
        if (revData?.reviews) {
          setReviews(revData.reviews);
        }
      })
      .catch(() => {
        // Keep bundled service list; reviews stay empty until submitted
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectForFinder = (serviceId) => {
    setSelectedServiceId(serviceId);
    scrollToSection('finder');
  };

  const handleReviewAdded = (review) => {
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f7f5ef] text-[#141916]">
        <Navbar
          locale={locale}
          onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onBookClick={() => scrollToSection('book')}
        />

        <main>
          <HeroSection
            locale={locale}
            onBookRepair={() => scrollToSection('book')}
          />

          <BrandMarquee locale={locale} />

          <Suspense fallback={<SectionFallback minHeight="320px" />}>
            <ServicesBento
              locale={locale}
              services={services}
              onSelectForFinder={handleSelectForFinder}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback minHeight="280px" />}>
            <RepairFinder
              locale={locale}
              services={services}
              selectedServiceId={selectedServiceId}
              selectedBrand={selectedBrand}
              selectedUrgency={selectedUrgency}
              deviceModel={deviceModel}
              onSelectService={setSelectedServiceId}
              onSelectBrand={setSelectedBrand}
              onSelectUrgency={setSelectedUrgency}
              onDeviceModelChange={setDeviceModel}
              onLockBooking={() => scrollToSection('book')}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback minHeight="280px" />}>
            <WorkshopSection locale={locale} />
          </Suspense>

          <Suspense fallback={<SectionFallback minHeight="220px" />}>
            <WhyProline locale={locale} />
          </Suspense>

          <Suspense fallback={<SectionFallback minHeight="200px" />}>
            <HowItWorks locale={locale} />
          </Suspense>

          <Suspense fallback={<SectionFallback minHeight="320px" />}>
            <BookingAndTracker
              locale={locale}
              t={t}
              services={services}
              selectedServiceId={selectedServiceId}
              selectedBrand={selectedBrand}
              selectedUrgency={selectedUrgency}
              deviceModel={deviceModel}
              onSelectService={setSelectedServiceId}
              onSelectBrand={setSelectedBrand}
              onSelectUrgency={setSelectedUrgency}
              onDeviceModelChange={setDeviceModel}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback minHeight="320px" />}>
            <ReviewsAndContact
              locale={locale}
              reviews={reviews}
              services={services}
              onReviewAdded={handleReviewAdded}
              onBookClick={() => scrollToSection('book')}
            />
          </Suspense>
        </main>

        <Suspense fallback={<SectionFallback minHeight="160px" />}>
          <Footer
            locale={locale}
            onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'ar' : 'en'))}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
