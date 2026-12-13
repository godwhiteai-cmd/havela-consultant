import { Building2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BRAND } from '../data/propertyData';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8F8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Architectural Photograph Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#064B36]/10 min-h-[340px] lg:min-h-[460px]"
          >
            {!imageError ? (
              <img
                src="/src/assets/images/about_architecture_detail_1797163258952.jpg"
                alt="Architectural perspective of contemporary residential duplex represented by Havila Consultant"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImageError(true)}
                className="w-full h-full lg:h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full min-h-[340px] bg-gradient-to-br from-[#064B36] to-[#075B40] flex flex-col items-center justify-center p-8 text-white">
                <Building2 className="w-12 h-12 text-[#F4B900] mb-3" />
                <p className="font-display text-lg">Havila Consultant Architecture</p>
              </div>
            )}
          </motion.div>

          {/* Company Information Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#075B40] mb-3">
              {BRAND.category}
            </p>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#064B36] tracking-tight text-balance mb-6">
              About Havila Consultant
            </h2>

            <p className="text-base sm:text-lg text-[#202820]/85 leading-relaxed mb-6">
              Havila Consultant is committed to connecting people with exceptional real estate opportunities. With a
              focus on the right location and smart property investment, we present properties designed to offer
              comfort, convenience, and long-term value.
            </p>

            <p className="font-display text-xl italic text-[#075B40] font-medium mb-8">
              &ldquo;{BRAND.tagline}.&rdquo;
            </p>

            <div className="border-t border-[#064B36]/15 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#075B40] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#064B36]">Strategic Location Focus</p>
                  <p className="text-xs text-[#202820]/75 mt-1 leading-relaxed">
                    Properties selected in peaceful, well-planned communities built for enduring appeal.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#075B40] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#064B36]">Structured Ownership</p>
                  <p className="text-xs text-[#202820]/75 mt-1 leading-relaxed">
                    Clear outright and flexible 15-month payment pathways tailored for serious investors.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
