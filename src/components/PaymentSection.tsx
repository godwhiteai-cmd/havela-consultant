import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { FEATURED_PROPERTY } from '../data/propertyData';

interface PaymentSectionProps {
  onGetDetailsClick: () => void;
}

export function PaymentSection({ onGetDetailsClick }: PaymentSectionProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#064B36] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F4B900] mb-3">
              Payment Information
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance mb-5">
              Your Dream Property Is Within Reach.
            </h2>
            <p className="text-sm sm:text-base text-[#F8F8F2]/80 leading-relaxed mb-8">
              Acquire Green Real Estate in Richard City, Kwande, Benue State through outright ownership or our
              15-month flexible payment structure.
            </p>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={onGetDetailsClick}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B900]"
            >
              <span>GET PROPERTY DETAILS</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#075B40] border border-white/15 rounded-2xl p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4B900] mb-3">
                Outright Payment
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {FEATURED_PROPERTY.pricing.outrightShort}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#075B40] border border-white/15 rounded-2xl p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4B900] mb-3">
                Initial Deposit
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {FEATURED_PROPERTY.pricing.initialDepositShort}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#075B40] border border-white/15 rounded-2xl p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4B900] mb-3">
                Flexible Payment Structure
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {FEATURED_PROPERTY.pricing.duration}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
