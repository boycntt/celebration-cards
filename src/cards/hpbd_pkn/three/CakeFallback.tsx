export function CakeFallback({
  lit,
  cherry,
  wiggle,
}: {
  lit: boolean;
  cherry: () => void;
  wiggle: number;
}) {
  return (
    <svg viewBox="0 0 400 400" aria-label="Bánh kem cherry cho Ngân">
      <defs>
        <linearGradient id="icing">
          <stop stopColor="#ff9ab2" />
          <stop offset=".5" stopColor="#ffe7e1" />
          <stop offset="1" stopColor="#dd6d89" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="322" rx="176" ry="43" fill="#dcaf87" />
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={
            'translate(200 ' +
            (245 - 76 * i) +
            ') scale(' +
            (1 - 0.26 * i) +
            ' 1)'
          }
        >
          <path d="M-148 0V73A148 37 0 0 0 148 73V0" fill="url(#icing)" />
          <ellipse rx="148" ry="37" fill="#fff7e9" />
          {Array.from({ length: 19 }, (_, j) => (
            <circle
              key={j}
              cx={144 * Math.cos((j * Math.PI) / 18)}
              cy={37 * Math.sin((j * Math.PI) / 18)}
              r="13"
              fill="#fff3e7"
              stroke="#ffd9c7"
            />
          ))}
        </g>
      ))}
      <path d="M200 165V75" stroke="#fff9e9" strokeWidth="16" />
      <path
        d="M200 165V75"
        stroke="#ef6486"
        strokeDasharray="9 9"
        strokeWidth="16"
      />
      {lit && (
        <path
          className="fire"
          d="M200 76Q175 67 202 26Q225 68 200 76"
          fill="#ffe786"
        />
      )}
      <g key={wiggle} className="berries" onClick={cherry}>
        {[117, 155, 245, 283].map((x) => (
          <circle
            key={x}
            cx={x}
            cy={x === 117 || x === 283 ? 150 : 175}
            r="14"
            fill="#bf193b"
          />
        ))}
      </g>
      <rect x="85" y="290" width="230" height="48" rx="15" fill="#663c34" />
      <text x="200" y="321" fontSize="19" fill="white" textAnchor="middle">
        Happy Birthday Ngân
      </text>
    </svg>
  );
}
