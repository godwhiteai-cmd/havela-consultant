import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/propertyData';

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappFloatingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Havila Consultant on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#075B40] hover:bg-[#064B36] text-white border border-[#F4B900]/70 shadow-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B900]"
    >
      <MessageCircle className="w-5 h-5 text-[#F4B900] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-bold tracking-wider uppercase whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
