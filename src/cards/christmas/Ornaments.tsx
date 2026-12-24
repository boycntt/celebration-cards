function Bauble() {
  return (
    <>
      <circle cy="10" r="6" fill="none" stroke="#ffe3a3" strokeWidth="2" />
      <rect
        x="-11"
        y="13"
        width="22"
        height="12"
        rx="3"
        fill="url(#noel-gold)"
      />
      <circle
        cy="62"
        r="42"
        fill="url(#noel-glass)"
        stroke="#ffbba0"
        strokeWidth=".8"
      />
      <path
        d="M-38 47Q0 69 38 47M-38 78Q0 99 38 78"
        fill="none"
        stroke="#ffda8e"
        strokeWidth="2"
        strokeDasharray="1 5"
        strokeLinecap="round"
      />
      <g
        transform="translate(0 67)"
        fill="none"
        stroke="#fff1bc"
        strokeWidth="2"
        strokeLinecap="round"
      >
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M0 0V-23M-5-18L0-13 5-18M-4-9L0-5 4-9"
          />
        ))}
      </g>
      <path d="M-35 57Q-30 28 0 26Q-21 31-27 51Z" fill="#fff" opacity=".46" />
      <path
        d="M6 99Q30 96 36 74"
        fill="none"
        stroke="#ffaca2"
        strokeWidth="2"
      />
    </>
  );
}

function Bell() {
  return (
    <>
      <circle cy="13" r="8" fill="none" stroke="#ffdb85" strokeWidth="4" />
      <path
        d="M-40 87C-18 65-41 25 0 24C41 25 18 65 40 87Z"
        fill="url(#noel-gold)"
      />
      <path
        d="M-30 70Q0 61 30 70M-32 76Q0 67 32 76"
        fill="none"
        stroke="#a04e1e"
        strokeWidth="2"
      />
      <ellipse
        cy="88"
        rx="40"
        ry="8"
        stroke="url(#noel-gold)"
        strokeWidth="5"
        fill="#622b20"
      />
      <circle className="clapper" cy="93" r="10" fill="url(#noel-gold)" />
      <path
        fill="#bc1933"
        d="M0 24L-14 58 -21 46 -35 48Z M0 24L14 58 21 46 35 48Z"
      />
      {[-1, 1].map((x) => (
        <g key={x} transform={`scale(${x} 1)`}>
          <path fill="url(#noel-glass)" d="M0 25Q44-14 36 32Q34 45 0 25" />
          <path fill="#810d25" d="M6 26Q41 18 33 33Q30 37 6 26" />
        </g>
      ))}
      <rect
        x="-7"
        y="18"
        width="14"
        height="16"
        rx="5"
        fill="url(#noel-glass)"
      />
    </>
  );
}

function GoldStar() {
  return (
    <g transform="translate(0 54)">
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path fill="#ffe6a4" d="M0 0L-13-18 0-49Z" />
          <path fill="url(#noel-gold)" d="M0 0L13-18 0-49Z" />
        </g>
      ))}
    </g>
  );
}

export function Ornaments() {
  return (
    <div className="ornaments" aria-hidden="true">
      <svg width="0" height="0">
        <defs>
          <linearGradient id="noel-gold">
            <stop stopColor="#b56625" />
            <stop offset=".26" stopColor="#ffdc86" />
            <stop offset=".4" stopColor="#fff5be" />
            <stop offset=".74" stopColor="#d48527" />
            <stop offset="1" stopColor="#ffdb80" />
          </linearGradient>
          <radialGradient id="noel-glass" cx=".32" cy=".23" r=".83">
            <stop stopColor="#ff9976" />
            <stop offset=".35" stopColor="#ed353a" />
            <stop offset=".8" stopColor="#980e2a" />
            <stop offset="1" stopColor="#5c1026" />
          </radialGradient>
        </defs>
      </svg>
      <div className="pendant bauble">
        <svg viewBox="-50 0 100 110">
          <Bauble />
        </svg>
      </div>
      <div className="pendant gold-star">
        <svg viewBox="-50 0 100 110">
          <GoldStar />
        </svg>
      </div>
      <div className="pendant bell">
        <svg viewBox="-50 0 100 110">
          <Bell />
        </svg>
      </div>
    </div>
  );
}
