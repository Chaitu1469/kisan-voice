import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Kisan Voice Official Vector Brand Mark
 * Combines a sculpted deep forest emblem, warm golden accent vein, fresh leaf silhouette, and voice waveform bars.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  const dim =
    size === 'sm' ? 'h-9 w-9 rounded-xl' : size === 'lg' ? 'h-12 w-12 rounded-2xl' : 'h-10 w-10 rounded-xl';

  return (
    <div
      className={`${dim} bg-gradient-to-br from-[#143F30] to-[#102F24] border border-[#D9AD55]/45 flex items-center justify-center shrink-0 shadow-sm ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        className={size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7 26C7 15.5 14.5 7 28 7c0 12.5-6.8 20-16.5 20-1.7 0-3.2-.3-4.5-1z"
          fill="#176B45"
          stroke="#53A66B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M7 29C9.5 22.5 14 17 21.5 13"
          stroke="#F8F6EF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect x="17" y="16" width="2" height="5" rx="1" fill="#F8F6EF" />
        <rect x="20.5" y="12.5" width="2.2" height="9.5" rx="1.1" fill="#D9AD55" />
        <rect x="24.2" y="15.5" width="2" height="5.5" rx="1" fill="#F8F6EF" />
      </svg>
    </div>
  );
};
