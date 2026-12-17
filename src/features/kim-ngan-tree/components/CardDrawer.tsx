import React, { useEffect } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import type { HangingCardItem, StarClimaxConfig } from '../data/kimNgan2412';
import { SafePortraitImage } from './SafePortraitImage';

export interface CardDrawerProps {
  isOpen: boolean;
  cards: HangingCardItem[];
  openedCardIds: string[];
  climax: StarClimaxConfig;
  starUnlocked: boolean;
  onClose: () => void;
  onSelectCard: (cardId: string) => void;
  onSelectStar: () => void;
}

export const CardDrawer: React.FC<CardDrawerProps> = ({
  isOpen,
  cards,
  openedCardIds,
  climax,
  starUnlocked,
  onClose,
  onSelectCard,
  onSelectStar,
}) => {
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

  const openedSet = new Set(openedCardIds);

  return (
    <div
      className="fixed inset-0 z-30 flex justify-end bg-[#161424]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="card-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-sm flex-col border-l border-[#F3C677]/25 bg-[#1C172B] text-[#FFF9F2] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F3C677]/20 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C677]">
              Phan Kim Ngân · 24/12
            </p>
            <h2
              id="card-drawer-title"
              className="mt-0.5 text-xl font-semibold text-[#FFF9F2]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              6 Tấm Thiệp Kỷ Niệm
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách thiệp"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3C677]/30 bg-[#241D35] text-[#F6F4F0] transition hover:border-[#F3C677] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Card List */}
        <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
          {cards.map((card) => {
            const isOpened = openedSet.has(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectCard(card.id);
                }}
                className={`flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677] ${
                  isOpened
                    ? 'border-[#F3C677]/45 bg-[#241D35]/90 hover:bg-[#2D2442]'
                    : 'border-white/15 bg-[#241D35]/55 hover:border-[#F2A7B5]/60 hover:bg-[#241D35]'
                }`}
              >
                <div className="h-14 w-12 shrink-0 overflow-hidden rounded-xl border border-[#F3C677]/35 bg-[#FFF9F2]">
                  <SafePortraitImage
                    asset={card.media}
                    thumbnail
                    fallbackLabel={`#${card.order}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-semibold text-[#F3C677]">
                      {card.badgeLabel}
                    </span>
                    {isOpened ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#1D4437] px-2 py-0.5 text-[10px] font-medium text-[#F6F4F0]">
                        <Check className="h-3 w-3 text-[#F3C677]" aria-hidden="true" />
                        Đã mở
                      </span>
                    ) : (
                      <span className="rounded-full bg-[#A62C3C]/80 px-2 py-0.5 text-[10px] font-medium text-[#FFF9F2]">
                        Chưa mở
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-[#FFF9F2]">
                    {card.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Star Climax Trigger */}
        <div className="border-t border-[#F3C677]/20 bg-[#161424]/80 p-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectStar();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F3C677] via-[#F7D794] to-[#F2A7B5] px-4 py-3 text-xs font-semibold text-[#231D26] shadow-lg transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF9F2]"
          >
            <Sparkles className="h-4 w-4 text-[#A62C3C]" aria-hidden="true" />
            <span>
              {starUnlocked
                ? climax.starTitle
                : `Mở ${climax.starTitle}`}
            </span>
          </button>
          <p className="mt-2 text-center text-[11px] text-[#F6F4F0]/60">
            {openedCardIds.length}/{cards.length} thiệp đã mở · Gợi ý mở ít nhất{' '}
            {climax.recommendedCardsBeforeClimax} thiệp trước khi thắp sao
          </p>
        </div>
      </aside>
    </div>
  );
};
