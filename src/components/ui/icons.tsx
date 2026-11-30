import type { SVGProps } from "react";
import type { ServiceIcon } from "@/lib/site";

type P = SVGProps<SVGSVGElement>;

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.73 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Z" />
    </svg>
  );
}

export function ArrowIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path
        d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const servicePaths: Record<ServiceIcon, React.ReactNode> = {
  venue: (
    <>
      <path d="M4 20h24M6 20V11M26 20V11M16 4l11 6H5l11-6Z" />
      <path d="M11 20v-5a5 5 0 0 1 10 0v5" />
    </>
  ),
  decor: (
    <>
      <circle cx="16" cy="12" r="3" />
      <path d="M16 9a4 4 0 0 1 4-5 4 4 0 0 1-1 6M16 9a4 4 0 0 0-4-5 4 4 0 0 0 1 6M19 12a4 4 0 0 1 5 3 4 4 0 0 1-6-1M13 12a4 4 0 0 0-5 3 4 4 0 0 0 6-1" />
      <path d="M16 15v13M16 23c-3 0-5-2-5-4 3 0 5 2 5 4Z" />
    </>
  ),
  invite: (
    <>
      <rect x="5" y="8" width="22" height="16" rx="2" />
      <path d="m5 10 11 8 11-8" />
      <circle cx="16" cy="18" r="2.5" />
    </>
  ),
  camera: (
    <>
      <path d="M5 11h5l2-3h8l2 3h5v13H5V11Z" />
      <circle cx="16" cy="17" r="4.5" />
      <circle cx="24" cy="14" r="0.6" />
    </>
  ),
  food: (
    <>
      <path d="M5 21h22M7 21a9 9 0 0 1 18 0M16 12V9M14 9h4" />
      <path d="M4 25h24" />
    </>
  ),
  music: (
    <>
      <path d="M12 23V8l13-3v15" />
      <circle cx="9" cy="23" r="3" />
      <circle cx="22" cy="20" r="3" />
    </>
  ),
  makeup: (
    <>
      <path d="M12 28V15h8v13M13 15l1-6h4l1 6M15 9l1-5 1 5" />
      <path d="M12 20h8" />
    </>
  ),
  baraat: (
    <>
      <ellipse cx="16" cy="9" rx="8" ry="3" />
      <path d="M8 9v14c0 1.7 3.6 3 8 3s8-1.3 8-3V9" />
      <path d="M8 16c3 2 13 2 16 0M5 4l6 4M27 4l-6 4" />
    </>
  ),
  guests: (
    <>
      <circle cx="11" cy="11" r="3.5" />
      <circle cx="22" cy="12" r="3" />
      <path d="M4 25c0-4 3-7 7-7s7 3 7 7M17 24c.4-3 2.4-5 5-5 3 0 5 2.5 5 6" />
    </>
  ),
  gift: (
    <>
      <rect x="6" y="13" width="20" height="13" rx="1" />
      <path d="M4 9h24v4H4zM16 9v17M16 9c-2-5-7-5-7-2s4 2 7 2Zm0 0c2-5 7-5 7-2s-4 2-7 2Z" />
    </>
  ),
  car: (
    <>
      <path d="M4 21v-4l3-6h14l4 6h3v4h-3M9 21H7M24 21H12" />
      <circle cx="9.5" cy="21.5" r="2.5" />
      <circle cx="24" cy="21.5" r="2.5" />
      <path d="M11 6c1 1 2 1 3 0s2-1 3 0 2 1 3 0" />
    </>
  ),
  travel: (
    <>
      <path d="M4 15 28 5l-6 22-7-8-11-4Z" />
      <path d="M15 19 28 5M15 19v7l3-4" />
    </>
  ),
};

export function ServiceGlyph({ name, ...props }: P & { name: ServiceIcon }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {servicePaths[name]}
    </svg>
  );
}
