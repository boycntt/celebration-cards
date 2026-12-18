import { useState, useEffect, useRef } from 'react';
import { photos } from '../config';
import { Photo } from '../components/Art';
import type { ChapterProps } from '../types';
import { Play, Pause } from 'lucide-react';
export function BirthdayStories({ next }: ChapterProps) {
  const [i, set] = useState(0),
    [hold, press] = useState(false),
    [paused, pause] = useState(false),
    [hidden, hide] = useState(document.hidden);
  const start = useRef(0),
    bar = useRef<HTMLSpanElement>(null);
  const stopped = hold || paused || hidden;
  useEffect(() => {
    function visibility() {
      hide(document.hidden);
      press(false);
    }
    document.addEventListener('visibilitychange', visibility);
    return () => document.removeEventListener('visibilitychange', visibility);
  }, []);
  useEffect(() => {
    function step(right: boolean) {
      if (i === 3 && right) next();
      else set(Math.max(0, i + (right ? 1 : -1)));
    }
    function key(e: KeyboardEvent) {
      if (['ArrowRight', 'ArrowLeft'].includes(e.key))
        step(e.key === 'ArrowRight');
    }
    window.addEventListener('keydown', key);
    let last = performance.now(),
      elapsed = 0,
      frame = 0;
    function resetClock() {
      last = performance.now();
    }
    document.addEventListener('visibilitychange', resetClock);
    function tick(t: number) {
      if (!document.hidden && bar.current?.dataset.paused === 'false')
        elapsed += Math.max(0, t - last);
      last = t;
      if (bar.current)
        bar.current.style.transform =
          'scaleX(' + Math.min(1, elapsed / 4800) + ')';
      if (elapsed >= 4800) step(true);
      else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', resetClock);
      cancelAnimationFrame(frame);
    };
  }, [i, next]);
  return (
    <div
      className="story"
      style={{
        backgroundImage: 'url(/assets/hpbd_pkn/' + photos[i][0] + '.webp)',
      }}
    >
      <div className={'film shot' + i + (stopped ? ' held' : '')} key={i}>
        <Photo i={i} />
        <div className="tracks">
          {photos.map((p, j) => (
            <div key={p[0]}>
              {j === i ? (
                <span data-paused={stopped} ref={bar} />
              ) : j < i ? (
                <span />
              ) : null}
            </div>
          ))}
        </div>
        <div className="caption">
          <small>0{i + 1}　/　04</small>
          <h1>{photos[i][1]}</h1>
          <p>
            {photos[i][3].split(' ').map((word, k) => (
              <span key={k} style={{ animationDelay: k * 0.085 + 's' }}>
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
        {[0, 1].map((side) => (
          <button
            key={side}
            className={'zone z' + side}
            aria-label={side ? 'Ảnh sau' : 'Ảnh trước'}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              start.current = performance.now();
              press(true);
            }}
            onContextMenu={(e) => e.preventDefault()}
            onPointerCancel={() => press(false)}
            onPointerUp={() => press(false)}
            onClick={(e) => {
              if (!e.detail || performance.now() - start.current < 300) {
                if (side && i === 3) next();
                else set(Math.max(0, i + (side ? 1 : -1)));
              }
            }}
          />
        ))}
      </div>
      <div className="storyNav">
        <button
          aria-label={paused ? 'Phát tiếp' : 'Tạm dừng'}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <button onClick={next}>Bỏ qua →</button>
      </div>
    </div>
  );
}
