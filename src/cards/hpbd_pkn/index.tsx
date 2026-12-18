import { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useDocumentHead } from '../../platform/hooks/useDocumentHead';
import { buildCanonicalCardUrl } from '../../platform/router/urlParams';
import { preference, src } from './config';
import confetti from 'canvas-confetti';
import { Garden } from './components/Art';
import { Opening } from './chapters/Opening';
import { BirthdayStories } from './chapters/BirthdayStories';
import { MagicPhotobooth } from './chapters/MagicPhotobooth';
import { MakeAWish } from './chapters/MakeAWish';
import { BirthdayLetter } from './chapters/Letter';
import { BirthdayKeepsake } from './chapters/BirthdayKeepsake';
import { useBirthdayAudio } from './hooks/useBirthdayAudio';
import './theme.css';

const chapters = [
  Opening,
  Opening,
  Opening,
  BirthdayStories,
  MagicPhotobooth,
  MakeAWish,
  BirthdayLetter,
  BirthdayKeepsake,
];
export default function Birthday() {
  const [stage, go] = useState(0),
    [toast, notify] = useState('');
  const main = useRef<HTMLElement>(null);
  const audio = useBirthdayAudio(stage);
  const next = useCallback(() => go((s) => (s + 1) % 8), []);
  useDocumentHead({
    title: 'Happy Birthday Kim Ngân ♡',
    description: 'Một món quà nhỏ dành riêng cho Ngân vào ngày 25.12.',
    canonicalUrl: buildCanonicalCardUrl('birthday-pkn'),
    themeColor: '#FFF9F2',
  });
  useEffect(() => {
    main.current?.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
    confetti.reset();
    if (stage === 7) preference('done', true);
    if (stage === 0) audio.stop();
    if (stage === 1 || stage === 2)
      for (const i of stage === 1 ? [0] : [1, 2, 3]) new Image().src = src(i);
    if (stage === 4) void import('./three/BirthdayCake').catch(() => {});
  }, [stage]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => notify(''), 2800);
      return () => clearTimeout(t);
    }
  }, [toast]);
  const Chapter = chapters[stage];
  return (
    <main
      className={'hpbd scene' + stage}
      ref={main}
      tabIndex={-1}
      onPlayCapture={() => audio.setVoiceActive(true)}
      onPauseCapture={() => audio.setVoiceActive(false)}
      onEndedCapture={() => audio.setVoiceActive(false)}
    >
      {![3, 5].includes(stage) && <Garden />}
      <section key={stage}>
        <Chapter
          stage={stage}
          next={next}
          notify={notify}
          sound={audio.sound}
        />
        {!stage && preference('done') && (
          <button className="link" onClick={() => go(7)}>
            Xem thiệp kỷ niệm →
          </button>
        )}
      </section>
      <button
        className="audio"
        aria-label={audio.muted ? 'Bật nhạc' : 'Tắt nhạc'}
        onClick={audio.toggle}
      >
        {audio.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      {toast && (
        <div role="status" className="toast">
          {toast}
        </div>
      )}
    </main>
  );
}
