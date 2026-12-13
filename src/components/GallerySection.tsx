import { ArrowRight, Building2, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/propertyData';
import { LightboxModal, type LightboxSlide } from './LightboxModal';

type FilterTab = 'All Views' | 'Exterior & Estate' | 'Interiors';

interface GallerySectionProps {
  onEnquireClick?: () => void;
}

export function GallerySection({ onEnquireClick }: GallerySectionProps) {
  const [filter, setFilter] = useState<FilterTab>('All Views');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems: GalleryItem[] =
    filter === 'All Views'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const slides: LightboxSlide[] = visibleItems.map((item) => ({
    imageUrl: item.imageUrl,
    title: item.title,
    note: item.visualNote,
    alt: item.alt,
  }));

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-[#F8F8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#075B40] mb-3">
              Property Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#064B36] tracking-tight text-balance mb-3">
              Architectural &amp; Interior Showcase
            </h2>
            <p className="text-sm text-[#202820]/75 leading-relaxed">
              Illustrative architectural exteriors, estate surroundings, and interior living concepts for Green Real
              Estate in Richard City, Kwande, Benue State. Click any image to inspect full size.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="inline-flex items-center gap-1 p-1 bg-white border border-[#064B36]/12 rounded-lg self-start"
            role="group"
            aria-label="Filter gallery views"
          >
            {(['All Views', 'Exterior & Estate', 'Interiors'] as FilterTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab
                    ? 'bg-[#064B36] text-white'
                    : 'text-[#202820]/75 hover:text-[#064B36]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-white border border-[#064B36]/10 rounded-2xl overflow-hidden transition-colors hover:border-[#075B40]/40 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B40]"
            >
              <div className="relative aspect-[4/3] bg-[#064B36]/10 overflow-hidden">
                {!failedImages[item.id] ? (
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => handleImageError(item.id)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#064B36] to-[#075B40] flex flex-col items-center justify-center p-6 text-white">
                    <Building2 className="w-10 h-10 text-[#F4B900] mb-2" />
                    <p className="text-sm font-medium">{item.title}</p>
                  </div>
                )}
                <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#064B36]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs font-medium text-[#075B40] mb-1">
                  {item.category} · Illustrative View
                </p>
                <h3 className="font-display text-lg font-semibold text-[#064B36] mb-1">{item.title}</h3>
                <p className="text-xs text-[#202820]/75 leading-relaxed">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {onEnquireClick ? (
          <div className="mt-14 pt-10 border-t border-[#064B36]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#064B36]">
                Interested in Green Real Estate?
              </h3>
              <p className="text-sm text-[#202820]/75 mt-1">
                Request property details or schedule a private consultation with Havila Consultant.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={onEnquireClick}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F4B900] hover:bg-[#DDA700] text-[#064B36] text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>ENQUIRE ABOUT THIS PROPERTY</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>
          </div>
        ) : null}
      </div>

      <LightboxModal
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
