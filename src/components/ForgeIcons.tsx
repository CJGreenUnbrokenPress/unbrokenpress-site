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
    'forge-sigil-svg pointer-events-none absolute -right-2.5 -top-2.5 h-32 w-32 opacity-[0.11] md:group-hover:opacity-0 md:group-focus-within:opacity-0';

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
 * Forged-Gold & Obsidian Triple-Key & Arch Mini-Crest SVG for global Sanctum triggers.
 * Softly glints on parent hover via `.sanctum-crest-glint`.
 */
export const SanctumTripleKeyArchCrest: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`sanctum-crest-svg shrink-0 ${className}`}
    aria-hidden="true"
  >
    {/* Obsidian arched stone shield with forged-gold bevel */}
    <path
      d="M5 24.5V12.2C5 7.23 9.03 3.2 14 3.2C18.97 3.2 23 7.23 23 12.2V24.5H5Z"
      fill="#0D1017"
      stroke="#F5B841"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M7.6 24.5V12.5C7.6 8.97 10.47 6.1 14 6.1C17.53 6.1 20.4 8.97 20.4 12.5V24.5"
      stroke="#FBBF24"
      strokeOpacity="0.45"
      strokeWidth="1"
    />
    {/* Glowing apex keystone diamond */}
    <polygon points="14,1.3 16.3,3.9 14,6.2 11.7,3.9" fill="#FDE68A" stroke="#92400E" strokeWidth="0.7" />
    {/* Three Engine Crown Nodes: Heart Crimson, Hands Gold, Brain Cyan */}
    <circle cx="9.6" cy="11.2" r="1.45" fill="#FB7185" />
    <circle cx="14" cy="9.2" r="1.65" fill="#FBBF24" />
    <circle cx="18.4" cy="11.2" r="1.45" fill="#22D3EE" />
    {/* Central Forged Master Key silhouette */}
    <circle cx="14" cy="14.4" r="2.6" fill="#1C1917" stroke="#FDE68A" strokeWidth="1.4" />
    <path
      d="M14 17V22.4M14 19.6H16.5M14 21.6H15.8"
      stroke="#FBBF24"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Diagonal specular glint sweep on hover */}
    <path
      d="M3 19L19 3"
      stroke="#FEF9C3"
      strokeOpacity="0.65"
      strokeWidth="2.2"
      strokeLinecap="round"
      className="sanctum-crest-glint"
    />
  </svg>
);

/**
 * Delicate 24k gold-lacquer Kintsugi vein seam overlay for the House of Imprints stone cards.
 */
export const KintsugiStoneSeamOverlay: React.FC<{ variant?: number }> = ({ variant = 0 }) => {
  const paths = [
    'M0 24 L42 30 L74 16 L118 36 L160 22',
    'M160 18 L122 34 L86 20 L48 40 L0 28',
    'M0 44 L36 28 L82 38 L126 18 L160 32',
  ];
  const d = paths[variant % paths.length];

  return (
    <svg
      viewBox="0 0 160 56"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="forge-kintsugi-seam pointer-events-none absolute inset-x-0 top-0 h-14 w-full"
    >
      <path
        d={d}
        stroke="#FBBF24"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="forge-kintsugi-path"
      />
      <path
        d={d}
        stroke="#FEF3C7"
        strokeWidth="0.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="forge-kintsugi-highlight"
      />
    </svg>
  );
};

/**
 * Carved Stone Arch Apex Keystone Emblem matching the 3 Sanctum Doorway reference images.
 */
