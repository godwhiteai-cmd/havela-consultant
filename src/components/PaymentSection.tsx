import { ArrowRight } from 'lucide-react';
import { FEATURED_PROPERTY } from '../data/propertyData';

interface PaymentSectionProps {
  onGetDetailsClick: () => void;
}

export function PaymentSection({ onGetDetailsClick }: PaymentSectionProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#064B36] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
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
            <button
              type="button"
              onClick={onGetDetailsClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B900]"
            >
              <span>GET PROPERTY DETAILS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#075B40] border border-white/15 rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4B900] mb-3">
                Outright Payment
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {FEATURED_PROPERTY.pricing.outrightShort}
              </p>
            </div>

            <div className="bg-[#075B40] border border-white/15 rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4B900] mb-3">
                Initial Deposit
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {FEATURED_PROPERTY.pricing.initialDepositShort}
              </p>
            </div>

            <div className="bg-[#075B40] border border-white/15 rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4B900] mb-3">
                Flexible Payment Structure
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {FEATURED_PROPERTY.pricing.duration}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
