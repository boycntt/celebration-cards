function Pine({
  x,
  y,
  size,
  lit = false,
}: {
  x: number;
  y: number;
  size: number;
  lit?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse rx="96" ry="10" fill="#537fa4" opacity=".4" />
      <path stroke="#472f33" strokeWidth="15" d="M0 0v-70" />
      {[4, 3, 2, 1, 0].map((i) => (
        <g
          key={i}
          transform={`translate(0 ${-300 + i * 42}) scale(${0.45 + i * 0.15} .95)`}
        >
          <path
            fill="url(#pine)"
            d="M0 0 Q-28 68 -100 110l27 -3 -12 12 46 -5 -9 10 Q0 115 37 125l-6 -10 53 6 -10 -13 25 2 Q32 75 0 0"
          />
          <path
            fill="#9bcae0"
            d="M0 0Q-40 75 -98 109Q-62 108 -34 87L-44 99Q-19 89 -12 78L-14 87Q15 79 43 96L36 85Q68 105 96 108Q36 66 0 0"
          />
          <path
            fill="#ecf9ff"
            d="M0 0Q-41 76 -95 106Q-40 90 -22 66L-31 86Q-10 78 0 61Q25 84 55 91Q21 54 0 0"
          />
          {lit && (
            <>
              <path
                d="M-74 96 Q0 143 74 96"
                fill="none"
                stroke="#f3be66"
                strokeWidth="1.3"
              />
              {Array.from({ length: 7 + i * 2 }, (_, j) => {
                const t = (2 * j) / (6 + i * 2) - 1;
                return (
                  <g
                    key={j}
                    transform={`translate(${74 * t} ${119 - 23 * t * t})`}
                  >
                    <circle className="fairy-light" r="15" fill="url(#shine)" />
                    <circle r="3" fill="#fff7b2" />
                  </g>
                );
              })}
              {[-1, 1].map((side) => (
                <g
                  key={side}
                  transform={`translate(${side * (i % 2 ? 48 : 29)} 94)`}
                >
                  <circle r="7" fill={side === 1 ? "#ec4842" : "#ffa72d"} />
                  <circle cx="-2" cy="-2" r="2" fill="#fff2cf" />
                </g>
              ))}
            </>
          )}
        </g>
      ))}
      {lit && (
        <g transform="translate(0 -305)">
          <circle className="tree-glow" r="60" fill="url(#shine)" />
          <path
            className="tree-star"
            fill="#ffe590"
            d="M0 -24L6 -8 24 -7 10 5 15 22 0 12 -15 22 -10 5 -24 -7 -6 -8Z"
          />
        </g>
      )}
    </g>
  );
}
function Cabin({
  x,
  y,
  size,
  color,
}: {
  x: number;
  y: number;
  size: number;
  color: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path fill="#442e3d" d="M0 0h190v-88H0z" />
      <path fill={color} d="M0 0v-88l58-65 58 65V0Z" />
      <path fill="#6c3441" d="M140-128v-51h21v51" />
      <path
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
        d="M137 -178h26"
      />
      <path fill="#5482ab" d="M58-153h86l60 68h-88z" />
      <path
        fill="#f5fcff"
        stroke="#f5fcff"
        strokeWidth="10"
        strokeLinejoin="round"
        d="M-9-83l67-79h85l61 72-82-5-64-56z"
      />
      <path fill="#432639" d="M44 0v-51a14 14 0 0 1 28 0V0" />
      {[22, 58, 94, 139, 171].map((a) => (
        <g key={a} transform={`translate(${a} ${a === 58 ? -99 : -43})`}>
          <circle r="43" fill="url(#shine)" />
          <rect
            x="-10"
            y="-15"
            width="20"
            height="30"
            rx="2"
            fill="url(#lamp)"
          />
          <path d="M0 -15v30M-10 0h20" stroke="#833b26" strokeWidth="2" />
          <path d="M-13 15h26" stroke="#edfaff" strokeWidth="4" />
        </g>
      ))}
      <path
        d="M-9-77Q24-90 58-145Q89-88 117-81L198-79"
        fill="none"
        stroke="#ffde77"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1 10"
      />
    </g>
  );
}
export function Village() {
  return (
    <svg
      aria-hidden="true"
      className="village"
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="pine" x2="0" y2="1">
          <stop stopColor="#32818a" />
          <stop offset="1" stopColor="#062941" />
        </linearGradient>
        <linearGradient id="lamp" x2="0" y2="1">
          <stop stopColor="#ff8d21" />
          <stop offset="1" stopColor="#fff8ab" />
        </linearGradient>
        <radialGradient id="shine">
          <stop stopColor="#ffc54e" stopOpacity=".9" />
          <stop offset="1" stopColor="#ff9e18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="snow" x2=".15" y2="1">
          <stop stopColor="#effaff" />
          <stop offset="1" stopColor="#8ab5d8" />
        </linearGradient>
      </defs>
      <path
        fill="#28577c"
        d="M0 207L135 274 258 220 459 354 538 322 720 409 849 344 893 354 1080 261 1180 304 1440 163V600H0Z"
      />
      <path fill="#3e7497" d="M0 345Q210 196 540 398T1440 255V600H0Z" />
      <g opacity=".64">
        {Array.from({ length: 72 }, (_, i) => (
          <use
            key={i}
            href="#fir"
            transform={`translate(${i * 21} ${445 - 130 * Math.pow((i - 36) / 36, 2)}) scale(${0.13 + ((i * 17) % 11) * 0.024})`}
          />
        ))}
      </g>
      <defs>
        <g id="fir">
          <Pine x={0} y={0} size={1} />
        </g>
      </defs>
      <path
        fill="url(#snow)"
        d="M0 340Q250 318 630 419Q900 449 1440 312V600H0Z"
      />
      <g className="cottages">
        <Pine x={327} y={433} size={0.79} />
        <Pine x={473} y={444} size={0.54} />
        <Cabin x={372} y={445} size={0.76} color="#924541" />
        <Cabin x={154} y={455} size={1.26} color="#af4036" />
        <Pine x={146} y={459} size={1.18} />
        <Pine x={60} y={477} size={1.56} />
        <Pine x={419} y={468} size={0.42} />
      </g>
      <path fill="url(#snow)" d="M0 460Q244 423 560 473T1440 379V600H0Z" />
      <g className="holiday-tree">
        <Pine x={1320} y={436} size={1.08} />
        <Pine x={1420} y={480} size={1.43} />
        <Pine x={1018} y={471} size={0.58} />
        <Pine x={1160} y={480} size={1.29} lit />
        {[
          [1062, 484, 1],
          [1232, 484, 1.4],
          [1280, 493, 0.8],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <rect
              y="-34"
              width="44"
              height="34"
              fill={i === 2 ? "#dd8b32" : "#ad2533"}
            />
            <path stroke="#ffcc6d" strokeWidth="7" d="M22 0v-36" />
            <g className="gift-lid">
              <path stroke="#ee4842" strokeWidth="9" d="M-2-32h48" />

              <path
                fill="none"
                stroke="#ffcc6d"
                strokeWidth="3"
                d="M22-36c-30 0-18-24 0 0 27 0 16-23 0 0"
              />
            </g>
          </g>
        ))}
      </g>
      <path
        fill="url(#snow)"
        d="M0 453Q300 451 713 537Q1150 517 1440 462V600H0Z"
      />
      <path fill="#ecf8ff" d="M0 567Q320 611 809 532T1440 521V600H0Z" />
    </svg>
  );
}
