import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface SmartAgriImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

/**
 * Offline-resilient agricultural photography component.
 * Uses native lazy-loading for below-fold images and falls back to an editorial botanical gradient if offline/unloaded.
 */
export const SmartAgriImage: React.FC<SmartAgriImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  fallbackLabel
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#102F24] via-[#143F30] to-[#176B45] text-[#E5EFE5] p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-7 h-7 text-[#D9AD55] mb-1.5 opacity-90" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-[11px] font-semibold tracking-wide text-center opacity-85">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
