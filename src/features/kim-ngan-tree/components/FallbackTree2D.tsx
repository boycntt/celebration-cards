import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import type { KimNganTreeConfig } from '../data/kimNgan2412';
import { SafePortraitImage } from './SafePortraitImage';

export interface FallbackTree2DProps {
  config: KimNganTreeConfig;
  openedCardIds: string[];
  onSelectCard: (cardId: string) => void;
  onSelectStar: () => void;
}

export const FallbackTree2D: React.FC<FallbackTree2DProps> = ({
  config,
  openedCardIds,
  onSelectCard,
  onSelectStar,
}) => {
  const openedSet = new Set(openedCardIds);

  return (
    <div className="relative h-full w-full overflow-y-auto bg-gradient-to-b from-[#161424] via-[#241D35] to-[#161424] px-4 pt-24 pb-28 text-[#FFF9F2]">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(243,198,119,0.16),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-2xl text-center">
        {/* Star Climax Button at the top of the 2D tree */}
        <button
          type="button"
          onClick={onSelectStar}
          className="group mx-auto inline-flex flex-col items-center gap-2 rounded-3xl border border-[#F3C677]/50 bg-[#241D35]/90 px-6 py-4 shadow-[0_0_40px_rgba(243,198,119,0.28)] transition hover:scale-[1.03] hover:border-[#F3C677] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#F3C677] to-[#F2A7B5] text-[#231D26] shadow-md">
            <Sparkles className="h-6 w-6" aria-hidden="true" />
          </span>
          <span
            className="text-lg font-semibold text-[#F3C677]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {config.climax.starTitle}
          </span>
          <span className="text-xs text-[#F6F4F0]/75">
            Chạm để mở bức thư Sinh nhật 24/12 cuối cùng
          </span>
        </button>

        {/* Stylized 2D Pine Tree Tiers */}
        <div className="mt-8 space-y-4">
          <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-[#A62C3C] to-transparent" />
          <p className="text-xs font-medium tracking-wider text-[#F2A7B5]">
            Cây Thông Ký Ức · {config.persona.name} ({config.persona.eventDate})
          </p>
        </div>

        {/* 6 Hanging Cards arranged in a responsive grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {config.cards.map((card) => {
            const isOpened = openedSet.has(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCard(card.id)}
                className={`group flex items-center gap-3.5 rounded-2xl border p-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677] ${
                  isOpened
                    ? 'border-[#F3C677]/45 bg-[#1D4437]/45 hover:bg-[#1D4437]/65'
                    : 'border-[#F2A7B5]/35 bg-[#241D35]/85 shadow-[0_0_24px_rgba(242,167,181,0.12)] hover:border-[#F3C677] hover:bg-[#2F2545]'
                }`}
              >
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#F3C677]/45 bg-[#FFF9F2]">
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
                    {isOpened && (
                      <Check className="h-4 w-4 shrink-0 text-[#F3C677]" aria-hidden="true" />
                    )}
                  </div>
                  <h3
                    className="mt-1 truncate text-lg font-semibold text-[#FFF9F2]"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {card.title}
                  </h3>
                  {card.intro && (
                    <p className="mt-0.5 line-clamp-2 text-xs text-[#F6F4F0]/75">
                      {card.intro}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
