import { useLayoutEffect, useRef } from "react";

function Santa() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Coat, waving mitten and fur cuff */}
      <path fill="#bf172b" d="M83 155Q85 82 139 78Q193 74 192 156Z" />
      <g className="wave">
        <path
          d="M169 110Q208 101 213 65"
          fill="none"
          stroke="#dc2034"
          strokeWidth="26"
        />
        <path
          d="M205 62Q184 43 201 44L206 48Q207 20 224 30Q238 36 220 66Z"
          fill="#17766a"
          stroke="#0b504a"
          strokeWidth="2"
        />
        <path d="M199 59L225 66" stroke="#fff6e5" strokeWidth="13" />
      </g>
      <g className="santa-head">
        <path
          fill="#fffcf0"
          d="M92 54C65 77 84 106 101 104Q107 134 143 128Q177 123 181 103Q210 89 185 56Z"
        />
        <ellipse cx="142" cy="66" rx="42" ry="36" fill="#ffbc8e" />
        <path fill="#f64046" d="M94 47Q72 6 45 49Q68 3 103 7Q155-7 185 43Z" />
        <path fill="#b91a2c" d="M53 39Q93 2 117 25L103 47 89 48Q78 24 53 39" />
        <circle cx="49" cy="45" r="13" fill="#fff7df" />
        <path
          stroke="#fff8e8"
          strokeWidth="20"
          fill="none"
          d="M94 51Q133 29 185 47"
        />
        <path d="M118 57l10-3M160 54l10 3" stroke="white" strokeWidth="6" />
        <path
          d="M120 70q5-9 11 0M159 70q5-9 11 0"
          stroke="#48272a"
          strokeWidth="4"
          fill="none"
        />
        <g fill="#f88070">
          <ellipse cx="115" cy="79" rx="10" ry="6" />
          <ellipse cx="174" cy="79" rx="10" ry="6" />
        </g>
        <ellipse cx="145" cy="96" rx="12" ry="10" fill="#96233a" />
        <path
          fill="white"
          d="M145 82C122 67 120 96 98 87Q110 110 145 92Q172 110 192 86C166 96 167 68 145 82"
        />
        <ellipse cx="145" cy="79" rx="12" ry="9" fill="#fa7962" />
      </g>
    </g>
  );
}

function Reindeer() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[0, 1].map((side) => (
        <g
          key={side}
          fill="none"
          strokeWidth="13"
          stroke={side ? "#bd6830" : "#81401e"}
          transform={`translate(${side ? -8 : 12} 0)`}
        >
          <g className={side ? "stride-a" : "stride-b"}>
            <path d="M329 130l-13 27 6 23" />
            <path d="M322 180l2 6" stroke="#412633" />
          </g>
          <g className={side ? "stride-b" : "stride-a"}>
            <path d="M396 126l-2 31 7 23" />
            <path d="M401 180l3 6" stroke="#412633" />
          </g>
        </g>
      ))}
      <path d="M322 119Q286 120 289 88Q312 88 322 119" fill="#fff4d9" />
      <path
        d="M303 126C300 82 376 113 399 76L428 88Q422 169 349 152Q306 154 303 126"
        fill="#c77b40"
      />
      <path d="M361 147Q404 125 402 95L429 95Q423 150 361 147" fill="#ffe0ac" />
      <g fill="#ffe9c7">
        <circle cx="319" cy="119" r="4" />
        <circle cx="337" cy="115" r="3" />
        <circle cx="331" cy="130" r="3" />
      </g>
      <g className="deer-head">
        <path
          fill="none"
          stroke="#733a23"
          strokeWidth="9"
          d="M414 59Q374 38 378 9M390 37Q366 42 354 23M383 26L397 13M432 53Q462 29 452 7M451 30L476 17M449 35L432 16"
        />
        <path
          d="M413 60Q378 27 365 54Q378 86 413 60M434 59Q460 34 481 46Q465 75 434 59"
          fill="#d98b49"
        />
        <path d="M403 60L376 53Q391 71 403 60" fill="#ffa484" />
        <ellipse cx="429" cy="74" rx="40" ry="36" fill="#d98b49" />
        <ellipse cx="450" cy="90" rx="33" ry="20" fill="#ffebca" />
        <ellipse cx="425" cy="70" rx="6" ry="8" fill="#2a1a23" />
        <circle cx="427" cy="67" r="2" fill="white" />
        <path
          d="M443 95q8 8 15 0"
          stroke="#703c2a"
          strokeWidth="3"
          fill="none"
        />
        <circle
          className="nose-glow"
          cx="474"
          cy="77"
          r="30"
          fill="url(#shine)"
        />
        <circle cx="474" cy="77" r="13" fill="#ef2635" />
        <ellipse cx="471" cy="72" rx="5" ry="3" fill="#ffe6b5" />
      </g>
      <path
        d="M390 89Q406 112 429 111"
        stroke="#c91f35"
        strokeWidth="15"
        fill="none"
      />
      <circle cx="423" cy="119" r="10" fill="#ffcf52" />
      <path d="M423 124v5" stroke="#704128" strokeWidth="3" />
    </g>
  );
}