export const SanctumArchKeystoneEmblem: React.FC<{
  engine: 'heart' | 'hand' | 'brain';
  unlocked?: boolean;
}> = ({ engine, unlocked = false }) => {
  const palette =
    engine === 'heart'
      ? { stroke: '#FB7185', fill: '#E11D48', core: '#FFE4E6', stone: '#1B0E14' }
      : engine === 'hand'
        ? { stroke: '#FBBF24', fill: '#D97706', core: '#FEF3C7', stone: '#1B140A' }
        : { stroke: '#22D3EE', fill: '#0284C7', core: '#CFFAFE', stone: '#091826' };

  return (
    <svg
      viewBox="0 0 46 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-11 w-11 transition-transform duration-200 ${
        unlocked ? 'scale-105' : ''
      }`}
      aria-hidden="true"
    >
      {/* Carved tapered obsidian keystone shield */}
      <path
        d="M5 7C5 5.34 6.34 4 8 4H38C39.66 4 41 5.34 41 7L36.5 38.5C36.2 40.3 34.8 41.7 33 42.1L23 44.5L13 42.1C11.2 41.7 9.8 40.3 9.5 38.5L5 7Z"
        fill={palette.stone}
        stroke={palette.stroke}
        strokeWidth={unlocked ? '2.1' : '1.6'}
        strokeLinejoin="round"
      />
      <path
        d="M10.5 9.5H35.5L32.2 35.5L23 37.8L13.8 35.5L10.5 9.5Z"
        fill={palette.fill}
        fillOpacity={unlocked ? '0.28' : '0.16'}
        stroke={palette.stroke}
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {engine === 'heart' && (
        <>
          <path
            d="M23 32C23 32 14.5 26 14.5 19.8C14.5 16.9 16.8 14.8 19.5 14.8C21.1 14.8 22.3 15.7 23 17C23.7 15.7 24.9 14.8 26.5 14.8C29.2 14.8 31.5 16.9 31.5 19.8C31.5 26 23 32 23 32Z"
            fill={palette.fill}
            fillOpacity="0.45"
            stroke={palette.stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 21.5H19.6L21 18.4L23 25L24.8 20L26.2 21.5H29.5"
            stroke={palette.core}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {engine === 'hand' && (
        <>
          <circle
            cx="23"
            cy="22.5"
            r="9.2"
            stroke={palette.stroke}
            strokeWidth="1.8"
            strokeDasharray="3.2 2.4"
          />
          <polygon
            points="16.5,20 29.5,20 27.6,23.5 30.2,26.8 15.8,26.8 18.4,23.5"
            fill={palette.fill}
            fillOpacity="0.45"
            stroke={palette.core}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 19.5V16.8C20.5 15.9 21.2 15.2 22 15.2H24C24.8 15.2 25.5 15.9 25.5 16.8V19.5"
            stroke={palette.core}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      )}
      {engine === 'brain' && (
        <>
          {/* Synapse Crown above brain lobes */}
          <path
            d="M16 15.5L18.5 12.2L23 14.2L27.5 12.2L30 15.5"
            stroke={palette.core}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="23" cy="11.2" r="1.3" fill={palette.core} />
          <path
            d="M22.2 17.2C18.5 17.2 16 19.5 16 22.8C16 26.2 18.5 29.2 22.2 29.2V17.2Z"
            fill={palette.fill}
            fillOpacity="0.45"
            stroke={palette.stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M23.8 17.2C27.5 17.2 30 19.5 30 22.8C30 26.2 27.5 29.2 23.8 29.2V17.2Z"
            fill={palette.fill}
            fillOpacity="0.45"
            stroke={palette.stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
};

/**
 * Radiating arcane stone panel veins behind the central Sanctum Doorway Medallion,
 * inspired by the carved glowing fissures in the 3 Sanctum Doorway reference images.
 */
export const SanctumDoorVeins: React.FC<{
  engine: 'heart' | 'hand' | 'brain';
  unlocked?: boolean;
}> = ({ engine, unlocked = false }) => {
  const color =
    engine === 'heart' ? '#FB7185' : engine === 'hand' ? '#FBBF24' : '#22D3EE';
  const secondary =
    engine === 'heart' ? '#E11D48' : engine === 'hand' ? '#D97706' : '#0284C7';

  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-[230px] w-full transition-opacity duration-300 ${
        unlocked ? 'opacity-55' : 'opacity-28 group-hover/door:opacity-45'
      }`}
    >
      {/* Central twin door seam & rivets */}
      <line x1="130" y1="22" x2="130" y2="215" stroke={secondary} strokeWidth="1.2" strokeOpacity="0.55" />
      <circle cx="123" cy="54" r="1.4" fill={color} fillOpacity="0.45" />
      <circle cx="137" cy="54" r="1.4" fill={color} fillOpacity="0.45" />
      <circle cx="123" cy="186" r="1.4" fill={color} fillOpacity="0.45" />
      <circle cx="137" cy="186" r="1.4" fill={color} fillOpacity="0.45" />

      {/* Left-side branching energy fissures */}
      <path
        d="M104 118 C88 104, 72 86, 56 58 M76 92 C60 94, 46 88, 34 74 M98 134 C76 144, 58 164, 44 192 M68 154 C54 156, 40 162, 28 174"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Right-side branching energy fissures */}
      <path
        d="M156 118 C172 104, 188 86, 204 58 M184 92 C200 94, 214 88, 226 74 M162 134 C184 144, 202 164, 216 192 M192 154 C206 156, 220 162, 232 174"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Subtle floating ember / synapse motes */}
      <circle cx="64" cy="72" r="2" fill={color} fillOpacity="0.75" />
      <circle cx="196" cy="72" r="2" fill={color} fillOpacity="0.75" />
      <circle cx="52" cy="166" r="1.6" fill={color} fillOpacity="0.65" />
      <circle cx="208" cy="166" r="1.6" fill={color} fillOpacity="0.65" />
    </svg>
  );
};

