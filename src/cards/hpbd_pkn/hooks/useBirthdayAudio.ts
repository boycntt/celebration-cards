import { useRef, useEffect, useState } from 'react';
import { preference } from '../config';
import type { ChapterProps } from '../types';
// Quarter beats at 100 BPM. One phrase per story.
const tune = [
  60, 60, 62, 60, 65, 64, 60, 60, 62, 60, 67, 65, 60, 60, 72, 69, 65, 64, 62,
  70, 70, 69, 65, 67, 65,
];
const beats = [
  0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 1, 2,
  0.75, 0.25, 1, 1, 1, 2,
];
function piano(ctx: AudioContext, n: number, time: number, volume: number) {
  for (const h of [1, 2, 3]) {
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.frequency.value = 440 * 2 ** ((n - 69) / 12) * h;
    g.gain.setValueAtTime(0.00001, time);
    g.gain.exponentialRampToValueAtTime(volume / h ** 2, time + 0.009);
    g.gain.exponentialRampToValueAtTime(0.00001, time + 2.4 / h);
    o.connect(g).connect(ctx.destination);
    o.start(time);
    o.stop(time + 2.5);
  }
}
export function useBirthdayAudio(stage: number) {
  const ctx = useRef<AudioContext | null>(null);
  const voiceActive = useRef(false);
  function setVoiceActive(active: boolean) {
    voiceActive.current = active;
    const c = ctx.current;
    if (c)
      void (active || document.hidden ? c.suspend() : c.resume()).catch(
        () => {},
      );
  }
  const [muted, setMuted] = useState(() => preference('muted'));
  function start() {
    try {
      const c = (ctx.current ??= new AudioContext());
      if (!voiceActive.current) void c.resume().catch(() => {});
      else void c.suspend().catch(() => {});
      return c;
    } catch {
      return null;
    }
  }
  function stop() {
    voiceActive.current = false;
    void ctx.current?.close().catch(() => {});
    ctx.current = null;
  }
  useEffect(() => () => stop(), []);
  // Timers and Three.js callbacks may outlive the render that created them.
  const silent = useRef(muted);
  silent.current = muted;
  const sound: ChapterProps['sound'] = (kind) => {
    if (silent.current || document.hidden) return;
    const c = start();
    if (!c) return;
    const t = c.currentTime;
    if (kind === 'bell' || kind === 'cheer') {
      (kind === 'bell' ? [84, 89] : [65, 69, 72, 77, 81, 84]).forEach((n, i) =>
        piano(c, n, t + i * 0.105, 0.07),
      );
      return;
    }
    const duration =
      kind === 'print'
        ? 2.2
        : kind === 'paper'
          ? 0.6
          : kind === 'wind'
            ? 1
            : 0.6;
    const buffer = c.createBuffer(
        1,
        Math.floor(c.sampleRate * duration),
        c.sampleRate,
      ),
      data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const x = i / data.length;
      data[i] =
        (Math.random() - 0.5) *
        Math.sin(Math.PI * x) *
        (kind === 'print' ? (Math.sin(x * 130) > 0.3 ? 0.1 : 0.02) : 0.12);
    }
    const noise = c.createBufferSource(),
      filter = c.createBiquadFilter();
    filter.frequency.value = kind === 'wind' ? 850 : 3200;
    noise.buffer = buffer;
    noise.connect(filter).connect(c.destination);
    noise.start();
    if (kind === 'print') piano(c, 77, t, 0.055);
  };
  useEffect(() => {
    if (muted || !ctx.current) return;
    const c = ctx.current;
    function visibility() {
      setVoiceActive(voiceActive.current);
    }
    document.addEventListener('visibilitychange', visibility);
    let at = c.currentTime + 0.08,
      i = 0;
    const play = () => {
      if (voiceActive.current || document.hidden || at > c.currentTime + 0.14)
        return;
      at = Math.max(at, c.currentTime);
      const song = stage === 2 || stage === 3;
      const n = song
        ? tune[i % tune.length]
        : [53, 60, 65, 69, 64, 60, 55, 62, 65, 70, 67, 62][i % 12];
      piano(c, n, at, stage === 5 ? 0.017 : 0.061);
      if (stage === 3) piano(c, i % 2 ? 48 : 41, at, 0.032);
      if (stage === 5 && i % 2 === 0) piano(c, 96, at, 0.003);
      at += song ? beats[i % beats.length] * 0.6 : stage === 6 ? 0.72 : 0.48;
      i++;
    };
    const id = setInterval(play, 55);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [stage, muted]);
  return {
    setVoiceActive,
    sound,
    muted,
    toggle() {
      if (muted) start();
      else stop();
      preference('muted', !muted);
      setMuted(!muted);
    },
    stop,
  };
}
