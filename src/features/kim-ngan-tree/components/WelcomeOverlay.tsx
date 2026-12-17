import React from 'react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import type { KimNganTreeConfig } from '../data/kimNgan2412';
import { SafePortraitImage } from './SafePortraitImage';

export interface WelcomeOverlayProps {
  persona: KimNganTreeConfig['persona'];
  isVisible: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onEnter: () => void;
}

export const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({
  persona,
  isVisible,
  isMuted,
  onToggleMute,
  onEnter,
}) => {
  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col items-center overflow-y-auto bg-[#100e20]/65 px-4 pt-16 pb-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-birthday-title"
    >
      {/* Subtle warm radial glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(243,198,119,0.20),rgba(242,167,181,0.08)_40%,transparent_72%)]"
      />

      {/* Audio pre-toggle in top right */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Bật âm thanh hộp nhạc' : 'Tắt âm thanh hộp nhạc'}
        className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-[#F3C677]/35 bg-[#241D35]/80 px-3 py-2 text-xs font-medium text-[#F6F4F0] shadow-lg backdrop-blur-sm transition hover:border-[#F3C677]/70 hover:bg-[#241D35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C677]"
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4 text-[#F2A7B5]" aria-hidden="true" />
        ) : (
          <Volume2 className="h-4 w-4 text-[#F3C677]" aria-hidden="true" />
        )}
        <span>{isMuted ? 'Tắt tiếng' : 'Hộp nhạc'}</span>
      </button>

      {/* Main Birthday-first Welcome Card */}
      <div className="relative my-auto w-full shrink-0 max-w-md overflow-hidden rounded-3xl border border-[#F3C677]/35 bg-gradient-to-b from-[#241D35]/95 via-[#1C172B]/95 to-[#161424]/98 p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:p-8">
        {/* Corner champagne accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#F3C677]/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#F2A7B5]/15 blur-2xl"
        />

        <div className="relative mx-auto mb-6 aspect-[4/5] w-[clamp(7rem,22dvh,12rem)] rounded-t-full rounded-b-2xl border border-[#f6d99c] p-1 shadow-[0_0_40px_#f3c67730]">
          <div className="h-full overflow-hidden rounded-t-full rounded-b-xl">
            <SafePortraitImage asset={persona.heroAvatar} loading="eager" fallbackLabel={persona.shortName} />
          </div>
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#F3C677]/70 bg-[#87263f] px-4 py-1 text-xs font-semibold tracking-[0.18em]">
            ✦ {persona.eventDate} ✦
          </span>
        </div>

        {/* Main Title */}
        <h1
          id="welcome-birthday-title"
          className="mt-2 text-3xl font-semibold leading-tight text-[#FFF9F2] sm:text-4xl"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Chúc Mừng Sinh Nhật
          <span className="mt-1 block text-[#F2A7B5]">{persona.name}</span>
        </h1>

        <p className="mt-1.5 text-xs font-medium tracking-wider text-[#F3C677]/85">
          {persona.handle}
        </p>

        {/* Gentle Tagline */}
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#F6F4F0]/85">
          Giữa đêm đông 24/12, có một cây thông nhỏ lưu giữ 6 tấm thiệp và những khoảnh khắc thật đẹp dành riêng cho Ngân.
        </p>

        {/* Primary CTA */}
        <button
          type="button"
          onClick={onEnter}
          className="group relative mt-7 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#F3C677] via-[#F7D794] to-[#F2A7B5] px-6 py-3.5 text-sm font-semibold text-[#231D26] shadow-[0_10px_30px_rgba(243,198,119,0.35)] transition duration-200 hover:scale-[1.02] hover:shadow-[0_14px_36px_rgba(243,198,119,0.5)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF9F2]"
        >
          <Sparkles className="h-4 w-4 text-[#A62C3C] transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
          <span>Mở cây thông sinh nhật</span>
        </button>

        <p className="mt-3 text-[11px] text-[#F6F4F0]/55">
          {isMuted ? 'Mở thiệp trong yên lặng' : 'Giai điệu hộp nhạc sẽ vang lên khi mở thiệp'}
        </p>
      </div>
    </div>
  );
};