function Sleigh() {
  return (
    <svg className="sleigh" viewBox="0 0 500 210">
      <ellipse
        className="runner-shadow"
        cx="243"
        cy="191"
        rx="230"
        ry="12"
        fill="#225480"
        opacity=".24"
      />
      <path
        fill="none"
        stroke="#904129"
        strokeWidth="5"
        d="M196 135Q298 168 391 92"
      />
      <Reindeer />
      <path
        fill="#117368"
        d="M34 144Q-5 86 50 81L28 66 76 62 65 84Q106 95 93 146Z"
      />
      <path stroke="#ffcb58" strokeWidth="7" d="M45 81h23" />
      <Santa />
      <g stroke="#9d521d" strokeWidth="12" fill="none">
        <path d="M71 164l-12 22M182 161l10 26" />
        <path
          id="runner"
          d="M23 188H217Q255 188 250 165Q246 154 237 164"
          strokeLinecap="round"
        />
        <use href="#runner" stroke="#ffd56e" strokeWidth="7" />
      </g>
      <path
        fill="#ad112b"
        stroke="#ffcf65"
        strokeWidth="6"
        d="M14 108C94 106 85 151 181 129Q204 122 211 106Q240 96 232 121L210 155Q202 173 170 173H79Q40 174 40 140Q40 122 14 119Z"
      />
      <path
        fill="#e8333e"
        d="M52 129Q125 164 215 124Q194 171 98 166Q54 167 52 129"
      />
      <path
        d="M126 133l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z"
        fill="#ffde7b"
      />
    </svg>
  );
}

