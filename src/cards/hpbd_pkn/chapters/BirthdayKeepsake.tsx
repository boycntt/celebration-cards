import { useEffect, useRef, useState } from 'react';
import { Download, Share2, RotateCcw, Play, Pause } from 'lucide-react';
import { Photo, burst } from '../components/Art';
import { photos } from '../config';
import { useKeepsakeExport } from '../hooks/useKeepsakeExport';
import { buildCanonicalCardUrl } from '../../../platform/router/urlParams';
import type { ChapterProps } from '../types';
export function BirthdayKeepsake({ next, notify }: ChapterProps) {
  const { ref, busy, save } = useKeepsakeExport(false, notify);
  const taps = useRef(0);
  const [revealed, reveal] = useState(false);
  function tapCard() {
    if (!revealed && ++taps.current === 5) reveal(true);
  }
  async function share() {
    const url = buildCanonicalCardUrl('birthday-pkn');
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(url);
      notify('Đã sao chép liên kết ♡');
    } catch {
      window.prompt('Sao chép liên kết', url);
    }
  }
  return (
    <div className="memory">
      <div className="poster" ref={ref} onClick={tapCard}>
        <button
          className="date"
          onClick={() => notify('Một ngày xứng đáng được yêu chiều.')}
        >
          25.12
        </button>
        <button className="name" onClick={() => burst(true)}>
          Kim Ngân
        </button>
        <div className="collage">
          {photos.map((_, i) => (
            <div key={i}>
              <Photo i={i} />
            </div>
          ))}
          <i>🎀</i>
          <i>🎂</i>
          <i>✿</i>
        </div>
        <b>A little reminder</b>
        <p>
          Mong Ngân luôn tìm thấy niềm vui
          <br />
          trong cả những điều nhỏ bé nhất.
        </p>
        ♡
      </div>
      {revealed && <VoiceGreeting notify={notify} />}
      <button className="cta" disabled={busy} onClick={save}>
        <Download size={17} />
        {busy ? 'Đang lưu…' : 'Lưu kỷ niệm'}
      </button>
      <div className="row">
        <button className="link" onClick={next}>
          <RotateCcw size={15} />
          Xem lại từ đầu
        </button>
        <button className="link" onClick={share}>
          <Share2 size={15} />
          Chia sẻ
        </button>
      </div>
    </div>
  );
}

function VoiceGreeting({ notify }: Pick<ChapterProps, 'notify'>) {
  const voice = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  useEffect(() => {
    const player = voice.current!;
    function onVisibility() {
      if (document.hidden) player.pause();
    }
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      player.pause();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  function toggleVoice() {
    const player = voice.current!;
    if (!player.paused) return player.pause();
    if (player.error) player.load();
    void player.play().catch(() => {
      player.pause();
      notify('Chưa phát được lời chúc. Ngân thử lại nhé.');
    });
  }
  return (
    <>
      <audio
        ref={voice}
        preload="metadata"
        src="/assets/hpbd_pkn/loi-chuc.mp3"
        onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button className="voice" onClick={toggleVoice}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
        {playing
          ? 'Tạm dừng'
          : duration && elapsed >= duration
            ? 'Nghe lại lời chúc'
            : 'Nghe lời chúc'}
        <progress
          aria-label="Tiến trình lời chúc"
          value={elapsed}
          max={duration || 1}
        />
        <span>
          0:{String(Math.floor(playing ? elapsed : duration)).padStart(2, '0')}
        </span>
      </button>
    </>
  );
}
