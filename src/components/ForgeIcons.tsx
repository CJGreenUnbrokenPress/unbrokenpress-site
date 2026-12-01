/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Faceted 24k Kintsugi Diamond Crest for editorial stamps and spotlight badges.
 */
export const KintsugiDiamondIcon: React.FC<IconProps> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2.2L21.2 12L12 21.8L2.8 12L12 2.2Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M12 5.8L17.4 12L12 18.2L6.6 12L12 5.8Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.15"
    />
    <path
      d="M6.2 10.6L11.2 11.4L13.1 13.8L17.8 12.6"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Architectural Vault Seal & Keyhole Crest for the Free Reader Vault header & code redeemer.
 */
export const VaultSealIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4.5 19.5V11.5C4.5 7.36 7.86 4 12 4C16.14 4 19.5 7.36 19.5 11.5V19.5H4.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M7.5 19.5V11.8C7.5 9.31 9.51 7.3 12 7.3C14.49 7.3 16.5 9.31 16.5 11.8V19.5"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeOpacity="0.55"
    />
    <circle cx="12" cy="12.2" r="1.9" fill="currentColor" />
    <path d="M12 13.8V17.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M10.4 3.2L12 1.8L13.6 3.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

/**
 * Calligraphic 4-point Forged Star Spark for BookFunnel giveaways & milestone blooms.
 */
export const ForgedSparkIcon: React.FC<IconProps> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2.2C12.5 7.6 16.4 11.5 21.8 12C16.4 12.5 12.5 16.4 12 21.8C11.5 16.4 7.6 12.5 2.2 12C7.6 11.5 11.5 7.6 12 2.2Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    <circle cx="18.5" cy="5.5" r="1" fill="currentColor" fillOpacity="0.8" />
  </svg>
);

/**
 * Forge Guild Lantern & Anvil Crest for Indie Guild Hall & Collaborator headers.
 */
export const GuildLanternIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 4.5H15L16.5 7.5H7.5L9 4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path
      d="M7.5 7.5H16.5L15.4 17.5H8.6L7.5 7.5Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M12 9.8C13.3 11.3 13.7 12.8 12 14.8C10.3 12.8 10.7 11.3 12 9.8Z"
      fill="currentColor"
    />
    <path d="M6.5 20H17.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M10 4.5C10 3.2 10.9 2.3 12 2.3C13.1 2.3 14 3.2 14 4.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/**
 * Multi-layered architectural heraldry watermarks carved subtly into each of the 10 Forged Stones.
 * Features an outer precision orbital ring, primary architectural crest, and warm metallic core
 * that smoothly animates and illuminates on stone hover.
 */
