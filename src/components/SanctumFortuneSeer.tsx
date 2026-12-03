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

const LOGICAL_W = 310;
const LOGICAL_H = 214;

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
              'The Tin Owl turns north toward Room C105’s Beach Ball Hoop and the Layer 1 chamber beneath it. Beyond that threshold waits Layer 2’s “Pull-String Cow-Says-Moo Wheel”—tug the cord true to claim your missing Brain Blaster shards.',
            portalLabel: 'Enter brainsblaster.com',
            portalUrl: 'https://brainsblaster.com',
            waxStamp: 'C105',
            isGolden: false,
          }
        : {
            realmLabel: "Mr. Green's Brain Blaster · Estación C105",
            headline: 'Busca el Aro de Pelota y la Rueda del Granero',
            prophecy:
              'El Búho de Hojalata gira hacia el Aro de Pelota de Playa del Salón C105 y la cámara de la Capa 1. Más allá espera la “Rueda de Cuerda La-Vaca-Dice-Muu” de la Capa 2: tira con firmeza para recuperar los fragmentos faltantes de Brain Blaster.',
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
              'The Gilded Weathervane points dusk-west to the Starlight Drive-In and its hidden Layer 1 chamber. Cross into Layer 2’s “Midnight Pasture Lantern Herd” and guide the glowing trail to unearth your missing Evo Crush shards.',
            portalLabel: 'Enter evocrush.com',
            portalUrl: 'https://evocrush.com',
            waxStamp: 'STAR',
            isGolden: false,
          }
        : {
            realmLabel: "Mr. Green's Evo Crush · Campo Estelar",
            headline: 'Sigue el Haz del Autocine al Rebaño de Faroles',
            prophecy:
              'La Veleta Dorada señala hacia el Autocine Starlight y su cámara secreta de la Capa 1. Cruza hacia el “Rebaño de Faroles del Pastizal de Medianoche” en la Capa 2 para desenterrar tus fragmentos faltantes de Evo Crush.',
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
              'Steam rises from the Sub-Arch Boiler Room, guarding the Layer 1 portal in iron shadow. Step through to Layer 2’s “Brass Weathervane Barnyard Choir” and strike the true chord to claim your missing Living Arch shards.',
            portalLabel: 'Enter living-arch.com',
            portalUrl: 'https://living-arch.com',
            waxStamp: 'ARCH',
            isGolden: false,
          }
        : {
            realmLabel: 'El Arco Viviente · Fundición Sub-Arco',
            headline: 'Escucha Bajo la Caldera al Coro de Latón',
            prophecy:
              'El vapor sube desde la Sala de Calderas Sub-Arco, custodiando el portal de la Capa 1. Cruza al “Coro de Corral de la Veleta de Latón” en la Capa 2 y haz sonar el acorde justo para obtener tus fragmentos faltantes de The Living Arch.',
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
              'The Tin Owl bows toward the three arched keyholes directly above. Open the remaining 3-Shard Forge drawer and fuse your collected shards into a verified Master Engine Key, then drop one more Acorn Token for the 24k Golden Card.',
            waxStamp: 'FORGE',
            isGolden: false,
          }
        : {
            realmLabel: 'Fragua de los Tres Motores · Lista para Fundir',
            headline: 'Todos los Fragmentos Están Listos — Golpea el Yunque',
            prophecy:
              'El Búho de Hojalata se inclina hacia las tres cerraduras arqueadas justo arriba. Abre la fragua restante y funde tus fragmentos en una Llave Maestra verificada; luego inserta otra bellota para recibir la Tarjeta Dorada 24k.',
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
              'All three World Engine Master Keys resonate in unison. The Tin Barn Owl’s eyes burn with 24k Kintsugi gold, and your permanent Golden Acorn Seer Seal has been stamped onto the Sanctum prestige header.',
            waxStamp: '24K',
            isGolden: true,
          }
        : {
            realmLabel: 'Tarjeta Dorada Kintsugi 24K · Sello de Cosecha Otorgado',
            headline:
              'MAESTRO DE LOS TRES MOTORES Y DEL GRANERO DE COSECHA — Toda cerradura cede ante una mano inquebrantable',
            prophecy:
              'Las tres Llaves Maestras de los Motores del Mundo resuenan al unísono. Los ojos del Búho de Hojalata brillan en oro Kintsugi de 24k y tu Sello Dorado de Bellota del Vidente quedó estampado en el encabezado de prestigio del Santuario.',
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
 * Retina procedural canvas renderer for the Art-Deco Curved-Glass Cabinet:
 * Mechanical Tin Barn Owl + Gilded Rooster Weathervane Seer over warm amber parlor bulbs (<0.7 Hz).
 */
function drawSeerCabinetScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  allThreeUnlocked: boolean,
  isDispensing: boolean,
  calmLights: boolean
): void {
  // 1. Deep mahogany & parlor velvet backdrop inside curved glass booth
  const bg = ctx.createRadialGradient(w * 0.45, h * 0.42, 12, w * 0.5, h * 0.5, w * 0.72);
  if (allThreeUnlocked) {
    bg.addColorStop(0, '#362612');
    bg.addColorStop(0.55, '#1d140c');
    bg.addColorStop(1, '#0c0907');
  } else {
    bg.addColorStop(0, '#2a1c14');
    bg.addColorStop(0.58, '#17100c');
    bg.addColorStop(1, '#0b0807');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle Art-Deco brass sunburst filigree behind the booth glass
  ctx.save();
  ctx.translate(w * 0.43, h * 0.54);
  ctx.strokeStyle = allThreeUnlocked
    ? 'rgba(251, 211, 108, 0.20)'
    : 'rgba(217, 170, 82, 0.13)';
  ctx.lineWidth = 0.85;
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * 24, Math.sin(angle) * 24);
    ctx.lineTo(Math.cos(angle) * 124, Math.sin(angle) * 124);
    ctx.stroke();
  }
  [44, 72, 102].forEach((r) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  // Inner cathedral-arch brass molding frame
  ctx.save();
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.45)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(14, h - 14);
  ctx.lineTo(14, 76);
  ctx.bezierCurveTo(14, 24, 62, 12, w * 0.5, 12);
  ctx.bezierCurveTo(w - 62, 12, w - 14, 24, w - 14, 76);
  ctx.lineTo(w - 14, h - 14);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // 2. Warm amber parlor bulbs along the inner arch (<0.7 Hz smooth sinusoidal glow, zero strobes)
  const bulbCount = 9;
  for (let i = 0; i < bulbCount; i += 1) {
    const u = i / (bulbCount - 1); // 0..1 across top arch
    const angle = Math.PI + u * Math.PI;
    const bx = w * 0.5 + Math.cos(angle) * (w * 0.425);
    const by = 68 + Math.sin(angle) * 51;
    // Frequency: 2.6 rad/s / (2*PI) = 0.41 Hz (strictly < 0.7 Hz, smooth wave)
    const wave = calmLights ? 0.78 : 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(t * 2.6 + i * 0.72));
    const glowR = allThreeUnlocked ? 16 : 13;

    const halo = ctx.createRadialGradient(bx, by, 1, bx, by, glowR);
    halo.addColorStop(
      0,
      allThreeUnlocked
        ? `rgba(255, 236, 153, ${0.72 * wave})`
        : `rgba(255, 206, 112, ${0.58 * wave})`
    );
    halo.addColorStop(0.5, `rgba(230, 148, 42, ${0.2 * wave})`);
    halo.addColorStop(1, 'rgba(230, 148, 42, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(bx, by, glowR, 0, Math.PI * 2);
    ctx.fill();

    // Brass bulb collar
    ctx.fillStyle = '#8b6523';
    ctx.beginPath();
    ctx.arc(bx, by, 4.1, 0, Math.PI * 2);
    ctx.fill();

    // Warm filament glass globe
    ctx.fillStyle = allThreeUnlocked ? '#fff6cc' : '#ffe4a3';
    ctx.beginPath();
    ctx.arc(bx, by, 2.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Walnut & brass shelf stage floor inside the booth
  const shelfY = h - 32;
  const shelfGrad = ctx.createLinearGradient(0, shelfY, 0, h);
  shelfGrad.addColorStop(0, '#3a2819');
  shelfGrad.addColorStop(0.35, '#24180f');
  shelfGrad.addColorStop(1, '#120c08');
  ctx.fillStyle = shelfGrad;
  ctx.fillRect(14, shelfY, w - 28, h - shelfY - 14);
  ctx.strokeStyle = 'rgba(229, 184, 92, 0.48)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(14, shelfY);
  ctx.lineTo(w - 14, shelfY);
  ctx.stroke();

  // Meshing brass clockwork gears behind the perch
  const gearSpeed = calmLights ? 0 : isDispensing ? 2.4 : 0.42;
  const drawGear = (gx: number, gy: number, r: number, teeth: number, dir: number) => {
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(t * gearSpeed * dir);
    ctx.fillStyle = '#9c7328';
    ctx.strokeStyle = '#e8c775';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i += 1) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const rr = i % 2 === 0 ? r + 2.8 : r - 1.2;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1b130c';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawGear(86, shelfY - 12, 13, 10, 1);
  drawGear(110, shelfY - 4, 9, 8, -1.25);
  drawGear(184, shelfY - 8, 10, 9, 0.9);

  // 4. GILDED ROOSTER WEATHERVANE SEER (right side of booth, slow wind pivot < 0.35 Hz)
  const vaneX = 236;
  const vaneBaseY = shelfY;
  const windPivot = calmLights ? 0.05 : Math.sin(t * 1.85) * 0.12 + (isDispensing ? 0.14 : 0);

  ctx.save();
  // Turned brass spire & pedestal
  ctx.strokeStyle = '#e5bc61';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(vaneX, vaneBaseY);
  ctx.lineTo(vaneX, 82);
  ctx.stroke();

  // Pedestal foot
  ctx.fillStyle = '#b48731';
  ctx.strokeStyle = '#f3d789';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(vaneX - 16, vaneBaseY);
  ctx.quadraticCurveTo(vaneX, vaneBaseY - 11, vaneX + 16, vaneBaseY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cardinal compass crossbars (N / E / S / W)
  ctx.strokeStyle = '#d4a648';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(vaneX - 24, 126);
  ctx.lineTo(vaneX + 24, 126);
  ctx.moveTo(vaneX - 13, 121);
  ctx.lineTo(vaneX + 13, 131);
  ctx.stroke();
  ctx.fillStyle = '#f5d88a';
  ctx.font = '700 7px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('W', vaneX - 30, 128);
  ctx.fillText('E', vaneX + 30, 128);

  // Brass finial orb
  const orbGrad = ctx.createRadialGradient(vaneX - 1.5, 108, 1, vaneX, 110, 6);
  orbGrad.addColorStop(0, '#fff5cc');
  orbGrad.addColorStop(0.55, '#d9a43d');
  orbGrad.addColorStop(1, '#6f4e14');
  ctx.fillStyle = orbGrad;
  ctx.beginPath();
  ctx.arc(vaneX, 110, 5.2, 0, Math.PI * 2);
  ctx.fill();

  // Pivoting Gilded Rooster silhouette & arrow
  ctx.translate(vaneX, 92);
  ctx.scale(Math.cos(windPivot * 1.1), 1);
  ctx.rotate(windPivot * 0.42);

  // Weathervane arrow bar
  ctx.strokeStyle = '#f2d079';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-34, 6);
  ctx.lineTo(32, 6);
  ctx.stroke();
  // Arrowhead (pointing left toward owl)
  ctx.fillStyle = '#f6dc93';
  ctx.beginPath();
  ctx.moveTo(-39, 6);
  ctx.lineTo(-29, 1.5);
  ctx.lineTo(-31, 6);
  ctx.lineTo(-29, 10.5);
  ctx.closePath();
  ctx.fill();

  // Gilded Rooster body (Bezier vector)
  const roosterGold = ctx.createLinearGradient(-18, -28, 22, 10);
  roosterGold.addColorStop(0, '#fff2bc');
  roosterGold.addColorStop(0.45, '#e2b249');
  roosterGold.addColorStop(1, '#8c6119');
  ctx.fillStyle = roosterGold;
  ctx.strokeStyle = '#573a0c';
  ctx.lineWidth = 1.1;

  ctx.beginPath();
  ctx.moveTo(-16, -2);
  ctx.bezierCurveTo(-18, -14, -12, -23, -15, -28); // neck up
  ctx.bezierCurveTo(-12, -31, -6, -28, -6, -21); // chest down
  ctx.bezierCurveTo(2, -16, 12, -16, 18, -24); // back into tail
  ctx.bezierCurveTo(24, -31, 30, -25, 25, -16); // upper plume
  ctx.bezierCurveTo(32, -20, 34, -10, 24, -6); // mid plume
  ctx.bezierCurveTo(28, -4, 24, 3, 14, 2); // lower plume
  ctx.bezierCurveTo(4, 6, -12, 6, -16, -2); // belly
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crimson lacquered comb & wattle
  ctx.fillStyle = '#c81e3a';
  ctx.beginPath();
  ctx.moveTo(-15, -28);
  ctx.bezierCurveTo(-17, -34, -12, -35, -11, -30);
  ctx.bezierCurveTo(-9, -35, -5, -33, -7, -27);
  ctx.closePath();
  ctx.fill();

  // Beak & bright brass eye
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.moveTo(-15, -25);
  ctx.lineTo(-21, -23);
  ctx.lineTo(-15, -21.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = allThreeUnlocked ? '#fffbeb' : '#2a1808';
  ctx.beginPath();
  ctx.arc(-12.2, -25.2, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 5. MECHANICAL TIN BARN OWL SEER (center-left hero automaton)
  const owlX = 122;
  const owlY = shelfY - 12;
  const breathe = calmLights ? 0 : Math.sin(t * 2.1) * 1.4;
  const headTilt = calmLights
    ? 0
    : isDispensing
      ? Math.sin(t * 7.5) * 0.14
      : Math.sin(t * 1.4) * 0.06;

  ctx.save();
  ctx.translate(owlX, owlY);

  // Brass perch & twin articulated talons
  ctx.fillStyle = '#b48731';
  ctx.strokeStyle = '#f3d789';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(-34, 4, 68, 7, 3.5);
  ctx.fill();
  ctx.stroke();

  // Tin Barn Owl torso (riveted antique pewter-tin plates with Kintsugi seams)
  ctx.save();
  ctx.translate(0, breathe);

  const tinBody = ctx.createLinearGradient(-32, -74, 34, 4);
  tinBody.addColorStop(0, '#c6c9cf');
  tinBody.addColorStop(0.42, '#8b909a');
  tinBody.addColorStop(0.8, '#5b606b');
  tinBody.addColorStop(1, '#3b3f47');

  ctx.fillStyle = tinBody;
  ctx.strokeStyle = '#1d2026';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-26, -64);
  ctx.bezierCurveTo(-36, -34, -32, -8, -16, 4);
  ctx.lineTo(16, 4);
  ctx.bezierCurveTo(32, -8, 36, -34, 26, -64);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Articulated brass-edged side wings
  const wingLift = calmLights ? 0 : isDispensing ? 0.12 : Math.sin(t * 2.1) * 0.035;
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate(side * 25, -52);
    ctx.rotate(side * wingLift);
    const wingGrad = ctx.createLinearGradient(0, 0, side * 14, 46);
    wingGrad.addColorStop(0, '#787d88');
    wingGrad.addColorStop(0.6, '#4d525c');
    wingGrad.addColorStop(1, '#2b2e35');
    ctx.fillStyle = wingGrad;
    ctx.strokeStyle = '#d4a84b';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(side * 15, 10, side * 16, 36, side * 4, 52);
    ctx.bezierCurveTo(side * -4, 42, side * -6, 18, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // Riveted breastplate panel + luminous Kintsugi gold mending seam
  ctx.fillStyle = 'rgba(226, 232, 240, 0.16)';
  ctx.strokeStyle = 'rgba(218, 178, 86, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-16, -48);
  ctx.quadraticCurveTo(0, -54, 16, -48);
  ctx.quadraticCurveTo(18, -18, 0, -4);
  ctx.quadraticCurveTo(-18, -18, -16, -48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Corner brass rivets on chest
  ctx.fillStyle = '#e7c36a';
  [
    [-11, -43],
    [11, -43],
    [-10, -22],
    [10, -22],
  ].forEach(([rx, ry]) => {
    ctx.beginPath();
    ctx.arc(rx, ry, 1.35, 0, Math.PI * 2);
    ctx.fill();
  });

  // 24k Kintsugi golden seam mending the Tin Owl's chest
  ctx.strokeStyle = allThreeUnlocked ? '#fef08a' : '#e5b85c';
  ctx.lineWidth = allThreeUnlocked ? 1.8 : 1.25;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-3, -46);
  ctx.lineTo(3, -34);
  ctx.lineTo(-4, -24);
  ctx.lineTo(2, -13);
  ctx.lineTo(-1, -5);
  ctx.stroke();

  // Brass chest keyhole medallion
  ctx.fillStyle = '#241a0d';
  ctx.strokeStyle = '#f2cf74';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, -29, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = allThreeUnlocked ? '#fde047' : '#d99b2e';
  ctx.beginPath();
  ctx.arc(0, -30, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-0.8, -29.5, 1.6, 3.2);

  // Brass claws gripping the perch
  ctx.strokeStyle = '#e6bd60';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  [-12, 12].forEach((cx) => {
    [-3.5, 0, 3.5].forEach((dx) => {
      ctx.beginPath();
      ctx.moveTo(cx + dx, 1);
      ctx.lineTo(cx + dx, 7.5);
      ctx.stroke();
    });
  });

  // Articulated Barn Owl Head (rotates softly)
  ctx.save();
  ctx.translate(0, -68);
  ctx.rotate(headTilt);

  // Outer domed tin cranium
  const headGrad = ctx.createRadialGradient(-6, -12, 4, 0, -4, 30);
  headGrad.addColorStop(0, '#d5d9e0');
  headGrad.addColorStop(0.55, '#8c929e');
  headGrad.addColorStop(1, '#4b505b');
  ctx.fillStyle = headGrad;
  ctx.strokeStyle = '#1b1d23';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -6, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Brass Art-Deco crown crest atop owl head
  ctx.fillStyle = '#d9a43d';
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(-10, -28);
  ctx.lineTo(-4, -36);
  ctx.lineTo(0, -30);
  ctx.lineTo(4, -36);
  ctx.lineTo(10, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Iconic heart-shaped Barn Owl facial disc (ivory enamel & brass rim)
  ctx.fillStyle = '#efe7d6';
  ctx.strokeStyle = '#c89a3c';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.bezierCurveTo(-12, -25, -22, -12, -18, 2);
  ctx.bezierCurveTo(-14, 12, -5, 16, 0, 18);
  ctx.bezierCurveTo(5, 16, 14, 12, 18, 2);
  ctx.bezierCurveTo(22, -12, 12, -25, 0, -16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Optical Iris Eyes — 24k Kintsugi Gold illumination when ALL 3 Master Keys are unlocked!
  const eyePulse = calmLights ? 0.92 : 0.78 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2.4));
  [-8.5, 8.5].forEach((ex) => {
    if (allThreeUnlocked) {
      // Radiant 24k Kintsugi gold halo
      const goldHalo = ctx.createRadialGradient(ex, -4, 1, ex, -4, 15);
      goldHalo.addColorStop(0, `rgba(254, 240, 138, ${0.95 * eyePulse})`);
      goldHalo.addColorStop(0.45, `rgba(245, 184, 46, ${0.46 * eyePulse})`);
      goldHalo.addColorStop(1, 'rgba(245, 184, 46, 0)');
      ctx.fillStyle = goldHalo;
      ctx.beginPath();
      ctx.arc(ex, -4, 15, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brass lens bezel
    ctx.fillStyle = '#6f511c';
    ctx.strokeStyle = allThreeUnlocked ? '#fef08a' : '#d4a342';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(ex, -4, 5.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Glowing iris lens
    const irisGrad = ctx.createRadialGradient(ex - 1, -5, 0.5, ex, -4, 4.4);
    if (allThreeUnlocked) {
      irisGrad.addColorStop(0, '#fffef0');
      irisGrad.addColorStop(0.45, '#fde047');
      irisGrad.addColorStop(1, '#d97706');
    } else if (isDispensing) {
      irisGrad.addColorStop(0, '#fef3c7');
      irisGrad.addColorStop(0.5, '#f59e0b');
      irisGrad.addColorStop(1, '#78350f');
    } else {
      irisGrad.addColorStop(0, '#fde68a');
      irisGrad.addColorStop(0.5, '#b45309');
      irisGrad.addColorStop(1, '#261409');
    }
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(ex, -4, 4.1, 0, Math.PI * 2);
    ctx.fill();

    // Dark optical pupil + specular glint
    ctx.fillStyle = allThreeUnlocked ? '#78350f' : '#0f0c0a';
    ctx.beginPath();
    ctx.arc(ex, -4, allThreeUnlocked ? 1.55 : 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(ex - 1.3, -5.4, 0.95, 0, Math.PI * 2);
    ctx.fill();
  });

  // Sculpted brass beak
  ctx.fillStyle = '#d4a342';
  ctx.strokeStyle = '#5c3f0f';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -1.5);
  ctx.lineTo(-3.4, 4.5);
  ctx.lineTo(0, 9.5);
  ctx.lineTo(3.4, 4.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore(); // end head
  ctx.restore(); // end breathe
  ctx.restore(); // end owl

  // 6. Curved Glass Specular Crescent & Soft Cinema Vignette
  ctx.save();
  const glare = ctx.createLinearGradient(0, 0, w * 0.56, h * 0.56);
  glare.addColorStop(0, 'rgba(255, 248, 228, 0.14)');
  glare.addColorStop(0.35, 'rgba(255, 248, 228, 0.03)');
  glare.addColorStop(1, 'rgba(255, 248, 228, 0)');
  ctx.fillStyle = glare;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.62, 0);
  ctx.quadraticCurveTo(w * 0.22, h * 0.26, 0, h * 0.66);
  ctx.closePath();
  ctx.fill();

  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(0.78, 'rgba(6,4,3,0.28)');
  vig.addColorStop(1, 'rgba(3,2,2,0.72)');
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

  // Retina devicePixelRatio animation loop (WCAG 2.3.1 safe, <0.7 Hz glow, honors calmLights)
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

    const renderFrame = (tSec: number) => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      drawSeerCabinetScene(
        ctx,
        LOGICAL_W,
        LOGICAL_H,
        tSec,
        allThreeUnlocked,
        isDispensing,
        isStatic
      );
      ctx.restore();
    };

    if (isStatic) {
      renderFrame(1.2);
      return;
    }

    let rafId = 0;
    const startMs = performance.now();
    let lastDrawMs = 0;

    const tick = (nowMs: number) => {
      if (nowMs - lastDrawMs >= 32) {
        lastDrawMs = nowMs;
        renderFrame((nowMs - startMs) / 1000);
      }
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
    if (dispenseTimerRef.current !== null) {
      window.clearTimeout(dispenseTimerRef.current);
    }
    dispenseTimerRef.current = window.setTimeout(() => {
      dispenseTimerRef.current = null;
      finalizeDispense();
    }, 520);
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
            {/* Miniature Tin Owl & Acorn Crest Emblem */}
            <span
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${
                allThreeUnlocked
                  ? 'border-amber-300/75 bg-amber-500/20 text-amber-200'
                  : 'border-amber-500/40 bg-[#140f0a] text-amber-300'
              }`}
              aria-hidden="true"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 11.5C5 7.4 8.1 4.5 12 4.5C15.9 4.5 19 7.4 19 11.5C19 15.8 16 19.5 12 20.5C8 19.5 5 15.8 5 11.5Z"
                  fill="rgba(217,155,46,0.16)"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle
                  cx="9.2"
                  cy="10.8"
                  r="2.1"
                  fill={allThreeUnlocked ? '#FDE047' : 'currentColor'}
                />
                <circle
                  cx="14.8"
                  cy="10.8"
                  r="2.1"
                  fill={allThreeUnlocked ? '#FDE047' : 'currentColor'}
                />
                <path d="M12 12.2L10.7 14.3L12 15.6L13.3 14.3L12 12.2Z" fill="#F59E0B" />
                <path
                  d="M8 4.8L10 2.6L12 4.3L14 2.6L16 4.8"
                  stroke="#FDE68A"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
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
                    ? 'The Kintsugi Barn-Midway Seer'
                    : 'El Vidente Kintsugi del Granero-Feria'}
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
                  ? 'Fold Seer Cabinet'
                  : 'Plegar Cabina'
                : lang === 'en'
                  ? 'Consult the Seer'
                  : 'Consultar al Vidente'}
            </span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Collapsible Art-Deco Walnut, Brass & Curved-Glass Automaton Cabinet */}
        {isExpanded && (
          <div
            id="sanctum-seer-cabinet-body"
            className="border-t border-amber-500/25 px-4 py-5 sm:px-5"
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
              {/* LEFT: Art-Deco Walnut, Brass & Curved-Glass Automaton Booth + Brass Acorn Coin Slot */}
              <div className="flex flex-col justify-between rounded-xl border border-amber-500/45 bg-gradient-to-b from-[#302217] via-[#1f1610] to-[#130d09] p-3 shadow-[inset_0_1px_0_rgba(254,232,164,0.22),0_10px_24px_rgba(0,0,0,0.65)] lg:col-span-5">
                {/* Engraved Art-Deco Marquee Plate */}
                <div className="mb-2 flex items-center justify-between border-b border-amber-400/25 pb-1.5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-amber-200/95 uppercase">
                    {lang === 'en' ? 'KINTSUGI BARN-MIDWAY SEER' : 'VIDENTE DEL GRANERO-FERIA'}
                  </span>
                  <span className="font-mono text-[10px] text-amber-300/80 tabular-nums">
                    {allThreeUnlocked
                      ? '24K GOLD'
                      : `${(seals.heart ? 1 : 0) + (seals.hand ? 1 : 0) + (seals.brain ? 1 : 0)}/3 KEYS`}
                  </span>
                </div>

                {/* Recessed Curved-Glass Viewport */}
                <div className="relative overflow-hidden rounded-lg border-2 border-[#090705] bg-[#0c0907] shadow-[inset_0_0_18px_rgba(0,0,0,0.95),0_1px_0_rgba(229,184,92,0.28)]">
                  <canvas
                    ref={canvasRef}
                    width={LOGICAL_W}
                    height={LOGICAL_H}
                    aria-label={
                      lang === 'en'
                        ? 'Curved-glass Art-Deco fortune cabinet featuring a mechanical Tin Barn Owl and Gilded Rooster Weathervane Seer'
                        : 'Cabina Art-Decó de cristal curvo con un Búho de Hojalata mecánico y una Veleta de Gallo Dorado'
                    }
                    className="block h-[204px] w-full object-contain sm:h-[214px]"
                  />
                  {calmLights && (
                    <span className="pointer-events-none absolute bottom-1.5 left-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[9px] text-amber-200/90">
                      {lang === 'en' ? 'Calm Lights · Still Frame' : 'Luz Serena · Estático'}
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
                          ? 'Clockwork Turning…'
                          : 'Girando Engranajes…'
                        : lang === 'en'
                          ? 'DROP ACORN TOKEN'
                          : 'INSERTAR BELLOTA'}
                    </span>
                  </button>
                  <p className="text-center font-mono text-[10px] text-zinc-400">
                    {lang === 'en'
                      ? 'Reads live Sanctum shards & keys · Unlimited tokens'
                      : 'Lee fragmentos y llaves en vivo · Fichas ilimitadas'}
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
                          ? 'Drop an Acorn Token into the brass slot on the left. The Tin Barn Owl & Gilded Weathervane read your live Sanctum shard ledger and dispense a wax-stamped clue for whichever realm still holds your missing shards—or bestow the 24k Golden Fortune Card once all three Master Keys are unlocked.'
                          : 'Inserta una bellota en la ranura de latón. El Búho de Hojalata y la Veleta Dorada leen tu registro vivo del Santuario y entregan una pista sellada para el reino donde faltan fragmentos, o la Tarjeta Dorada 24k cuando las tres Llaves Maestras estén abiertas.'}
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
