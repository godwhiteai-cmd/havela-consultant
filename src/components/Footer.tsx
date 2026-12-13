import { Facebook, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { MouseEvent } from 'react';
import { BRAND } from '../data/propertyData';
import { HavilaLogo } from './HavilaLogo';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenOwnerPortal: () => void;
}

const QUICK_LINKS: ReadonlyArray<{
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

export function Footer({ onNavigate, onOpenOwnerPortal }: FooterProps) {
  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    sectionId?: string,
  ) => {
    e.preventDefault();
    onNavigate(route, sectionId);
  };

  return (
    <footer className="bg-[#064B36] text-white border-t border-[#F4B900]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <HavilaLogo variant="light" showTagline />
            <p className="text-sm text-[#F8F8F2]/80 leading-relaxed max-w-sm">
              Connecting discerning buyers and investors with thoughtfully located luxury real estate in Nigeria.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4B900] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.route, link.sectionId)}
                    className="text-[#F8F8F2]/85 hover:text-[#F4B900] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-4 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4B900] mb-4">
              Property &amp; Contact
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#F8F8F2]/85">
              <MapPin className="w-4 h-4 text-[#F4B900] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{BRAND.shortLocation}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="w-4 h-4 text-[#F4B900] shrink-0" aria-hidden="true" />
              <a
                href={BRAND.phoneHref}
                className="text-[#F8F8F2]/90 hover:text-[#F4B900] tabular-nums transition-colors"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <MessageCircle className="w-4 h-4 text-[#F4B900] shrink-0" aria-hidden="true" />
              <a
                href={BRAND.whatsappFloatingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F8F8F2]/90 hover:text-[#F4B900] transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F8F8F2]/85 hover:text-[#F4B900] transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#F4B900]" aria-hidden="true" />
                <span>Facebook: {BRAND.socialHandle}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F8F8F2]/85 hover:text-[#F4B900] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#F4B900]" aria-hidden="true" />
                <span>Instagram: {BRAND.socialHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F8F2]/70">
          <p>&copy; 2026 Havila Consultant. All Rights Reserved.</p>
          <button
            type="button"
            onClick={onOpenOwnerPortal}
            className="text-[#F8F8F2]/80 hover:text-[#F4B900] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Owner Enquiry Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
