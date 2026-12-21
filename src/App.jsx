import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import ServicesBento from './components/ServicesBento.jsx';
import RepairFinder from './components/RepairFinder.jsx';
import WorkshopSection from './components/WorkshopSection.jsx';
import WhyProline from './components/WhyProline.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import BookingAndTracker from './components/BookingAndTracker.jsx';
import ReviewsAndContact from './components/ReviewsAndContact.jsx';
import StaffBoardModal from './components/StaffBoardModal.jsx';
import Footer from './components/Footer.jsx';
import { TRANSLATIONS } from './lib/i18n';
import { DEFAULT_SERVICES } from './lib/repairLogic';

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function App() {
  const [locale, setLocale] = useState('en');
  const [staffOpen, setStaffOpen] = useState(false);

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
      <div className="min-h-screen bg-[#fafafa] text-[#111312]">
        <Navbar
          locale={locale}
          onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onBookClick={() => scrollToSection('book')}
        />

        <main>
          <HeroSection
            locale={locale}
            onBookRepair={() => scrollToSection('book')}
            onExploreServices={() => scrollToSection('services')}
          />

          <ServicesBento
            locale={locale}
            services={services}
            onSelectForFinder={handleSelectForFinder}
          />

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

          <WorkshopSection locale={locale} />

          <WhyProline locale={locale} />

          <HowItWorks locale={locale} />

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

          <ReviewsAndContact
            locale={locale}
            reviews={reviews}
            services={services}
            onReviewAdded={handleReviewAdded}
          />
        </main>

        <Footer
          locale={locale}
          onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onOpenStaff={() => setStaffOpen(true)}
        />

        <StaffBoardModal
          open={staffOpen}
          t={t}
          onClose={() => setStaffOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
