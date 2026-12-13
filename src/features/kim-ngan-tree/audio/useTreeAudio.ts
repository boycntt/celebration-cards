import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseTreeAudioOptions {
  bgmSrc?: string | null;
  sfxEnabled?: boolean;
  defaultMuted?: boolean;
}

export interface TreeAudioControls {
  isMuted: boolean;
  isUnlocked: boolean;
  toggleMute: () => void;
  unlockAndPlay: () => void;
  playHover: () => void;
  playOpen: () => void;
  playClose: () => void;
  playStarClimax: () => void;
}

// Gentle music-box melody (C major / warm winter birthday lullaby)
// Frequencies in Hz; null = rest
const MUSIC_BOX_MELODY: Array<{ freq: number | null; dur: number }> = [
  // Gentle "Happy Birthday" motif transformed into a dreamy 3/4 music-box waltz
  { freq: 523.25, dur: 0.45 }, // C5
  { freq: 523.25, dur: 0.3 },  // C5
  { freq: 587.33, dur: 0.7 },  // D5
  { freq: 523.25, dur: 0.7 },  // C5
  { freq: 698.46, dur: 0.7 },  // F5
  { freq: 659.25, dur: 1.2 },  // E5
  { freq: null, dur: 0.35 },
  { freq: 523.25, dur: 0.45 }, // C5
  { freq: 523.25, dur: 0.3 },  // C5
  { freq: 587.33, dur: 0.7 },  // D5
  { freq: 523.25, dur: 0.7 },  // C5
  { freq: 783.99, dur: 0.7 },  // G5
  { freq: 698.46, dur: 1.2 },  // F5
  { freq: null, dur: 0.35 },
  { freq: 523.25, dur: 0.45 }, // C5
  { freq: 523.25, dur: 0.3 },  // C5
  { freq: 1046.5, dur: 0.7 },  // C6
  { freq: 880.0, dur: 0.7 },   // A5
  { freq: 698.46, dur: 0.7 },  // F5
  { freq: 659.25, dur: 0.7 },  // E5
  { freq: 587.33, dur: 1.1 },  // D5
  { freq: null, dur: 0.35 },
  { freq: 932.33, dur: 0.45 }, // Bb5
  { freq: 932.33, dur: 0.3 },  // Bb5
  { freq: 880.0, dur: 0.7 },   // A5
  { freq: 698.46, dur: 0.7 },  // F5
  { freq: 783.99, dur: 0.7 },  // G5
  { freq: 698.46, dur: 1.4 },  // F5
  { freq: null, dur: 0.8 },
];

function getAudioContextClass(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as Window & { webkitAudioContext?: typeof AudioContext };
  return window.AudioContext || w.webkitAudioContext || null;
}

