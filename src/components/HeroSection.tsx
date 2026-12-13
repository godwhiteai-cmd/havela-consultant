import { ArrowRight, Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BRAND } from '../data/propertyData';

interface HeroSectionProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export function HeroSection({ onExploreClick, onContactClick }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[600px] lg:min-h-[700px] flex items-center bg-[#064B36] overflow-hidden"
    >
      {/* Background Architectural Photograph with Fallback */}
      {!imageError ? (
        <img
          src="/src/assets/images/home_hero_custom.jpg"
          alt="Modern luxury duplex featured by Havila Consultant"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#064B36] via-[#075B40] to-[#202820] flex items-center justify-end p-12 opacity-40">
          <Building2 className="w-48 h-48 text-[#F4B900]/30" />
        </div>
      )}

      {/* Measured Contrast Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#064B36]/92 via-[#064B36]/72 to-[#064B36]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#064B36]/70 via-transparent to-black/20"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Unboxed Typographic Kicker */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#F4B900] mb-5">
            <span>{BRAND.companyName}</span>
            <span aria-hidden="true" className="text-white/50">
              ·
            </span>
            <span className="text-white/95 normal-case tracking-normal font-medium italic font-display text-sm sm:text-base">
              &ldquo;{BRAND.tagline}&rdquo;
            </span>
          </div>

          <h1 className="font-display text-white font-semibold tracking-tight leading-[1.1] text-[clamp(2.25rem,4.5vw,3.85rem)] text-balance mb-6">
            Discover Luxury Living. Invest in Your Future.
          </h1>

          <p className="text-base sm:text-lg text-[#F8F8F2]/90 leading-relaxed max-w-xl mb-9">
            Experience exceptional property investment opportunities with Havila Consultant. Find your dream home in
            a location designed for comfort, security, and convenience.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B900]"
            >
              <span>EXPLORE PROPERTY</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/45 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold tracking-wider uppercase backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              CONTACT US
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