/**
 * Canonical Main Engine I — HEART Emblem SVG (.engine-heart)
 * Inherits --portal-glow (#FB7185) via currentColor inside .sanctum-engine-door.
 */
export const SanctumHeartIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    className={`sanctum-icon sanctum-icon-heart ${className}`.trim()}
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
 * Canonical Main Engine II — HANDS Emblem SVG (.engine-hands)
 * Inherits --portal-glow (#FBBF24) via currentColor inside .sanctum-engine-door.
 */
export const SanctumHandsIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    className={`sanctum-icon sanctum-icon-hands ${className}`.trim()}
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
 * Canonical Main Engine III — BRAIN Emblem SVG (.engine-brain)
 * Inherits --portal-glow (#22D3EE) via currentColor inside .sanctum-engine-door.
 */
export const SanctumBrainIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    className={`sanctum-icon sanctum-icon-brain ${className}`.trim()}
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
}> = ({ engine, className = '' }) => {
  if (engine === 'heart') return <SanctumHeartIcon className={className} />;
  if (engine === 'hand') return <SanctumHandsIcon className={className} />;
  return <SanctumBrainIcon className={className} />;
};

/**
 * Canonical Decoy Route A — DRIFT PASSAGE Emblem SVG (.sanctum-decoy-rift)
 */
export const SanctumDecoyRiftIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    className={`sanctum-decoy-icon ${className}`.trim()}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <polygon
      points="32,5 59,32 32,59 5,32"
      fill="currentColor"
      fillOpacity="0.1"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <polygon
      points="32,11 53,32 32,53 11,32"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="3 3"
      opacity="0.55"
    />
    <path
      d="M32 46V33M32 33L22 24M32 33L42 24"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points="22,29 22,24 27,24"
      stroke="#DDD6FE"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points="37,24 42,24 42,29"
      stroke="#DDD6FE"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="16" r="1.6" fill="currentColor" />
    <circle cx="32" cy="48" r="1.6" fill="currentColor" />
  </svg>
);

/**
 * Canonical Decoy Route B — SERVICE SHAFT Emblem SVG (.sanctum-decoy-shaft)
 */
export const SanctumDecoyShaftIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    className={`sanctum-decoy-icon ${className}`.trim()}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <polygon
      points="21,7 43,7 57,21 57,43 43,57 21,57 7,43 7,21"
      fill="currentColor"
      fillOpacity="0.1"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <polygon
      points="23,12 41,12 52,23 52,41 41,52 23,52 12,41 12,23"
      stroke="currentColor"
      strokeWidth="1"
      opacity="0.45"
    />
    <path
      d="M24 18V46M32 16V48M40 18V46M19 26H45M19 38H45"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.85"
    />
    <rect x="28.5" y="28.5" width="7" height="7" rx="1" fill="#0B0D13" stroke="#ECFCCB" strokeWidth="1.8" />
  </svg>
);

/**
 * Compact inline Sanctum Engine badge SVGs (14px-24px) for drawer kickers, chamber headers,
 * and unlock banners—replaces raw ❤️ / 🛠️ / 🧠 emojis without triggering .sanctum-icon 72px sizing.
 */
export const SanctumMiniEngineBadgeIcon: React.FC<{
  engine: 'heart' | 'hand' | 'brain';
  className?: string;
}> = ({ engine, className = 'h-4 w-4' }) => {
  if (engine === 'heart') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 text-[#FB7185] ${className}`} aria-hidden="true">
        <path
          d="M12 20.2C12 20.2 3.8 14.5 3.8 8.8C3.8 6 6 3.8 8.7 3.8C10.3 3.8 11.4 4.7 12 5.9C12.6 4.7 13.7 3.8 15.3 3.8C18 3.8 20.2 6 20.2 8.8C20.2 14.5 12 20.2 12 20.2Z"
          fill="#E11D48"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M6.4 11.2H9.2L10.5 8.5L12 14.1L13.5 9.8L14.8 11.2H17.6"
          stroke="#FFE4E6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (engine === 'hand') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 text-[#FBBF24] ${className}`} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3.2 2.2" opacity="0.75" />
        <polygon
          points="7,11.5 17,11.5 15.5,14.3 17.6,16.8 6.4,16.8 8.5,14.3"
          fill="#FEF3C7"
          fillOpacity="0.9"
          stroke="#D97706"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path d="M9.6 11V8.4C9.6 7.5 10.3 6.8 11.2 6.8H12.8C13.7 6.8 14.4 7.5 14.4 8.4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 text-[#22D3EE] ${className}`} aria-hidden="true">
      <circle cx="12" cy="3.6" r="1.3" fill="#CFFAFE" />
      <path
        d="M11.3 6.8C8.4 6.8 6.4 8.4 6.1 10.7C4.8 11.4 4.2 13 4.5 14.7C4.8 16.4 6 17.5 7.4 18C7.8 19.8 9.4 20.8 11.3 20.8V6.8Z"
        fill="#0284C7"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12.7 6.8C15.6 6.8 17.6 8.4 17.9 10.7C19.2 11.4 19.8 13 19.5 14.7C19.2 16.4 18 17.5 16.6 18C16.2 19.8 14.6 20.8 12.7 20.8V6.8Z"
        fill="#0284C7"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8.5 13.8Q12 10.8 15.5 13.8Q12 16.8 8.5 13.8Z" fill="#082F49" stroke="#CFFAFE" strokeWidth="1.2" />
      <circle cx="12" cy="13.8" r="1.2" fill="#67E8F9" />
    </svg>
  );
};

