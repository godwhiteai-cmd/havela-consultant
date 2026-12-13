import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface PageHeaderProps {
  pageName: string;
  title: string;
  subtitle: string;
  onGoHome: () => void;
}

export function PageHeader({ pageName, title, subtitle, onGoHome }: PageHeaderProps) {
  return (
    <section className="bg-[#064B36] text-white border-b border-[#F4B900]/25 py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.nav
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4B900] mb-4"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="text-white/80 hover:text-[#F4B900] transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />
          <span>{pageName}</span>
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight text-balance max-w-3xl mb-4"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base text-[#F8F8F2]/85 leading-relaxed max-w-2xl"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
