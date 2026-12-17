import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { MemoryMediaAsset } from '../data/kimNgan2412';

export interface SafePortraitImageProps {
  asset: MemoryMediaAsset;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  thumbnail?: boolean;
}

export const SafePortraitImage: React.FC<SafePortraitImageProps> = ({
  asset,
  className = '',
  imgClassName = '',
  fallbackLabel,
  loading = 'lazy',
  thumbnail = false,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [asset.src]);

  const canShowImage = asset.status === 'ready' && Boolean(asset.src) && !hasError;

  if (!canShowImage) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF9F2] via-[#FDEEF2] to-[#F9DCE4] p-4 text-center text-[#231D26] ${className}`}
        role="img"
        aria-label={asset.alt}
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3C677]/60 bg-white/80 text-[#A62C3C] shadow-sm">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A62C3C]">
          24/12 · Kim Ngân
        </span>
        {(fallbackLabel || asset.caption) && (
          <p className="mt-1.5 line-clamp-2 max-w-[18ch] text-xs font-medium text-[#746770]">
            {fallbackLabel || asset.caption}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={(thumbnail && asset.textureSrc) || asset.src!}
      alt={asset.alt}
      loading={loading}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      style={{ objectPosition: asset.focalPoint || '50% 32%' }}
      className={`h-full w-full object-cover ${imgClassName} ${className}`}
    />
  );
};