/**
 * Crisp inline Realm Trail SVGs replacing raw 🚀 / 🧬 / 🏛️ emojis for
 * BrainsBlaster (bb/brain), Evo Crush (ec/hand), and The Living Arch (la/heart).
 */
export const SanctumRealmTrailIcon: React.FC<{
  realm: 'bb' | 'ec' | 'la' | 'brain' | 'hand' | 'heart';
  className?: string;
}> = ({ realm, className = 'h-4 w-4' }) => {
  if (realm === 'bb' || realm === 'brain') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 text-[#22D3EE] ${className}`} aria-hidden="true">
        <path
          d="M12 3L15.6 9.8L14.6 16.2H9.4L8.4 9.8L12 3Z"
          fill="#0284C7"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10.2" r="1.8" fill="#CFFAFE" />
        <path d="M8.6 13.2L5.5 16.5L9.2 16.2M15.4 13.2L18.5 16.5L14.8 16.2M10.4 19.5L12 21L13.6 19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (realm === 'ec' || realm === 'hand') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 text-[#FBBF24] ${className}`} aria-hidden="true">
        <path
          d="M7.5 3.5C7.5 8 16.5 9.5 16.5 14C16.5 17 14 19 7.5 20.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16.5 3.5C16.5 8 7.5 9.5 7.5 14C7.5 17 10 19 16.5 20.5"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M9 6.5H15M9.5 12H14.5M9 17.5H15" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 text-[#FB7185] ${className}`} aria-hidden="true">
      <path
        d="M5 20V11C5 7.13 8.13 4 12 4C15.87 4 19 7.13 19 11V20"
        fill="#E11D48"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M8.5 20V11.5C8.5 9.57 10.07 8 12 8C13.93 8 15.5 9.57 15.5 11.5V20" stroke="#FFE4E6" strokeWidth="1.2" strokeOpacity="0.7" />
      <polygon points="12,2.2 13.8,4.6 12,6.4 10.2,4.6" fill="#FB7185" />
      <line x1="3.5" y1="20" x2="20.5" y2="20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
};

/**
 * Forged-Gold Crown Mini SVG replacing raw 👑 emojis on Mythic filters & SKU badges.
 */
export const SanctumCrownMiniIcon: React.FC<IconProps> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <path
      d="M3.5 18L5 8.5L9.5 12.2L12 6.2L14.5 12.2L19 8.5L20.5 18H3.5Z"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="4.4" r="1.2" fill="currentColor" />
    <line x1="4.5" y1="20.2" x2="19.5" y2="20.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Forged-Gold Chalice/Trophy Mini SVG replacing raw 🏆 emojis on Prestige Pack badges.
 */
export const SanctumTrophyMiniIcon: React.FC<IconProps> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <path
      d="M7 4.5H17V10.5C17 13.3 14.8 15.5 12 15.5C9.2 15.5 7 13.3 7 10.5V4.5Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M7 6.5H4.2C4.2 9.4 5.2 11.2 7.2 11.5M17 6.5H19.8C19.8 9.4 18.8 11.2 16.8 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M12 15.5V19.2M8.5 19.5H15.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

/**
 * Vault Treasure Chest Mini SVG replacing raw 🎁 emojis on Claim buttons.
 */
export const SanctumGiftChestMiniIcon: React.FC<IconProps> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
    <rect
      x="3.5"
      y="8.5"
      width="17"
      height="11.5"
      rx="1.8"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path d="M3.5 12.5H20.5M12 8.5V20" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 8.5C10.4 8.5 8.5 7.4 8.5 5.9C8.5 4.8 9.4 4 10.4 4C11.4 4 12 5.4 12 8.5ZM12 8.5C13.6 8.5 15.5 7.4 15.5 5.9C15.5 4.8 14.6 4 13.6 4C12.6 4 12 5.4 12 8.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
