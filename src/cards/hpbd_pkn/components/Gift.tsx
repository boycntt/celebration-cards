export function Gift() {
  return (
    <svg viewBox="0 0 440 370" className="gift" aria-hidden>
      <defs>
        {[
          ['box', '#df879b', '#ffced6', '#ffb3c3', '#ec91a6'],
          ['silk', '#931631', '#e94e70', '#ff9daa', '#bd163f', '#851530'],
          ['loop', '#af1a39', '#f86581', '#ffc2cb', '#dd3458', '#a71434'],
          ['side', '#d37689', '#ef98ab', '#ce677c'],
        ].map(([id, ...colors]) => (
          <linearGradient
            key={id}
            id={'hp-' + id}
            x2={id === 'loop' ? 0.28 : 1}
            y2={id === 'loop' ? 1 : 0.04}
          >
            {colors.map((c, i) => (
              <stop key={i} stopColor={c} offset={i / (colors.length - 1)} />
            ))}
          </linearGradient>
        ))}
        <pattern
          id="hp-dot"
          width="23"
          height="23"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="9" cy="9" r="2" fill="#fff7e9" />
        </pattern>
        <g id="hp-bow">
          <path
            d="M222 111C160 115 82 108 76 79Q73 40 107 17C142 -5 193 69 222 111"
            fill="url(#hp-loop)"
            stroke="#d7435c"
          />
          <path d="M212 107Q92 105 82 78Q113 32 212 107" fill="#921b3b" />
          <path d="M210 108Q122 65 85 79Q142 78 210 108" fill="#fb8196" />
          <path d="M208 96Q152 14 116 19Q157 11 208 96" fill="#fff1ea" />
          <path
            d="M215 94Q128 36 98 54Q126 25 215 94"
            fill="#fff"
            opacity=".35"
          />
        </g>
      </defs>
      <ellipse
        cx="223"
        cy="324"
        rx="164"
        ry="17"
        fill="#aa5056"
        opacity=".29"
        style={{ filter: 'blur(10px)' }}
      />
      <g className="lid">
        <path d="M70 128L160 104L377 118L291 150Z" fill="#ffdee1" />
        <path d="M79 142L303 158V337L79 318Z" fill="url(#hp-box)" />
        <path
          d="M79 142L303 158V337L79 318Z"
          fill="url(#hp-dot)"
          opacity=".75"
        />
        <path d="M303 158L370 130V309L303 337Z" fill="url(#hp-side)" />
        <path d="M167 158l49 4v168l-49 -4Z" fill="url(#hp-silk)" />
        <path d="M326 150l24 -10v177l-24 10Z" fill="#c33255" />
        <path
          d="M79 172L302 195L370 162V178L302 212L79 184"
          fill="#922540"
          opacity=".22"
        />
      </g>
      <g className="topper">
        <path d="M68 121L156 94L381 108L305 139Z" fill="#ffe0e1" />
        <path
          d="M68 121L305 139V195L68 174Z"
          fill="url(#hp-box)"
          stroke="#ffebe4"
        />
        <path d="M305 139L381 108V163L305 195Z" fill="url(#hp-side)" />
        <path
          d="M167 183V129L248 98L289 101L216 133V187Z"
          fill="url(#hp-silk)"
        />
        <path d="M102 111L323 132V187L353 174V119L129 102" fill="#d43c61" />
        <g className="knot">
          <path
            d="M220 94C118 86 129 198 24 186L52 204L35 223C150 226 144 117 220 118"
            fill="url(#hp-loop)"
          />
          <path
            d="M220 97C349 74 318 218 425 211L394 233L403 256C306 250 329 131 219 116"
            fill="url(#hp-loop)"
          />
          <use href="#hp-bow" />
          <use href="#hp-bow" transform="translate(440 0)scale(-1 1)" />
          <rect
            x="197"
            y="78"
            width="47"
            height="50"
            rx="14"
            fill="url(#hp-silk)"
            transform="rotate(8 220 106)"
          />
        </g>
      </g>
      <g transform="translate(236 114)rotate(14)">
        <path
          d="M0 0Q25 20 25 77"
          stroke="#986e34"
          strokeWidth="2"
          fill="none"
        />
        <path d="M1 85L18 70H35L52 85V144H1Z" fill="#fff7e8" stroke="#dfad66" />
        <circle cx="26" cy="78" r="4" fill="#b48255" />
        <path
          d="M26 129C-7 106 21 95 26 107C34 95 58 106 26 129"
          fill="#b93450"
        />
      </g>
    </svg>
  );
}
