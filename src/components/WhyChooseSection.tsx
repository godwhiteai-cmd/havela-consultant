import {
  Building2,
  CalendarClock,
  Compass,
  MapPin,
  Shield,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_POINTS } from '../data/propertyData';

const ICON_MAP: Record<string, LucideIcon> = {
  MapPin,
  CalendarClock,
  Building2,
  Shield,
  Compass,
  Sparkles,
};

export function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#075B40] mb-3">
              The Havila Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#064B36] tracking-tight text-balance">
              Why Choose Havila Consultant?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#202820]/75 max-w-md leading-relaxed">
            Every element of Green Real Estate reflects our commitment to smart property investment, security, and
            lasting residential quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_POINTS.map((point, index) => {
            const Icon = ICON_MAP[point.iconName] || MapPin;
            return (
              <motion.div
                key={point.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#F8F8F2] border border-[#064B36]/12 rounded-2xl p-7 flex flex-col justify-between hover:border-[#075B40]/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-11 h-11 rounded-lg bg-[#075B40]/12 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5 text-[#075B40]" aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-semibold text-[#075B40]/55 tabular-nums">
                      {point.number}.
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#064B36] mb-3">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#202820]/80 leading-relaxed">{point.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
