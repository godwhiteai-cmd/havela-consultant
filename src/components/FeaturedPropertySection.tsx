import { ArrowRight, BedDouble, Building2, Calendar, Home, MapPin, Sofa } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { FEATURED_PROPERTY } from '../data/propertyData';

interface FeaturedPropertySectionProps {
  onEnquireProperty: () => void;
  onPreviewImage: (imageUrl: string, title: string) => void;
}

const PREVIEW_IMAGES = [
  {
    src: '/src/assets/images/hero_luxury_duplex_1797163257510.jpg',
    label: 'Front Exterior · Green Real Estate',
  },
  {
    src: '/src/assets/images/interior_living_room_1797163258678.jpg',
    label: 'Living Room · Illustrative Interior',
  },
  {
    src: '/src/assets/images/interior_modern_kitchen_1797163259038.jpg',
    label: 'Modern Kitchen · Illustrative Interior',
  },
  {
    src: '/src/assets/images/estate_surroundings_bq_1797163258337.jpg',
    label: "Estate & BQ · Illustrative Surroundings",
  },
];

export function FeaturedPropertySection({
  onEnquireProperty,
  onPreviewImage,
}: FeaturedPropertySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const activeImage = PREVIEW_IMAGES[activeIndex];

  const handleImageError = (src: string) => {
    setFailedUrls((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section id="properties" className="py-20 lg:py-28 bg-white border-y border-[#064B36]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#075B40] mb-3">
            <span>Featured Property</span>
            <span aria-hidden="true">·</span>
            <span>{FEATURED_PROPERTY.location}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#064B36] tracking-tight text-balance mb-4">
            {FEATURED_PROPERTY.name}
          </h2>
          <p className="text-base sm:text-lg text-[#202820]/80 leading-relaxed">
            {FEATURED_PROPERTY.description}
          </p>
        </motion.div>

        {/* Main Property Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          {/* Left: Property Photography Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <button
              type="button"
              onClick={() => onPreviewImage(activeImage.src, activeImage.label)}
              className="group relative block w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#064B36]/10 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B40]"
              aria-label={`View larger image: ${activeImage.label}`}
            >
              <AnimatePresence mode="wait">
                {!failedUrls[activeImage.src] ? (
                  <motion.img
                    key={activeImage.src}
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.22 }}
                    src={activeImage.src}
                    alt={activeImage.label}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(activeImage.src)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#064B36] to-[#075B40] flex flex-col items-center justify-center text-white p-8">
                    <Building2 className="w-12 h-12 text-[#F4B900] mb-3" />
                    <p className="font-display text-lg">{activeImage.label}</p>
                  </div>
                )}
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 text-left">
                <p className="text-xs sm:text-sm font-medium text-white">{activeImage.label}</p>
              </div>
            </button>

            <div className="grid grid-cols-4 gap-3">
              {PREVIEW_IMAGES.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#075B40] ${
                    idx === activeIndex
                      ? 'border-[#F4B900] ring-2 ring-[#F4B900]/35'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                  aria-label={`Select ${img.label}`}
                >
                  {!failedUrls[img.src] ? (
                    <img
                      src={img.src}
                      alt={img.label}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => handleImageError(img.src)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#064B36] flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-[#F4B900]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right: Structured Specifications & Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Property Specs Grid */}
            <div className="bg-[#F8F8F2] border border-[#064B36]/12 rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold text-[#064B36] mb-5">
                Property Specifications
              </h3>

              <dl className="divide-y divide-[#064B36]/10">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-[#202820]/75">
                    <Home className="w-4 h-4 text-[#075B40] shrink-0" />
                    <span>Property Type</span>
                  </dt>
                  <dd className="text-sm font-semibold text-[#064B36] text-right">Luxury Duplex</dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-[#202820]/75">
                    <BedDouble className="w-4 h-4 text-[#075B40] shrink-0" />
                    <span>Bedrooms</span>
                  </dt>
                  <dd className="text-sm font-semibold text-[#064B36] tabular-nums text-right">5</dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-[#202820]/75">
                    <Sofa className="w-4 h-4 text-[#075B40] shrink-0" />
                    <span>Furnishing</span>
                  </dt>
                  <dd className="text-sm font-semibold text-[#064B36] text-right">Fully Furnished</dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-[#202820]/75">
                    <Building2 className="w-4 h-4 text-[#075B40] shrink-0" />
                    <span>Additional Accommodation</span>
                  </dt>
                  <dd className="text-sm font-semibold text-[#064B36] text-right">Boys&apos; Quarters (BQ)</dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-[#202820]/75">
                    <MapPin className="w-4 h-4 text-[#075B40] shrink-0" />
                    <span>Location</span>
                  </dt>
                  <dd className="text-sm font-semibold text-[#064B36] text-right">
                    Richard City, Kwande, Benue State
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-sm text-[#202820]/75">
                    <Calendar className="w-4 h-4 text-[#075B40] shrink-0" />
                    <span>Flexible Payment Duration</span>
                  </dt>
                  <dd className="text-sm font-semibold text-[#064B36] tabular-nums text-right">15 Months</dd>
                </div>
              </dl>
            </div>

            {/* Primary Property Enquiry Action */}
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={onEnquireProperty}
              className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064B36]"
            >
              <span>ENQUIRE ABOUT THIS PROPERTY</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>
          </motion.div>
        </div>

        {/* Premium Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#064B36] text-white rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4B900] mb-2">
                Outright Price
              </p>
              <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-white mb-3">
                {FEATURED_PROPERTY.pricing.outright}
              </p>
            </div>
            <p className="text-sm text-[#F8F8F2]/80">
              Full ownership of the 5-bedroom fully furnished duplex with Boys&apos; Quarters (BQ).
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#075B40] text-white rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4B900] mb-2">
                Initial Deposit
              </p>
              <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-white mb-3">
                {FEATURED_PROPERTY.pricing.initialDeposit}
              </p>
            </div>
            <p className="text-sm text-[#F8F8F2]/80">
              Begin your acquisition of Green Real Estate with a clear initial deposit.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#F8F8F2] border border-[#064B36]/15 rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075B40] mb-2">
                Payment Structure
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[#064B36] mb-3">
                {FEATURED_PROPERTY.pricing.paymentStructure}
              </p>
            </div>
            <p className="text-sm text-[#202820]/75">
              Spread your investment comfortably across a 15-month payment plan.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
