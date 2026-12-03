/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import {
  SanctumBrainShardsState,
  SanctumFortuneKind,
  SanctumFortuneRecord,
  SanctumFortuneState,
  SanctumHandShardsState,
  SanctumHeartShardsState,
  SanctumLang,
  SanctumSealState,
} from '../data/sanctumData';

interface SanctumFortuneSeerProps {
  lang: SanctumLang;
  calmLights: boolean;
  seals: SanctumSealState;
  heartShards: SanctumHeartShardsState;
  handShards: SanctumHandShardsState;
  brainShards: SanctumBrainShardsState;
  fortuneState: SanctumFortuneState;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  onUpdateFortuneState: (next: SanctumFortuneState) => void;
  onAcornDropSound?: () => void;
  onGoldenChimeSound?: () => void;
}

const LOGICAL_W = 360;
const LOGICAL_H = 264;

interface RealmMissingSummary {
  kind: 'brainsblaster' | 'evocrush' | 'livingarch';
  missingCodes: string[];
}

function computeMissingRealms(
  seals: SanctumSealState,
  heartShards: SanctumHeartShardsState,
  handShards: SanctumHandShardsState,
  brainShards: SanctumBrainShardsState
): RealmMissingSummary[] {
  const realms: RealmMissingSummary[] = [];

  const bbMissing: string[] = [];
  if (!seals.heart && !heartShards.slot1.trim()) bbMissing.push('HRT1');
  if (!seals.hand && !handShards.slot1.trim()) bbMissing.push('HND1');
  if (!seals.brain && !brainShards.slot1.trim()) bbMissing.push('BRN1');
  if (bbMissing.length > 0) {
    realms.push({ kind: 'brainsblaster', missingCodes: bbMissing });
  }

  const ecMissing: string[] = [];
  if (!seals.heart && !heartShards.slot2.trim()) ecMissing.push('HRT2');
  if (!seals.hand && !handShards.slot2.trim()) ecMissing.push('HND2');
  if (!seals.brain && !brainShards.slot2.trim()) ecMissing.push('BRN2');
  if (ecMissing.length > 0) {
    realms.push({ kind: 'evocrush', missingCodes: ecMissing });
  }

  const laMissing: string[] = [];
  if (!seals.heart && !heartShards.slot3.trim()) laMissing.push('HRT3');
  if (!seals.hand && !handShards.slot3.trim()) laMissing.push('HND3');
  if (!seals.brain && !brainShards.slot3.trim()) laMissing.push('BRN3');
  if (laMissing.length > 0) {
    realms.push({ kind: 'livingarch', missingCodes: laMissing });
  }

  return realms;
}

interface SlipContent {
  realmLabel: string;
  headline: string;
  prophecy: string;
  portalLabel?: string;
  portalUrl?: string;
  waxStamp: string;
  isGolden: boolean;
}

function buildSlipContent(
  record: SanctumFortuneRecord,
  lang: SanctumLang
): SlipContent {
  switch (record.kind) {
    case 'brainsblaster':
      return lang === 'en'
        ? {
            realmLabel: "Mr. Green's Brain Blaster · Station C105",
            headline: 'Seek the Chalk-Dust Whistle & Barn-Wheel',
            prophecy:
              'The Old Man Oracle gazes north into the amber crystal toward Room C105’s Beach Ball Hoop and the Layer 1 chamber beneath it. Beyond that threshold waits Layer 2’s “Pull-String Cow-Says-Moo Wheel”—tug the cord true to claim your missing Brain Blaster shards.',
            portalLabel: 'Enter brainsblaster.com',
            portalUrl: 'https://brainsblaster.com',
            waxStamp: 'C105',
            isGolden: false,
          }
        : {
            realmLabel: "Mr. Green's Brain Blaster · Estación C105",
            headline: 'Busca el Aro de Pelota y la Rueda del Granero',
            prophecy:
              'El Anciano Oráculo observa el cristal ámbar hacia el Aro de Pelota de Playa del Salón C105 y la cámara de la Capa 1. Más allá espera la “Rueda de Cuerda La-Vaca-Dice-Muu” de la Capa 2: tira con firmeza para recuperar los fragmentos faltantes de Brain Blaster.',
            portalLabel: 'Entrar a brainsblaster.com',
            portalUrl: 'https://brainsblaster.com',
            waxStamp: 'C105',
            isGolden: false,
          };

    case 'evocrush':
      return lang === 'en'
        ? {
            realmLabel: "Mr. Green's Evo Crush · Starlight Field",
            headline: 'Follow the Drive-In Beam to the Lantern Herd',
            prophecy:
              'Within the Kintsugi orb, the Oracle traces dusk-west light over the Starlight Drive-In and its hidden Layer 1 chamber. Cross into Layer 2’s “Midnight Pasture Lantern Herd” and guide the glowing trail to unearth your missing Evo Crush shards.',
            portalLabel: 'Enter evocrush.com',
            portalUrl: 'https://evocrush.com',
            waxStamp: 'STAR',
            isGolden: false,
          }
        : {
            realmLabel: "Mr. Green's Evo Crush · Campo Estelar",
            headline: 'Sigue el Haz del Autocine al Rebaño de Faroles',
            prophecy:
              'Dentro del orbe Kintsugi, el Oráculo sigue la luz vespertina sobre el Autocine Starlight y su cámara secreta de la Capa 1. Cruza hacia el “Rebaño de Faroles del Pastizal de Medianoche” en la Capa 2 para desenterrar tus fragmentos faltantes de Evo Crush.',
            portalLabel: 'Entrar a evocrush.com',
            portalUrl: 'https://evocrush.com',
            waxStamp: 'STAR',
            isGolden: false,
          };

    case 'livingarch':
      return lang === 'en'
        ? {
            realmLabel: 'The Living Arch · Under-Arch Foundry',
            headline: 'Listen Below the Boiler for the Brass Choir',
            prophecy:
              'The Oracle leans forward as steam curls inside the glass: below the Sub-Arch Boiler Room waits the Layer 1 iron threshold. Step through to Layer 2’s “Brass Weathervane Barnyard Choir” and strike the true chord to claim your missing Living Arch shards.',
            portalLabel: 'Enter living-arch.com',
            portalUrl: 'https://living-arch.com',
            waxStamp: 'ARCH',
            isGolden: false,
          }
        : {
            realmLabel: 'El Arco Viviente · Fundición Sub-Arco',
            headline: 'Escucha Bajo la Caldera al Coro de Latón',
            prophecy:
              'El Oráculo se inclina mientras el vapor gira dentro del cristal: bajo la Sala de Calderas Sub-Arco aguarda el umbral de la Capa 1. Cruza al “Coro de Corral de la Veleta de Latón” en la Capa 2 y haz sonar el acorde justo para obtener tus fragmentos faltantes de The Living Arch.',
            portalLabel: 'Entrar a living-arch.com',
            portalUrl: 'https://living-arch.com',
            waxStamp: 'ARCH',
            isGolden: false,
          };

    case 'forge-ready':
      return lang === 'en'
        ? {
            realmLabel: 'The Three-Engine Forge · Ready to Fuse',
            headline: 'Every Shard Rests in Your Satchel — Strike the Anvil',
            prophecy:
              'The Old Man Oracle nods toward the three arched keyholes directly above. Open the remaining 3-Shard Forge drawer and fuse your collected shards into a verified Master Engine Key, then drop one more Acorn Token for the 24k Golden Card.',
            waxStamp: 'FORGE',
            isGolden: false,
          }
        : {
            realmLabel: 'Fragua de los Tres Motores · Lista para Fundir',
            headline: 'Todos los Fragmentos Están Listos — Golpea el Yunque',
            prophecy:
              'El Anciano Oráculo asiente hacia las tres cerraduras arqueadas justo arriba. Abre la fragua restante y funde tus fragmentos en una Llave Maestra verificada; luego inserta otra bellota para recibir la Tarjeta Dorada 24k.',
            waxStamp: 'FORJA',
            isGolden: false,
          };

    case 'golden-master':
    default:
      return lang === 'en'
        ? {
            realmLabel: '24K Kintsugi Golden Fortune Card · Harvest Seal Bestowed',
            headline:
              'MASTER OF THE THREE ENGINES & HARVEST BARN — Every lock bows to an unbroken hand',
            prophecy:
              'All three World Engine Master Keys resonate in unison. A 24k golden Kintsugi shimmer awakens inside the Old Man Oracle’s irises, and your permanent Golden Acorn Seer Seal has been stamped onto the Sanctum prestige header.',
            waxStamp: '24K',
            isGolden: true,
          }
        : {
            realmLabel: 'Tarjeta Dorada Kintsugi 24K · Sello de Cosecha Otorgado',
            headline:
              'MAESTRO DE LOS TRES MOTORES Y DEL GRANERO DE COSECHA — Toda cerradura cede ante una mano inquebrantable',
            prophecy:
              'Las tres Llaves Maestras de los Motores del Mundo resuenan al unísono. Un destello dorado Kintsugi de 24k despierta en el iris del Anciano Oráculo y tu Sello Dorado de Bellota del Vidente quedó estampado en el encabezado de prestigio del Santuario.',
            waxStamp: '24K',
            isGolden: true,
          };
  }
}

/**
 * Reusable Golden Acorn Seer Seal badge stamped onto the Sanctum prestige header
 * once all three Master Keys are unlocked and the Golden Fortune Card is dispensed.
 */
