/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useId } from 'react';

interface BrandMarkProps {
  className?: string;
  accentColor?: string;
  isLightTheme?: boolean;
}

/**
 * Unbroken Press Crest Emblem:
 * Stepped corner spandrel blocks, tapered central keystone flanked by beveled
 * voussoir arch stones, horizontal springer impost blocks, and an interlocking
 * forged-iron chain sweeping down into a shield crest.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-8 h-8',
  accentColor = '#E5A13B',
  isLightTheme = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const stoneGradId = `up-stone-${uid}`;
  const emberGradId = `up-ember-${uid}`;
  const chainGradId = `up-chain-${uid}`;

  const strokePrimary = isLightTheme ? '#0F1E3A' : '#181A20';
  const stoneLight = isLightTheme ? '#334E7A' : '#D4D7DF';
  const stoneMid = isLightTheme ? '#1B3258' : '#7D828F';
  const stoneDark = isLightTheme ? '#0F1E3A' : '#3C404B';
  const emberBright = isLightTheme ? '#059669' : '#F4B860';
  const emberWarm = isLightTheme ? '#047857' : accentColor;

  return (
    <svg
      viewBox="0 0 64 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-transform duration-300 ease-out hover:scale-[1.06] ${isLightTheme ? '' : 'drop-shadow-[0_0_8px_rgba(245,184,65,0.22)] hover:drop-shadow-[0_0_14px_rgba(245,184,65,0.48)]'} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={stoneGradId} x1="10" y1="6" x2="54" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stoneDark} />
          <stop offset="48%" stopColor={stoneLight} />
          <stop offset="82%" stopColor={stoneMid} />
          <stop offset="100%" stopColor={emberWarm} />
        </linearGradient>

        <linearGradient id={emberGradId} x1="32" y1="3" x2="56" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stoneLight} />
          <stop offset="55%" stopColor={emberBright} />
          <stop offset="100%" stopColor={emberWarm} />
        </linearGradient>

        <linearGradient id={chainGradId} x1="12" y1="36" x2="52" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stoneMid} />
          <stop offset="40%" stopColor={emberBright} />
          <stop offset="70%" stopColor={stoneLight} />
          <stop offset="100%" stopColor={stoneDark} />
        </linearGradient>
      </defs>

      {/* Top-left stepped spandrel ashlar masonry */}
      <path d="M10 8H17.5V13.2H10V8Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="0.9" />
      <path d="M19 8H25.2L22.6 11.4H19V8Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="0.9" />
      <path d="M10 14.8H19.4L15.8 19.6H10V14.8Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="0.9" />
      <path d="M10 21.2H14.5L12.6 26.8H10V21.2Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="0.9" />

      {/* Top-right stepped spandrel ashlar masonry */}
      <path d="M46.5 8H54V13.2H46.5V8Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="0.9" />
      <path d="M38.8 8H45V11.4H41.4L38.8 8Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="0.9" />
      <path d="M44.6 14.8H54V19.6H48.2L44.6 14.8Z" fill={`url(#${emberGradId})`} stroke={strokePrimary} strokeWidth="0.9" />
      <path d="M49.5 21.2H54V26.8H51.4L49.5 21.2Z" fill={`url(#${emberGradId})`} stroke={strokePrimary} strokeWidth="0.9" />

      {/* Left Voussoir Arch Stones (4 beveled blocks) */}
      <path d="M11.6 32.5L12.7 25.8L19.7 27.6L19.1 32.5H11.6Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="1" />
      <path d="M13.4 24.3L16.5 18.2L22.6 22.1L20.3 26.2L13.4 24.3Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="1" />
      <path d="M17.6 16.9L22.6 12.1L26.6 18.0L23.5 20.9L17.6 16.9Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="1" />
      <path d="M23.9 11.2L28.6 9.3L30.2 16.5L27.7 17.3L23.9 11.2Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="1" />

      {/* Right Voussoir Arch Stones (4 beveled blocks catching forge rim light) */}
      <path d="M35.4 9.3L40.1 11.2L36.3 17.3L33.8 16.5L35.4 9.3Z" fill={`url(#${stoneGradId})`} stroke={strokePrimary} strokeWidth="1" />
      <path d="M41.4 12.1L46.4 16.9L40.5 20.9L37.4 18.0L41.4 12.1Z" fill={`url(#${emberGradId})`} stroke={strokePrimary} strokeWidth="1" />
      <path d="M47.5 18.2L50.6 24.3L43.7 26.2L41.4 22.1L47.5 18.2Z" fill={`url(#${emberGradId})`} stroke={strokePrimary} strokeWidth="1" />
      <path d="M51.3 25.8L52.4 32.5H44.9L44.3 27.6L51.3 25.8Z" fill={`url(#${emberGradId})`} stroke={strokePrimary} strokeWidth="1" />

      {/* Protruding Central Tapered Keystone */}
      <path
        d="M28.6 4.5H35.4L33.8 16.6H30.2L28.6 4.5Z"
        fill={`url(#${stoneGradId})`}
        stroke={strokePrimary}
        strokeWidth="1.1"
      />
      <path d="M30.2 6.3H33.8" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.8" />

      {/* Horizontal Springer / Impost Blocks */}
      <rect
        x="9.5"
        y="33.2"
        width="11.2"
        height="5.6"
        rx="0.9"
        fill={`url(#${stoneGradId})`}
        stroke={strokePrimary}
        strokeWidth="1"
      />
      <rect
        x="43.3"
        y="33.2"
        width="11.2"
        height="5.6"
        rx="0.9"
        fill={`url(#${emberGradId})`}
        stroke={strokePrimary}
        strokeWidth="1"
      />

      {/* Forged Iron Chain Sweeping Down into a Shield Crest */}
      {/* Left Chain Drop */}
      <path
        d="M14.2 39.2C14.2 44.2 15.8 48.2 19.2 51.6"
        stroke={`url(#${chainGradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M14.2 39.2C14.2 44.2 15.8 48.2 19.2 51.6"
        stroke={strokePrimary}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Left Lower Link */}
      <path
        d="M19.8 52.2C23.2 55.8 27.2 58.6 31.8 61.2"
        stroke={`url(#${chainGradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M19.8 52.2C23.2 55.8 27.2 58.6 31.8 61.2"
        stroke={strokePrimary}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Right Chain Drop */}
      <path
        d="M49.8 39.2C49.8 44.2 48.2 48.2 44.8 51.6"
        stroke={`url(#${chainGradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M49.8 39.2C49.8 44.2 48.2 48.2 44.8 51.6"
        stroke={strokePrimary}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Right Lower Link */}
      <path
        d="M44.2 52.2C40.8 55.8 36.8 58.6 32.2 61.2"
        stroke={`url(#${chainGradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M44.2 52.2C40.8 55.8 36.8 58.6 32.2 61.2"
        stroke={strokePrimary}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Interlocking Link Pins */}
      <circle cx="16.4" cy="45.6" r="1.4" fill={emberBright} stroke={strokePrimary} strokeWidth="0.8" />
      <circle cx="47.6" cy="45.6" r="1.4" fill={emberBright} stroke={strokePrimary} strokeWidth="0.8" />
      <circle cx="25.5" cy="56.5" r="1.5" fill={emberBright} stroke={strokePrimary} strokeWidth="0.8" />
      <circle cx="38.5" cy="56.5" r="1.5" fill={emberBright} stroke={strokePrimary} strokeWidth="0.8" />
      <circle cx="32" cy="61.2" r="2.2" fill={stoneLight} stroke={strokePrimary} strokeWidth="1" />
    </svg>
  );
};
