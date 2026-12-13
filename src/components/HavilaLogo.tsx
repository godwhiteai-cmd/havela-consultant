import { useState } from 'react';

interface HavilaLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export function HavilaLogo({ variant = 'dark', showTagline = false }: HavilaLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const textColor = variant === 'light' ? 'text-white' : 'text-[#064B36]';
  const taglineColor = variant === 'light' ? 'text-[#F4B900]' : 'text-[#075B40]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <span className="w-12 h-10 rounded-lg overflow-hidden bg-white border border-[#F4B900]/80 shadow-xs flex items-center justify-center shrink-0">
        {!imgFailed ? (
          <img
            src="/src/assets/images/havila_logo.jpg"
            alt="Havila Consultant logo"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center scale-125"
          />
        ) : (
          <span className="font-display text-lg font-bold text-[#064B36]">H</span>
        )}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap ${textColor}`}
        >
          Havila Consultant
        </span>
        {showTagline ? (
          <span
            className={`text-[11px] font-medium tracking-[0.12em] uppercase mt-1 whitespace-nowrap ${taglineColor}`}
          >
            Right Location, Right Investment
          </span>
        ) : null}
      </span>
    </span>
  );
}
