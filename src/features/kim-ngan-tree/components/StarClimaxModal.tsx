import React, { useEffect, useState } from 'react';
import { Flame, RotateCcw, Share2, Sparkles, X } from 'lucide-react';
import type { StarClimaxConfig } from '../data/kimNgan2412';
import { SafePortraitImage } from './SafePortraitImage';

export interface StarClimaxModalProps {
  isOpen: boolean;
  climax: StarClimaxConfig;
  reducedMotion: boolean;
  onClose: () => void;
  onMakeWish: () => void;
  onReplay: () => void;
  onShare?: () => void;
}

export const StarClimaxModal: React.FC<StarClimaxModalProps> = ({
  isOpen,
  climax,
  reducedMotion,
  onClose,
  onMakeWish,
  onReplay,
  onShare,
}) => {
  const [wishMade, setWishMade] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setWishMade(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleWishClick = () => {
    setWishMade(true);
    onMakeWish();
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#161424]/78 px-3 py-4 backdrop-blur-md sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="star-climax-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article
        className={`relative flex max-h-[90dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-[28px] border border-[#F3C677]/50 bg-[#FFF9F2] text-[#231D26] shadow-[0_30px_90px_rgba(0,0,0,0.7)] ${
          reducedMotion ? '' : 'animate-[fadeIn_0.35s_ease-out]'
        }`}
      >
        {/* Top Golden Banner */}
        <div className="flex items-center justify-between border-b border-[#EBD8C3] bg-gradient-to-r from-[#241D35] via-[#2D2240] to-[#241D35] px-5 py-3.5 text-[#FFF9F2]">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#F3C677]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F3C677]">
              {climax.starTitle}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thư ngôi sao"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FFF9F2] transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7">
          {/* Under the 24/12 Wish Tree Photo */}
          <div className="mx-auto max-w-[310px]">
            <div className="rounded-2xl border border-[#E8D9C8] bg-white p-2.5 pb-3 shadow-[0_12px_30px_rgba(35,29,38,0.12)]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#FAF0E4]">
                <SafePortraitImage
                  asset={climax.climaxMedia}
                  loading="eager"
                  fallbackLabel="Under the 24/12 Wish Tree"
                />
              </div>
              <p className="mt-2.5 text-center text-xs font-medium text-[#746770]">
                {climax.climaxMedia.caption || 'Under the 24/12 Wish Tree'}
              </p>
            </div>
          </div>

          {/* Headline */}
          <h2
            id="star-climax-title"
            className="mt-5 text-center text-2xl font-semibold leading-snug text-[#231D26] sm:text-[28px]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {climax.headline}
          </h2>

          {/* Final 24/12 Birthday Letter */}
          <div className="mt-4 space-y-3 rounded-2xl border border-[#EBD8C3] bg-[#FAF2E8]/70 p-4 text-sm leading-relaxed text-[#231D26]/90 sm:p-5 sm:text-[15px]">
            {climax.finalLetter.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <p className="pt-1 text-center text-sm font-semibold text-[#A62C3C]">
              {climax.closingWish}
            </p>
            <p
              className="text-right text-lg text-[#A62C3C]"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              — {climax.signature}
            </p>
          </div>

          {/* Make a Wish / Blow Candle Interaction */}
          <div className="mt-5 flex flex-col items-center gap-2.5">
            {!wishMade ? (
              <button
                type="button"
                onClick={handleWishClick}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A62C3C] via-[#C23B4E] to-[#A62C3C] px-6 py-3.5 text-sm font-semibold text-[#FFF9F2] shadow-[0_10px_28px_rgba(166,44,60,0.35)] transition hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
              >
                <Flame className="h-4 w-4 text-[#F3C677]" aria-hidden="true" />
                <span>Nhắm mắt &amp; Ước một điều ước 24/12 ✨</span>
              </button>
            ) : (
              <div className="w-full rounded-2xl border border-[#F3C677] bg-gradient-to-r from-[#FFF4D6] via-[#FFF9F2] to-[#FDEEF2] px-4 py-3 text-center shadow-sm">
                <p className="text-sm font-semibold text-[#A62C3C]">
                  Điều ước 24/12 của Kim Ngân đã được gửi lên bầu trời sao ✨
                </p>
                <p className="mt-0.5 text-xs text-[#746770]">
                  Chúc mọi điều dịu dàng và tốt đẹp nhất sẽ luôn nở hoa bên Ngân!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EBD8C3] bg-[#FAF2E8] px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C3B0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#231D26] transition hover:bg-[#FDEEF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#A62C3C]" aria-hidden="true" />
            <span>Xem lại từ đầu</span>
          </button>

          <div className="flex items-center gap-2">
            {onShare && (
              <button
                type="button"
                onClick={onShare}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C3B0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#231D26] transition hover:bg-[#FDEEF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
              >
                <Share2 className="h-3.5 w-3.5 text-[#A62C3C]" aria-hidden="true" />
                <span>Chia sẻ</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#231D26] px-4 py-1.5 text-xs font-semibold text-[#FFF9F2] transition hover:bg-[#3A3040] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
            >
              <span>Ngắm cây thông</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};
