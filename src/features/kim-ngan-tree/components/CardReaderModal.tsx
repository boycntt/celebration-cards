import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flower2,
  Heart,
  RotateCw,
  Sparkles,
  X,
} from 'lucide-react';
import type { HangingCardItem } from '../data/kimNgan2512';
import { SafePortraitImage } from './SafePortraitImage';
import './cardReader.css';

export interface CardReaderModalProps {
  card: HangingCardItem | null;
  totalCards: number;
  reducedMotion: boolean;
  onClose: () => void;
  onClosed?: () => void;
  onPrev: () => void;
  onNext: () => void;
  onMicroEffect?: (effect: HangingCardItem['microInteraction']) => void;
}

export const CardReaderModal: React.FC<CardReaderModalProps> = ({
  card,
  totalCards,
  reducedMotion,
  onClose,
  onClosed,
  onPrev,
  onNext,
  onMicroEffect,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [effectPopped, setEffectPopped] = useState(false);

  useEffect(() => {
    setIsFlipped(false);
    setEffectPopped(false);
  }, [card?.id]);

  useEffect(() => {
    if (!card) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [card, onClose, onPrev, onNext]);

  if (!card) return null;
  const cardDate = card.category === 'christmas-eve' ? '24/12' : '25/12';

  const handleCelebrate = () => {
    setEffectPopped(true);
    onMicroEffect?.(card.microInteraction);
    window.setTimeout(() => setEffectPopped(false), 1100);
  };

  return (
    <div
      data-reader-motion={reducedMotion ? undefined : onClosed ? 'closing' : 'opening'}
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#161424]/70 px-3 py-4 backdrop-blur-sm sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="card-reader-title"
      onClick={(e) => {
        if (!onClosed && e.target === e.currentTarget) onClose();
      }}
    >
      <article
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && event.animationName === 'kn-card-close') {
            onClosed?.();
          }
        }}
        className={`relative flex max-h-[88dvh] w-full max-w-[490px] flex-col overflow-hidden rounded-[26px] border border-[#EBD8C3] bg-[#FFF9F2] text-[#231D26] shadow-[0_28px_70px_rgba(10,8,20,0.65)] ${
          onClosed ? 'pointer-events-none' : ''
        }`}
      >
        {/* Decorative Washi Tape top-center */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto -mt-2 h-5 w-28 -rotate-1 rounded-sm bg-[#F2A7B5]/65 shadow-sm"
        />

        {/* Modal Top Header */}
        <div className="flex items-center justify-between gap-2 px-5 pt-3 pb-2 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#F2A7B5]/25 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#A62C3C]">
              {card.badgeLabel}
            </span>
            <span className="rounded-md border border-[#D8C3B0] bg-[#FAF0E4] px-2 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#746770]">
              {cardDate.replace('/', '.')}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thiệp"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5D3C0] bg-white/80 text-[#746770] transition hover:bg-[#F2A7B5]/20 hover:text-[#231D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 pb-4 sm:px-6">
          {/* Polaroid Photo with Flip-Back Note */}
          <div className="mx-auto mt-1 max-w-[300px]">
            <div className="relative rounded-xl border border-[#E8D9C8] bg-white p-2.5 pb-3 shadow-[0_10px_25px_rgba(35,29,38,0.1)]">
              {!isFlipped ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#FAF0E4]">
                  <SafePortraitImage
                    asset={card.media}
                    loading="eager"
                    fallbackLabel={card.title}
                  />
                  {effectPopped && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#F3C677]/15"
                    >
                      <Sparkles className="h-12 w-12 animate-ping text-[#F3C677]" />
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col justify-between rounded-lg border border-dashed border-[#E2C7B0] bg-gradient-to-br from-[#FFF9F2] to-[#FDEEF2] p-5 text-center">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A62C3C]">
                    Ghi chú · {cardDate}
                  </span>
                  <div className="my-auto space-y-3">
                    <p
                      className="text-xl leading-relaxed text-[#231D26]"
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {card.media.caption || card.title}
                    </p>
                    {card.intro && (
                      <p className="text-xs leading-relaxed text-[#746770]">
                        “{card.intro}”
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] text-[#746770]">
                    Phan Kim Ngân · @pkngn.25
                  </span>
                </div>
              )}

              {/* Polaroid Caption & Flip Button */}
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                <p className="truncate text-xs font-medium text-[#746770]">
                  {card.media.caption || `Khoảnh khắc #${card.order}`}
                </p>
                <button
                  type="button"
                  onClick={() => setIsFlipped((prev) => !prev)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E5D3C0] bg-[#FFF9F2] px-2.5 py-1 text-[11px] font-medium text-[#A62C3C] transition hover:bg-[#FDEEF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
                >
                  <RotateCw className="h-3 w-3" aria-hidden="true" />
                  <span>{isFlipped ? 'Xem ảnh' : 'Lật ghi chú'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card Title & Birthday Message */}
          <div className="mt-5 text-center">
            <h2
              id="card-reader-title"
              className="text-2xl font-semibold leading-snug text-[#231D26] sm:text-[26px]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {card.title}
            </h2>

            {card.intro && (
              <p className="mt-1.5 text-xs font-medium italic text-[#746770] sm:text-sm">
                {card.intro}
              </p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-[#231D26]/90 sm:text-[15px]">
              {card.message}
            </p>

            <p
              className="mt-4 text-lg text-[#A62C3C]"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              — {card.signature}
            </p>
          </div>

          {/* Micro-interaction button */}
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={handleCelebrate}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F2A7B5] bg-[#FDEEF2] px-4 py-1.5 text-xs font-semibold text-[#A62C3C] shadow-sm transition hover:bg-[#FADBE4] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
            >
              {card.microInteraction === 'heart-pop' ? (
                <Heart className="h-3.5 w-3.5 fill-[#A62C3C]" aria-hidden="true" />
              ) : card.microInteraction === 'confetti' ? (
                <Flower2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Gửi một chút lấp lánh ✨</span>
            </button>
          </div>
        </div>

        {/* Footer Prev / Next Navigation */}
        <div className="flex items-center justify-between border-t border-[#EBD8C3] bg-[#FAF2E8] px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Thiệp trước"
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#231D26] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
          >
            <ChevronLeft className="h-4 w-4 text-[#A62C3C]" aria-hidden="true" />
            <span>Thiệp trước</span>
          </button>

          <span className="text-xs font-medium text-[#746770]">
            {card.order} / {totalCards}
          </span>

          <button
            type="button"
            onClick={onNext}
            aria-label="Thiệp tiếp theo"
            className="inline-flex items-center gap-1 rounded-full bg-[#231D26] px-3.5 py-1.5 text-xs font-semibold text-[#FFF9F2] transition hover:bg-[#3A3040] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A62C3C]"
          >
            <span>Thiệp tiếp theo</span>
            <ChevronRight className="h-4 w-4 text-[#F3C677]" aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
};
