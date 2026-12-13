import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { useDocumentHead } from '../../platform/hooks/useDocumentHead';
import { useTreeAudio } from './audio/useTreeAudio';
import { CardDrawer } from './components/CardDrawer';
import { CardReaderModal } from './components/CardReaderModal';
import { FallbackTree2D } from './components/FallbackTree2D';
import { StarClimaxModal } from './components/StarClimaxModal';
import { TreeHUD } from './components/TreeHUD';
import { WelcomeOverlay } from './components/WelcomeOverlay';
import { kimNgan2412Config, type HangingCardItem } from './data/kimNgan2412';

const loadTreeSceneCanvas = () =>
  import('./three/TreeSceneCanvas').then((m) => ({ default: m.TreeSceneCanvas }));

const LazyTreeSceneCanvas = React.lazy(loadTreeSceneCanvas);

const TreeStageLoadingFallback: React.FC = () => (
  <div className="flex h-full w-full items-center justify-center bg-[#161424] text-[#F3C677]">
    <div className="flex flex-col items-center gap-3 text-center">
      <Sparkles className="h-7 w-7 animate-pulse" aria-hidden="true" />
      <p className="text-xs font-medium tracking-wide text-[#F6F4F0]/80">
        Đang thắp đèn cây thông 24/12...
      </p>
    </div>
  </div>
);

