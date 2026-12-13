import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type MouseEvent } from 'react';
import { HavilaLogo } from './HavilaLogo';

export type PageRoute = '/' | '/amenities' | '/gallery' | '/contact';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onEnquireClick: () => void;
}

const NAV_ITEMS: ReadonlyArray<{
  label: string;
  href: string;
  route: PageRoute;
  sectionId?: string;
}> = [
  { label: 'Home', href: '/', route: '/' },
  { label: 'About Us', href: '/#about', route: '/', sectionId: 'about' },
  { label: 'Properties', href: '/#properties', route: '/', sectionId: 'properties' },
  { label: 'Amenities', href: '/amenities', route: '/amenities' },
  { label: 'Gallery', href: '/gallery', route: '/gallery' },
  { label: 'Contact', href: '/contact', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate, onEnquireClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    sectionId?: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const isItemActive = (route: PageRoute, sectionId?: string) => {
    if (route === '/' && sectionId) return false;
    return currentRoute === route;
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#064B36]/12 shadow-sm'
          : 'bg-[#F8F8F2]/95 backdrop-blur-sm border-b border-[#064B36]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075B40] rounded-md shrink-0"
          aria-label="Havila Consultant Home"
        >
          <HavilaLogo variant="dark" />
        </a>

        {/* Zone 2: Concise Navigation Links with Gliding Active Underline */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item.route, item.sectionId);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.route, item.sectionId)}
                aria-current={active ? 'page' : undefined}
                className={`relative text-sm font-medium py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075B40] ${
                  active ? 'text-[#064B36] font-semibold' : 'text-[#202820] hover:text-[#075B40]'
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#F4B900] rounded-full"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              setMobileOpen(false);
              onEnquireClick();
            }}
            className="inline-flex items-center justify-center px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064B36]"
          >
            ENQUIRE NOW
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg text-[#064B36] hover:bg-[#064B36]/8 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#075B40]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile Navigation"
            className="lg:hidden bg-white border-t border-[#064B36]/10 px-4 py-4 space-y-1 shadow-lg"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.route, item.sectionId);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.route, item.sectionId)}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#064B36]/8 text-[#064B36] font-semibold'
                      : 'text-[#202820] hover:bg-[#F8F8F2] hover:text-[#075B40]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onEnquireClick();
                }}
                className="w-full py-3 px-4 rounded-lg bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
              >
                ENQUIRE NOW
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
