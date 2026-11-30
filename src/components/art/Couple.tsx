/** Stylised groom and bride, drawn facing right with their feet at the origin. */

export function Groom() {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="22" ry="5" fill="#000" opacity="0.25" />
      <path d="M-9-34h8l1 32h-9Z M2-34h8l-1 32H1Z" fill="#e9dcc6" />
      <path d="M-12-2q6-4 12 0v3h-12Z M1-2q7-4 13 0v3H1Z" fill="#c9a04f" />
      <path d="M-17-108q17-8 34 0l7 74q-24 8-48 0Z" fill="#f6ead8" />
      <path d="M0-106v70" stroke="#c9a04f" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
      <path d="M-17-36q24 7 48 0" stroke="#c9a04f" strokeWidth="2" fill="none" />
      <path d="M-15-106 14-60l4 8-6 2-29-48Z" fill="#c96b82" />
      <path d="M14-102q10 18 6 40l-6-2q3-18-6-34Z" fill="#efe3cf" />
      <rect x="-5" y="-118" width="10" height="12" rx="3" fill="#c98b6b" />
      <circle cx="1" cy="-127" r="12" fill="#c98b6b" />
      <path d="M-13-128q0-16 15-17 16 0 15 14l-4 2q-12-8-26 1Z" fill="#e9a23b" />
      <path d="M-13-128q12-9 26-1M-12-134q13-8 27 0" stroke="#c9763b" strokeWidth="1.5" fill="none" />
      <path d="M10-142q8-12 2-22 9 6 4 22Z" fill="#f3e2b0" />
      <circle cx="9" cy="-140" r="2.4" fill="#c96b82" />
      <path d="M-11-123q-6 4-4 14" stroke="#e9a23b" strokeWidth="5" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function Bride() {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="34" ry="6" fill="#000" opacity="0.25" />
      <path d="M-6-128q-26 30-30 128h22q0-80 18-122Z" fill="#e58aa0" opacity="0.85" />
      <path d="M-13-80h26q6 28 24 78Q18 4 0 4T-37-2q18-50 24-78Z" fill="#b8283f" />
      <path d="M-36-6Q0 6 37-6" stroke="#e7c47c" strokeWidth="5" fill="none" />
      <path d="M-30-26Q0-18 31-26" stroke="#e7c47c" strokeWidth="1.5" strokeDasharray="2 5" fill="none" />
      <path d="M-11-106q11-5 22 0l2 26h-26Z" fill="#9f1f36" />
      <path d="M-11-104 12-82" stroke="#e7c47c" strokeWidth="2" />
      <path d="M8-104q10 14 6 34l-5-1q2-16-5-30Z" fill="#c98b6b" />
      <rect x="-4" y="-116" width="8" height="10" rx="3" fill="#c98b6b" />
      <circle cx="1" cy="-124" r="11" fill="#c98b6b" />
      <path d="M-11-126q2-12 13-12 11 1 11 10l-6-3q-9-3-18 5Z" fill="#2b0d15" />
      <circle cx="-9" cy="-121" r="5" fill="#2b0d15" />
      <circle cx="2" cy="-134" r="2" fill="#e7c47c" />
      <path d="M-12-127q12-20 26-4" stroke="#e58aa0" strokeWidth="4" fill="none" opacity="0.9" />
      <circle cx="8" cy="-118" r="1.6" fill="#e7c47c" />
    </g>
  );
}
