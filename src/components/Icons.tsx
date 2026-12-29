import type React from "react";
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const line = (props: P) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.41" />
  </svg>
);
export const InstagramIcon = (p: P) => (
  <svg {...line(p)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
  </svg>
);
export const YouTubeIcon = (p: P) => (
  <svg {...line(p)}>
    <rect x="2.5" y="5" width="19" height="14" rx="4" />
    <path d="m10 9 5 3-5 3z" fill="currentColor" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...line(p)}>
    <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
  </svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...line(p)}>
    <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" />
  </svg>
);
export const PinIcon = (p: P) => (
  <svg {...line(p)}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const ClockIcon = (p: P) => (
  <svg {...line(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const CalendarIcon = (p: P) => (
  <svg {...line(p)}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" /><path d="M3.5 9.5h17M8 3v4M16 3v4" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...line(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...line(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...line(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...line(p)}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);
export const ChevronRight = (p: P) => (
  <svg {...line(p)}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...line(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/** Hizmet kategorisi çizimleri */
const icons: Record<string, (p: P) => React.ReactElement> = {
  scissors: (p) => (
    <svg {...line(p)}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.2 8.2 20 19M8.2 15.8 20 5M14 12l1 0" />
    </svg>
  ),
  palette: (p) => (
    <svg {...line(p)}>
      <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.5-1.2-1.6-1.2-3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3z" />
      <circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="14.5" cy="7" r="1" />
    </svg>
  ),
  drop: (p) => (
    <svg {...line(p)}>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
      <path d="M9 14.5a3 3 0 0 0 3 3" />
    </svg>
  ),
  sparkle: (p) => (
    <svg {...line(p)}>
      <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" />
      <path d="M19 16c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z" />
    </svg>
  ),
  eye: (p) => (
    <svg {...line(p)}>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 7.5 5 5.5M9 6.3 8.5 4M12 6V3.8M15 6.3l.5-2.3M18 7.5l1-2" />
    </svg>
  ),
  leaf: (p) => (
    <svg {...line(p)}>
      <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
      <path d="M5 19 13 11" />
    </svg>
  ),
  hand: (p) => (
    <svg {...line(p)}>
      <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5A6 6 0 0 1 4 16.5l-1.2-3a1.4 1.4 0 0 1 2.5-1.3L8 15" />
    </svg>
  ),
  brush: (p) => (
    <svg {...line(p)}>
      <path d="M14 4l6 6-7.5 7.5-6-6z" />
      <path d="M6.5 11.5 4 14c-1.5 1.5-1 4 0 5s3.5 1.5 5 0l2.5-2.5" />
    </svg>
  ),
  feather: (p) => (
    <svg {...line(p)}>
      <path d="M20 4C11 4 6 9 6 18l-2 2" />
      <path d="M6 18c6 0 10-3 11-8h-5M8.5 13.5H14" />
    </svg>
  ),
  ring: (p) => (
    <svg {...line(p)}>
      <circle cx="12" cy="14.5" r="6" />
      <path d="M9.5 8.8 8 5l2-2h4l2 2-1.5 3.8M10 3l2 2.5L14 3" />
    </svg>
  ),
};

export function CategoryIcon({ name, ...p }: P & { name: string }) {
  const I = icons[name] || icons.sparkle;
  return <I {...p} />;
}
