/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import heartSealUrl from '../assets/images/emblem_heart_seal_1796008866520.jpg';
import handSealUrl from '../assets/images/emblem_hand_seal_1796008867711.jpg';
import brainSealUrl from '../assets/images/emblem_brain_seal_1796008869790.jpg';
import certBackdropUrl from '../assets/images/certificate_parchment_bg_1796008869113.jpg';

export type SanctumCrestThemeId = 'heart' | 'hand' | 'brain';

export interface SanctumArtBundle {
  heartImg: HTMLImageElement | null;
  handImg: HTMLImageElement | null;
  brainImg: HTMLImageElement | null;
  backdropImg: HTMLImageElement | null;
  heartDataUrl: string | null;
  handDataUrl: string | null;
  brainDataUrl: string | null;
}

const EMPTY_BUNDLE: SanctumArtBundle = {
  heartImg: null,
  handImg: null,
  brainImg: null,
  backdropImg: null,
  heartDataUrl: null,
  handDataUrl: null,
  brainDataUrl: null,
};

let cachedBundle: SanctumArtBundle | null = null;
let inflightPromise: Promise<SanctumArtBundle> | null = null;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function rasterizeEmblemToDataUrl(
  img: HTMLImageElement | null,
  size = 640
): string | null {
  if (!img || typeof document === 'undefined') return null;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#07070A';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);
    return canvas.toDataURL('image/jpeg', 0.92);
  } catch {
    return null;
  }
}

/**
 * Loads and caches all four Sanctum fine-art assets (Heart, Hand, Brain medallions +
 * archival certificate parchment) plus self-contained data URIs for standalone SVG/PNG export.
 */
export function loadSanctumArtAssets(): Promise<SanctumArtBundle> {
  if (cachedBundle) return Promise.resolve(cachedBundle);
  if (inflightPromise) return inflightPromise;

  inflightPromise = Promise.all([
    loadImage(heartSealUrl),
    loadImage(handSealUrl),
    loadImage(brainSealUrl),
    loadImage(certBackdropUrl),
  ])
    .then(([heartImg, handImg, brainImg, backdropImg]) => {
      const bundle: SanctumArtBundle = {
        heartImg,
        handImg,
        brainImg,
        backdropImg,
        heartDataUrl: rasterizeEmblemToDataUrl(heartImg, 640),
        handDataUrl: rasterizeEmblemToDataUrl(handImg, 640),
        brainDataUrl: rasterizeEmblemToDataUrl(brainImg, 640),
      };
      cachedBundle = bundle;
      return bundle;
    })
    .catch(() => EMPTY_BUNDLE);

  return inflightPromise;
}

export function getCachedSanctumArtAssets(): SanctumArtBundle {
  return cachedBundle || EMPTY_BUNDLE;
}

interface CrestThemePalette {
  bgCenter: string;
  bgMid: string;
  bgEdge: string;
  accentLight: string;
  accentMid: string;
  accentDark: string;
  auraColor: string;
  goldLight: string;
  goldMid: string;
  goldDark: string;
  plaqueFill: string;
  subtitleFill: string;
  cropZoom: number;
}

const CREST_PALETTES: Record<SanctumCrestThemeId, CrestThemePalette> = {
  heart: {
    bgCenter: '#330B16',
    bgMid: '#14090D',
    bgEdge: '#07070A',
    accentLight: '#FDA4AF',
    accentMid: '#E11D48',
    accentDark: '#6B0B24',
    auraColor: 'rgba(225, 29, 72, 0.34)',
    goldLight: '#FEF3C7',
    goldMid: '#E5B85C',
    goldDark: '#8F621B',
    plaqueFill: '#12080C',
    subtitleFill: '#FCD34D',
    cropZoom: 1.06,
  },
  hand: {
    bgCenter: '#3A2107',
    bgMid: '#160F08',
    bgEdge: '#080706',
    accentLight: '#FDE68A',
    accentMid: '#D97706',
    accentDark: '#5C2D0C',
    auraColor: 'rgba(245, 158, 11, 0.34)',
    goldLight: '#FEF9C3',
    goldMid: '#F59E0B',
    goldDark: '#92400E',
    plaqueFill: '#130D07',
    subtitleFill: '#FBBF24',
    cropZoom: 1.08,
  },
  brain: {
    bgCenter: '#132754',
    bgMid: '#0A1224',
    bgEdge: '#06080E',
    accentLight: '#93C5FD',
    accentMid: '#2563EB',
    accentDark: '#172554',
    auraColor: 'rgba(56, 189, 248, 0.32)',
    goldLight: '#FEF3C7',
    goldMid: '#E5B85C',
    goldDark: '#8F621B',
    plaqueFill: '#081020',
    subtitleFill: '#7DD3FC',
    cropZoom: 1.08,
  },
};