export function Delivery({
  motion,
  label,
}: {
  motion: boolean;
  label: string;
}) {
  const scene = useRef<HTMLButtonElement>(null);
  const replay = useRef<() => void>(() => {});
  useLayoutEffect(() => {
    if (!motion) return;
    const stage = scene.current!;
    const card = stage.closest("main")!;
    const star = card.querySelector(".tree-star")!;
    const greeting = card.querySelector("section")!;
    const target = greeting.querySelector("button")!;
    const letter = stage.querySelector(".letter")!;
    const sleigh = stage.querySelector(".sleigh")!;
    const tree = card.querySelector(".holiday-tree")!;
    const animations: Animation[] = [];
    function clear() {
      animations.splice(0).forEach((a) => a.cancel());
    }
    function play() {
      clear();
      const origin = letter.getBoundingClientRect();
      const box = stage.getBoundingClientRect();
      const to = (el: Element) => {
        const r = el.getBoundingClientRect();
        return [
          r.left + r.width / 2 - origin.left - origin.width / 2,
          r.top + r.height / 2 - origin.top - origin.height / 2,
        ];
      };
      const [x, y] = to(star);
      const [endX, endY] = to(target);
      const fly = (dx: number, dy: number, angle: number, size: number) =>
        `translate(${dx}px,${dy}px) rotate(${angle}deg) scale(${size})`;
      const flight = 10000;
      const letterFlight = 2700;
      const arrival = flight + letterFlight;
      stage.querySelectorAll(".stride-a,.stride-b").forEach((leg) => {
        animations.push(
          leg.animate(
            [
              { transform: "none" },
              { transform: "rotate(24deg)" },
              { transform: "none" },
              { transform: "rotate(-24deg)" },
              { transform: "none" },
            ],
            {
              duration: flight / 12,
              iterations: 12,
              direction: leg.classList.contains("stride-a")
                ? "reverse"
                : "normal",
            },
          ),
        );
      });
      // Start above the distant roofs, then level out near the snow.
      const village = card.querySelector(".village")!.getBoundingClientRect();
      const horizon = village.top - village.height * 0.06;
      const landingX = box.left + box.width / 2;
      const startX = card.clientWidth * 0.91 - landingX;
      const turnX = card.clientWidth * 0.23 - landingX;
      const startY = horizon - (box.top + box.height / 2);
      // Two arcs meet at the left bank. Keep descending as the team turns.
      const turn = 0.62;
      const smooth = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;
      const approach = Array.from({ length: 61 }, (_, i) => {
        const t = i / 60;
        const dx =
          t < turn
            ? startX + (turnX - startX) * smooth(t / turn)
            : turnX * (1 - smooth((t - turn) / (1 - turn)));
        const dy = startY * (1 - t ** 1.55) ** 1.55;
        const bank = -10 * Math.sin(Math.PI * Math.min(t / turn, 1));
        const yaw =
          180 *
          (1 - smooth(Math.min(1, Math.max(0, (t - turn + 0.045) / 0.09))));
        return {
          transform:
            fly(dx, dy, bank, 0.2 + 0.8 * smooth(t ** 1.65)) +
            ` rotateY(${yaw}deg)`,
          opacity: Math.min(1, 0.86 + t),
        };
      });
      animations.push(
        ...Array.from(greeting.children, (element, index) =>
          element.animate(
            [
              {
                opacity: 0,
                visibility: "hidden",
                translate: element === target ? "0 0" : "0 12px",
                offset: 0,
              },
              {
                opacity: 0,
                visibility: "visible",
                translate: element === target ? "0 0" : "0 12px",
                offset: 0.01,
              },
              { opacity: 1, visibility: "visible", translate: "0 0" },
            ],
            {
              delay: element.matches("p, button")
                ? arrival
                : flight + index * 220,
              duration: 700,
              fill: "backwards",
              easing: "ease-out",
            },
          ),
        ),
        sleigh.animate(approach, {
          duration: flight,
          easing: "linear",
        }),
        sleigh
          .querySelector(".runner-shadow")!
          .animate(
            [{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 0.24 }],
            { duration: flight },
          ),
        letter.animate(
          [
            { opacity: 0, transform: fly(0, 0, -15, 0.2) },
            { offset: 0.12, opacity: 1, transform: fly(0, -18, -12, 1) },
            { offset: 0.36, transform: fly(x * 0.68, y * 0.31, -24, 1.15) },
            { offset: 0.56, transform: fly(x, y, 10, 0.85) },
            { offset: 0.65, transform: fly(x, y - 15, -5, 1.1) },
            {
              offset: 0.83,
              opacity: 1,
              transform: fly((x + endX) / 2, (y + endY) / 2 + 12, -16, 1.25),
            },
            { opacity: 1, transform: fly(endX, endY, 0, 0.65) },
          ],
          { delay: flight, duration: letterFlight, easing: "ease-in-out" },
        ),
        letter.animate(
          [
            { opacity: 1, transform: fly(endX, endY, 0, 0.65) },
            { opacity: 0, transform: fly(endX, endY, 0, 0.35) },
          ],
          { delay: arrival, duration: 320 },
        ),
        tree.animate(
          [
            { filter: "brightness(1)" },
            { filter: "brightness(1.55) drop-shadow(0 0 9px #ffda81)" },
            { filter: "brightness(1)" },
          ],
          { delay: flight + 1400, duration: 950 },
        ),
        target.animate(
          [
            { scale: 1 },
            { scale: 1.09, boxShadow: "0 0 32px #ffda86" },
            { scale: 1 },
          ],
          { delay: arrival, duration: 720 },
        ),
      );
    }
    replay.current = play;
    play();
    const resize = () => {
      if (animations.some((a) => a.playState === "running")) play();
    };
    window.addEventListener("resize", resize);
    return () => {
      clear();
      window.removeEventListener("resize", resize);
    };
  }, [motion]);
  return (
    <button
      className="delivery"
      ref={scene}
      aria-label={label}
      title={motion ? label : undefined}
      disabled={!motion}
      onClick={() => replay.current()}
    >
      <Sleigh />
      <svg className="letter" viewBox="0 0 80 56">
        <rect
          x="2"
          y="2"
          width="76"
          height="52"
          rx="5"
          fill="#fff9db"
          stroke="#ffc45d"
          strokeWidth="3"
        />
        <path
          d="M4 51L40 22 76 51M3 5L40 33 77 5"
          stroke="#d39753"
          strokeWidth="2"
          fill="#fff1c7"
        />
        <path fill="#c62238" d="M40 26C29 13 22 31 40 40C58 31 51 13 40 26" />
      </svg>
    </button>
  );
}
