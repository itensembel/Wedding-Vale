import styles from "./RitualArt.module.css";

function Rings() {
  return (
    <svg viewBox="0 0 400 400" className={styles.svg} aria-hidden="true">
      <defs>
        <linearGradient id="ra-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e2b0" />
          <stop offset="0.45" stopColor="#c9a04f" />
          <stop offset="1" stopColor="#8d6a2b" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="300" rx="150" ry="34" fill="#c96b82" opacity="0.18" />
      <ellipse cx="200" cy="292" rx="132" ry="26" fill="none" stroke="url(#ra-gold)" strokeWidth="3" />
      <g className={styles.ringA}>
        <circle cx="168" cy="190" r="70" fill="none" stroke="url(#ra-gold)" strokeWidth="16" />
      </g>
      <g className={styles.ringB}>
        <circle cx="236" cy="190" r="70" fill="none" stroke="url(#ra-gold)" strokeWidth="16" />
      </g>
      <path d="M200 92 214 106 200 120 186 106Z" fill="#fff8f2" stroke="#c9a04f" strokeWidth="2" className={styles.gem} />
      {[
        [90, 110],
        [318, 96],
        [330, 230],
        [76, 236],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y - 10}q2 8 10 10q-8 2-10 10q-2-8-10-10q8-2 10-10Z`}
          fill="#c9a04f"
          className={styles.spark}
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
    </svg>
  );
}

function Dhol() {
  return (
    <svg viewBox="0 0 400 400" className={styles.svg} aria-hidden="true">
      <g className={styles.waves} fill="none" stroke="#c9a04f" strokeWidth="3" strokeLinecap="round">
        <path d="M70 160q-24 40 0 80" />
        <path d="M44 140q-36 60 0 120" />
        <path d="M330 160q24 40 0 80" />
        <path d="M356 140q36 60 0 120" />
      </g>
      <g className={styles.drum}>
        <path d="M110 150h180q14 50 0 100H110q-14-50 0-100Z" fill="#b8283f" />
        <path d="M110 150q-14 50 0 100M290 150q14 50 0 100" stroke="#5a2331" strokeWidth="4" fill="none" />
        <path
          d="M118 160 146 240 174 160 202 240 230 160 258 240 284 160"
          fill="none"
          stroke="#ecd59c"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <ellipse cx="110" cy="200" rx="14" ry="50" fill="#f6e1de" stroke="#c9a04f" strokeWidth="4" />
        <ellipse cx="290" cy="200" rx="14" ry="50" fill="#f6e1de" stroke="#c9a04f" strokeWidth="4" />
        <path d="M150 150q50-50 100 0" fill="none" stroke="#c9a04f" strokeWidth="3" />
      </g>
      <g className={styles.stickL}>
        <path d="M60 100 104 188" stroke="#5a2331" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g className={styles.stickR}>
        <path d="M344 96q-30 40-50 96" stroke="#5a2331" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      {Array.from({ length: 10 }).map((_, i) => (
        <rect
          key={i}
          x={80 + i * 26}
          y="70"
          width="8"
          height="12"
          rx="2"
          fill={["#c96b82", "#c9a04f", "#f29a26"][i % 3]}
          className={styles.confetti}
          style={{ animationDelay: `${(i * 0.37) % 2}s` }}
        />
      ))}
      <ellipse cx="200" cy="320" rx="120" ry="12" fill="#3e1520" opacity="0.12" />
    </svg>
  );
}

function Car() {
  return (
    <svg viewBox="0 0 400 400" className={styles.svg} aria-hidden="true">
      <g className={styles.road} stroke="#c9a04f" strokeWidth="4" strokeLinecap="round">
        <path d="M0 312h40M80 312h40M160 312h40M240 312h40M320 312h40M400 312h40" />
      </g>
      <g className={styles.car}>
        <path
          d="M60 270v-30q0-14 14-16l46-6 30-40q8-10 22-10h88q14 0 22 10l30 40 26 4q14 2 14 16v32Z"
          fill="#3e1520"
        />
        <path d="M168 180h58v38h-80Z M236 180h22q8 0 13 6l24 32h-59Z" fill="#f6e1de" opacity="0.85" />
        <path d="M90 236h232" stroke="#c9a04f" strokeWidth="3" />
        <g>
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={84 + i * 16} cy={226 + Math.sin(i) * 4} r="7" fill={i % 2 ? "#c96b82" : "#f3c9cc"} />
          ))}
        </g>
        <path d="M222 170q30-26 60 0" fill="none" stroke="#c96b82" strokeWidth="4" />
        <circle cx="252" cy="160" r="9" fill="#f3c9cc" />
        <g className={styles.wheel} style={{ transformOrigin: "120px 272px" }}>
          <circle cx="120" cy="272" r="28" fill="#2b0d15" />
          <circle cx="120" cy="272" r="12" fill="#c9a04f" />
          <path d="M120 248v48M96 272h48" stroke="#c9a04f" strokeWidth="3" />
        </g>
        <g className={styles.wheel} style={{ transformOrigin: "290px 272px" }}>
          <circle cx="290" cy="272" r="28" fill="#2b0d15" />
          <circle cx="290" cy="272" r="12" fill="#c9a04f" />
          <path d="M290 248v48M266 272h48" stroke="#c9a04f" strokeWidth="3" />
        </g>
        <g transform="translate(330 250)">
          <path d="M0 0 26-10v30Z" fill="#c9a04f" />
        </g>
      </g>
      <g className={styles.sign}>
        <path d="M14 240h44l-8 12 8 12H14Z" fill="#f6e1de" stroke="#c9a04f" strokeWidth="2" />
        <path d="M33 259q-9-6-9-11a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1q0 5-9 11Z" fill="#c96b82" />
      </g>
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx={40 + i * 40}
          cy="100"
          rx="6"
          ry="10"
          fill={i % 2 ? "#c96b82" : "#f3c9cc"}
          className={styles.petal}
          style={{ animationDelay: `${i * 0.45}s` }}
        />
      ))}
    </svg>
  );
}

export function RitualArt({ kind }: { kind: "rings" | "dhol" | "car" }) {
  if (kind === "rings") return <Rings />;
  if (kind === "dhol") return <Dhol />;
  return <Car />;
}
