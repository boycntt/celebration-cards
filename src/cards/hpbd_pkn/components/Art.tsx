import confetti from 'canvas-confetti';
import { photos, reduced, src } from '../config';
export function burst(flowers = false) {
  if (reduced()) return;
  for (const x of [0.12, 0.88])
    void confetti({
      origin: { x, y: 0.62 },
      angle: x < 0.5 ? 65 : 115,
      spread: 75,
      particleCount: flowers ? 17 : 65,
      colors: ['#f29ab4', '#b93450', '#dcb978', '#ffdce1', '#fff9f2'],
      shapes: flowers
        ? [confetti.shapeFromPath({ path: 'M0 0 Q-12 -12 0 -18 Q12 -12 0 0Z' })]
        : ['circle', 'square'],
      disableForReducedMotion: true,
    });
}
export function Photo({ i }: { i: number }) {
  return (
    <img
      draggable={false}
      alt={photos[i][2]}
      src={src(i)}
      style={{ objectPosition: photos[i][4] + '% ' + photos[i][5] + '%' }}
      onError={(e) => {
        if (e.currentTarget.src.startsWith('data:')) return;
        const art = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#f8d7df"/><text x="150" y="200" text-anchor="middle" fill="#a82948" font-size="26">♡ 25.12 ♡</text></svg>';
        e.currentTarget.src = 'data:image/svg+xml,' + encodeURIComponent(art);
      }}
    />
  );
}
export function Garden() {
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
        <defs>
          <linearGradient id="hp-petal" x2="0" y2="1">
            <stop stopColor="#ffedf0" />
            <stop offset=".62" stopColor="#f6a6b6" />
            <stop offset="1" stopColor="#cd5367" />
          </linearGradient>
          <g id="hp-flower">
            {[0, 72, 144, 216, 288].map((a) => (
              <path
                key={a}
                transform={'rotate(' + a + ')'}
                fill="url(#hp-petal)"
                stroke="#cc6377"
                strokeWidth=".45"
                d="M0 0 C-9 -4 -23 -29 -6 -29 Q0 -26 5 -30 C22 -33 14 -6 0 0"
              />
            ))}
            {Array.from({ length: 13 }, (_, i) => (
              <path
                key={i}
                transform={'rotate(' + i * 28 + ')'}
                stroke="#aa583f"
                strokeWidth=".8"
                d="M0 0L2 -9h2"
              />
            ))}
            <circle r="4" fill="#dcac50" />
          </g>
          <g id="hp-branch">
            <path
              d="M-5 8Q109 120 294 72M96 75Q145 84 210 31M47 52Q125 130 92 242M27 37Q29 102 6 126M98 168Q116 199 173 208"
              fill="none"
              stroke="#a48b64"
              strokeWidth="2"
            />
            {[
              [42, 46, -5],
              [93, 75, 34],
              [164, 84, 10],
              [245, 81, -14],
              [92, 142, 84],
              [102, 187, 6],
              [171, 61, -53],
              [26, 84, 56],
              [126, 84, -107],
            ].map(([x, y, a]) => (
              <path
                key={x}
                transform={'translate(' + x + ' ' + y + ')rotate(' + a + ')'}
                fill="#a1a37a"
                opacity=".8"
                d="M0 0Q15 -36 62 -24Q34 -19 0 0Q27 -15 62 -24Q47 1 0 0"
              />
            ))}
            {[
              [25, 81, 1.35],
              [67, 43, 1.2],
              [89, 116, 1.45],
              [117, 71, 0.87],
              [215, 32, 0.67],
              [183, 85, 1.12],
              [89, 232, 0.58],
              [158, 206, 0.78],
              [278, 75, 0.53],
              [12, 144, 0.64],
            ].map(([x, y, s]) => (
              <use
                key={x + '-' + y}
                href="#hp-flower"
                transform={
                  'translate(' +
                  x +
                  ' ' +
                  y +
                  ') scale(' +
                  s +
                  ') rotate(' +
                  x +
                  ')'
                }
              />
            ))}
          </g>
        </defs>
      </svg>
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={i}
          className={'sprig s' + i}
          viewBox="0 0 320 262"
          aria-hidden
        >
          <use href="#hp-branch" />
        </svg>
      ))}
      {Array.from({ length: 25 }, (_, i) => (
        <i
          key={i}
          className="fleck"
          style={{
            left: (i % 2 ? 82 + ((i * 13) % 17) : 1 + ((i * 7) % 17)) + '%',
            top: ((i * 23) % 96) + 2 + '%',
            animationDelay: -i * 0.43 + 's',
          }}
          aria-hidden
        >
          {i % 3 ? '✦' : '❀'}
        </i>
      ))}
    </>
  );
}
