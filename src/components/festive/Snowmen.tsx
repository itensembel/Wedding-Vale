import styles from "./Snowmen.module.css";

/** Two painted snowmen standing together on a drift of snow, to the side of the hero rings and partly behind them. */
export function Snowmen() {
  return (
    <svg className={styles.scene} viewBox="0 0 280 230" aria-hidden="true">
      <defs>
        <radialGradient id="wv-snow" cx="0.34" cy="0.28" r="0.82">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.42" stopColor="#f6f7fb" />
          <stop offset="0.74" stopColor="#ccd7e7" />
          <stop offset="1" stopColor="#94a8c6" />
        </radialGradient>
        <radialGradient id="wv-glow">
          <stop offset="0" stopColor="#ffeedd" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffeedd" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wv-shade">
          <stop offset="0" stopColor="#6f86ab" stopOpacity="0.6" />
          <stop offset="1" stopColor="#6f86ab" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wv-drift">
          <stop offset="0" stopColor="#dbe5f1" />
          <stop offset="0.6" stopColor="#e3ebf4" stopOpacity="0.85" />
          <stop offset="1" stopColor="#eaf0f6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wv-felt" x1="0" x2="1">
          <stop offset="0" stopColor="#6d4a52" />
          <stop offset="0.45" stopColor="#442a33" />
          <stop offset="1" stopColor="#271820" />
        </linearGradient>
        <linearGradient id="wv-wool" x1="0" x2="1">
          <stop offset="0" stopColor="#b9505a" />
          <stop offset="0.5" stopColor="#8f2c3a" />
          <stop offset="1" stopColor="#5f1b29" />
        </linearGradient>
        <linearGradient id="wv-carrot" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#eaa25f" />
          <stop offset="1" stopColor="#b9632c" />
        </linearGradient>
        {/* Uneven brush edges and a faint paper grain. */}
        <filter id="wv-paint" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="4" xChannelSelector="R" yChannelSelector="G" result="brushed" />
          <feTurbulence type="fractalNoise" baseFrequency="0.09 0.16" numOctaves="4" seed="3" />
          <feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.5  0 0 0 0 0.66  0.9 0 0 0 -0.36" />
          <feComposite in2="brushed" operator="in" result="grain" />
          <feMerge>
            <feMergeNode in="brushed" />
            <feMergeNode in="grain" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="140" cy="203" rx="138" ry="25" fill="url(#wv-drift)" />
      <g filter="url(#wv-paint)">
        <Snowman transform="translate(186 200) scale(0.9)" />
        <Snowman transform="translate(98 206)" />
        <path d="M22 211c30-11 52-7 78-5 34 3 60-9 88-6 26 2 44 5 68 11-40 11-190 13-234 0Z" fill="#f7f9fc" fillOpacity="0.9" />
      </g>
    </svg>
  );
}

/** Drawn upwards from (0, 0) at the feet. */
function Snowman({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <ellipse cx="14" cy="-2" rx="56" ry="10" fill="url(#wv-shade)" />
      <g fill="none" stroke="#5f4637" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-24-94c-10-3-17-9-27-19M-41-104l-11 1M-45-108l1-10" strokeWidth="2.6" />
        <path d="M25-94c9-1 16-5 25-12M41-100l10 2M44-102l2-9" strokeWidth="2.6" />
      </g>

      <ellipse cy="-37" rx="43" ry="38" fill="url(#wv-snow)" />
      <ellipse cx="3" cy="-66" rx="28" ry="9" fill="url(#wv-shade)" />
      <ellipse cy="-88" rx="30" ry="28" fill="url(#wv-snow)" />
      <ellipse cx="2" cy="-109" rx="21" ry="8" fill="url(#wv-shade)" />
      <ellipse cy="-128" rx="21.5" ry="21" fill="url(#wv-snow)" />
      <g fill="url(#wv-glow)">
        <ellipse cx="-15" cy="-50" rx="19" ry="15" />
        <ellipse cx="-11" cy="-97" rx="13" ry="10" />
      </g>

      <g fill="#33262d">
        <ellipse cx="-7" cy="-131" rx="1.9" ry="2.3" />
        <ellipse cx="8" cy="-131" rx="1.9" ry="2.3" />
        <ellipse cy="-84" rx="2.3" ry="2.1" />
        <ellipse cx="0.5" cy="-73" rx="2.3" ry="2.1" />
      </g>
      <path d="M-7-119c4 3.5 10 3.5 14-0.5" fill="none" stroke="#4b3a42" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M-0.5-128.500c6 0 11 2 17 4.5-6 1.5-12 2-17 0.5-2-1.5-2-4 0-5Z" fill="url(#wv-carrot)" />

      <path d="M9-106c5 9 7 18 7 31l-6-2-5 3c0-11-2-21-6-30Z" fill="url(#wv-wool)" />
      <path d="M-22-115c13 7 31 7 44-0.5 3 3 3 8 1 11-14 8-33 8-46 0-2-3-2-7 1-10.500Z" fill="url(#wv-wool)" />
      <path d="M-19-109c12 6 27 6 39 0M9-96l5-1M10-88l5-1" fill="none" stroke="#dc8d90" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />

      <g transform="rotate(-5 0 -143)">
        <path d="M-16-144c-1-10-1-20 0-29 9-4 23-4 32 0 1 10 1 20 0 29Z" fill="url(#wv-felt)" />
        <path d="M-16-152c10 3.5 22 3.5 32 0v7c-10 3-22 3-32 0Z" fill="#8f2c3a" />
        <path d="M-27-145c16-4 38-4 54 0 1 2 0 3.5-2 4-15 3.5-35 3.5-50 0-2-0.5-3-2-2-4Z" fill="url(#wv-felt)" />
        <path d="M-15-172c9-3.5 21-3.5 30 0-9 3-21 3-30 0ZM-24-145.500c8-2 15-2.5 22-2.5-7 2.5-14 3-22 2.500Z" fill="#fff" fillOpacity="0.6" />
      </g>
    </g>
  );
}
