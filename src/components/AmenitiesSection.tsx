import {
  ArrowRight,
  Droplets,
  Lightbulb,
  Lock,
  Navigation,
  ShieldCheck,
  ShoppingBag,
  TreePine,
  Trees,
  Waves,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AMENITIES } from '../data/propertyData';

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Navigation,
  Lightbulb,
  Zap,
  Droplets,
  Waves,
  Trees,
  Lock,
  TreePine,
  ShoppingBag,
};

interface AmenitiesSectionProps {
  onExploreProperty?: () => void;
  onEnquireClick?: () => void;
}

export function AmenitiesSection({ onExploreProperty, onEnquireClick }: AmenitiesSectionProps) {
  return (
    <section id="amenities" className="py-16 lg:py-24 bg-[#F8F8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#075B40] mb-3">
            Property Features &amp; Amenities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#064B36] tracking-tight text-balance">
            Designed for Comfort. Built for Convenience.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {AMENITIES.map((amenity, index) => {
            const Icon = ICON_MAP[amenity.iconName] || ShieldCheck;
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white border border-[#064B36]/10 rounded-xl p-6 flex flex-col justify-between hover:border-[#075B40]/35 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#064B36] flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-105">
                    <Icon className="w-5 h-5 text-[#F4B900]" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-[#064B36] leading-snug mb-2">
                    {amenity.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#202820]/75 leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {onExploreProperty || onEnquireClick ? (
          <div className="mt-14 pt-10 border-t border-[#064B36]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#064B36]">
                Experience Green Real Estate in Person
              </h3>
              <p className="text-sm text-[#202820]/75 mt-1">
                Situated in Richard City, Kwande, Benue State with a flexible 15-month payment structure.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {onExploreProperty ? (
                <button
                  type="button"
                  onClick={onExploreProperty}
                  className="px-5 py-3 rounded-lg border border-[#064B36]/25 bg-white hover:bg-[#F8F8F2] text-[#064B36] text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer"
                >
                  VIEW FEATURED PROPERTY
                </button>
              ) : null}
              {onEnquireClick ? (
                <button
                  type="button"
                  onClick={onEnquireClick}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>ENQUIRE NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
