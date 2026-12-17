import React from 'react';
import {
  ChevronRight,
  ListChecks,
  RotateCcw,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import type { KimNganTreeConfig } from '../data/kimNgan2512';
import { SafePortraitImage } from './SafePortraitImage';

export interface TreeHUDProps {
  persona: KimNganTreeConfig['persona'];
  openedCount: number;
  totalCount: number;
  isMuted: boolean;
  reducedMotion: boolean;
  showHint: boolean;
  starUnlocked: boolean;
  onToggleMute: () => void;
  onToggleReducedMotion: () => void;
  onResetView: () => void;
  onOpenDrawer: () => void;
  onOpenNextCard: () => void;
  onOpenStarClimax: () => void;
  onShare?: () => void;
}

export const TreeHUD: React.FC<TreeHUDProps> = ({
  persona,
  openedCount,
  totalCount,
  isMuted,
  reducedMotion,
  showHint,
  starUnlocked,
  onToggleMute,
  onToggleReducedMotion,
  onResetView,
  onOpenDrawer,
  onOpenNextCard,
  onOpenStarClimax,
  onShare,
}) => {
  const allOpened = openedCount >= totalCount;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-5 [padding-top:max(0.75rem,env(safe-area-inset-top))] [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]">
      {/* Top Bar */}
      <header className="flex items-start justify-between gap-2">
        {/* Birthday-First Identity & Progress */}
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[#F3C677]/30 bg-[#161424]/75 px-3 py-2 text-[#FFF9F2] shadow-lg backdrop-blur-md">
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#F3C677]/70 bg-[#FFF9F2]">
            <SafePortraitImage
              asset={persona.heroAvatar}
              loading="eager"
              fallbackLabel={persona.shortName}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-xs font-semibold text-[#FFF9F2] sm:text-sm">
                {persona.shortName}
              </span>
              <span className="rounded-full bg-[#A62C3C] px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#FFF9F2]">
                {persona.eventDate}
              </span>
            </div>
            <p className="text-[11px] text-[#F3C677]/90">
              Đã mở <span className="font-semibold">{openedCount}/{totalCount}</span> thiệp
            </p>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            title={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3C677]/30 bg-[#161424]/75 text-[#FFF9F2] shadow-md backdrop-blur-md transition hover:border-[#F3C677]/70 hover:bg-[#241D35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-[#F2A7B5]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#F3C677]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-label={reducedMotion ? 'Bật chuyển động đầy đủ' : 'Giảm hiệu ứng chuyển động'}
            title={reducedMotion ? 'Đang giảm hiệu ứng' : 'Giảm hiệu ứng'}
            aria-pressed={reducedMotion}
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-md backdrop-blur-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677] ${
              reducedMotion
                ? 'border-[#F2A7B5]/70 bg-[#241D35]/90 text-[#F2A7B5]'
                : 'border-[#F3C677]/30 bg-[#161424]/75 text-[#FFF9F2] hover:border-[#F3C677]/70 hover:bg-[#241D35]'
            }`}
          >
            <Wind className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onResetView}
            aria-label="Đặt lại góc nhìn cây thông"
            title="Đặt lại góc nhìn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3C677]/30 bg-[#161424]/75 text-[#FFF9F2] shadow-md backdrop-blur-md transition hover:border-[#F3C677]/70 hover:bg-[#241D35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Mở danh sách 6 tấm thiệp"
            className="flex h-10 items-center gap-1.5 rounded-full border border-[#F3C677]/35 bg-[#161424]/80 px-3 text-xs font-medium text-[#FFF9F2] shadow-md backdrop-blur-md transition hover:border-[#F3C677]/75 hover:bg-[#241D35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
          >
            <ListChecks className="h-4 w-4 text-[#F3C677]" aria-hidden="true" />
            <span className="hidden sm:inline">Danh sách thiệp</span>
          </button>

          {onShare && (
            <button
              type="button"
              onClick={onShare}
              aria-label="Chia sẻ thiệp sinh nhật"
              title="Chia sẻ liên kết"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3C677]/30 bg-[#161424]/75 text-[#FFF9F2] shadow-md backdrop-blur-md transition hover:border-[#F3C677]/70 hover:bg-[#241D35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {/* Bottom Hint & Action Bar */}
      <div className="flex flex-col items-center gap-2.5">
        {showHint && (
          <p className="rounded-full border border-[#F3C677]/25 bg-[#161424]/75 px-4 py-1.5 text-center text-xs text-[#F6F4F0]/90 shadow-md backdrop-blur-md">
            Xoay cây thông và chạm vào 6 tấm thiệp phát sáng nhé ✨
          </p>
        )}

        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2">
          {!allOpened ? (
            <button
              type="button"
              onClick={onOpenNextCard}
              className="inline-flex items-center gap-2 rounded-full border border-[#F3C677]/50 bg-[#241D35]/90 px-5 py-2.5 text-xs font-semibold text-[#FFF9F2] shadow-lg backdrop-blur-md transition hover:border-[#F3C677] hover:bg-[#2F2545] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677] sm:text-sm"
            >
              <span>Mở thiệp tiếp theo</span>
              <ChevronRight className="h-4 w-4 text-[#F3C677]" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenStarClimax}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F3C677] via-[#F7D794] to-[#F2A7B5] px-5 py-2.5 text-xs font-semibold text-[#231D26] shadow-[0_8px_25px_rgba(243,198,119,0.45)] transition hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF9F2] sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-[#A62C3C]" aria-hidden="true" />
              <span>Thắp sáng Ngôi Sao 25/12</span>
            </button>
          )}

          {!allOpened && starUnlocked && (
            <button
              type="button"
              onClick={onOpenStarClimax}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C677]/50 bg-[#A62C3C]/85 px-4 py-2.5 text-xs font-semibold text-[#FFF9F2] shadow-lg backdrop-blur-md transition hover:bg-[#A62C3C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F3C677]" aria-hidden="true" />
              <span>Ngôi sao đỉnh cây</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
