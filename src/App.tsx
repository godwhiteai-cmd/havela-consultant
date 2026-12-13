/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FeaturedPropertySection } from './components/FeaturedPropertySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar, type PageRoute } from './components/Navbar';
import { OwnerEnquiryModal } from './components/OwnerEnquiryModal';
import { PageHeader } from './components/PageHeader';
import { PaymentSection } from './components/PaymentSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { PROPERTY_INTEREST_OPTIONS, type PropertyInterestOption } from './data/propertyData';
import { testFirestoreConnection } from './lib/firebase';

function parseRouteFromPathname(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/amenities') return '/amenities';
  if (normalized === '/gallery') return '/gallery';
  if (normalized === '/contact') return '/contact';
  return '/';
}

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Havila Consultant — Right Location, Right Investment',
  '/amenities': 'Amenities — Havila Consultant',
  '/gallery': 'Property Gallery — Havila Consultant',
  '/contact': 'Contact Us — Havila Consultant',
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    parseRouteFromPathname(window.location.pathname),
  );
  const [selectedProperty, setSelectedProperty] = useState<PropertyInterestOption>(
    PROPERTY_INTEREST_OPTIONS[0],
  );
  const [preFilledSubject, setPreFilledSubject] = useState('');
  const [homePreviewSlide, setHomePreviewSlide] = useState<{
    imageUrl: string;
    title: string;
  } | null>(null);
  const [ownerPortalOpen, setOwnerPortalOpen] = useState(false);

  useEffect(() => {
    void testFirestoreConnection();
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((route: PageRoute, sectionId?: string) => {
    const targetUrl = route === '/' && sectionId ? `/#${sectionId}` : route;
    try {
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
    } catch {
      // Fallback safely if history.pushState is restricted in a sandboxed frame
    }
    setCurrentRoute(route);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (sectionId === 'enquiry-form') {
          const nameInput = document.getElementById('fullName');
          if (nameInput instanceof HTMLInputElement) {
            nameInput.focus({ preventScroll: true });
          }
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleEnquireGreenRealEstate = useCallback(() => {
    setSelectedProperty(PROPERTY_INTEREST_OPTIONS[0]);
    setPreFilledSubject('Enquiry regarding Green Real Estate (5-Bedroom Duplex + BQ)');
    navigateTo('/contact', 'enquiry-form');
  }, [navigateTo]);

  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <div className="min-h-screen flex flex-col bg-[#F8F8F2] text-[#202820]">
          <Navbar
            currentRoute={currentRoute}
            onNavigate={navigateTo}
            onEnquireClick={() => navigateTo('/contact', 'enquiry-form')}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              {currentRoute === '/' ? (
                <motion.div
                  key="page-home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <HeroSection
                    onExploreClick={() => navigateTo('/', 'properties')}
                    onContactClick={() => navigateTo('/contact', 'enquiry-form')}
                  />
                  <AboutSection />
                  <FeaturedPropertySection
                    onEnquireProperty={handleEnquireGreenRealEstate}
                    onPreviewImage={(imageUrl, title) => setHomePreviewSlide({ imageUrl, title })}
                  />
                  <WhyChooseSection />
                  <PaymentSection onGetDetailsClick={handleEnquireGreenRealEstate} />
                </motion.div>
              ) : null}

              {currentRoute === '/amenities' ? (
                <motion.div
                  key="page-amenities"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PageHeader
                    pageName="Amenities"
                    title="Estate Features & Amenities"
                    subtitle="Explore the security, essential infrastructure, and lifestyle conveniences thoughtfully integrated into Green Real Estate at Richard City, Kwande, Benue State."
                    onGoHome={() => navigateTo('/')}
                  />
                  <AmenitiesSection
                    onExploreProperty={() => navigateTo('/', 'properties')}
                    onEnquireClick={handleEnquireGreenRealEstate}
                  />
                </motion.div>
              ) : null}

              {currentRoute === '/gallery' ? (
                <motion.div
                  key="page-gallery"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PageHeader
                    pageName="Gallery"
                    title="Property Visual Gallery"
                    subtitle="Inspect exterior elevations, estate surroundings, and illustrative interior concepts designed for Green Real Estate's 5-bedroom duplex residences."
                    onGoHome={() => navigateTo('/')}
                  />
                  <GallerySection onEnquireClick={handleEnquireGreenRealEstate} />
                </motion.div>
              ) : null}

              {currentRoute === '/contact' ? (
                <motion.div
                  key="page-contact"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PageHeader
                    pageName="Contact"
                    title="Connect With Havila Consultant"
                    subtitle="Reach our advisory team by enquiry form, phone, or WhatsApp for details on Green Real Estate and investment opportunities."
                    onGoHome={() => navigateTo('/')}
                  />
                  <ContactSection
                    selectedProperty={selectedProperty}
                    onPropertyChange={setSelectedProperty}
                    preFilledSubject={preFilledSubject}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </main>

          <Footer
            onNavigate={navigateTo}
            onOpenOwnerPortal={() => setOwnerPortalOpen(true)}
          />
          <FloatingWhatsApp />

          <LightboxModal
            slides={
              homePreviewSlide
                ? [
                    {
                      imageUrl: homePreviewSlide.imageUrl,
                      title: homePreviewSlide.title,
                      note: 'Green Real Estate architectural showcase',
                    },
                  ]
                : []
            }
            activeIndex={homePreviewSlide ? 0 : null}
            onClose={() => setHomePreviewSlide(null)}
            onChangeIndex={() => undefined}
          />

          <OwnerEnquiryModal
            isOpen={ownerPortalOpen}
            onClose={() => setOwnerPortalOpen(false)}
          />
        </div>
      </ErrorBoundary>
    </MotionConfig>
  );
}
