import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Kisan Voice Official Vector Brand Mark
 * Combines a sculpted agricultural leaf, warm gold dew node, and crisp soundwave bars.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  const dim =
    size === 'sm' ? 'h-9 w-9 rounded-xl' : size === 'lg' ? 'h-12 w-12 rounded-2xl' : 'h-10 w-10 rounded-xl';

  return (
    <div
      className={`${dim} bg-[#123C2D] border border-[#E6B85C]/30 flex items-center justify-center shrink-0 shadow-sm ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        className={size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Organic sculpted leaf silhouette */}
        <path
          d="M7 26C7 15.5 14.5 7 28 7c0 12.5-6.8 20-16.5 20-1.7 0-3.2-.3-4.5-1z"
          fill="#176B45"
          stroke="#38A169"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Leaf stem & central vein */}
        <path
          d="M7 29C9.5 22.5 14 17 21.5 13"
          stroke="#FAF9F4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Voice waveform bars inside leaf */}
        <rect x="17" y="16" width="2" height="5" rx="1" fill="#FAF9F4" />
        <rect x="20.5" y="13" width="2" height="9" rx="1" fill="#E6B85C" />
        <rect x="24" y="15.5" width="2" height="5.5" rx="1" fill="#FAF9F4" />
      </svg>
    </div>
  );
};
