import { useState } from 'react';
import { letter } from '../config';
import { Photo, burst } from '../components/Art';
import type { ChapterProps } from '../types';
export function BirthdayLetter({ next, sound }: ChapterProps) {
  const [all, show] = useState(false),
    [secret, open] = useState(false);
  return (
    <article
      className={'paper ' + (all ? 'all' : '')}
      onClick={() => show(true)}
    >
      <div className="taped">
        <Photo i={2} />
      </div>
      <h1>Gửi Ngân,</h1>
      {!all && (
        <button className="link" onClick={() => show(true)}>
          Hiện toàn bộ thư
        </button>
      )}
      {letter.map((p, i) => (
        <p key={i} style={{ animationDelay: i * 0.85 + 's' }}>
          {p}
        </p>
      ))}
      <footer>
        <b>Chúc mừng sinh nhật Ngân nhé!</b>
        <br />
        25.12 — Một ngày thật đặc biệt.
      </footer>
      <button
        aria-label="Mở lời chúc bí mật"
        className="wax"
        onClick={() => {
          sound('bell');
          burst(true);
          open(true);
        }}
      >
        ✿
      </button>
      {secret && (
        <aside>
          À, còn một điều nhỏ nữa…
          <br />
          Nếu hôm nay chưa có ai nói với Ngân điều này thì…
          <br />
          <b>Ngân xứng đáng với những điều thật đẹp. ♡</b>
        </aside>
      )}
      <button className="cta" onClick={next}>
        Nhận thiệp kỷ niệm →
      </button>
    </article>
  );
}