function escapeSvgText(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildCornerBracketPath(x: number, y: number, sx: number, sy: number): string {
  // Symmetrical Art-Deco / illuminated bookbinder mitered corner ornament
  return `<g transform="translate(${x} ${y}) scale(${sx} ${sy})">
    <path d="M 0 38 L 0 0 L 38 0" fill="none" stroke="url(#goldLeaf)" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"/>
    <path d="M 8 28 L 8 8 L 28 8" fill="none" stroke="#FDE68A" stroke-opacity="0.72" stroke-width="1.15" stroke-linecap="square"/>
    <path d="M 0 18 L 18 18 L 18 0" fill="none" stroke="#E5B85C" stroke-opacity="0.45" stroke-width="0.9"/>
    <polygon points="18,18 23,13 28,18 23,23" fill="url(#goldLeaf)" fill-opacity="0.9"/>
    <circle cx="8" cy="8" r="2.2" fill="#FEF3C7"/>
  </g>`;
}

function buildCompassTicks(cx: number, cy: number, rInner: number, rOuter: number): string {
  const parts: string[] = [];
  for (let i = 0; i < 48; i++) {
    const angle = (i * Math.PI * 2) / 48;
    const isCardinal = i % 12 === 0;
    const isMajor = i % 4 === 0;
    const inner = isCardinal ? rInner - 5 : isMajor ? rInner - 2 : rInner;
    const outer = isCardinal ? rOuter + 4 : isMajor ? rOuter + 1.5 : rOuter;
    const x1 = (cx + Math.cos(angle) * inner).toFixed(2);
    const y1 = (cy + Math.sin(angle) * inner).toFixed(2);
    const x2 = (cx + Math.cos(angle) * outer).toFixed(2);
    const y2 = (cy + Math.sin(angle) * outer).toFixed(2);
    const opacity = isCardinal ? '0.92' : isMajor ? '0.58' : '0.28';
    const width = isCardinal ? '1.8' : isMajor ? '1.15' : '0.7';
    parts.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FDE68A" stroke-opacity="${opacity}" stroke-width="${width}"/>`
    );
  }
  return parts.join('\n    ');
}

