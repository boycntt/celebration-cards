import { useState, useRef, useEffect } from 'react';
import { burst } from '../components/Art';
import { reduced } from '../config';
import type { ChapterProps } from '../types';
import { CakeFallback } from '../three/CakeFallback';
export function MakeAWish({ sound, next }: ChapterProps) {
  const [step, set] = useState(0),
    [ready, show] = useState(false),
    [wiggle, bounce] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const state = useRef({ step, wiggle });
  state.current = { step, wiggle };
  useEffect(() => {
    let alive = true,
      dispose: (() => void) | undefined;
    import('../three/BirthdayCake')
      .then(({ mount }) => {
        if (!alive || !host.current) return;
        dispose = mount(
          host.current,
          state,
          () => sound('bell'),
          () => show(false),
        );
        show(true);
      })
      .catch(() => show(false));
    return () => {
      alive = false;
      dispose?.();
    };
  }, []);
  useEffect(() => {
    if (step !== 2) return;
    const fire = setTimeout(
      () => {
        set(3);
        sound('cheer');
        burst();
      },
      reduced() ? 50 : 1050,
    );
    return () => clearTimeout(fire);
  }, [step]);
  useEffect(() => {
    if (step === 3) {
      const t = setTimeout(() => burst(), 720);
      return () => clearTimeout(t);
    }
  }, [step]);
  function blow() {
    if (step === 1) {
      sound('wind');
      set(2);
    }
  }
  return (
    <div className={'wish w' + step}>
      <h1>{step === 3 ? 'Happy Birthday, Ngân!' : 'Make a wish'}</h1>
      <p>
        {!step ? (
          <>
            Ngân ơi, nhắm mắt lại một chút nhé.
            <br />
            Hãy nghĩ về một điều mà Ngân thật sự mong muốn.
          </>
        ) : step === 3 ? (
          'Mong điều Ngân vừa ước sẽ sớm trở thành hiện thực. ♡'
        ) : step === 1 ? (
          'Chạm hoặc vuốt qua ngọn lửa để tắt nến.'
        ) : (
          '♡'
        )}
      </p>
      <div className="cake" ref={host}>
        {!ready && (
          <CakeFallback
            lit={step < 2}
            wiggle={wiggle}
            cherry={() => {
              bounce(wiggle + 1);
              sound('bell');
            }}
          />
        )}
        {step === 1 && (
          <button
            className="flameHit"
            aria-label="Chạm để tắt nến"
            onPointerUp={blow}
            onClick={blow}
          />
        )}
        {step === 2 && <span className="smoke" />}
      </div>
      <button
        disabled={step === 2}
        className="cta"
        onClick={() => (step === 0 ? set(1) : step === 3 ? next() : blow())}
      >
        {
          ['Ngân ước xong rồi', 'Tắt nến', '♡', 'Mở lá thư dành cho Ngân →'][
            step
          ]
        }
      </button>
    </div>
  );
}