export const ForgeStoneSigil: React.FC<{ stoneId: string }> = ({ stoneId }) => {
  const svgClass =
    'forge-sigil-svg pointer-events-none absolute -right-2.5 -top-2.5 h-32 w-32 opacity-[0.11] group-hover:opacity-[0.25]';

  const baseProps = {
    viewBox: '0 0 80 80',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: svgClass,
    'aria-hidden': true as const,
  };

  const outerRing = (
    <g opacity="0.55" className="sigil-orbit">
      <circle cx="40" cy="40" r="34" strokeWidth="0.9" strokeDasharray="3 6" />
      <circle cx="40" cy="6" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="74" cy="40" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="40" cy="74" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="6" cy="40" r="1.5" fill="currentColor" stroke="none" />
    </g>
  );

  switch (stoneId) {
    case 'gw-fiction':
      // Living Arch Keystone, Voussoir joints & Hearth Flame
      return (
        <svg {...baseProps}>
          {outerRing}
          <path d="M16 62V36a24 24 0 0 1 48 0v26" strokeWidth="1.75" />
          <path d="M24 62V38a16 16 0 0 1 32 0v24" strokeWidth="1.2" opacity="0.7" />
          <path d="M16 36h8M56 36h8M22 22l5.5 5.5M58 22l-5.5 5.5" strokeWidth="1.1" opacity="0.6" />
          <polygon points="40,10 46,21 40,26 34,21" fill="currentColor" fillOpacity="0.18" strokeWidth="1.5" />
          <path
            d="M40 34c5.5 6.8 6.5 12.2 0 19.5-6.5-7.3-5.5-12.7 0-19.5z"
            fill="currentColor"
            fillOpacity="0.22"
            strokeWidth="1.6"
            className="sigil-core"
          />
          <line x1="11" y1="62" x2="69" y2="62" strokeWidth="1.6" />
        </svg>
      );

    case 'gw-nonfiction':
      // Clanker Precision Brass Gear, Dual Orbit & Whiteboard Spark
      return (
        <svg {...baseProps}>
          {outerRing}
          <circle cx="40" cy="40" r="15" strokeWidth="1.8" />
          <circle cx="40" cy="40" r="6.5" fill="currentColor" fillOpacity="0.2" strokeWidth="1.5" className="sigil-core" />
          <path
            d="M40 16v7M40 57v7M16 40h7M57 40h7M23 23l5 5M52 52l5 5M57 23l-5 5M28 52l-5 5"
            strokeWidth="2.1"
          />
          <ellipse cx="40" cy="40" rx="26" ry="10" transform="rotate(-28 40 40)" strokeWidth="1.15" opacity="0.75" />
          <circle cx="60" cy="27" r="2.2" fill="currentColor" stroke="none" className="sigil-core" />
        </svg>
      );

    case 'gw-learning':
      // AzSCI Open Science Ledger, Triple Atomic Orbit & Compass Star
      return (
        <svg {...baseProps}>
          {outerRing}
          <path
            d="M15 58c10-3.5 18-2.2 25 3.6 7-5.8 15-7.1 25-3.6V31c-10-3.5-18-2.2-25 3.6-7-5.8-15-7.1-25-3.6v27z"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="1.65"
          />
          <line x1="40" y1="34.6" x2="40" y2="61.6" strokeWidth="1.4" />
          <ellipse cx="40" cy="21" rx="15" ry="5" strokeWidth="1.35" />
          <ellipse cx="40" cy="21" rx="15" ry="5" transform="rotate(60 40 21)" strokeWidth="1.1" opacity="0.65" />
          <ellipse cx="40" cy="21" rx="15" ry="5" transform="rotate(-60 40 21)" strokeWidth="1.1" opacity="0.65" />
          <circle cx="40" cy="21" r="2.6" fill="currentColor" stroke="none" className="sigil-core" />
        </svg>
      );

    case 'gw-comics':
      // Sequential Art Dynamic Panel Grid, Action Burst & Ink Quill
      return (
        <svg {...baseProps}>
          {outerRing}
          <rect x="15" y="18" width="50" height="44" rx="2.5" strokeWidth="1.75" />
          <line x1="41" y1="18" x2="34" y2="62" strokeWidth="1.5" />
          <line x1="37" y1="41" x2="65" y2="36" strokeWidth="1.5" />
          <line x1="15" y1="46" x2="36" y2="49" strokeWidth="1.2" opacity="0.65" />
          <path
            d="M52 24l2.2 4.6 5.1 0.8-3.7 3.6 0.9 5-4.5-2.4-4.5 2.4 0.9-5-3.7-3.6 5.1-0.8z"
            fill="currentColor"
            fillOpacity="0.24"
            strokeWidth="1.4"
            className="sigil-core"
          />
          <path d="M21 26h13M21 32h9" strokeWidth="1.3" opacity="0.7" />
        </svg>
      );

    case 'gw-games':
      // Isometric Hex Die, Play Prism & Telemetry Nodes
      return (
        <svg {...baseProps}>
          {outerRing}
          <polygon
            points="40,13 63,26.5 63,53.5 40,67 17,53.5 17,26.5"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="1.75"
          />
          <path d="M40 13v27m0 0l23-13.5M40 40L17 26.5M40 40v27" strokeWidth="1.35" opacity="0.75" />
          <polygon points="36,34 47,40 36,46" fill="currentColor" fillOpacity="0.32" strokeWidth="1.4" className="sigil-core" />
          <circle cx="40" cy="13" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="63" cy="53.5" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="17" cy="53.5" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'gw-speaking':
      // Broadcast Keynote Mic, Dual Acoustic Rings & Brass Stand
      return (
        <svg {...baseProps}>
          {outerRing}
          <rect
            x="32"
            y="18"
            width="16"
            height="24"
            rx="8"
            fill="currentColor"
            fillOpacity="0.16"
            strokeWidth="1.75"
            className="sigil-core"
          />
          <line x1="35" y1="25" x2="45" y2="25" strokeWidth="1.2" opacity="0.7" />
          <line x1="35" y1="30" x2="45" y2="30" strokeWidth="1.2" opacity="0.7" />
          <path d="M25 34a15 15 0 0 0 30 0" strokeWidth="1.65" />
          <line x1="40" y1="49" x2="40" y2="63" strokeWidth="1.75" />
          <line x1="28" y1="63" x2="52" y2="63" strokeWidth="1.75" />
          <path d="M17 24a23 23 0 0 0 0 18M63 24a23 23 0 0 1 0 18" strokeWidth="1.25" opacity="0.7" />
        </svg>
      );

    case 'gw-author-guidance':
      // Master Press Fountain Nib, Drafting Arc & Gold Ink Drop
      return (
        <svg {...baseProps}>
          {outerRing}
          <path
            d="M40 13l15 26-9.5 21h-11L25 39 40 13z"
            fill="currentColor"
            fillOpacity="0.14"
            strokeWidth="1.75"
          />
          <line x1="40" y1="13" x2="40" y2="36" strokeWidth="1.5" />
          <circle cx="40" cy="39" r="3.6" fill="currentColor" fillOpacity="0.35" strokeWidth="1.5" className="sigil-core" />
          <path d="M19 64h42" strokeWidth="1.6" />
          <path d="M22 28a22 22 0 0 1 36 0" strokeWidth="1.15" strokeDasharray="3 4" opacity="0.65" />
        </svg>
      );

    case 'gw-vault':
      // Fort-Knox Vault Arch Door, Lock Wheel & Ribbon Seal
      return (
        <svg {...baseProps}>
          {outerRing}
          <rect
            x="17"
            y="30"
            width="46"
            height="33"
            rx="3"
            fill="currentColor"
            fillOpacity="0.12"
            strokeWidth="1.75"
          />
          <path d="M24 30v-7a16 16 0 0 1 32 0v7" strokeWidth="1.75" />
          <line x1="17" y1="42" x2="63" y2="42" strokeWidth="1.35" opacity="0.7" />
          <circle cx="40" cy="46.5" r="7" fill="currentColor" fillOpacity="0.2" strokeWidth="1.5" className="sigil-core" />
          <circle cx="40" cy="46.5" r="2.2" fill="currentColor" stroke="none" />
          <path d="M40 39.5v2.5M40 51v2.5M33 46.5h2.5M44.5 46.5H47" strokeWidth="1.3" />
        </svg>
      );

    case 'gw-about':
      // Unbroken Tapered Keystone, Plumb Line & Mason's Chevron
      return (
        <svg {...baseProps}>
          {outerRing}
          <polygon
            points="23,17 57,17 50,62 30,62"
            fill="currentColor"
            fillOpacity="0.14"
            strokeWidth="1.75"
          />
          <line x1="15" y1="31" x2="65" y2="31" strokeWidth="1.4" opacity="0.75" />
          <path d="M32 45l8-8 8 8" strokeWidth="1.8" className="sigil-core" />
          <line x1="40" y1="37" x2="40" y2="54" strokeWidth="1.6" />
          <circle cx="40" cy="24" r="2.3" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'gw-sanctum':
    default:
      // Ornate Three-Engine Master Key (Heart, Hand, Brain tri-seals + Kintsugi ward teeth)
      return (
        <svg {...baseProps}>
          {outerRing}
          <circle cx="30" cy="30" r="14" fill="currentColor" fillOpacity="0.14" strokeWidth="1.85" />
          <circle cx="30" cy="30" r="6.5" strokeWidth="1.4" className="sigil-core" />
          <path d="M40 40l23 23" strokeWidth="2.1" />
          <path d="M51 51l7-7M56 56l6-6M47 59l4-4" strokeWidth="1.75" />
          {/* Three Engine Nodes around the key bow */}
          <circle cx="30" cy="11.5" r="2.6" fill="currentColor" stroke="none" className="sigil-core" />
          <circle cx="11.5" cy="30" r="2.6" fill="currentColor" stroke="none" className="sigil-core" />
          <circle cx="48.5" cy="30" r="2.6" fill="currentColor" stroke="none" className="sigil-core" />
        </svg>
      );
  }
};

/**
 * Custom Sanctum Engine I — Heart Emblem SVG
 */
export const SanctumHeartIcon: React.FC<IconProps> = ({ className = 'h-9 w-9' }) => (
  <svg
    className={`sanctum-icon sanctum-icon-heart ${className}`}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="32"
      cy="32"
      r="28"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeDasharray="4 3"
      opacity="0.55"
      className="sanctum-icon-orbit"
    />
    <circle cx="32" cy="32" r="23.5" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
    <polygon points="32,7 34.5,11.5 32,16 29.5,11.5" fill="currentColor" />
    <path
      d="M32 50C32 50 14 37.5 14 24.5C14 18.5 18.8 14 24.5 14C28.1 14 30.8 16.1 32 18.8C33.2 16.1 35.9 14 39.5 14C45.2 14 50 18.5 50 24.5C50 37.5 32 50 32 50Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M18 30H25L28 23L32 37L36 26L39 30H46"
      stroke="#FFE4E6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Custom Sanctum Engine II — Hand Emblem SVG
 */
export const SanctumHandsIcon: React.FC<IconProps> = ({ className = 'h-9 w-9' }) => (
  <svg
    className={`sanctum-icon sanctum-icon-hands ${className}`}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="32"
      cy="32"
      r="27.5"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeDasharray="6 4"
      opacity="0.7"
      className="sanctum-icon-orbit"
    />
    <circle cx="32" cy="32" r="23" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
    <path
      d="M23 35V22.5C23 21.1 24.1 20 25.5 20C26.9 20 28 21.1 28 22.5V30M28 29V18.5C28 17.1 29.1 16 30.5 16C31.9 16 33 17.1 33 18.5V29M33 29V19.5C33 18.1 34.1 17 35.5 17C36.9 17 38 18.1 38 19.5V30M38 30V23.5C38 22.1 39.1 21 40.5 21C41.9 21 43 22.1 43 23.5V36.5C43 43.4 38.2 48 31.5 48C25.5 48 21 44 19.5 38.5L17.5 31.5C17.1 30.1 18 28.7 19.4 28.4C20.8 28.1 22.1 29 22.6 30.4L23 32"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polygon points="26,37 38,37 36,41 40,44 24,44 28,41" fill="#FEF3C7" opacity="0.92" />
  </svg>
);

/**
 * Custom Sanctum Engine III — Brain Emblem SVG
 */
export const SanctumBrainIcon: React.FC<IconProps> = ({ className = 'h-9 w-9' }) => (
  <svg
    className={`sanctum-icon sanctum-icon-brain ${className}`}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="32"
      cy="32"
      r="28"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeDasharray="3 4"
      opacity="0.6"
      className="sanctum-icon-orbit"
    />
    <circle cx="32" cy="23.5" r="23.5" stroke="currentColor" strokeWidth="0" opacity="0" />
    <circle cx="32" cy="32" r="23.5" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
    <circle cx="32" cy="10.5" r="2.2" fill="#CFFAFE" />
    <circle cx="21" cy="14" r="1.8" fill="currentColor" />
    <circle cx="43" cy="14" r="1.8" fill="currentColor" />
    <path
      d="M30.5 18C25 18 21 21 20.5 25.5C17.5 26.8 16 30 16.5 33.5C17 37 19.5 39.5 22 40.5C22.5 44.5 26 47 30.5 47V18Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M33.5 18C39 18 43 21 43.5 25.5C46.5 26.8 48 30 47.5 33.5C47 37 44.5 39.5 42 40.5C41.5 44.5 38 47 33.5 47V18Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M23.5 32Q32 25.5 40.5 32Q32 38.5 23.5 32Z"
      fill="#082F49"
      stroke="#CFFAFE"
      strokeWidth="1.8"
    />
    <polygon points="32,28.8 34.6,32 32,35.2 29.4,32" fill="#67E8F9" />
  </svg>
);

export const SanctumEngineIcon: React.FC<{
  engine: 'heart' | 'hand' | 'brain';
  className?: string;
}> = ({ engine, className = 'h-9 w-9' }) => {
  if (engine === 'heart') return <SanctumHeartIcon className={className} />;
  if (engine === 'hand') return <SanctumHandsIcon className={className} />;
  return <SanctumBrainIcon className={className} />;
};