function buildFallbackVectorEmblem(theme: SanctumCrestThemeId, cx: number, cy: number): string {
  if (theme === 'heart') {
    return `<g>
      <path d="M ${cx} ${cy + 86} C ${cx} ${cy + 86} ${cx - 88} ${cy + 28} ${cx - 88} ${cy - 26} C ${cx - 88} ${cy - 62} ${cx - 60} ${cy - 84} ${cx - 32} ${cy - 84} C ${cx - 14} ${cy - 84} ${cx - 4} ${cy - 72} ${cx} ${cy - 58} C ${cx + 4} ${cy - 72} ${cx + 14} ${cy - 84} ${cx + 32} ${cy - 84} C ${cx + 60} ${cy - 84} ${cx + 88} ${cy - 62} ${cx + 88} ${cy - 26} C ${cx + 88} ${cy + 28} ${cx} ${cy + 86} ${cx} ${cy + 86} Z" fill="url(#accentCore)" stroke="url(#goldLeaf)" stroke-width="4" stroke-linejoin="round"/>
      <path d="M ${cx - 28} ${cy - 72} L ${cx - 8} ${cy - 22} L ${cx - 22} ${cy + 14} L ${cx + 8} ${cy + 52} L ${cx} ${cy + 84}" fill="none" stroke="#FEF3C7" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M ${cx - 8} ${cy - 22} L ${cx + 34} ${cy - 6} L ${cx + 58} ${cy - 24}" fill="none" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
  }
  if (theme === 'hand') {
    return `<g stroke-linejoin="round" stroke-linecap="round">
      <path d="M ${cx - 82} ${cy + 14} L ${cx + 82} ${cy + 14} C ${cx + 82} ${cy + 34} ${cx + 58} ${cy + 44} ${cx + 42} ${cy + 46} L ${cx + 48} ${cy + 78} L ${cx + 68} ${cy + 92} L ${cx - 68} ${cy + 92} L ${cx - 48} ${cy + 78} L ${cx - 42} ${cy + 46} C ${cx - 62} ${cy + 44} ${cx - 76} ${cy + 32} ${cx - 82} ${cy + 14} Z" fill="url(#accentCore)" stroke="url(#goldLeaf)" stroke-width="3.5"/>
      <path d="M ${cx - 44} ${cy - 64} L ${cx + 36} ${cy + 12}" stroke="#FDE68A" stroke-width="7"/>
      <rect x="${cx - 68}" y="${cy - 82}" width="52" height="24" rx="4" transform="rotate(-45 ${cx - 42} ${cy - 70})" fill="url(#accentCore)" stroke="#FEF08A" stroke-width="2.5"/>
      <path d="M ${cx - 10} ${cy + 16} L ${cx + 6} ${cy + 48} L ${cx - 6} ${cy + 70} L ${cx + 12} ${cy + 90}" fill="none" stroke="#FEF9C3" stroke-width="2.6"/>
    </g>`;
  }
  return `<g stroke-linejoin="round" stroke-linecap="round">
    <path d="M ${cx - 4} ${cy - 76} C ${cx - 56} ${cy - 78} ${cx - 86} ${cy - 34} ${cx - 76} ${cy + 14} C ${cx - 70} ${cy + 48} ${cx - 38} ${cy + 72} ${cx - 4} ${cy + 68} Z" fill="url(#accentCore)" stroke="url(#goldLeaf)" stroke-width="3"/>
    <path d="M ${cx + 4} ${cy - 76} C ${cx + 56} ${cy - 78} ${cx + 86} ${cy - 34} ${cx + 76} ${cy + 14} C ${cx + 70} ${cy + 48} ${cx + 38} ${cy + 72} ${cx + 4} ${cy + 68} Z" fill="url(#accentCore)" stroke="url(#goldLeaf)" stroke-width="3"/>
    <path d="M ${cx} ${cy - 76} L ${cx} ${cy + 72}" stroke="#FEF08A" stroke-width="3"/>
    <path d="M ${cx - 52} ${cy - 36} Q ${cx - 24} ${cy - 18} ${cx - 4} ${cy - 28} M ${cx + 52} ${cy - 36} Q ${cx + 24} ${cy - 18} ${cx + 4} ${cy - 28} M ${cx - 56} ${cy + 16} Q ${cx - 26} ${cy + 4} ${cx - 4} ${cy + 20} M ${cx + 56} ${cy + 16} Q ${cx + 26} ${cy + 4} ${cx + 4} ${cy + 20}" fill="none" stroke="#FEF08A" stroke-width="2.4"/>
  </g>`;
}

export interface ArchivalSealCrestConfig {
  theme: SanctumCrestThemeId;
  sealNumberLabel: string;
  titleLine1: string;
  titleLine2: string;
  footerLine: string;
  stampKey: string;
  artworkDataUrl: string | null;
}

/**
 * Generates a museum-grade 600x720 archival collector plate SVG with symmetrical
 * illuminated Art-Deco corners, 48-tick engraved gold astrolabe bezel, embedded
 * high-resolution fine-art medallion, and properly shadowed typography with zero overspill.
 */
export function buildArchivalSealCrestSvg(cfg: ArchivalSealCrestConfig): string {
  const p = CREST_PALETTES[cfg.theme];
  const W = 600;
  const H = 720;
  const cx = 300;
  const cy = 286;
  const clipR = 148;

  const safeTitle1 = escapeSvgText(cfg.titleLine1);
  const safeTitle2 = escapeSvgText(cfg.titleLine2);
  const safeFooter = escapeSvgText(cfg.footerLine);
  const safeSealNum = escapeSvgText(cfg.sealNumberLabel);
  const safeKey = escapeSvgText(cfg.stampKey);

  // Dynamically size title1 so long Spanish or English titles never overspill the 520px inner frame
  const title1FontSize =
    cfg.titleLine1.length > 32 ? 19 : cfg.titleLine1.length > 26 ? 21.5 : 24;
  const title2FontSize = cfg.titleLine2.length > 38 ? 11 : 12;
  const keyFontSize = cfg.stampKey.length > 34 ? 11.5 : 13;

  // Compute cropped image box centered inside circular bezel
  const imgBoxSize = Math.round(clipR * 2 * p.cropZoom);
  const imgX = Math.round(cx - imgBoxSize / 2);
  const imgY = Math.round(cy - imgBoxSize / 2);

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${safeTitle1}">
  <defs>
    <radialGradient id="plateBg" cx="50%" cy="40%" r="62%">
      <stop offset="0%" stop-color="${p.bgCenter}"/>
      <stop offset="56%" stop-color="${p.bgMid}"/>
      <stop offset="100%" stop-color="${p.bgEdge}"/>
    </radialGradient>
    <radialGradient id="medallionAura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${p.auraColor}"/>
      <stop offset="68%" stop-color="rgba(0,0,0,0)"/>
    </radialGradient>
    <radialGradient id="innerVignette" cx="50%" cy="50%" r="50%">
      <stop offset="76%" stop-color="rgba(0,0,0,0)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.68)"/>
    </radialGradient>
    <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.goldLight}"/>
      <stop offset="38%" stop-color="${p.goldMid}"/>
      <stop offset="72%" stop-color="${p.goldDark}"/>
      <stop offset="100%" stop-color="${p.goldLight}"/>
    </linearGradient>
    <linearGradient id="goldHoriz" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.goldMid}" stop-opacity="0"/>
      <stop offset="20%" stop-color="${p.goldLight}" stop-opacity="0.85"/>
      <stop offset="50%" stop-color="${p.goldMid}" stop-opacity="1"/>
      <stop offset="80%" stop-color="${p.goldLight}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${p.goldMid}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="titleGold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#E5B85C"/>
    </linearGradient>
    <linearGradient id="accentCore" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${p.accentLight}"/>
      <stop offset="50%" stop-color="${p.accentMid}"/>
      <stop offset="100%" stop-color="${p.accentDark}"/>
    </linearGradient>
    <clipPath id="medallionClip">
      <circle cx="${cx}" cy="${cy}" r="${clipR}"/>
    </clipPath>
    <filter id="textShadow" x="-12%" y="-25%" width="124%" height="165%">
      <feDropShadow dx="0" dy="2.5" stdDeviation="2.6" flood-color="#000000" flood-opacity="0.92"/>
    </filter>
    <filter id="medallionShadow" x="-16%" y="-16%" width="132%" height="136%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000000" flood-opacity="0.88"/>
    </filter>
  </defs>

  <!-- Archival Obsidian Plate Base -->
  <rect width="${W}" height="${H}" rx="18" fill="url(#plateBg)"/>

  <!-- Precision Double Architectural Frame -->
  <rect x="18" y="18" width="${W - 36}" height="${H - 36}" rx="10" fill="none" stroke="url(#goldLeaf)" stroke-width="2.2" stroke-opacity="0.85"/>
  <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="6" fill="none" stroke="${p.goldMid}" stroke-width="0.9" stroke-opacity="0.45"/>

  <!-- Four Perfectly Symmetrical Art-Deco Illuminated Corner Ornaments -->
  ${buildCornerBracketPath(26, 26, 1, 1)}
  ${buildCornerBracketPath(W - 26, 26, -1, 1)}
  ${buildCornerBracketPath(26, H - 26, 1, -1)}
  ${buildCornerBracketPath(W - 26, H - 26, -1, -1)}

  <!-- Top Engraved Seal Number Cartouche -->
  <line x1="94" y1="68" x2="210" y2="68" stroke="url(#goldHoriz)" stroke-width="1"/>
  <line x1="390" y1="68" x2="506" y2="68" stroke="url(#goldHoriz)" stroke-width="1"/>
  <rect x="218" y="53" width="164" height="30" rx="3" fill="${p.plaqueFill}" stroke="url(#goldLeaf)" stroke-width="1.3"/>
  <text x="${cx}" y="72.5" text-anchor="middle" fill="#FEF3C7" filter="url(#textShadow)" font-family="'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" font-size="12" font-weight="700" letter-spacing="2.4">${safeSealNum}</text>

  <!-- Ambient Jewel Aura Behind Medallion -->
  <circle cx="${cx}" cy="${cy}" r="210" fill="url(#medallionAura)"/>

  <!-- Outer Engraved Astrolabe Bezel & 48 Precision Degree Ticks -->
  <g filter="url(#medallionShadow)">
    <circle cx="${cx}" cy="${cy}" r="176" fill="#07080C" stroke="url(#goldLeaf)" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="168" fill="none" stroke="${p.goldMid}" stroke-opacity="0.55" stroke-width="1"/>
    ${buildCompassTicks(cx, cy, 155, 165)}

    <!-- Cardinal Gold Diamond Clasps -->
    <polygon points="${cx},${cy - 183} ${cx + 7},${cy - 174} ${cx},${cy - 165} ${cx - 7},${cy - 174}" fill="url(#goldLeaf)"/>
    <polygon points="${cx},${cy + 183} ${cx + 7},${cy + 174} ${cx},${cy + 165} ${cx - 7},${cy + 174}" fill="url(#goldLeaf)"/>
    <polygon points="${cx - 183},${cy} ${cx - 174},${cy - 7} ${cx - 165},${cy} ${cx - 174},${cy + 7}" fill="url(#goldLeaf)"/>
    <polygon points="${cx + 183},${cy} ${cx + 174},${cy - 7} ${cx + 165},${cy} ${cx + 174},${cy + 7}" fill="url(#goldLeaf)"/>

    <!-- Clipped Fine-Art Emblem Portrait -->
    <g clip-path="url(#medallionClip)">
      <circle cx="${cx}" cy="${cy}" r="${clipR}" fill="#07070A"/>
      ${
        cfg.artworkDataUrl
          ? `<image href="${cfg.artworkDataUrl}" x="${imgX}" y="${imgY}" width="${imgBoxSize}" height="${imgBoxSize}" preserveAspectRatio="xMidYMid slice"/>`
          : buildFallbackVectorEmblem(cfg.theme, cx, cy)
      }
      <circle cx="${cx}" cy="${cy}" r="${clipR}" fill="url(#innerVignette)"/>
    </g>

    <!-- Crisp Inner Gold Bevel Rim -->
    <circle cx="${cx}" cy="${cy}" r="${clipR}" fill="none" stroke="url(#goldLeaf)" stroke-width="2.6"/>
    <circle cx="${cx}" cy="${cy}" r="${clipR - 4}" fill="none" stroke="#FEF3C7" stroke-opacity="0.35" stroke-width="0.9"/>
  </g>

  <!-- Engraved Archival Typography Block (Shadowed & Auto-Fitted) -->
  <text x="${cx}" y="514" text-anchor="middle" fill="url(#titleGold)" filter="url(#textShadow)" font-family="'Fraunces', Georgia, 'Times New Roman', serif" font-size="${title1FontSize}" font-weight="700" letter-spacing="1.4">${safeTitle1}</text>
  <text x="${cx}" y="542" text-anchor="middle" fill="${p.subtitleFill}" filter="url(#textShadow)" font-family="'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" font-size="${title2FontSize}" font-weight="600" letter-spacing="2.1">${safeTitle2}</text>

  <!-- Tapered Gold Divider with Central Diamond Finial -->
  <line x1="76" y1="566" x2="${cx - 12}" y2="566" stroke="url(#goldHoriz)" stroke-width="1.2"/>
  <line x1="${cx + 12}" y1="566" x2="${W - 76}" y2="566" stroke="url(#goldHoriz)" stroke-width="1.2"/>
  <polygon points="${cx},559 ${cx + 7},566 ${cx},573 ${cx - 7},566" fill="url(#goldLeaf)"/>

  <!-- Recessed Brass Keyplate -->
  <rect x="64" y="590" width="${W - 128}" height="46" rx="4" fill="${p.plaqueFill}" stroke="url(#goldLeaf)" stroke-width="1.2" stroke-opacity="0.72"/>
  <rect x="69" y="595" width="${W - 138}" height="36" rx="2" fill="none" stroke="${p.goldMid}" stroke-opacity="0.24" stroke-width="0.8"/>
  <text x="${cx}" y="617.5" text-anchor="middle" fill="#FEF3C7" filter="url(#textShadow)" font-family="'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" font-size="${keyFontSize}" font-weight="600" letter-spacing="1.4">${safeKey}</text>

  <!-- Archival Press Colophon -->
  <text x="${cx}" y="668" text-anchor="middle" fill="#A1A1AA" filter="url(#textShadow)" font-family="'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" font-size="10.5" font-weight="600" letter-spacing="2.2">${safeFooter}</text>
</svg>`;
}