const FONT_URLS = [
  'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Dancing+Script:wght@600;700&display=swap',
];

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const KimNganTreePage: React.FC = () => {
  const config = kimNgan2412Config;

  useDocumentHead({
    title: config.persona.occasionTitle,
    description: config.persona.treeTagline,
    themeColor: '#161424',
    fontUrls: FONT_URLS,
  });

  // Add noindex, nofollow meta tag when configured
  useEffect(() => {
    if (!config.sharing.noindex) return;
    let robotsMeta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !robotsMeta;
    const prevContent = robotsMeta?.getAttribute('content') ?? null;
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (created) {
        robotsMeta?.remove();
      } else if (prevContent !== null) {
        robotsMeta?.setAttribute('content', prevContent);
      }
    };
  }, [config.sharing.noindex]);

  const [showWelcome, setShowWelcome] = useState(true);
  const [openedCardIds, setOpenedCardIds] = useState<string[]>([]);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [climaxActive, setClimaxActive] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(getInitialReducedMotion);
  const [resetSignal, setResetSignal] = useState(0);
  const [showHint, setShowHint] = useState(true);
  const [useFallback2D, setUseFallback2D] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const focusFallbackTimerRef = useRef<number | null>(null);

  const clearFocusFallbackTimer = useCallback(() => {
    if (focusFallbackTimerRef.current !== null) {
      window.clearTimeout(focusFallbackTimerRef.current);
      focusFallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    void loadTreeSceneCanvas();
  }, []);

  useEffect(() => {
    return () => clearFocusFallbackTimer();
  }, [clearFocusFallbackTimer]);

  const audio = useTreeAudio({
    bgmSrc: config.audio.bgmSrc,
    sfxEnabled: config.audio.sfxEnabled,
    defaultMuted: config.audio.defaultMuted,
  });

  const activeCard = useMemo(
    () => config.cards.find((c) => c.id === activeCardId) ?? null,
    [config.cards, activeCardId]
  );

  const starUnlocked =
    config.climax.allowDirectTrigger ||
    openedCardIds.length >= config.climax.recommendedCardsBeforeClimax;

  const markCardOpened = useCallback((cardId: string) => {
    setOpenedCardIds((prev) => (prev.includes(cardId) ? prev : [...prev, cardId]));
    setShowHint(false);
  }, []);

  const handleEnterTree = useCallback(() => {
    setShowWelcome(false);
    audio.unlockAndPlay();
  }, [audio]);

  const handleSelectCard = useCallback(
    (cardId: string) => {
      clearFocusFallbackTimer();
      setClimaxActive(false);
      setActiveCardId(cardId);
      markCardOpened(cardId);
      audio.playOpen();

      // In 2D fallback or reduced motion, open the modal immediately
      if (useFallback2D || reducedMotion) {
        setIsCardModalOpen(true);
        return;
      }

      // Safety fallback: never hang if 3D camera focus callback is delayed or missed
      focusFallbackTimerRef.current = window.setTimeout(() => {
        focusFallbackTimerRef.current = null;
        setIsCardModalOpen(true);
      }, 750);
    },
    [audio, clearFocusFallbackTimer, markCardOpened, reducedMotion, useFallback2D]
  );

  const handleCardFocused = useCallback(
    (cardId: string) => {
      clearFocusFallbackTimer();
      setActiveCardId(cardId);
      setIsCardModalOpen(true);
    },
    [clearFocusFallbackTimer]
  );

  const handleCloseCard = useCallback(() => {
    clearFocusFallbackTimer();
    setIsCardModalOpen(false);
    setActiveCardId(null);
    audio.playClose();
  }, [audio, clearFocusFallbackTimer]);

  const handleStepCard = useCallback(
    (direction: -1 | 1) => {
      if (!activeCardId) return;
      const idx = config.cards.findIndex((c) => c.id === activeCardId);
      if (idx === -1) return;
      const nextIdx = (idx + direction + config.cards.length) % config.cards.length;
      const nextCard = config.cards[nextIdx];
      setActiveCardId(nextCard.id);
      markCardOpened(nextCard.id);
      setIsCardModalOpen(true);
      audio.playOpen();
    },
    [activeCardId, audio, config.cards, markCardOpened]
  );

  const handleOpenNextUnopened = useCallback(() => {
    const nextUnopened =
      config.cards.find((c) => !openedCardIds.includes(c.id)) ?? config.cards[0];
    if (nextUnopened) {
      handleSelectCard(nextUnopened.id);
    }
  }, [config.cards, handleSelectCard, openedCardIds]);

  const handleSelectStar = useCallback(() => {
    clearFocusFallbackTimer();
    setIsCardModalOpen(false);
    setActiveCardId(null);
    setClimaxActive(true);
    audio.playStarClimax();

    if (!reducedMotion) {
      void confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.38 },
        colors: ['#F3C677', '#F2A7B5', '#FFF9F2', '#A62C3C'],
      });
    }
  }, [audio, reducedMotion]);

  const handleCloseStar = useCallback(() => {
    setClimaxActive(false);
    audio.playClose();
  }, [audio]);

  const handleMakeWish = useCallback(() => {
    audio.playStarClimax();
    if (!reducedMotion) {
      void confetti({
        particleCount: 80,
        spread: 95,
        origin: { y: 0.55 },
        colors: ['#F3C677', '#F7D794', '#F2A7B5', '#FFF9F2'],
      });
    }
  }, [audio, reducedMotion]);

  const handleMicroEffect = useCallback(
    (effect: HangingCardItem['microInteraction']) => {
      if (reducedMotion) return;
      const palette =
        effect === 'heart-pop'
          ? ['#F2A7B5', '#A62C3C', '#FFF9F2']
          : effect === 'snow-burst'
            ? ['#F6F4F0', '#E2E8F0', '#F3C677']
            : ['#F3C677', '#F2A7B5', '#FFF9F2'];

      void confetti({
        particleCount: 36,
        spread: 60,
        origin: { y: 0.55 },
        colors: palette,
      });
    },
    [reducedMotion]
  );

  const handleReplay = useCallback(() => {
    setClimaxActive(false);
    setIsCardModalOpen(false);
    setActiveCardId(null);
    setOpenedCardIds([]);
    setShowHint(true);
    setResetSignal((n) => n + 1);
    setShowWelcome(true);
  }, []);

  const handleShare = useCallback(async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: config.persona.occasionTitle,
          text: config.persona.treeTagline,
          url: shareUrl,
        });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setToastMessage('Đã sao chép liên kết sinh nhật Kim Ngân ✨');
      }
    } catch {
      // User cancelled share or clipboard unavailable
    }
  }, [config.persona.occasionTitle, config.persona.treeTagline]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleHoverCard = useCallback(
    (cardId: string | null) => {
      if (cardId) {
        audio.playHover();
      }
    },
    [audio]
  );

  const handleResetView = useCallback(() => {
    setIsCardModalOpen(false);
    setActiveCardId(null);
    setClimaxActive(false);
    setResetSignal((n) => n + 1);
  }, []);

  return (
    <main
      className="relative h-dvh w-screen overflow-hidden bg-[#161424] text-[#FFF9F2] select-none"
      style={{ fontFamily: "'Be Vietnam Pro', system-ui, sans-serif" }}
    >
      {/* 3D WebGL Tree Stage or 2D Safe Fallback */}
      {!useFallback2D ? (
        <Suspense fallback={<TreeStageLoadingFallback />}>
          <LazyTreeSceneCanvas
            cards={config.cards}
            openedCardIds={openedCardIds}
            activeCardId={activeCardId}
            climaxActive={climaxActive}
            reducedMotion={reducedMotion}
            resetSignal={resetSignal}
            theme={config.theme}
            onSelectCard={handleSelectCard}
            onCardFocused={handleCardFocused}
            onSelectStar={handleSelectStar}
            onHoverCard={handleHoverCard}
            onWebGLFallback={() => setUseFallback2D(true)}
            className="h-full w-full"
          />
        </Suspense>
      ) : (
        <FallbackTree2D
          config={config}
          openedCardIds={openedCardIds}
          onSelectCard={handleSelectCard}
          onSelectStar={handleSelectStar}
        />
      )}

      {/* HUD Overlay (hidden while WelcomeOverlay is open) */}
      {!showWelcome && (
        <TreeHUD
          persona={config.persona}
          openedCount={openedCardIds.length}
          totalCount={config.cards.length}
          isMuted={audio.isMuted}
          reducedMotion={reducedMotion}
          showHint={showHint}
          starUnlocked={starUnlocked}
          onToggleMute={audio.toggleMute}
          onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
          onResetView={handleResetView}
          onOpenDrawer={() => setIsDrawerOpen(true)}
          onOpenNextCard={handleOpenNextUnopened}
          onOpenStarClimax={handleSelectStar}
          onShare={config.sharing.allowCopyLink ? handleShare : undefined}
        />
      )}

      {/* Birthday-First Welcome Overlay */}
      <WelcomeOverlay
        persona={config.persona}
        isVisible={showWelcome}
        isMuted={audio.isMuted}
        onToggleMute={audio.toggleMute}
        onEnter={handleEnterTree}
      />

      {/* Tactile Paper-Craft Card Reader Modal */}
      <CardReaderModal
        card={isCardModalOpen ? activeCard : null}
        totalCards={config.cards.length}
        reducedMotion={reducedMotion}
        onClose={handleCloseCard}
        onPrev={() => handleStepCard(-1)}
        onNext={() => handleStepCard(1)}
        onMicroEffect={handleMicroEffect}
      />

      {/* Accessible Card List Drawer */}
      <CardDrawer
        isOpen={isDrawerOpen}
        cards={config.cards}
        openedCardIds={openedCardIds}
        climax={config.climax}
        starUnlocked={starUnlocked}
        onClose={() => setIsDrawerOpen(false)}
        onSelectCard={handleSelectCard}
        onSelectStar={handleSelectStar}
      />

      {/* Star Climax 24/12 Final Letter Modal */}
      <StarClimaxModal
        isOpen={climaxActive}
        climax={config.climax}
        reducedMotion={reducedMotion}
        onClose={handleCloseStar}
        onMakeWish={handleMakeWish}
        onReplay={handleReplay}
        onShare={config.sharing.allowCopyLink ? handleShare : undefined}
      />

      {/* Toast notification for Share */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#F3C677]/50 bg-[#241D35]/95 px-4 py-2 text-xs font-medium text-[#FFF9F2] shadow-xl backdrop-blur-md"
        >
          {toastMessage}
        </div>
      )}
    </main>
  );
};

export default KimNganTreePage;
