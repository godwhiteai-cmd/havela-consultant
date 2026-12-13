import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND } from '../data/propertyData';

export function FloatingWhatsApp() {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      href={BRAND.whatsappFloatingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Havila Consultant on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#075B40] hover:bg-[#064B36] text-white border border-[#F4B900]/70 shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B900]"
    >
      <MessageCircle className="w-5 h-5 text-[#F4B900] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-bold tracking-wider uppercase whitespace-nowrap">
        WhatsApp
      </span>
    </motion.a>
  );
}
