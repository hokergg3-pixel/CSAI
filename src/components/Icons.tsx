// Все иконки CSAI — рисованные inline-SVG в едином штриховом стиле.

export type IconProps = { className?: string };

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IcCrosshair = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <circle cx="12" cy="12" r="7" />
    <path d="M12 2v4.5M12 17.5V22M2 12h4.5M17.5 12H22" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IcChip = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <rect x="7" y="7" width="10" height="10" rx="1.5" />
    <rect x="10.5" y="10.5" width="3" height="3" />
    <path d="M9.5 7V4M14.5 7V4M9.5 20v-3M14.5 20v-3M7 9.5H4M7 14.5H4M20 9.5h-3M20 14.5h-3" />
  </svg>
);

export const IcGear = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1" />
  </svg>
);

export const IcPower = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M12 3v8" />
    <path d="M6.6 6.6a7.8 7.8 0 1 0 10.8 0" />
  </svg>
);

export const IcChevL = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M14.5 5.5l-6.5 6.5 6.5 6.5" />
  </svg>
);

export const IcChevR = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M9.5 5.5l6.5 6.5-6.5 6.5" />
  </svg>
);

export const IcCrown = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M4 17.5L5.2 8l4.3 4L12 5l2.5 7L18.8 8 20 17.5H4z" />
    <path d="M5 20.5h14" />
  </svg>
);

export const IcBomb = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <circle cx="10.5" cy="13.5" r="6.5" />
    <path d="M15 9l3.5-3.5M19.5 3.5l1 1M21.5 6.5l-1.6.6M17.5 2.5l.6 1.6" />
  </svg>
);

export const IcShield = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M12 3l7 2.8V11c0 4.8-3.3 8-7 10-3.7-2-7-5.2-7-10V5.8L12 3z" />
    <path d="M8.8 11.8l2.3 2.3 4.2-4.6" />
  </svg>
);

export const IcUsers = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <circle cx="9" cy="8.2" r="3.2" />
    <path d="M3.2 19.5c.6-3.8 3-5.8 5.8-5.8s5.2 2 5.8 5.8" />
    <circle cx="16.8" cy="9.3" r="2.4" />
    <path d="M16.4 13.9c2.4.3 4 2 4.5 4.6" />
  </svg>
);

export const IcSkull = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M12 3a8 8 0 0 0-8 8c0 2.9 1.5 4.9 3.5 6.1V21h9v-3.9C18.5 15.9 20 13.9 20 11a8 8 0 0 0-8-8z" />
    <circle cx="9" cy="11" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="15" cy="11" r="1.4" fill="currentColor" stroke="none" />
    <path d="M10.5 21v-2.4M13.5 21v-2.4" />
  </svg>
);

export const IcEye = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="2.8" />
  </svg>
);

export const IcStore = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <circle cx="9.5" cy="19.5" r="1.4" />
    <circle cx="17" cy="19.5" r="1.4" />
    <path d="M3 4h2.6l2.3 11h10l2.3-8H7" />
  </svg>
);

export const IcHome = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M4 11l8-7 8 7" />
    <path d="M6.2 9.8V20h11.6V9.8" />
  </svg>
);

export const IcX = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IcCheck = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const IcSearch = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="M15.5 15.5L21 21" />
  </svg>
);

export const IcTimer = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <circle cx="12" cy="13.5" r="7.5" />
    <path d="M12 9.5v4.3l2.8 1.9M10 2.5h4" />
  </svg>
);

export const IcSignal = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M4.5 18.5v-3.5M9.5 18.5V11M14.5 18.5V7.5M19.5 18.5V4.5" />
  </svg>
);

export const IcSound = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4z" />
    <path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.5 7.5 0 0 1 0 10.4" />
  </svg>
);

export const IcMute = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4z" />
    <path d="M16 9.5l5 5M21 9.5l-5 5" />
  </svg>
);

export const IcPlay = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M8 5.5l11 6.5-11 6.5z" />
  </svg>
);

export const IcArrowR = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M4 12h15M13.5 6l6 6-6 6" />
  </svg>
);

export const IcCube = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
    <path d="M12 12l8-4.5M12 12L4 7.5M12 12v9" />
  </svg>
);

export const IcMap = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M9 4.5L3 6.5v13l6-2 6 2 6-2v-13l-6 2-6-2z" />
    <path d="M9 4.5v13M15 6.5v13" />
  </svg>
);

export const IcTrophy = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <path d="M8 4h8v6a4 4 0 0 1-8 0V4z" />
    <path d="M8 5.5H4.5v1.7A3.3 3.3 0 0 0 8 10.5M16 5.5h3.5v1.7A3.3 3.3 0 0 1 16 10.5" />
    <path d="M12 14v3.5M8.5 20.5h7M9.5 17.5h5v3h-5z" />
  </svg>
);

export const IcBot = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S}>
    <rect x="5" y="8" width="14" height="10" rx="2" />
    <path d="M12 8V4.5M9 4.5h6" />
    <circle cx="9.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="14.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
    <path d="M9.5 16h5" />
  </svg>
);