export const GoldenAcornSeerSealBadge: React.FC<{
  lang: SanctumLang;
  compact?: boolean;
}> = ({ lang, compact = false }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded border border-amber-300/75 bg-gradient-to-r from-[#3a2809]/95 via-[#281b07]/95 to-[#1d1406]/95 font-mono font-semibold text-amber-200 shadow-[0_0_16px_rgba(245,196,81,0.28),inset_0_1px_0_rgba(255,244,196,0.35)] ${
      compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
    }`}
    title={
      lang === 'en'
        ? 'MASTER OF THE THREE ENGINES & HARVEST BARN — Every lock bows to an unbroken hand'
        : 'MAESTRO DE LOS TRES MOTORES Y DEL GRANERO DE COSECHA — Toda cerradura cede ante una mano inquebrantable'
    }
  >
    <svg
      width={compact ? 12 : 14}
      height={compact ? 12 : 14}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M10 2.2C10.5 3.1 11.4 3.8 12.2 4.3"
        stroke="#FDE68A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4.2 7.4C4.2 5.2 6.8 3.9 10 3.9C13.2 3.9 15.8 5.2 15.8 7.4C15.8 8.3 15 8.8 14 8.8H6C5 8.8 4.2 8.3 4.2 7.4Z"
        fill="#D97706"
        stroke="#FEF08A"
        strokeWidth="1.1"
      />
      <path
        d="M5.6 8.8H14.4C14.3 13 12.6 16.2 10 17.5C7.4 16.2 5.7 13 5.6 8.8Z"
        fill="#FBBF24"
        stroke="#FEF3C7"
        strokeWidth="1.1"
      />
      <path
        d="M9.2 9.4L10.7 12.1L9.4 14.3L10.3 16.3"
        stroke="#78350F"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <span className="tracking-wide uppercase">
      {lang === 'en' ? 'Golden Acorn Seer Seal' : 'Sello Dorado de Bellota'}
    </span>
  </span>
);

/**
 * Compute natural organic eyelid blink closure [0 = open, 1 = fully closed]
 * cycling gently every 4.4–5.6 seconds (fast close ~90ms, smooth reopen ~150ms).
 */
function computeBlinkAmount(tSec: number, isStatic: boolean): number {
  if (isStatic) return 0;
  // Variable interval using two slow cycles so blinks feel natural rather than metronomic
  const cycleIndex = Math.floor(tSec / 5.1);
  const offset = 0.65 + ((Math.sin(cycleIndex * 12.9898) * 43758.5453) % 1 + 1) % 1 * 1.1;
  const localT = (tSec % 5.1) - offset;
  if (localT < 0 || localT > 0.25) return 0;
  if (localT < 0.095) {
    const u = localT / 0.095;
    return u * u * (3 - 2 * u);
  }
  const u = (localT - 0.095) / 0.155;
  return 1 - u * u * (3 - 2 * u);
}

/**
 * Draw a single anatomical weathered eye with recessed socket shadow, shaded sclera,
 * radial iris stroma fibers, dark limbal ring, reactive pupil, dual corneal catchlights,
 * optional 24k Kintsugi golden iris shimmer, and upper/lower blinking eyelids.
 */
function drawAnatomicalEye(
  ctx: CanvasRenderingContext2D,
  ex: number,
  ey: number,
  side: -1 | 1, // -1 left eye (viewer's left), +1 right eye (viewer's right)
  gazeX: number,
  gazeY: number,
  blink: number,
  uplight: number,
  allThreeUnlocked: boolean,
  tSec: number,
  isStatic: boolean
): void {
  const eyeHalfW = 13.8;
  const maxOpenUp = 6.2;
  const maxOpenDown = 4.6;
  const openFactor = Math.max(0.04, 1 - blink);
  const lidYMid = ey + 0.6;
  const upperY = lidYMid - maxOpenUp * openFactor;
  const lowerY = lidYMid + maxOpenDown * (0.28 + 0.72 * openFactor);

  // Outer canthus slightly higher than medial canthus for realistic human anatomy
  const innerX = ex - side * eyeHalfW;
  const outerX = ex + side * eyeHalfW;
  const innerY = ey + 1.1;
  const outerY = ey - 0.3;

  // 1. Deep orbital eye socket recess (chiaroscuro umber + cool indigo depth)
  ctx.save();
  const socketGrad = ctx.createRadialGradient(
    ex - side * 1.5,
    ey - 2.5,
    3,
    ex,
    ey,
    24
  );
  socketGrad.addColorStop(0, 'rgba(14, 8, 6, 0.88)');
  socketGrad.addColorStop(0.55, 'rgba(30, 17, 13, 0.56)');
  socketGrad.addColorStop(0.85, 'rgba(28, 30, 46, 0.22)');
  socketGrad.addColorStop(1, 'rgba(20, 12, 10, 0)');
  ctx.fillStyle = socketGrad;
  ctx.beginPath();
  ctx.ellipse(ex, ey - 0.5, 22, 15.5, side * -0.08, 0, Math.PI * 2);
  ctx.fill();

  // 2. Almond palpebral aperture clip path
  const traceAperture = () => {
    ctx.beginPath();
    ctx.moveTo(innerX, innerY);
    ctx.bezierCurveTo(
      innerX + side * 6.5,
      upperY - 1.2,
      outerX - side * 5.2,
      upperY - 0.6,
      outerX,
      outerY
    );
    ctx.bezierCurveTo(
      outerX - side * 5.0,
      lowerY + 0.7,
      innerX + side * 6.5,
      lowerY + 0.9,
      innerX,
      innerY
    );
    ctx.closePath();
  };

  if (blink < 0.94) {
    ctx.save();
    traceAperture();
    ctx.clip();

    // Shaded spherical sclera (warm ivory center, shadowed rose-umber edges)
    const scleraGrad = ctx.createRadialGradient(
      ex + gazeX * 1.6,
      ey + 1.2,
      2.2,
      ex,
      ey,
      14.5
    );
    scleraGrad.addColorStop(0, '#e8dcc8');
    scleraGrad.addColorStop(0.58, '#c9b49c');
    scleraGrad.addColorStop(0.88, '#8a6b58');
    scleraGrad.addColorStop(1, '#4c3227');
    ctx.fillStyle = scleraGrad;
    ctx.fillRect(ex - 16, ey - 10, 32, 20);

    // Subtle medial caruncle (tear duct tissue)
    ctx.fillStyle = 'rgba(164, 88, 76, 0.72)';
    ctx.beginPath();
    ctx.ellipse(innerX + side * 1.9, innerY + 0.2, 2.5, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Iris center with subtle mouse/touch tracking
    const ix = ex + gazeX * 3.4;
    const iy = ey + 0.2 + gazeY * 2.1;
    const irisR = 5.45;

    // Outer dark limbal ring
    ctx.fillStyle = '#14171c';
    ctx.beginPath();
    ctx.arc(ix, iy, irisR + 0.55, 0, Math.PI * 2);
    ctx.fill();

    // Multi-layered iris base (deep slate-hazel illuminated by amber orb & optional 24k gold)
    const irisGrad = ctx.createRadialGradient(
      ix + 0.4,
      iy + 1.8,
      0.8,
      ix,
      iy,
      irisR
    );
    if (allThreeUnlocked) {
      irisGrad.addColorStop(0, '#fff2b0');
      irisGrad.addColorStop(0.35, '#d99e32');
      irisGrad.addColorStop(0.72, '#694e22');
      irisGrad.addColorStop(1, '#1c1814');
    } else {
      irisGrad.addColorStop(0, '#c89b52');
      irisGrad.addColorStop(0.36, '#6d7873');
      irisGrad.addColorStop(0.75, '#3b4a54');
      irisGrad.addColorStop(1, '#182028');
    }
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(ix, iy, irisR, 0, Math.PI * 2);
    ctx.fill();

    // Radial iris stroma fibers (28 crisp micro-filaments)
    const goldShimmer = allThreeUnlocked
      ? isStatic
        ? 0.85
        : 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(tSec * 2.2 + side))
      : 0;
    for (let f = 0; f < 28; f += 1) {
      const ang = (f / 28) * Math.PI * 2 + (f % 3) * 0.04;
      const rInner = 2.05;
      const rOuter = irisR - 0.55;
      const isGoldFiber = allThreeUnlocked && f % 2 === 0;
      ctx.strokeStyle = isGoldFiber
        ? `rgba(255, 224, 118, ${0.58 * goldShimmer})`
        : f % 3 === 0
          ? `rgba(224, 184, 116, ${0.28 + uplight * 0.16})`
          : 'rgba(130, 152, 164, 0.24)';
      ctx.lineWidth = isGoldFiber ? 0.55 : 0.42;
      ctx.beginPath();
      ctx.moveTo(ix + Math.cos(ang) * rInner, iy + Math.sin(ang) * rInner);
      ctx.lineTo(ix + Math.cos(ang) * rOuter, iy + Math.sin(ang) * rOuter);
      ctx.stroke();
    }

    // Warm golden collarette ring around pupil
    ctx.strokeStyle = allThreeUnlocked
      ? `rgba(254, 240, 138, ${0.78 * goldShimmer})`
      : `rgba(222, 168, 78, ${0.42 + uplight * 0.25})`;
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.arc(ix, iy, 2.75, 0, Math.PI * 2);
    ctx.stroke();

    // Reactive pupil (constricts subtly when crystal orb brightens)
    const pupilR = 2.15 - uplight * 0.28;
    ctx.fillStyle = '#070607';
    ctx.beginPath();
    ctx.arc(ix, iy, pupilR, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid cast shadow over top of sclera & iris (adds strong realism)
    const lidShadow = ctx.createLinearGradient(ex, upperY - 1, ex, upperY + 5.2);
    lidShadow.addColorStop(0, 'rgba(10, 6, 5, 0.72)');
    lidShadow.addColorStop(0.55, 'rgba(16, 10, 8, 0.24)');
    lidShadow.addColorStop(1, 'rgba(16, 10, 8, 0)');
    ctx.fillStyle = lidShadow;
    ctx.fillRect(ex - 16, upperY - 2, 32, 7.5);

    // Wet corneal specular catchlights:
    // (a) Dim cool cobalt upper-left parlor skylight dot
    ctx.fillStyle = 'rgba(210, 228, 255, 0.88)';
    ctx.beginPath();
    ctx.ellipse(ix - 1.75, iy - 1.65, 1.05, 0.8, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // (b) Warm amber-gold crystal orb reflection along lower iris rim
    const orbRefAlpha = 0.55 + uplight * 0.4;
    ctx.fillStyle = allThreeUnlocked
      ? `rgba(255, 244, 178, ${Math.min(1, orbRefAlpha + 0.15)})`
      : `rgba(255, 206, 122, ${orbRefAlpha})`;
    ctx.beginPath();
    ctx.ellipse(ix + 0.4, iy + 2.35, 1.85, 0.85, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tiny wet lower meniscus gleam along lower lid margin
    ctx.strokeStyle = `rgba(255, 224, 168, ${0.26 + uplight * 0.22})`;
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(innerX + side * 4, lowerY - 0.3);
    ctx.quadraticCurveTo(ex, lowerY + 0.35, outerX - side * 4, lowerY - 0.5);
    ctx.stroke();

    ctx.restore();
  }

  // 3. Sculpted Upper Weathered Eyelid & Deep Palpebral Crease
  // Filled closed-lid skin dome when blinking
  if (blink > 0.06) {
    ctx.save();
    traceAperture();
    const lidSkin = ctx.createLinearGradient(ex, upperY - 5, ex, lowerY + 3);
    lidSkin.addColorStop(0, '#5a3a2c');
    lidSkin.addColorStop(0.45, '#8c5d43');
    lidSkin.addColorStop(1, '#c98e5e');
    ctx.fillStyle = lidSkin;
    ctx.globalAlpha = Math.min(1, blink * 1.15);
    ctx.fill();
    ctx.restore();
  }

  // Upper eyelid hooded fold & dermal crease
  ctx.strokeStyle = 'rgba(20, 11, 8, 0.85)';
  ctx.lineWidth = 1.45;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(innerX - side * 0.6, innerY - 0.2);
  ctx.bezierCurveTo(
    innerX + side * 6.5,
    upperY - 1.2,
    outerX - side * 5.2,
    upperY - 0.6,
    outerX + side * 1.1,
    outerY + 0.4
  );
  ctx.stroke();

  // Deep upper hooded eyelid crease (gives ancient, soulful expression)
  const hoodY = ey - 7.8 + blink * 2.4;
  ctx.strokeStyle = 'rgba(26, 14, 10, 0.72)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(innerX + side * 1.5, ey - 3.6);
  ctx.bezierCurveTo(
    ex - side * 3.5,
    hoodY - 1.2,
    ex + side * 6.5,
    hoodY - 0.2,
    outerX + side * 3.5,
    ey - 2.0
  );
  ctx.stroke();

  // Warm rim highlight on hooded lid flesh catching amber uplight
  ctx.strokeStyle = `rgba(222, 162, 108, ${0.24 + uplight * 0.22})`;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(innerX + side * 3.5, upperY - 2.3);
  ctx.quadraticCurveTo(ex, upperY - 3.2, outerX - side * 2.5, upperY - 1.8);
  ctx.stroke();

  // Lower eyelid margin & weathered under-eye malar bag
  ctx.strokeStyle = `rgba(218, 154, 100, ${0.32 + uplight * 0.26})`;
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(innerX + side * 2.2, lowerY + 0.2);
  ctx.quadraticCurveTo(ex, lowerY + 1.5, outerX - side * 2.0, outerY + 1.2);
  ctx.stroke();

  // Lower tear-trough / aged under-eye crease
  ctx.strokeStyle = 'rgba(32, 18, 13, 0.52)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(innerX + side * 1.5, lowerY + 3.2);
  ctx.bezierCurveTo(
    ex - side * 1,
    lowerY + 6.4,
    outerX - side * 2,
    lowerY + 5.2,
    outerX + side * 4.5,
    ey + 3.6
  );
  ctx.stroke();

  // 4. Radiating Crow's Feet at Outer Canthus (3 fine weathered dermal lines + light rims)
  for (let c = 0; c < 3; c += 1) {
    const spreadY = (c - 1) * 3.4;
    const len = 8.2 - Math.abs(c - 1) * 1.4;
    ctx.strokeStyle = 'rgba(30, 16, 12, 0.56)';
    ctx.lineWidth = 0.72;
    ctx.beginPath();
    ctx.moveTo(outerX + side * 1.6, outerY + 0.8 + (c - 1) * 1.2);
    ctx.quadraticCurveTo(
      outerX + side * (len * 0.6),
      outerY + 0.6 + spreadY * 0.6,
      outerX + side * len,
      outerY + 0.5 + spreadY
    );
    ctx.stroke();

    ctx.strokeStyle = `rgba(220, 160, 108, ${0.18 + uplight * 0.14})`;
    ctx.lineWidth = 0.45;
    ctx.beginPath();
    ctx.moveTo(outerX + side * 1.8, outerY + 1.5 + (c - 1) * 1.2);
    ctx.quadraticCurveTo(
      outerX + side * (len * 0.6),
      outerY + 1.3 + spreadY * 0.6,
      outerX + side * len,
      outerY + 1.2 + spreadY
    );
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draw an aged, weathered hand with anatomical phalanges, prominent knuckles,
 * dorsal extensor tendons, and intense warm crystal-orb rim light.
 */
function drawWeatheredHand(
  ctx: CanvasRenderingContext2D,
  side: -1 | 1, // -1 left hand, +1 right hand
  orbX: number,
  orbY: number,
  breatheY: number,
  uplight: number
): void {
  ctx.save();
  ctx.translate(orbX + side * 47, orbY - 2 + breatheY * 0.6);
  ctx.scale(side, 1);

  // Velvet cuff & hammered brass Kintsugi cuff trim entering from side
  const cuffGrad = ctx.createLinearGradient(28, 12, 54, 34);
  cuffGrad.addColorStop(0, '#2a1a12');
  cuffGrad.addColorStop(0.5, '#171012');
  cuffGrad.addColorStop(1, '#090708');
  ctx.fillStyle = cuffGrad;
  ctx.beginPath();
  ctx.moveTo(22, 6);
  ctx.lineTo(66, 16);
  ctx.lineTo(66, 46);
  ctx.lineTo(14, 36);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = `rgba(224, 178, 86, ${0.58 + uplight * 0.2})`;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(23, 7);
  ctx.lineTo(15, 35);
  ctx.stroke();

  // Back of aged hand (dorsum) curving gently around the crystal orb
  const handGrad = ctx.createRadialGradient(-8, -4, 3, 12, 12, 34);
  handGrad.addColorStop(0, `rgb(${Math.round(234 + uplight * 18)}, ${Math.round(176 + uplight * 22)}, ${Math.round(112 + uplight * 14)})`);
  handGrad.addColorStop(0.42, '#a76e47');
  handGrad.addColorStop(0.76, '#5c3725');
  handGrad.addColorStop(1, '#261714');

  ctx.fillStyle = handGrad;
  ctx.strokeStyle = '#1b0f0a';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(22, 10);
  ctx.bezierCurveTo(10, 0, -2, -6, -12, -2);
  ctx.bezierCurveTo(-18, 4, -14, 18, -2, 24);
  ctx.bezierCurveTo(8, 28, 16, 26, 20, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Four articulated weathered fingers curving gracefully along the orb contour
  const fingers = [
    { x0: -4, y0: -5, x1: -16, y1: -18, x2: -24, y2: -13, w: 5.2 }, // index
    { x0: -7, y0: 1, x1: -21, y1: -9, x2: -28, y2: -2, w: 5.3 }, // middle
    { x0: -6, y0: 8, x1: -19, y1: 2, x2: -25, y2: 8, w: 4.9 }, // ring
    { x0: -2, y0: 15, x1: -13, y1: 12, x2: -19, y2: 17, w: 4.3 }, // pinky
  ];

  fingers.forEach((f) => {
    // Finger shadow base
    ctx.strokeStyle = '#331c13';
    ctx.lineWidth = f.w + 1.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(f.x0, f.y0);
    ctx.quadraticCurveTo(f.x1, f.y1, f.x2, f.y2);
    ctx.stroke();

    // Main weathered skin volume
    const fGrad = ctx.createLinearGradient(f.x2, f.y2, f.x0 + 4, f.y0 + 3);
    fGrad.addColorStop(0, `rgba(255, 214, 146, ${0.88 + uplight * 0.12})`);
    fGrad.addColorStop(0.42, '#bd7e51');
    fGrad.addColorStop(1, '#5a3524');
    ctx.strokeStyle = fGrad;
    ctx.lineWidth = f.w;
    ctx.beginPath();
    ctx.moveTo(f.x0, f.y0);
    ctx.quadraticCurveTo(f.x1, f.y1, f.x2, f.y2);
    ctx.stroke();

    // Knuckle ridge catchlight (PIP joint)
    ctx.fillStyle = `rgba(252, 206, 138, ${0.42 + uplight * 0.3})`;
    ctx.beginPath();
    ctx.arc(f.x1 + 2.5, f.y1 + 2.2, 1.85, 0, Math.PI * 2);
    ctx.fill();

    // Knuckle dermal creases
    ctx.strokeStyle = 'rgba(42, 22, 14, 0.55)';
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(f.x1 + 1, f.y1 + 0.5);
    ctx.lineTo(f.x1 + 3.4, f.y1 + 3.4);
    ctx.stroke();

    // Subtle fingernail glint facing the orb
    ctx.fillStyle = `rgba(255, 232, 188, ${0.45 + uplight * 0.25})`;
    ctx.beginPath();
    ctx.ellipse(f.x2 + 1.2, f.y2 + 0.3, 1.5, 0.9, -0.35, 0, Math.PI * 2);
    ctx.fill();
  });

  // Prominent dorsal extensor tendons & aged veins across back of hand
  for (let td = 0; td < 3; td += 1) {
    const ty = 1 + td * 5.2;
    ctx.strokeStyle = `rgba(218, 160, 108, ${0.28 + uplight * 0.18})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(15, ty + 6);
    ctx.quadraticCurveTo(4, ty + 2, -5, ty - 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(38, 22, 18, 0.45)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(15, ty + 7.2);
    ctx.quadraticCurveTo(4, ty + 3.2, -5, ty - 0.8);
    ctx.stroke();
  }

  // Warm intense rim highlight hugging the inner edge closest to the crystal sphere
  ctx.strokeStyle = `rgba(255, 224, 152, ${0.52 + uplight * 0.38})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-22, -13);
  ctx.quadraticCurveTo(-28, -2, -22, 11);
  ctx.stroke();

  ctx.restore();
}

/**
 * High-craft Rembrandt / chiaroscuro Retina procedural canvas portrait of
 * "The Old Man Oracle of the Kintsugi Seer Booth" behind curved beveled parlor glass.
 */
function drawOldManOracleScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  tSec: number,
  gazeX: number,
  gazeY: number,
  allThreeUnlocked: boolean,
  speakIntensity: number, // 0..1 envelope while dispensing/speaking
  isStatic: boolean
): void {
  const cx = w * 0.5;
  // 0.25 Hz natural sinusoidal breathing (4-second full breath cycle)
  const breathe = isStatic ? 0 : Math.sin(tSec * Math.PI * 0.5);
  const breatheY = breathe * 1.9;

  // Crystal orb uplight intensity (smoothly swells during dispensing/speaking, <0.4 Hz idle)
  const idlePulse = isStatic ? 0.25 : 0.2 + 0.12 * (0.5 + 0.5 * Math.sin(tSec * 1.65));
  const uplight = Math.min(1, idlePulse + speakIntensity * 0.68 + (allThreeUnlocked ? 0.18 : 0));

  // Natural speech jaw cadence when dispensing/speaking
  const jawOpen =
    isStatic || speakIntensity <= 0.01
      ? 0
      : speakIntensity *
        (0.24 +
          0.76 *
            Math.abs(Math.sin(tSec * 6.8)) *
            (0.52 + 0.48 * Math.sin(tSec * 2.9 + 0.8)));

  // Subtle head parallax following cursor/touch gently
  const headShiftX = gazeX * 2.4;
  const headShiftY = gazeY * 1.4 + breatheY * 0.72;
  const headTilt = gazeX * 0.018 + (isStatic ? 0 : Math.sin(tSec * 0.65) * 0.008);

  const blink = computeBlinkAmount(tSec, isStatic);

  // =========================================================================
  // 1. PARLOR VELVET CHAMBER, COBALT TOP-LAMP & CATHEDRAL BRASS ARCH
  // =========================================================================
  const bg = ctx.createRadialGradient(cx, h * 0.86, 18, cx, h * 0.45, w * 0.75);
  bg.addColorStop(0, allThreeUnlocked ? '#473014' : '#352212');
  bg.addColorStop(0.36, '#1c1517');
  bg.addColorStop(0.72, '#0e1320'); // dim cobalt parlor shadow above
  bg.addColorStop(1, '#07080d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Dim cobalt-blue parlor overhead skylight wash (upper-left to crown)
  const cobaltLamp = ctx.createRadialGradient(w * 0.26, 8, 6, w * 0.36, 48, 170);
  cobaltLamp.addColorStop(0, 'rgba(72, 114, 184, 0.28)');
  cobaltLamp.addColorStop(0.52, 'rgba(38, 64, 118, 0.12)');
  cobaltLamp.addColorStop(1, 'rgba(20, 32, 64, 0)');
  ctx.fillStyle = cobaltLamp;
  ctx.fillRect(0, 0, w, h * 0.75);

  // Heavy pleated parlor velvet drapery folds in dark background
  for (let d = 0; d < 7; d += 1) {
    const dx = (d / 6) * w;
    const foldGrad = ctx.createLinearGradient(dx - 24, 0, dx + 24, 0);
    foldGrad.addColorStop(0, 'rgba(6, 5, 8, 0)');
    foldGrad.addColorStop(0.5, 'rgba(42, 20, 24, 0.24)');
    foldGrad.addColorStop(1, 'rgba(6, 5, 8, 0)');
    ctx.fillStyle = foldGrad;
    ctx.fillRect(dx - 24, 0, 48, h);
  }

  // Recessed Art-Deco cathedral brass arch behind the Oracle
  ctx.save();
  ctx.strokeStyle = allThreeUnlocked
    ? 'rgba(246, 208, 108, 0.48)'
    : 'rgba(212, 168, 78, 0.34)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(14, h - 10);
  ctx.lineTo(14, 88);
  ctx.bezierCurveTo(14, 24, 72, 10, cx, 10);
  ctx.bezierCurveTo(w - 72, 10, w - 14, 24, w - 14, 88);
  ctx.lineTo(w - 14, h - 10);
  ctx.stroke();

  // Subtle etched brass sunburst halo lines behind the Oracle's crown
  ctx.save();
  ctx.translate(cx, 106);
  ctx.strokeStyle = allThreeUnlocked
    ? 'rgba(248, 212, 114, 0.16)'
    : 'rgba(206, 166, 86, 0.09)';
  ctx.lineWidth = 0.75;
  for (let r = 0; r < 15; r += 1) {
    const a = Math.PI + (r / 14) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 56, Math.sin(a) * 56);
    ctx.lineTo(Math.cos(a) * 145, Math.sin(a) * 145);
    ctx.stroke();
  }
  ctx.restore();

  // Warm slow-breathing amber parlor bulbs along the inner arch (<0.42 Hz, WCAG 2.3.1 safe)
  const bulbCount = 9;
  for (let i = 0; i < bulbCount; i += 1) {
    const u = i / (bulbCount - 1);
    const angle = Math.PI + u * Math.PI;
    const bx = cx + Math.cos(angle) * (w * 0.435);
    const by = 82 + Math.sin(angle) * 66;
    const wave = isStatic ? 0.72 : 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(tSec * 2.1 + i * 0.68));
    const halo = ctx.createRadialGradient(bx, by, 1, bx, by, 13);
    halo.addColorStop(0, `rgba(255, 214, 128, ${0.52 * wave})`);
    halo.addColorStop(0.5, `rgba(222, 144, 42, ${0.16 * wave})`);
    halo.addColorStop(1, 'rgba(222, 144, 42, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7c591e';
    ctx.beginPath();
    ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = allThreeUnlocked ? '#fff6c8' : '#ffe29c';
    ctx.beginPath();
    ctx.arc(bx, by, 2.0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // =========================================================================
  // 2. SHOULDERS, VELVET CLOAK & BRASS KINTSUGI COLLAR (BREATHING 0.25 Hz)
  // =========================================================================
  ctx.save();
  ctx.translate(0, breatheY);

  // Broad draped velvet shoulders
  const cloakGrad = ctx.createLinearGradient(cx - 120, 176, cx + 120, 260);
  cloakGrad.addColorStop(0, '#182032'); // cobalt top-left rim light on velvet
  cloakGrad.addColorStop(0.28, '#171112');
  cloakGrad.addColorStop(0.5, '#2b1b13'); // warm center bounce
  cloakGrad.addColorStop(0.78, '#120e10');
  cloakGrad.addColorStop(1, '#09080b');
  ctx.fillStyle = cloakGrad;
  ctx.beginPath();
  ctx.moveTo(32, h + 12);
  ctx.bezierCurveTo(44, 206, 82, 178, 128, 170);
  ctx.lineTo(232, 170);
  ctx.bezierCurveTo(278, 178, 316, 206, 328, h + 12);
  ctx.closePath();
  ctx.fill();

  // Cobalt shoulder rim highlight (left shoulder catching overhead lamp)
  ctx.strokeStyle = 'rgba(116, 154, 214, 0.28)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(48, 224);
  ctx.bezierCurveTo(64, 196, 94, 178, 132, 171);
  ctx.stroke();

  // High velvet standing collar with inlaid Kintsugi gold embroidery
  ctx.fillStyle = '#1b1111';
  ctx.strokeStyle = `rgba(226, 182, 84, ${0.58 + uplight * 0.24})`;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(126, 172);
  ctx.bezierCurveTo(132, 198, 152, 216, cx, 222);
  ctx.bezierCurveTo(208, 216, 228, 198, 234, 172);
  ctx.lineTo(222, 162);
  ctx.bezierCurveTo(212, 190, 196, 204, cx, 208);
  ctx.bezierCurveTo(164, 204, 148, 190, 138, 162);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Engraved brass Kintsugi collar clasps (left & right lapel medallions)
  [-1, 1].forEach((side) => {
    const mx = cx + side * 44;
    const my = 186;
    ctx.fillStyle = '#a47829';
    ctx.strokeStyle = '#f5d782';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.ellipse(mx, my, 5.5, 3.6, side * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Kintsugi gold lightning thread along velvet lapel
    ctx.strokeStyle = `rgba(244, 204, 108, ${0.42 + uplight * 0.28})`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cx + side * 52, 178);
    ctx.lineTo(cx + side * 66, 196);
    ctx.lineTo(cx + side * 58, 210);
    ctx.lineTo(cx + side * 74, 228);
    ctx.stroke();
  });

  // =========================================================================
  // 3. ANATOMICAL NECK & STERNOCLEIDOMASTOID (SCM) TENDONS
  // =========================================================================
  const neckGrad = ctx.createLinearGradient(cx - 34, 146, cx + 34, 196);
  neckGrad.addColorStop(0, '#2a1d1c'); // cool shadow left edge
  neckGrad.addColorStop(0.28, '#6f4632');
  neckGrad.addColorStop(0.5, '#9d6643'); // warm center uplight
  neckGrad.addColorStop(0.78, '#543325');
  neckGrad.addColorStop(1, '#1e1312');
  ctx.fillStyle = neckGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 32, 142);
  ctx.bezierCurveTo(cx - 34, 166, cx - 36, 184, cx - 42, 194);
  ctx.quadraticCurveTo(cx, 212, cx + 42, 194);
  ctx.bezierCurveTo(cx + 36, 184, cx + 34, 166, cx + 32, 142);
  ctx.closePath();
  ctx.fill();

  // Deep shadow cast beneath beard/jaw onto upper neck
  const jawShadow = ctx.createLinearGradient(cx, 144, cx, 174);
  jawShadow.addColorStop(0, 'rgba(10, 6, 5, 0.88)');
  jawShadow.addColorStop(0.6, 'rgba(18, 10, 8, 0.42)');
  jawShadow.addColorStop(1, 'rgba(18, 10, 8, 0)');
  ctx.fillStyle = jawShadow;
  ctx.fillRect(cx - 38, 144, 76, 32);

  // Prominent V-shaped Sternocleidomastoid (SCM) Neck Tendons + Suprasternal Notch
  [-1, 1].forEach((side) => {
    // Tendon shadow trough
    ctx.strokeStyle = 'rgba(20, 11, 10, 0.68)';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + side * 30, 152);
    ctx.quadraticCurveTo(cx + side * 20, 176, cx + side * 8, 198);
    ctx.stroke();

    // Raised tendon ridge catching warm amber uplight
    ctx.strokeStyle = `rgba(208, 146, 98, ${0.34 + uplight * 0.24})`;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(cx + side * 27, 156);
    ctx.quadraticCurveTo(cx + side * 18, 177, cx + side * 7, 196);
    ctx.stroke();
  });

  // Suprasternal hollow (jugular notch) & central tracheal cartilage hint
  const notchGrad = ctx.createRadialGradient(cx, 196, 1, cx, 196, 11);
  notchGrad.addColorStop(0, 'rgba(12, 7, 6, 0.84)');
  notchGrad.addColorStop(1, 'rgba(12, 7, 6, 0)');
  ctx.fillStyle = notchGrad;
  ctx.beginPath();
  ctx.arc(cx, 196, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // end shoulder/neck breathing group

  // =========================================================================
  // 4. CRANIAL VAULT, FACIAL BONE STRUCTURE, EYES, NOSE, MOUTH & SILVER BEARD
  // =========================================================================
  ctx.save();
  ctx.translate(cx + headShiftX, 106 + headShiftY);
  ctx.rotate(headTilt);

  // Back silver-and-charcoal shoulder-length hair mass framing the skull
  const hairBackGrad = ctx.createLinearGradient(-64, -68, 64, 62);
  hairBackGrad.addColorStop(0, '#4f5d78'); // cool cobalt skylight on upper-left hair
  hairBackGrad.addColorStop(0.32, '#2d313a');
  hairBackGrad.addColorStop(0.68, '#1e1c20');
  hairBackGrad.addColorStop(1, '#121014');
  ctx.fillStyle = hairBackGrad;
  ctx.beginPath();
  ctx.moveTo(-54, -22);
  ctx.bezierCurveTo(-66, -54, -36, -78, 0, -76);
  ctx.bezierCurveTo(36, -78, 66, -54, 54, -22);
  ctx.bezierCurveTo(64, 6, 62, 42, 46, 62);
  ctx.lineTo(-46, 62);
  ctx.bezierCurveTo(-62, 42, -64, 6, -54, -22);
  ctx.closePath();
  ctx.fill();

  // Weathered Ears tucked behind silver temple locks (subtle cartilage shading)
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate(side * 46, 2);
    ctx.fillStyle = side < 0 ? '#684434' : '#583729';
    ctx.strokeStyle = '#241410';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.2, 14.5, side * -0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner concha shadow & helix rim catchlight
    ctx.strokeStyle = 'rgba(20, 10, 8, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(side * -1, 0, 4.2, -1.1, 1.3);
    ctx.stroke();
    ctx.strokeStyle = side < 0 ? 'rgba(138, 168, 224, 0.35)' : `rgba(224, 164, 104, ${0.28 + uplight * 0.2})`;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(side * 1.2, -1, 5.6, -1.3, 1.1);
    ctx.stroke();
    ctx.restore();
  });

  // --- CRANIAL & FACIAL BONE SILHOUETTE (True anatomical temporal, zygomatic & mandibular contour) ---
  ctx.save();
  ctx.beginPath();
  // Top cranium (frontal eminence)
  ctx.moveTo(0, -64);
  // Right forehead -> slight inward concavity at temporal fossa -> prominent zygomatic cheekbone -> hollow cheek -> jaw angle -> chin
  ctx.bezierCurveTo(28, -64, 44, -46, 44, -24); // frontal to upper temple
  ctx.bezierCurveTo(42.5, -14, 46.5, -4, 47, 8); // temporal fossa into zygomatic arch
  ctx.bezierCurveTo(46.5, 22, 42, 34, 37, 46); // buccal hollow to mandibular angle
  ctx.bezierCurveTo(29, 59, 14, 67 + jawOpen * 5.2, 0, 68 + jawOpen * 6.0); // weathered chin
  ctx.bezierCurveTo(-14, 67 + jawOpen * 5.2, -29, 59, -37, 46);
  ctx.bezierCurveTo(-42, 34, -46.5, 22, -47, 8);
  ctx.bezierCurveTo(-46.5, -4, -42.5, -14, -44, -24);
  ctx.bezierCurveTo(-44, -46, -28, -64, 0, -64);
  ctx.closePath();

  // Base chiaroscuro skin gradient (cool dim cobalt-umber above -> warm sunlit amber-ochre below)
  const skinBase = ctx.createLinearGradient(-16, -64, 12, 68);
  skinBase.addColorStop(0, '#5a4748'); // cool upper forehead under cobalt lamp
  skinBase.addColorStop(0.28, '#8d624c');
  skinBase.addColorStop(0.58, '#b87d56'); // warm malar plane
  skinBase.addColorStop(0.84, `rgb(${Math.round(208 + uplight * 28)}, ${Math.round(142 + uplight * 28)}, ${Math.round(88 + uplight * 18)})`);
  skinBase.addColorStop(1, '#7a472d');
  ctx.fillStyle = skinBase;
  ctx.fill();

  // Clip all facial planes, lighting, furrows & creases strictly inside cranial silhouette
  ctx.save();
  ctx.clip();

  // (a) Dim cobalt top-left skylight modeling the left forehead & temporal ridge
  const topCobalt = ctx.createRadialGradient(-28, -56, 4, -18, -36, 56);
  topCobalt.addColorStop(0, 'rgba(116, 152, 212, 0.42)');
  topCobalt.addColorStop(0.55, 'rgba(66, 94, 148, 0.16)');
  topCobalt.addColorStop(1, 'rgba(30, 42, 74, 0)');
  ctx.fillStyle = topCobalt;
  ctx.fillRect(-55, -70, 110, 145);

  // (b) Deep right-side Rembrandt core shadow along right temple & lateral jaw
  const sideShadow = ctx.createLinearGradient(12, -20, 52, 16);
  sideShadow.addColorStop(0, 'rgba(18, 11, 10, 0)');
  sideShadow.addColorStop(0.62, 'rgba(20, 12, 12, 0.44)');
  sideShadow.addColorStop(1, 'rgba(10, 7, 10, 0.78)');
  ctx.fillStyle = sideShadow;
  ctx.fillRect(-55, -70, 110, 145);

  // (c) Sculpted Temporal Fossae hollows (left & right temples above zygomatic arch)
  [-1, 1].forEach((side) => {
    const tempGrad = ctx.createRadialGradient(
      side * 37,
      -20,
      2,
      side * 37,
      -20,
      16
    );
    tempGrad.addColorStop(0, side < 0 ? 'rgba(32, 34, 52, 0.45)' : 'rgba(18, 12, 14, 0.62)');
    tempGrad.addColorStop(1, 'rgba(18, 12, 14, 0)');
    ctx.fillStyle = tempGrad;
    ctx.beginPath();
    ctx.ellipse(side * 37, -20, 14, 18, side * 0.12, 0, Math.PI * 2);
    ctx.fill();
  });

  // (d) Prominent Zygomatic Cheekbones with Warm Amber Subsurface Highlights
  [-1, 1].forEach((side) => {
    const cxCheek = side * 26.5;
    const cyCheek = 11.5;
    const cheekLight = ctx.createRadialGradient(
      cxCheek - side * 2.5,
      cyCheek + 2,
      2,
      cxCheek,
      cyCheek,
      20
    );
    const intensity = side < 0 ? 0.56 + uplight * 0.34 : 0.42 + uplight * 0.34;
    cheekLight.addColorStop(0, `rgba(252, 192, 126, ${intensity})`);
    cheekLight.addColorStop(0.45, `rgba(216, 134, 82, ${intensity * 0.58})`);
    cheekLight.addColorStop(1, 'rgba(150, 78, 48, 0)');
    ctx.fillStyle = cheekLight;
    ctx.beginPath();
    ctx.ellipse(cxCheek, cyCheek, 19, 13.5, side * -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Recessed buccal hollow immediately beneath zygomatic bone
    const buccal = ctx.createRadialGradient(side * 28, 28, 2, side * 28, 28, 15);
    buccal.addColorStop(0, 'rgba(26, 14, 12, 0.56)');
    buccal.addColorStop(1, 'rgba(26, 14, 12, 0)');
    ctx.fillStyle = buccal;
    ctx.beginPath();
    ctx.ellipse(side * 28, 28, 13, 14, side * 0.15, 0, Math.PI * 2);
    ctx.fill();
  });

  // (e) Warm amber uplight wash across lower face, nose underside & brow ridges
  const warmWash = ctx.createRadialGradient(0, 62, 8, 0, 26, 74);
  warmWash.addColorStop(0, `rgba(255, 196, 108, ${0.42 + uplight * 0.36})`);
  warmWash.addColorStop(0.45, `rgba(232, 142, 68, ${0.2 + uplight * 0.2})`);
  warmWash.addColorStop(1, 'rgba(220, 120, 50, 0)');
  ctx.fillStyle = warmWash;
  ctx.fillRect(-55, -70, 110, 145);

  // (f) Supraorbital Brow Ridge Planes (heavy sculptural ridge above eye sockets)
  const browRidge = ctx.createLinearGradient(0, -26, 0, -14);
  browRidge.addColorStop(0, 'rgba(230, 174, 122, 0.26)');
  browRidge.addColorStop(0.55, `rgba(246, 186, 124, ${0.22 + uplight * 0.2})`);
  browRidge.addColorStop(1, 'rgba(24, 13, 10, 0.45)');
  ctx.fillStyle = browRidge;
  ctx.beginPath();
  ctx.ellipse(0, -20, 36, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // (g) Horizontal Frontalis Forehead Furrows (4 layered dermal creases with shadow groove + lit ridge)
  const furrows = [-46, -39.5, -33, -27.5];
  furrows.forEach((fy, idx) => {
    const span = 24 + (idx === 1 || idx === 2 ? 7 : 1);
    const dip = idx % 2 === 0 ? 1.8 : 2.4;

    // Dark recessed dermal furrow
    ctx.strokeStyle = `rgba(34, 19, 15, ${0.44 + (idx >= 2 ? 0.14 : 0)})`;
    ctx.lineWidth = idx === 2 ? 1.15 : 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-span, fy + 1.2);
    ctx.bezierCurveTo(-span * 0.45, fy - dip, -6, fy + 1.2, 0, fy + 0.6);
    ctx.bezierCurveTo(6, fy + 1.2, span * 0.45, fy - dip, span, fy + 1.5);
    ctx.stroke();

    // Lower warm lit ridge (gives genuine 3D skin fold depth)
    ctx.strokeStyle = `rgba(228, 172, 124, ${0.2 + uplight * 0.16})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-span + 2, fy + 2.3);
    ctx.bezierCurveTo(-span * 0.45, fy - dip + 1.1, -6, fy + 2.3, 0, fy + 1.7);
    ctx.bezierCurveTo(6, fy + 2.3, span * 0.45, fy - dip + 1.1, span - 2, fy + 2.6);
    ctx.stroke();
  });

  // (h) Glabellar Frown Lines ("11" vertical creases between eyebrows)
  [-3.8, 3.8].forEach((gx) => {
    ctx.strokeStyle = 'rgba(26, 14, 10, 0.72)';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(gx, -23.5);
    ctx.quadraticCurveTo(gx * 0.85, -17, gx * 1.15, -11.5);
    ctx.stroke();

    ctx.strokeStyle = `rgba(232, 172, 118, ${0.22 + uplight * 0.18})`;
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(gx - 1.1, -22.5);
    ctx.quadraticCurveTo(gx * 0.85 - 1.1, -17, gx * 1.15 - 1.1, -12);
    ctx.stroke();
  });

  // (i) Deep Nasolabial Folds & Marionette Lines
  [-1, 1].forEach((side) => {
    // Nasolabial fold sweeping from nasal alae past mouth corner
    ctx.strokeStyle = 'rgba(28, 14, 10, 0.66)';
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(side * 10.5, 16.5);
    ctx.bezierCurveTo(side * 18.5, 22, side * 22.5, 31, side * 23, 41 + jawOpen * 1.5);
    ctx.stroke();

    // Warm outer cheek lip of the nasolabial fold catching orb uplight
    ctx.strokeStyle = `rgba(244, 182, 118, ${0.32 + uplight * 0.25})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(side * 11.8, 16.0);
    ctx.bezierCurveTo(side * 20.2, 21.6, side * 24.2, 30.6, side * 24.4, 40.2 + jawOpen * 1.5);
    ctx.stroke();

    // Subtle marionette line descending from mouth corners
    ctx.strokeStyle = 'rgba(24, 12, 9, 0.48)';
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(side * 16.5, 35 + jawOpen * 1.4);
    ctx.quadraticCurveTo(side * 18.5, 44, side * 16, 51 + jawOpen * 3.2);
    ctx.stroke();
  });

  // (j) Subtle skin pores & weathered dermal texture flecks (deterministic, ultra-soft)
  ctx.fillStyle = 'rgba(42, 22, 15, 0.14)';
  for (let p = 0; p < 32; p += 1) {
    const px = Math.sin(p * 19.7) * 34;
    const py = -42 + ((p * 29.3) % 72);
    ctx.beginPath();
    ctx.arc(px, py, 0.55, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore(); // end face silhouette clip
  ctx.restore(); // end face base

  // =========================================================================
  // 5. DETAILED LIVING EYES (Left & Right) + UNRULY SILVER-WHITE EYEBROWS
  // =========================================================================
  drawAnatomicalEye(ctx, -17.5, -5.5, -1, gazeX, gazeY, blink, uplight, allThreeUnlocked, tSec, isStatic);
  drawAnatomicalEye(ctx, 17.5, -5.5, 1, gazeX, gazeY, blink, uplight, allThreeUnlocked, tSec, isStatic);

  // Unruly Silver-White & Charcoal Eyebrows (layered under-shadow + 26 individual hairs per brow)
  [-1, 1].forEach((side) => {
    ctx.save();
    // Soft brow bone shadow foundation
    ctx.strokeStyle = 'rgba(22, 14, 12, 0.65)';
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(side * 5.2, -14.8);
    ctx.bezierCurveTo(side * 13, -19.2, side * 24, -19.5, side * 32.5, -13.2);
    ctx.stroke();

    // Individual coarse silver-white & pewter eyebrow hairs
    for (let hIdx = 0; hIdx < 26; hIdx += 1) {
      const u = hIdx / 25;
      const bx = side * (5.0 + u * 27.5);
      const archY = -14.6 - Math.sin(u * Math.PI) * 4.4 + u * 1.4;
      const jitter = Math.sin(hIdx * 7.3 + side) * 1.8;
      const hairLen = 4.6 + (hIdx % 4) * 1.35;
      const angle =
        side > 0
          ? -0.35 + u * 0.72 + Math.sin(hIdx * 3.1) * 0.24
          : Math.PI + 0.35 - u * 0.72 - Math.sin(hIdx * 3.1) * 0.24;

      // Warm silver tips on underside, cool silver-blue on top edge
      const isHighlight = hIdx % 3 !== 0;
      ctx.strokeStyle = isHighlight
        ? hIdx % 2 === 0
          ? `rgba(244, 240, 232, ${0.84 + uplight * 0.1})`
          : 'rgba(196, 206, 222, 0.75)'
        : 'rgba(72, 70, 76, 0.85)';
      ctx.lineWidth = isHighlight ? 0.82 : 1.05;
      ctx.beginPath();
      ctx.moveTo(bx, archY + jitter * 0.55);
      ctx.quadraticCurveTo(
        bx + Math.cos(angle) * hairLen * 0.55,
        archY + jitter * 0.4 + Math.sin(angle) * hairLen * 0.4 - 0.8,
        bx + Math.cos(angle) * hairLen,
        archY + jitter * 0.7 + Math.sin(angle) * hairLen
      );
      ctx.stroke();
    }
    ctx.restore();
  });

  // =========================================================================
  // 6. ANATOMICAL NOSE (BRIDGE, DORSUM, APEX, ALAR CARTILAGES) & PHILTRUM
  // =========================================================================
  ctx.save();
  // Cast side shadow along right nasal wall (Rembrandt key-light separation)
  const noseShadow = ctx.createLinearGradient(0, -10, 14, 18);
  noseShadow.addColorStop(0, 'rgba(26, 14, 10, 0.52)');
  noseShadow.addColorStop(1, 'rgba(26, 14, 10, 0)');
  ctx.fillStyle = noseShadow;
  ctx.beginPath();
  ctx.moveTo(2.5, -11);
  ctx.lineTo(12.5, 16);
  ctx.lineTo(2, 21);
  ctx.closePath();
  ctx.fill();

  // Sculpted nasal bridge (nasion) & dorsum plane
  const dorsumGrad = ctx.createLinearGradient(-6, -12, 7, 19);
  dorsumGrad.addColorStop(0, '#7c584a');
  dorsumGrad.addColorStop(0.45, '#be855c');
  dorsumGrad.addColorStop(0.85, `rgb(${Math.round(234 + uplight * 18)}, ${Math.round(168 + uplight * 24)}, ${Math.round(108 + uplight * 16)})`);
  dorsumGrad.addColorStop(1, '#7a452b');
  ctx.fillStyle = dorsumGrad;
  ctx.beginPath();
  ctx.moveTo(-4.2, -12);
  ctx.bezierCurveTo(-5.8, -1, -7.2, 8, -9.8, 15.5);
  ctx.bezierCurveTo(-11.5, 18.8, -7.5, 22, -3.5, 20.6);
  ctx.quadraticCurveTo(0, 23.2, 3.5, 20.6);
  ctx.bezierCurveTo(7.5, 22, 11.5, 18.8, 9.8, 15.5);
  ctx.bezierCurveTo(7.2, 8, 5.8, -1, 4.2, -12);
  ctx.closePath();
  ctx.fill();

  // Alar cartilages (sculpted nostril wings) + deep shaded nares
  [-1, 1].forEach((side) => {
    const alaGrad = ctx.createRadialGradient(
      side * 7.2,
      17.4,
      0.8,
      side * 7.2,
      17.0,
      5.2
    );
    alaGrad.addColorStop(0, `rgba(246, 184, 120, ${0.58 + uplight * 0.28})`);
    alaGrad.addColorStop(0.65, 'rgba(138, 82, 54, 0.5)');
    alaGrad.addColorStop(1, 'rgba(42, 22, 14, 0.8)');
    ctx.fillStyle = alaGrad;
    ctx.beginPath();
    ctx.ellipse(side * 7.2, 17.0, 4.3, 3.4, side * 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Recessed nostril opening (naris)
    ctx.fillStyle = '#180c08';
    ctx.beginPath();
    ctx.ellipse(side * 4.8, 19.3, 2.7, 1.35, side * -0.18, 0, Math.PI * 2);
    ctx.fill();
  });

  // Nasal dorsum highlight + rounded apex glow catching amber orb from below
  const tipGlow = ctx.createRadialGradient(-0.5, 16.5, 1, 0, 15.5, 7.5);
  tipGlow.addColorStop(0, `rgba(255, 214, 148, ${0.65 + uplight * 0.3})`);
  tipGlow.addColorStop(0.55, `rgba(228, 156, 98, ${0.28 + uplight * 0.2})`);
  tipGlow.addColorStop(1, 'rgba(200, 120, 70, 0)');
  ctx.fillStyle = tipGlow;
  ctx.beginPath();
  ctx.ellipse(0, 15.8, 6.2, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Crisp subtle dorsal highlight streak
  ctx.strokeStyle = 'rgba(232, 194, 154, 0.34)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-1.1, -8);
  ctx.lineTo(-1.4, 12.5);
  ctx.stroke();

  // Distinct Philtrum groove & columns descending from columella into upper lip
  ctx.fillStyle = 'rgba(34, 18, 13, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 24.4, 2.3, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  [-2.7, 2.7].forEach((px) => {
    ctx.strokeStyle = `rgba(238, 178, 120, ${0.32 + uplight * 0.24})`;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(px * 0.7, 21.8);
    ctx.lineTo(px, 27.2);
    ctx.stroke();
  });
  ctx.restore();

  // =========================================================================
  // 7. ANIMATED SPEAKING MOUTH, FLOWING SILVER-AND-CHARCOAL BEARD & MUSTACHE
  // =========================================================================
  const jawShift = jawOpen * 6.5;

  // Deep beard under-mass (charcoal-pewter base volume cascading over chest)
  ctx.save();
  const beardBaseGrad = ctx.createLinearGradient(0, 28, 0, 122 + jawShift);
  beardBaseGrad.addColorStop(0, '#464952');
  beardBaseGrad.addColorStop(0.32, '#2c2d34');
  beardBaseGrad.addColorStop(0.68, '#231f22');
  beardBaseGrad.addColorStop(1, '#3d2a1c'); // warm amber reflection near orb!
  ctx.fillStyle = beardBaseGrad;
  ctx.beginPath();
  ctx.moveTo(-40, 22);
  ctx.bezierCurveTo(-48, 46, -45, 78, -28, 102 + jawShift * 0.6);
  ctx.bezierCurveTo(-14, 118 + jawShift * 0.8, 14, 118 + jawShift * 0.8, 28, 102 + jawShift * 0.6);
  ctx.bezierCurveTo(45, 78, 48, 46, 40, 22);
  ctx.bezierCurveTo(34, 34, 24, 44 + jawShift * 0.4, 0, 46 + jawShift * 0.6);
  ctx.bezierCurveTo(-24, 44 + jawShift * 0.4, -34, 34, -40, 22);
  ctx.closePath();
  ctx.fill();

  // Warm amber bounce light illuminating the lower silver beard locks from the crystal orb
  const beardGlow = ctx.createRadialGradient(0, 112, 8, 0, 86, 56);
  beardGlow.addColorStop(0, `rgba(255, 198, 108, ${0.46 + uplight * 0.38})`);
  beardGlow.addColorStop(0.55, `rgba(218, 144, 72, ${0.2 + uplight * 0.2})`);
  beardGlow.addColorStop(1, 'rgba(200, 120, 50, 0)');
  ctx.fillStyle = beardGlow;
  ctx.beginPath();
  ctx.ellipse(0, 82, 46, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Layered flowing beard locks (62 individually stroked charcoal, pewter & bright silver hairs)
  for (let b = 0; b < 64; b += 1) {
    const u = (b / 63) * 2 - 1; // -1..1 across jaw width
    const startX = u * 38;
    const startY = 30 + (1 - Math.abs(u)) * 18 + jawShift * (1 - Math.abs(u) * 0.5) * 0.65;
    const lockLen = (54 + (1 - Math.abs(u)) * 30) * (0.86 + ((b * 17) % 10) * 0.025);
    const waveX = Math.sin(b * 2.7) * 5.2 + u * 6.5;
    const endX = startX * 0.72 + waveX;
    const endY = startY + lockLen;

    const isBrightSilver = b % 3 === 0;
    const isWarmTip = Math.abs(u) < 0.62 && b % 4 === 1;
    if (isWarmTip) {
      ctx.strokeStyle = `rgba(248, 214, 156, ${0.52 + uplight * 0.34})`;
    } else if (isBrightSilver) {
      ctx.strokeStyle = 'rgba(228, 232, 240, 0.64)';
    } else {
      ctx.strokeStyle = 'rgba(66, 68, 78, 0.78)';
    }
    ctx.lineWidth = isBrightSilver ? 0.95 : 1.55;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(
      startX + Math.sin(b) * 4,
      startY + lockLen * 0.38,
      endX - Math.sin(b * 1.4) * 5,
      startY + lockLen * 0.74,
      endX,
      endY
    );
    ctx.stroke();
  }

  // --- SPEAKING MOUTH & WEATHERED LOWER LIP ---
  const mouthY = 33.5;
  const mouthOpenH = 1.2 + jawOpen * 6.2;

  // Dark mouth interior when Oracle speaks
  ctx.fillStyle = '#140807';
  ctx.beginPath();
  ctx.moveTo(-12.5, mouthY);
  ctx.quadraticCurveTo(0, mouthY - 1.2, 12.5, mouthY);
  ctx.quadraticCurveTo(0, mouthY + mouthOpenH + 1.5, -12.5, mouthY);
  ctx.closePath();
  ctx.fill();

  // Subtle shadowed hint of upper teeth when jaw opens during speech
  if (jawOpen > 0.22) {
    ctx.fillStyle = `rgba(214, 198, 174, ${Math.min(0.65, jawOpen * 0.72)})`;
    ctx.beginPath();
    ctx.roundRect(-6.8, mouthY + 0.3, 13.6, Math.min(2.6, jawOpen * 2.8), 1);
    ctx.fill();
  }

  // Sculpted weathered lower lip catching warm amber uplight
  const lipY = mouthY + mouthOpenH;
  const lipGrad = ctx.createLinearGradient(0, lipY - 1, 0, lipY + 5.5);
  lipGrad.addColorStop(0, `rgba(218, 146, 108, ${0.86 + uplight * 0.14})`);
  lipGrad.addColorStop(0.55, '#8e4f3c');
  lipGrad.addColorStop(1, '#3a1f18');
  ctx.fillStyle = lipGrad;
  ctx.beginPath();
  ctx.moveTo(-11.5, mouthY + 0.6);
  ctx.bezierCurveTo(-6, lipY + 4.8, 6, lipY + 4.8, 11.5, mouthY + 0.6);
  ctx.quadraticCurveTo(0, lipY + 0.4, -11.5, mouthY + 0.6);
  ctx.closePath();
  ctx.fill();

  // Specular warm lip highlight & chin soul-patch silver tuft
  ctx.strokeStyle = `rgba(255, 212, 152, ${0.36 + uplight * 0.32})`;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-5.5, lipY + 1.8);
  ctx.quadraticCurveTo(0, lipY + 2.8, 5.5, lipY + 1.8);
  ctx.stroke();

  // --- SWEEPING LAYERED SILVER-AND-CHARCOAL MUSTACHE (moves subtly with speech) ---
  const stacheLift = -jawOpen * 1.1;
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate(0, stacheLift);
    // Charcoal mustache shadow foundation
    ctx.fillStyle = '#2d2f36';
    ctx.beginPath();
    ctx.moveTo(0, 26.8);
    ctx.bezierCurveTo(side * 9, 25.5, side * 22, 29, side * 29, 39.5 + jawOpen * 1.4);
    ctx.bezierCurveTo(side * 21, 41.5 + jawOpen * 1.1, side * 12, 36.2, side * 1.5, 34.0);
    ctx.closePath();
    ctx.fill();

    // 22 individual sweeping highlighted silver & warm-lit mustache hairs per side
    for (let m = 0; m < 22; m += 1) {
      const mu = m / 21;
      const sx = side * (1.2 + mu * 13);
      const sy = 27.2 + mu * 4.2;
      const ex = side * (9.5 + mu * 21.5);
      const ey = 32.8 + mu * 9.5 + jawOpen * 1.4;
      const bright = m % 2 === 0;
      ctx.strokeStyle = bright
        ? m % 4 === 0
          ? `rgba(255, 232, 186, ${0.78 + uplight * 0.2})`
          : 'rgba(232, 236, 244, 0.78)'
        : 'rgba(92, 96, 108, 0.74)';
      ctx.lineWidth = bright ? 0.9 : 1.15;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(
        (sx + ex) * 0.5 + side * 2.2,
        sy + (ey - sy) * 0.25,
        ex,
        ey
      );
      ctx.stroke();
    }
    ctx.restore();
  });
  ctx.restore(); // end beard & mouth

  // --- SWEPT-BACK SILVER TEMPLE & CROWN HAIR STRANDS (catching cobalt top-lamp) ---
  ctx.save();
  for (let side of [-1, 1] as const) {
    for (let sh = 0; sh < 18; sh += 1) {
      const su = sh / 17;
      const hx0 = side * (18 + su * 28);
      const hy0 = -60 + su * 44;
      const hx1 = side * (46 + Math.sin(sh * 1.9) * 8);
      const hy1 = hy0 + 18 + su * 14;
      const isLitSilver = sh % 2 === 0;
      ctx.strokeStyle =
        side < 0 && isLitSilver
          ? 'rgba(196, 214, 244, 0.68)' // cool cobalt skylight on left silver hair
          : isLitSilver
            ? 'rgba(218, 216, 214, 0.45)'
            : 'rgba(54, 58, 70, 0.72)';
      ctx.lineWidth = isLitSilver ? 0.9 : 1.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hx0, hy0);
      ctx.quadraticCurveTo(hx0 + side * 14, hy0 + 2, hx1, hy1);
      ctx.stroke();
    }
  }
  // Fine receding silver forehead wisps
  for (let wIdx = 0; wIdx < 11; wIdx += 1) {
    const wx = -26 + wIdx * 5.2;
    ctx.strokeStyle = wIdx % 2 === 0 ? 'rgba(206, 220, 242, 0.52)' : 'rgba(92, 98, 112, 0.5)';
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(wx, -62 + Math.abs(wx) * 0.14);
    ctx.quadraticCurveTo(wx + 2, -55, wx - 2.5, -49 + Math.abs(wx) * 0.12);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore(); // end head group

  // =========================================================================
  // 8. AMBER-AND-KINTSUGI CRYSTAL SPHERE & WEATHERED HANDS (FOREGROUND)
  // =========================================================================
  const orbX = cx;
  const orbY = h - 22;
  const orbR = 40;

  // Radiant upward caustic glow from the crystal sphere bathing beard, hands & face
  const caustic = ctx.createRadialGradient(orbX, orbY - 6, 8, orbX, orbY - 12, 118);
  caustic.addColorStop(
    0,
    allThreeUnlocked
      ? `rgba(255, 228, 132, ${0.42 + uplight * 0.34})`
      : `rgba(255, 192, 94, ${0.34 + uplight * 0.32})`
  );
  caustic.addColorStop(0.45, `rgba(232, 134, 44, ${0.14 + uplight * 0.16})`);
  caustic.addColorStop(1, 'rgba(232, 134, 44, 0)');
  ctx.fillStyle = caustic;
  ctx.beginPath();
  ctx.arc(orbX, orbY - 12, 118, 0, Math.PI * 2);
  ctx.fill();

  // Engraved brass claw cradle beneath orb
  ctx.fillStyle = '#6c4d18';
  ctx.strokeStyle = '#e7c36a';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(orbX, h - 2, 46, 10, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Crystal Sphere Body (clipped internal nebula & Kintsugi gold veins)
  ctx.save();
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
  ctx.clip();

  const orbCore = ctx.createRadialGradient(
    orbX - 8,
    orbY - 12,
    4,
    orbX,
    orbY,
    orbR
  );
  orbCore.addColorStop(0, allThreeUnlocked ? '#fffbe0' : '#ffefc2');
  orbCore.addColorStop(0.32, allThreeUnlocked ? '#f7c948' : '#e89d34');
  orbCore.addColorStop(0.7, '#8d4312');
  orbCore.addColorStop(1, '#261108');
  ctx.fillStyle = orbCore;
  ctx.fillRect(orbX - orbR, orbY - orbR, orbR * 2, orbR * 2);

  // Drifting molten gold-leaf mist swirls inside crystal sphere (<0.3 Hz)
  for (let sw = 0; sw < 3; sw += 1) {
    const swAngle = (isStatic ? 0.8 : tSec * 0.42) + sw * 2.1;
    const sx = orbX + Math.cos(swAngle) * 14;
    const sy = orbY - 4 + Math.sin(swAngle * 1.2) * 10;
    const mist = ctx.createRadialGradient(sx, sy, 2, sx, sy, 24);
    mist.addColorStop(0, `rgba(255, 242, 184, ${0.38 + uplight * 0.28})`);
    mist.addColorStop(1, 'rgba(255, 200, 96, 0)');
    ctx.fillStyle = mist;
    ctx.beginPath();
    ctx.arc(sx, sy, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  // Luminous 24k Kintsugi hairline veins suspended inside the crystal sphere
  ctx.strokeStyle = allThreeUnlocked
    ? 'rgba(255, 248, 198, 0.88)'
    : `rgba(254, 224, 138, ${0.48 + uplight * 0.34})`;
  ctx.lineWidth = allThreeUnlocked ? 1.35 : 0.95;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(orbX - 24, orbY - 14);
  ctx.lineTo(orbX - 8, orbY - 6);
  ctx.lineTo(orbX + 2, orbY - 16);
  ctx.lineTo(orbX + 18, orbY - 8);
  ctx.moveTo(orbX - 8, orbY - 6);
  ctx.lineTo(orbX + 4, orbY + 8);
  ctx.lineTo(orbX + 22, orbY + 14);
  ctx.stroke();

  // Curved glass crescent specular reflection on crystal orb
  ctx.strokeStyle = 'rgba(255, 250, 232, 0.62)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR - 5.5, -Math.PI * 0.82, -Math.PI * 0.46);
  ctx.stroke();

  ctx.restore(); // end sphere clip

  // Outer crystal rim highlight
  ctx.strokeStyle = `rgba(254, 224, 146, ${0.55 + uplight * 0.3})`;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
  ctx.stroke();

  // Weathered hands resting gently around the crystal sphere
  drawWeatheredHand(ctx, -1, orbX, orbY, breatheY, uplight);
  drawWeatheredHand(ctx, 1, orbX, orbY, breatheY, uplight);

  // =========================================================================
  // 9. CURVED BEVELED PARLOR GLASS REFLECTION & CHIAROSCURO VIGNETTE
  // =========================================================================
  ctx.save();
  // Diagonal antique parlor glass sheen
  const glare = ctx.createLinearGradient(0, 0, w * 0.56, h * 0.58);
  glare.addColorStop(0, 'rgba(230, 240, 255, 0.11)');
  glare.addColorStop(0.28, 'rgba(255, 246, 224, 0.035)');
  glare.addColorStop(1, 'rgba(255, 246, 224, 0)');
  ctx.fillStyle = glare;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.62, 0);
  ctx.quadraticCurveTo(w * 0.24, h * 0.26, 0, h * 0.66);
  ctx.closePath();
  ctx.fill();

  // Inner beveled glass edge highlight
  ctx.strokeStyle = 'rgba(255, 242, 208, 0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(4.5, 4.5, w - 9, h - 9);

  // Deep Rembrandt museum chiaroscuro vignette
  const vig = ctx.createRadialGradient(cx, h * 0.48, w * 0.24, cx, h * 0.5, w * 0.72);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(0.74, 'rgba(5, 4, 6, 0.32)');
  vig.addColorStop(1, 'rgba(2, 2, 4, 0.78)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export const SanctumFortuneSeer: React.FC<SanctumFortuneSeerProps> = ({
  lang,
  calmLights,
  seals,
  heartShards,
  handShards,
  brainShards,
  fortuneState,
  isExpanded,
  onToggleExpanded,
  onUpdateFortuneState,
  onAcornDropSound,
  onGoldenChimeSound,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dispenseTimerRef = useRef<number | null>(null);
  const speakUntilMsRef = useRef<number>(0);
  const targetGazeRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentGazeRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDispensing, setIsDispensing] = useState(false);

  const allThreeUnlocked = Boolean(seals.heart && seals.hand && seals.brain);

  const missingRealms = useMemo(
    () => computeMissingRealms(seals, heartShards, handShards, brainShards),
    [seals, heartShards, handShards, brainShards]
  );

  const totalMissingShards = useMemo(
    () => missingRealms.reduce((acc, r) => acc + r.missingCodes.length, 0),
    [missingRealms]
  );

  useEffect(() => {
    return () => {
      if (dispenseTimerRef.current !== null) {
        window.clearTimeout(dispenseTimerRef.current);
      }
    };
  }, []);

  // Subtle global cursor / touch gaze tracking relative to the Oracle's parlor glass
  useEffect(() => {
    if (!isExpanded || calmLights) {
      targetGazeRef.current = { x: 0, y: 0 };
      return;
    }

    const updateGazeFromPoint = (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const eyeCenterX = rect.left + rect.width * 0.5;
      const eyeCenterY = rect.top + rect.height * 0.39;
      const dx = (clientX - eyeCenterX) / Math.max(180, rect.width * 0.9);
      const dy = (clientY - eyeCenterY) / Math.max(150, rect.height * 0.9);
      targetGazeRef.current = {
        x: Math.max(-1, Math.min(1, dx)),
        y: Math.max(-1, Math.min(1, dy)),
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateGazeFromPoint(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      targetGazeRef.current = { x: 0, y: 0 };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [calmLights, isExpanded]);

  // Smooth 60fps Retina devicePixelRatio animation loop (WCAG 2.3.1 safe, honors calmLights)
  useEffect(() => {
    if (!isExpanded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const backingW = Math.round(LOGICAL_W * dpr);
    const backingH = Math.round(LOGICAL_H * dpr);
    if (canvas.width !== backingW || canvas.height !== backingH) {
      canvas.width = backingW;
      canvas.height = backingH;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStatic = calmLights || prefersReduced;

    const renderFrame = (nowMs: number, tSec: number) => {
      // Smooth exponential gaze damping
      const target = targetGazeRef.current;
      const cur = currentGazeRef.current;
      if (isStatic) {
        cur.x = 0;
        cur.y = 0;
      } else {
        cur.x += (target.x - cur.x) * 0.11;
        cur.y += (target.y - cur.y) * 0.11;
      }

      // Compute speaking envelope (smooth ramp down over final 600ms)
      let speakIntensity = 0;
      if (!isStatic) {
        if (isDispensing) {
          speakIntensity = 1;
        } else if (speakUntilMsRef.current > nowMs) {
          const remaining = speakUntilMsRef.current - nowMs;
          speakIntensity = Math.min(1, remaining / 650);
        }
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      drawOldManOracleScene(
        ctx,
        LOGICAL_W,
        LOGICAL_H,
        tSec,
        cur.x,
        cur.y,
        allThreeUnlocked,
        speakIntensity,
        isStatic
      );
      ctx.restore();
    };

    if (isStatic) {
      renderFrame(performance.now(), 1.2);
      return;
    }

    let rafId = 0;
    const startMs = performance.now();

    const tick = (nowMs: number) => {
      renderFrame(nowMs, (nowMs - startMs) / 1000);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [allThreeUnlocked, calmLights, isDispensing, isExpanded]);

  const handleDropAcornToken = () => {
    if (isDispensing) return;
    onAcornDropSound?.();

    const finalizeDispense = () => {
      const nextDrops = fortuneState.dropsCount + 1;
      const nowIso = new Date().toISOString();

      let kind: SanctumFortuneKind;
      let missingCodes: string[] = [];

      if (allThreeUnlocked) {
        kind = 'golden-master';
        onGoldenChimeSound?.();
      } else if (missingRealms.length > 0) {
        const chosen = missingRealms[fortuneState.dropsCount % missingRealms.length];
        kind = chosen.kind;
        missingCodes = chosen.missingCodes;
      } else {
        kind = 'forge-ready';
      }

      const nextRecord: SanctumFortuneRecord = {
        kind,
        missingCodes,
        dispensedAt: nowIso,
        slipNumber: nextDrops,
      };

      const nextState: SanctumFortuneState = {
        dropsCount: nextDrops,
        lastFortune: nextRecord,
        goldenAcornSeal: fortuneState.goldenAcornSeal || allThreeUnlocked,
        goldenSealEarnedAt:
          fortuneState.goldenSealEarnedAt || (allThreeUnlocked ? nowIso : null),
      };

      onUpdateFortuneState(nextState);
      setIsDispensing(false);
    };

    if (calmLights) {
      finalizeDispense();
      return;
    }

    setIsDispensing(true);
    // Keep the Oracle speaking in natural cadence for ~3.4s after dispensing
    speakUntilMsRef.current = performance.now() + 3900;
    if (dispenseTimerRef.current !== null) {
      window.clearTimeout(dispenseTimerRef.current);
    }
    dispenseTimerRef.current = window.setTimeout(() => {
      dispenseTimerRef.current = null;
      finalizeDispense();
    }, 560);
  };

  const activeSlip = fortuneState.lastFortune
    ? buildSlipContent(fortuneState.lastFortune, lang)
    : null;

  const statusSummary = allThreeUnlocked
    ? lang === 'en'
      ? fortuneState.goldenAcornSeal
        ? 'All 3 Master Keys Active · 24k Golden Acorn Seal Stamped'
        : 'All 3 Master Keys Active · Drop an Acorn Token for Your 24k Golden Card'
      : fortuneState.goldenAcornSeal
        ? 'Las 3 Llaves Maestras Activas · Sello Dorado de Bellota Estampado'
        : 'Las 3 Llaves Maestras Activas · Inserta una Bellota para Tu Tarjeta Dorada 24k'
    : totalMissingShards > 0
      ? lang === 'en'
        ? `${totalMissingShards} Realm Shard${totalMissingShards === 1 ? '' : 's'} Remaining · Live Quest Compass`
        : `${totalMissingShards} Fragmento${totalMissingShards === 1 ? '' : 's'} Pendiente${totalMissingShards === 1 ? '' : 's'} · Brújula de Búsqueda`
      : lang === 'en'
        ? 'All Shards Collected · Ready to Fuse Master Keys'
        : 'Fragmentos Reunidos · Listos para Forjar Llaves Maestras';

  return (
    <section
      id="sanctum-barn-midway-seer"
      tabIndex={-1}
      aria-labelledby="sanctum-seer-heading"
      className="mt-6 focus:outline-none print:hidden"
    >
      <div
        className={`overflow-hidden rounded-lg border transition-colors ${
          allThreeUnlocked
            ? 'border-amber-300/60 bg-gradient-to-b from-[#251b10]/96 via-[#17110c]/96 to-[#0e0b09]/98 shadow-[0_12px_34px_rgba(0,0,0,0.68),0_0_24px_rgba(245,196,81,0.12)]'
            : 'border-amber-500/35 bg-gradient-to-b from-[#211811]/95 via-[#15100c]/95 to-[#0d0a08]/98 shadow-[0_12px_30px_rgba(0,0,0,0.65)]'
        }`}
      >
        {/* Compact Collapsible Art-Deco Walnut & Brass Header Bar */}
        <div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            {/* Miniature Engraved Old Man Oracle & Crystal Orb Medallion SVG */}
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${
                allThreeUnlocked
                  ? 'border-amber-300/75 bg-amber-500/20 text-amber-200'
                  : 'border-amber-500/40 bg-[#140f0a] text-amber-300'
              }`}
              aria-hidden="true"
            >
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                <path
                  d="M5 24V12C5 6.8 9 3.5 14 3.5C19 3.5 23 6.8 23 12V24"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                />
                {/* Sculpted Oracle brow, beard & crystal orb silhouette */}
                <circle
                  cx="14"
                  cy="10.2"
                  r="4.2"
                  fill="rgba(217,155,46,0.16)"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M9.8 11.4C9.5 15.2 11.3 18 14 19.1C16.7 18 18.5 15.2 18.2 11.4"
                  stroke="#E5E7EB"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
                <circle
                  cx="12.4"
                  cy="9.8"
                  r="0.9"
                  fill={allThreeUnlocked ? '#FDE047' : 'currentColor'}
                />
                <circle
                  cx="15.6"
                  cy="9.8"
                  r="0.9"
                  fill={allThreeUnlocked ? '#FDE047' : 'currentColor'}
                />
                <circle
                  cx="14"
                  cy="21.6"
                  r="3.2"
                  fill={allThreeUnlocked ? '#FBBF24' : '#D97706'}
                  fillOpacity="0.85"
                  stroke="#FEF3C7"
                  strokeWidth="0.9"
                />
              </svg>
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="sanctum-seer-heading"
                  className="font-display text-base font-semibold tracking-tight text-amber-100 sm:text-lg"
                >
                  {lang === 'en'
                    ? 'The Old Man Oracle of the Kintsugi Seer Booth'
                    : 'El Anciano Oráculo de la Cabina Kintsugi'}
                </h2>
                {fortuneState.goldenAcornSeal && (
                  <GoldenAcornSeerSealBadge lang={lang} compact />
                )}
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">
                <span>{statusSummary}</span>
                {fortuneState.lastFortune && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono text-amber-200/85 tabular-nums">
                      {lang === 'en'
                        ? `Last Slip #${String(fortuneState.lastFortune.slipNumber).padStart(2, '0')}`
                        : `Último Boleto #${String(fortuneState.lastFortune.slipNumber).padStart(2, '0')}`}
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleExpanded}
            aria-expanded={isExpanded}
            aria-controls="sanctum-seer-cabinet-body"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded border border-amber-400/50 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-100 whitespace-nowrap transition-colors hover:border-amber-300 hover:bg-amber-400 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-amber-300 cursor-pointer"
          >
            <span>
              {isExpanded
                ? lang === 'en'
                  ? 'Fold Seer Booth'
                  : 'Plegar Cabina'
                : lang === 'en'
                  ? 'Consult the Oracle'
                  : 'Consultar al Oráculo'}
            </span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Collapsible Art-Deco Walnut, Brass & Curved-Beveled-Glass Oracle Cabinet */}
        {isExpanded && (
          <div
            id="sanctum-seer-cabinet-body"
            className="border-t border-amber-500/25 px-4 py-5 sm:px-5"
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              {/* LEFT: Curved Beveled-Glass Old Man Oracle Booth + Brass Acorn Coin Slot */}
              <div className="flex flex-col justify-between rounded-xl border border-amber-500/45 bg-gradient-to-b from-[#302217] via-[#1f1610] to-[#130d09] p-3 shadow-[inset_0_1px_0_rgba(254,232,164,0.22),0_10px_24px_rgba(0,0,0,0.65)] lg:col-span-5">
                {/* Engraved Art-Deco Marquee Plate */}
                <div className="mb-2 flex items-center justify-between border-b border-amber-400/25 pb-1.5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-amber-200/95 uppercase">
                    {lang === 'en' ? 'OLD MAN ORACLE · KINTSUGI BOOTH' : 'ANCIANO ORÁCULO · CABINA KINTSUGI'}
                  </span>
                  <span className="font-mono text-[10px] text-amber-300/80 tabular-nums">
                    {allThreeUnlocked
                      ? '24K IRIS'
                      : `${(seals.heart ? 1 : 0) + (seals.hand ? 1 : 0) + (seals.brain ? 1 : 0)}/3 KEYS`}
                  </span>
                </div>

                {/* Recessed Curved Beveled Parlor Glass Viewport */}
                <div className="relative overflow-hidden rounded-lg border-2 border-[#090705] bg-[#09080b] shadow-[inset_0_0_22px_rgba(0,0,0,0.95),0_1px_0_rgba(229,184,92,0.3)]">
                  <canvas
                    ref={canvasRef}
                    width={LOGICAL_W}
                    height={LOGICAL_H}
                    aria-label={
                      lang === 'en'
                        ? 'Curved beveled parlor glass portrait of the Old Man Oracle illuminated by a warm amber Kintsugi crystal sphere'
                        : 'Retrato tras cristal biselado del Anciano Oráculo iluminado por una esfera de cristal ámbar Kintsugi'
                    }
                    className="block h-[232px] w-full object-contain sm:h-[246px]"
                  />
                  {calmLights && (
                    <span className="pointer-events-none absolute bottom-1.5 left-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[9px] text-amber-200/90">
                      {lang === 'en' ? 'Calm Lights · Still Portrait' : 'Luz Serena · Estático'}
                    </span>
                  )}
                </div>

                {/* Clickable Brass Coin Slot Apron */}
                <div className="mt-3 flex flex-col items-center gap-2 rounded-lg border border-amber-500/30 bg-gradient-to-b from-[#1a130c] to-[#100b07] px-3 py-3">
                  <button
                    id="sanctum-seer-drop-btn"
                    type="button"
                    onClick={handleDropAcornToken}
                    disabled={isDispensing}
                    className="group relative inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-amber-200/75 bg-gradient-to-b from-[#f3d479] via-[#c79532] to-[#8a6018] px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-[#1a1004] uppercase shadow-[0_4px_14px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,251,235,0.75)] transition-transform duration-150 hover:brightness-105 active:translate-y-[1px] disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-amber-200 cursor-pointer"
                  >
                    {/* Recessed Vertical Brass Coin Slit */}
                    <span
                      aria-hidden="true"
                      className="inline-flex h-5 w-2.5 items-center justify-center rounded-sm border border-amber-950/80 bg-[#1a1106] shadow-[inset_0_1px_3px_rgba(0,0,0,0.95)]"
                    >
                      <span className="h-3.5 w-[2px] rounded-full bg-amber-300/35 transition-colors group-hover:bg-amber-200/70" />
                    </span>
                    <span className="whitespace-nowrap">
                      {isDispensing
                        ? lang === 'en'
                          ? 'Oracle Speaking…'
                          : 'El Oráculo Habla…'
                        : lang === 'en'
                          ? 'DROP ACORN TOKEN'
                          : 'INSERTAR BELLOTA'}
                    </span>
                  </button>
                  <p className="text-center font-mono text-[10px] text-zinc-400">
                    {lang === 'en'
                      ? 'Reads live Sanctum shards & keys · Eyes follow cursor'
                      : 'Lee fragmentos y llaves en vivo · Su mirada sigue el cursor'}
                  </p>
                </div>
              </div>

              {/* RIGHT: "Last Dispensed Fortune" Pocket & Live Wax-Stamped Slip / 24k Golden Card */}
              <div className="flex flex-col justify-between rounded-xl border border-amber-500/25 bg-[#0c0d12]/90 p-4 sm:p-5 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-amber-300/90 uppercase">
                      {lang === 'en' ? 'Last Dispensed Fortune Pocket' : 'Bolsillo del Último Boleto'}
                    </p>
                    <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                      {lang === 'en'
                        ? `Tokens Dropped: ${fortuneState.dropsCount}`
                        : `Bellotas Insertadas: ${fortuneState.dropsCount}`}
                    </span>
                  </div>

                  {activeSlip && fortuneState.lastFortune ? (
                    <article
                      aria-live="polite"
                      className={`mt-4 rounded-lg border p-4 sm:p-5 ${
                        activeSlip.isGolden
                          ? 'border-amber-300/85 bg-gradient-to-br from-[#3a2a0b] via-[#241a08] to-[#151007] text-amber-50 shadow-[0_0_28px_rgba(245,196,81,0.22),inset_0_1px_0_rgba(255,247,204,0.4)]'
                          : 'border-amber-900/50 bg-[#f6ecd6] text-[#24190f] shadow-[0_8px_22px_rgba(0,0,0,0.45),inset_0_0_0_2px_rgba(146,96,30,0.22)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p
                            className={`font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${
                              activeSlip.isGolden ? 'text-amber-300' : 'text-amber-900/80'
                            }`}
                          >
                            {activeSlip.realmLabel}
                          </p>
                          <h3
                            className={`mt-1.5 font-display text-base font-bold leading-snug sm:text-lg ${
                              activeSlip.isGolden ? 'text-amber-100' : 'text-[#1c130a]'
                            }`}
                          >
                            {activeSlip.headline}
                          </h3>
                        </div>

                        {/* Wax-Stamped Acorn Seal */}
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-2 font-mono text-[9px] font-bold tracking-wider shadow-inner ${
                            activeSlip.isGolden
                              ? 'border-amber-200 bg-gradient-to-b from-amber-300 to-amber-600 text-zinc-950'
                              : 'border-rose-950/60 bg-gradient-to-b from-[#b91c1c] to-[#7f1d1d] text-amber-100'
                          }`}
                        >
                          <span>{activeSlip.waxStamp}</span>
                          <span className="text-[7px] opacity-85">
                            #{String(fortuneState.lastFortune.slipNumber).padStart(2, '0')}
                          </span>
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                          activeSlip.isGolden ? 'text-amber-100/90' : 'text-[#3a2a19]'
                        }`}
                      >
                        {activeSlip.prophecy}
                      </p>

                      {fortuneState.lastFortune.missingCodes.length > 0 && (
                        <div
                          className={`mt-3.5 border-t pt-2.5 text-xs ${
                            activeSlip.isGolden
                              ? 'border-amber-400/30 text-amber-200'
                              : 'border-amber-900/20 text-[#5c3d1e]'
                          }`}
                        >
                          <span className="font-mono text-[11px] font-semibold">
                            {lang === 'en' ? 'Missing Shards: ' : 'Fragmentos Faltantes: '}
                          </span>
                          <span className="font-mono text-[11px] font-bold tracking-wider">
                            {fortuneState.lastFortune.missingCodes.join(' · ')}
                          </span>
                        </div>
                      )}

                      {activeSlip.portalUrl && activeSlip.portalLabel && (
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                          <a
                            href={activeSlip.portalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded bg-[#24160a] px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-[#3a2310] hover:text-amber-100 focus-visible:outline-2 focus-visible:outline-amber-600"
                          >
                            <span>{activeSlip.portalLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <span className="font-mono text-[10px] text-[#6d4f2c]">
                            {lang === 'en' ? 'Opens realm in new tab' : 'Abre el reino en pestaña nueva'}
                          </span>
                        </div>
                      )}

                      {activeSlip.isGolden && (
                        <div className="mt-4 border-t border-amber-400/30 pt-3">
                          <GoldenAcornSeerSealBadge lang={lang} />
                        </div>
                      )}
                    </article>
                  ) : (
                    <div className="mt-4 rounded-lg border border-dashed border-amber-500/30 bg-[#11131a]/80 p-5 text-center">
                      <p className="font-display text-sm font-semibold text-amber-100">
                        {lang === 'en'
                          ? 'The Fortune Tray Awaits Your First Acorn Token'
                          : 'La Bandeja Espera Tu Primera Bellota'}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {lang === 'en'
                          ? 'Drop an Acorn Token into the brass slot on the left. The Old Man Oracle reads your live Sanctum shard ledger inside the amber-and-Kintsugi crystal sphere and speaks a wax-stamped clue for whichever realm still holds your missing shards—or bestows the 24k Golden Fortune Card once all three Master Keys are unlocked.'
                          : 'Inserta una bellota en la ranura de latón. El Anciano Oráculo lee tu registro vivo del Santuario en la esfera ámbar Kintsugi y entrega una pista sellada para el reino donde faltan fragmentos, o la Tarjeta Dorada 24k cuando las tres Llaves Maestras estén abiertas.'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Live Quest Compass Footer Line (Unboxed clean metadata) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-zinc-400">
                  <span className="font-mono">
                    {lang === 'en' ? 'Live Ledger Link' : 'Vínculo al Registro'} ·{' '}
                    <span className="text-amber-200/90">
                      {allThreeUnlocked
                        ? lang === 'en'
                          ? 'Heart + Hand + Brain Master Keys Verified'
                          : 'Llaves Corazón + Mano + Cerebro Verificadas'
                        : lang === 'en'
                          ? `${missingRealms.length} of 3 Realms Still Holding Shards`
                          : `${missingRealms.length} de 3 Reinos Con Fragmentos Pendientes`}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {lang === 'en' ? 'Saved in Sanctum Pocket' : 'Guardado en el Santuario'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