export function useTreeAudio(options: UseTreeAudioOptions = {}): TreeAudioControls {
  const { sfxEnabled = true, defaultMuted = false } = options;

  const [isMuted, setIsMuted] = useState<boolean>(defaultMuted);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const bgmGainRef = useRef<GainNode | null>(null);
  const schedulerTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef<number>(0);
  const nextNoteTimeRef = useRef<number>(0);
  const isMutedRef = useRef<boolean>(defaultMuted);
  const isUnlockedRef = useRef<boolean>(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (ctxRef.current) {
      if (ctxRef.current.state === 'suspended') {
        void ctxRef.current.resume().catch(() => {});
      }
      return ctxRef.current;
    }

    const AudioCtx = getAudioContextClass();
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMutedRef.current ? 0 : 1, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const bgmGain = ctx.createGain();
      bgmGain.gain.setValueAtTime(0, ctx.currentTime);
      bgmGain.connect(masterGain);

      ctxRef.current = ctx;
      masterGainRef.current = masterGain;
      bgmGainRef.current = bgmGain;
      return ctx;
    } catch {
      return null;
    }
  }, []);

  const scheduleMusicBoxNote = useCallback((ctx: AudioContext, freq: number, startTime: number, duration: number) => {
    const bgmGain = bgmGainRef.current;
    if (!bgmGain) return;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.12, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.16, startTime + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(duration * 1.15, 0.55));

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(bgmGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + Math.max(duration * 1.2, 0.6));
    overtone.stop(startTime + Math.max(duration * 1.2, 0.6));
  }, []);

  const startBgmScheduler = useCallback(() => {
    const ctx = ctxRef.current;
    const bgmGain = bgmGainRef.current;
    if (!ctx || !bgmGain) return;

    // Fade in BGM smoothly over 1.2s
    const now = ctx.currentTime;
    bgmGain.gain.cancelScheduledValues(now);
    bgmGain.gain.setValueAtTime(bgmGain.gain.value, now);
    bgmGain.gain.linearRampToValueAtTime(0.28, now + 1.2);

    if (schedulerTimerRef.current !== null) return;

    nextNoteTimeRef.current = ctx.currentTime + 0.08;

    schedulerTimerRef.current = window.setInterval(() => {
      const activeCtx = ctxRef.current;
      if (!activeCtx || activeCtx.state !== 'running' || isMutedRef.current) return;

      while (nextNoteTimeRef.current < activeCtx.currentTime + 0.35) {
        const note = MUSIC_BOX_MELODY[stepIndexRef.current % MUSIC_BOX_MELODY.length];
        if (note.freq !== null) {
          scheduleMusicBoxNote(activeCtx, note.freq, nextNoteTimeRef.current, note.dur);
        }
        nextNoteTimeRef.current += note.dur;
        stepIndexRef.current = (stepIndexRef.current + 1) % MUSIC_BOX_MELODY.length;
      }
    }, 120);
  }, [scheduleMusicBoxNote]);

  const unlockAndPlay = useCallback(() => {
    const ctx = ensureAudioContext();
    isUnlockedRef.current = true;
    setIsUnlocked(true);

    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => {
        if (!isMutedRef.current) {
          startBgmScheduler();
        }
      }).catch(() => {});
    } else if (!isMutedRef.current) {
      startBgmScheduler();
    }
  }, [ensureAudioContext, startBgmScheduler]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;

      if (!next && !isUnlockedRef.current) {
        const ctx = ensureAudioContext();
        isUnlockedRef.current = true;
        setIsUnlocked(true);
        if (ctx) {
          startBgmScheduler();
        }
      }

      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (ctx && master) {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(next ? 0 : 1, now + 0.18);
        if (!next && ctx.state === 'suspended') {
          void ctx.resume().catch(() => {});
        }
        if (!next) {
          nextNoteTimeRef.current = ctx.currentTime + 0.08;
          startBgmScheduler();
        }
      }
      return next;
    });
  }, [ensureAudioContext, startBgmScheduler]);

  const playTone = useCallback(
    (freq: number, duration: number, gainPeak: number, delay = 0, type: OscillatorType = 'sine') => {
      if (!sfxEnabled || isMutedRef.current || !isUnlockedRef.current) return;
      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (!ctx || !master || ctx.state !== 'running') return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(master);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    },
    [sfxEnabled]
  );

  const playHover = useCallback(() => {
    playTone(1174.66, 0.22, 0.05, 0, 'sine');
  }, [playTone]);

  const playOpen = useCallback(() => {
    playTone(659.25, 0.35, 0.08, 0, 'sine');
    playTone(880.0, 0.4, 0.08, 0.06, 'sine');
    playTone(1318.51, 0.5, 0.07, 0.12, 'triangle');
  }, [playTone]);

  const playClose = useCallback(() => {
    playTone(880.0, 0.25, 0.06, 0, 'sine');
    playTone(659.25, 0.32, 0.05, 0.06, 'sine');
  }, [playTone]);

  const playStarClimax = useCallback(() => {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.65, 0.09, idx * 0.08, idx % 2 === 0 ? 'sine' : 'triangle');
    });
  }, [playTone]);

  // Pause/resume on browser tab visibility change
  useEffect(() => {
    const handleVisibilityChange = () => {
      const ctx = ctxRef.current;
      if (!ctx || !isUnlockedRef.current) return;

      if (document.hidden) {
        if (ctx.state === 'running') {
          void ctx.suspend().catch(() => {});
        }
      } else if (!isMutedRef.current && ctx.state === 'suspended') {
        void ctx.resume().then(() => {
          if (ctxRef.current) {
            nextNoteTimeRef.current = ctxRef.current.currentTime + 0.08;
          }
        }).catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (schedulerTimerRef.current !== null) {
        window.clearInterval(schedulerTimerRef.current);
        schedulerTimerRef.current = null;
      }
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return {
    isMuted,
    isUnlocked,
    toggleMute,
    unlockAndPlay,
    playHover,
    playOpen,
    playClose,
    playStarClimax,
  };
}
