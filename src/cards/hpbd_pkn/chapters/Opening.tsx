import { useState, useEffect } from 'react';
import type { ChapterProps } from '../types';
import { burst, Photo } from '../components/Art';
import { Gift } from '../components/Gift';
import { reduced } from '../config';
import { ArrowRight } from 'lucide-react';
export function Opening({
  stage,
  next,
  sound,
  notify,
}: { stage: number } & ChapterProps) {
  const [opening, set] = useState(false);
  useEffect(() => {
    if (!opening && stage !== 2) return;
    const timer = setTimeout(next, stage === 2 ? 5000 : reduced() ? 100 : 1200);
    const fx = setTimeout(() => {
      if (stage === 2) burst();
    }, 1550);
    return () => {
      clearTimeout(timer);
      clearTimeout(fx);
    };
  }, [opening, stage, next]);
  function open() {
    if (!opening) {
      sound('paper');
      set(true);
    }
  }
  const date = (
    <button
      className="date"
      onClick={() => notify('Một ngày xứng đáng được yêu chiều.')}
    >
      25.12
    </button>
  );
  const name = (
    <button className="name" onClick={() => burst(true)}>
      Phan Kim Ngân
    </button>
  );
  if (stage === 2)
    return (
      <div className="reveal">
        <div className="portrait">
          <Photo i={0} />
        </div>
        <div>
          {date}
          <h1>Happy Birthday</h1>
          <button className="name" onClick={() => burst(true)}>
            Kim Ngân
          </button>
          <p>The world is a little brighter with you in it.</p>
        </div>
      </div>
    );
  return (
    <div className={'opening ' + (opening ? 'unwrap' : '')}>
      {stage === 0 ? (
        <>
          <div className="eyebrow">A little surprise</div>
          <h1>Psst…</h1>
          <p>
            Có một món quà nhỏ
            <br />
            dành riêng cho một người.
          </p>
          <button className="box" onClick={open} aria-label="Mở hộp quà">
            <Gift />
            <span>♡</span>
          </button>
          {name}
        </>
      ) : (
        <>
          <div className="eyebrow">Special delivery</div>
          <button className="envelope" aria-label="Mở phong bì" onClick={open}>
            <Photo i={0} />
            <span className="flap" />
            <span className="stamp">
              25
              <br />
              DEC
            </span>
            <span className="wax">✿</span>
            <span>Phan Kim Ngân</span>
          </button>
          {date}
        </>
      )}
      <button className="cta" onClick={open}>
        {stage === 0 ? 'Chạm để mở quà' : 'Chạm để mở thư'}
        <ArrowRight size={17} />
      </button>
    </div>
  );
}
