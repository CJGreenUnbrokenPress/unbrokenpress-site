/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
/* Sanctum Satchel (Golden Crown Bypass Badges + Cross-Domain Carry Sync) */

import {
  forgeMasterBrainKey,
  forgeMasterHandKey,
  forgeMasterHeartKey,
  loadSanctumState,
  SanctumEngineId,
  saveSanctumState,
} from './data/sanctumData';
import { loadUnlockedDoors, saveUnlockedDoor } from './data/unbrokenHuntConfig';

type SatchelEngine = 'heart' | 'hands' | 'brain';

interface EngineSatchelState {
  bypass: boolean;
  shard: boolean;
}

declare global {
  interface Window {
    __UNBROKEN_SANCTUM_SATCHEL__?: boolean;
  }
}

(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__UNBROKEN_SANCTUM_SATCHEL__) return;
  window.__UNBROKEN_SANCTUM_SATCHEL__ = true;

  const BYPASS_KEY = 'unbroken_midway_master_bypasses_v1';
  const SHARDS_KEY = 'unbroken_sanctum_shards_v1';
  const ENGINES: SatchelEngine[] = ['heart', 'hands', 'brain'];

  function readJSON(key: string): Record<string, unknown> {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}') as Record<string, unknown>;
    } catch {
      return {};
    }
  }

  function writeJSON(key: string, val: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }

  function toSanctumEngine(eng: SatchelEngine): SanctumEngineId {
    return eng === 'hands' ? 'hand' : eng;
  }

  // Detect standard shards + 1-in-10,000 Midway Master Key Bypasses + unbroken_sanctum_v1 / unbroken_hunt_doors
  function getEngineStates(): Record<SatchelEngine, EngineSatchelState> {
    const bypassMap = readJSON(BYPASS_KEY);
    const shardMap = readJSON(SHARDS_KEY);
    const sanctumState = loadSanctumState();
    const huntDoors = loadUnlockedDoors();

    const states = {} as Record<SatchelEngine, EngineSatchelState>;

    ENGINES.forEach((eng) => {
      const sanctumId = toSanctumEngine(eng);

      const hasBypass = Boolean(
        bypassMap[eng] ||
          (eng === 'hands' && bypassMap['hand']) ||
          localStorage.getItem(`unbroken_master_key_${eng}`) === 'true' ||
          (eng === 'hands' && localStorage.getItem('unbroken_master_key_hand') === 'true')
      );

      const engineShards =
        sanctumId === 'heart'
          ? sanctumState.heartShards
          : sanctumId === 'hand'
            ? sanctumState.handShards
            : sanctumState.brainShards;
      const hasAnySanctumShard = Boolean(
        engineShards.slot1?.trim() || engineShards.slot2?.trim() || engineShards.slot3?.trim()
      );
      const hasSanctumSeal = Boolean(sanctumState.seals[sanctumId]);
      const hasSanctumMasterKey = Boolean(
        sanctumId === 'heart'
          ? sanctumState.masterHeartKey
          : sanctumId === 'hand'
            ? sanctumState.masterHandKey
            : sanctumState.masterBrainKey
      );
      const hasHuntDoor = Boolean(huntDoors[sanctumId]);

      let hasShard = Boolean(
        shardMap[eng] || hasAnySanctumShard || hasSanctumSeal || hasSanctumMasterKey || hasHuntDoor
      );

      // Scan existing site localStorage keys for earned Engine shards
      if (!hasShard) {
        for (let i = 0; i < localStorage.length; i++) {
          const rawKey = localStorage.key(i);
          if (!rawKey) continue;
          const k = rawKey.toLowerCase();
          if (k === 'unbroken_sanctum_v1' || k === 'unbroken_hunt_doors') continue;
          const matchesEng = k.includes(eng) || (eng === 'hands' && k.includes('hand'));
          if ((k.includes('shard') || k.includes('engine') || k.includes('sanctum')) && matchesEng) {
            const v = localStorage.getItem(rawKey);
            if (v && v !== 'false' && v !== '0' && v !== 'null' && v !== '{}') {
              hasShard = true;
              break;
            }
          }
        }
      }

      states[eng] = {
        bypass: hasBypass,
        shard: hasShard || hasBypass,
      };
    });

    return states;
  }

  // Encode current progress into URL query string for cross-domain jumps
  function buildCarryQuery(): string {
    const states = getEngineStates();
    const shards = ENGINES.filter((e) => states[e].shard);
    const bypasses = ENGINES.filter((e) => states[e].bypass);
    const params = new URLSearchParams();
    if (shards.length) {
      params.set(
        'up_shards',
        btoa(JSON.stringify({ s: shards, t: Date.now() }))
          .replace(/\+/g, '-')
          .replace(/\//g, '_')
          .replace(/=+$/, '')
      );
    }
    if (bypasses.length) {
      params.set('up_bypass', bypasses.join(','));
    }
    return params.toString();
  }

  // Persist an inbound Master Key Bypass into unbroken_sanctum_v1 & unbroken_hunt_doors
  function applyInboundBypassToVault(eng: SatchelEngine): void {
    const sanctumId = toSanctumEngine(eng);
    const state = loadSanctumState();
    state.seals[sanctumId] = true;
    if (sanctumId === 'heart' && !state.masterHeartKey) {
      state.masterHeartKey = 'HEART-MDWY-7777-LUCK-BYPASS';
    } else if (sanctumId === 'hand' && !state.masterHandKey) {
      state.masterHandKey = 'HAND-MDWY-7777-LUCK-BYPASS';
    } else if (sanctumId === 'brain' && !state.masterBrainKey) {
      state.masterBrainKey = 'BRAIN-MDWY-7777-LUCK-BYPASS';
    }
    saveSanctumState(state);
    saveUnlockedDoor(sanctumId);

    const mintPromise =
      sanctumId === 'heart'
        ? forgeMasterHeartKey('mdwy', '7777', 'luck')
        : sanctumId === 'hand'
          ? forgeMasterHandKey('mdwy', '7777', 'luck')
          : forgeMasterBrainKey('mdwy', '7777', 'luck');

    void mintPromise
      .then((mintedKey) => {
        const latest = loadSanctumState();
        latest.seals[sanctumId] = true;
        if (sanctumId === 'heart') latest.masterHeartKey = mintedKey;
        if (sanctumId === 'hand') latest.masterHandKey = mintedKey;
        if (sanctumId === 'brain') latest.masterBrainKey = mintedKey;
        saveSanctumState(latest);
        window.dispatchEvent(
          new CustomEvent('unbroken:masterBypassUnlocked', {
            detail: { engine: eng, sanctumEngine: sanctumId, masterKey: mintedKey },
          })
        );
      })
      .catch(() => {
        // Synchronous seal already persisted
      });
  }

  // Import inbound ?up_shards= and ?up_bypass= on page load
  function importInboundCarry(): void {
    const searchParams = new URLSearchParams(window.location.search);
    const hashQueryIdx = window.location.hash.indexOf('?');
    const hashParams =
      hashQueryIdx !== -1
        ? new URLSearchParams(window.location.hash.slice(hashQueryIdx + 1))
        : new URLSearchParams();

    const rawShards = searchParams.get('up_shards') || hashParams.get('up_shards');
    const rawBypass = searchParams.get('up_bypass') || hashParams.get('up_bypass');
    let importedAny = false;
    let importedCrown = false;

    if (rawShards) {
      try {
        const b64 = rawShards.replace(/-/g, '+').replace(/_/g, '/');
        const parsed = JSON.parse(atob(b64)) as { s?: string[] };
        if (parsed && Array.isArray(parsed.s)) {
          const current = readJSON(SHARDS_KEY);
          parsed.s.forEach((rawEng) => {
            const norm = rawEng === 'hand' ? 'hands' : rawEng;
            if (ENGINES.includes(norm as SatchelEngine)) {
              current[norm] = true;
              importedAny = true;
            }
          });
          writeJSON(SHARDS_KEY, current);
        }
      } catch {
        // Ignore malformed up_shards payload
      }
    }

    if (rawBypass) {
      const currentBp = readJSON(BYPASS_KEY);
      rawBypass.split(',').forEach((eng) => {
        const raw = eng.trim().toLowerCase();
        const clean = (raw === 'hand' ? 'hands' : raw) as SatchelEngine;
        if (ENGINES.includes(clean)) {
          currentBp[clean] = { unlockedAt: Date.now(), odds: '1-in-10,000 Midway Miracle' };
          localStorage.setItem(`unbroken_master_key_${clean}`, 'true');
          if (clean === 'hands') {
            localStorage.setItem('unbroken_master_key_hand', 'true');
          }
          ['brainsblaster', 'evocrush', 'livingarch'].forEach((d) =>
            localStorage.setItem(`shard_${d}_${clean}`, 'true')
          );
          applyInboundBypassToVault(clean);
          importedAny = true;
          importedCrown = true;
        }
      });
      writeJSON(BYPASS_KEY, currentBp);
    }

    if (importedAny) {
      // Clean URL without reloading page
      searchParams.delete('up_shards');
      searchParams.delete('up_bypass');
      const cleanSearch = searchParams.toString() ? `?${searchParams.toString()}` : '';
      const cleanHash =
        hashQueryIdx !== -1 ? window.location.hash.slice(0, hashQueryIdx) : window.location.hash;
      try {
        window.history.replaceState(
          {},
          document.title,
          `${window.location.pathname}${cleanSearch}${cleanHash}`
        );
      } catch {
        // Ignore history restrictions
      }
      window.setTimeout(() => showSyncToast(importedCrown), 350);
    }
  }

  // Inject CSS for Satchel, Golden Crown Badges, Toast & World Bridge
  const style = document.createElement('style');
  style.id = 'up-sanctum-satchel-css';
  style.textContent = `
    @keyframes crownFloat {
      0%, 100% { transform: translate(-50%, 0) scale(1); filter: drop-shadow(0 0 5px #f59e0b); }
      50% { transform: translate(-50%, -2.5px) scale(1.08); filter: drop-shadow(0 0 9px #fde047); }
    }
    @keyframes crownRingShimmer {
      0%, 100% { box-shadow: 0 0 10px rgba(251,191,36,0.55), inset 0 0 8px rgba(253,224,71,0.35); }
      50% { box-shadow: 0 0 18px rgba(253,224,71,0.9), inset 0 0 12px rgba(251,191,36,0.6); }
    }
    .up-satchel-wrap {
      position: fixed; bottom: 68px; right: 16px; z-index: 45;
      font-family: system-ui, -apple-system, sans-serif;
      display: flex; flex-direction: column; align-items: flex-end; gap: 8px;
      transition: opacity 0.2s ease, transform 0.2s ease, bottom 0.2s ease;
    }
    .up-satchel-wrap:has(.up-satchel-drawer.open) {
      z-index: 65;
    }
    .up-satchel-wrap.up-satchel-hidden-sanctum,
    body[data-standalone-store="ducks"] #sanctum-satchel,
    body[data-standalone-store="ducks"] .sanctum-satchel-root,
    body[data-standalone-store="ducks"] .up-satchel-wrap,
    body[data-sanctum-active="true"] #sanctum-satchel,
    body[data-sanctum-active="true"] [id*="satchel-hud"],
    body[data-sanctum-active="true"] .sanctum-satchel-root,
    body[data-sanctum-active="true"] .up-satchel-wrap,
    body[data-sanctum-open="true"] .up-satchel-wrap {
      display: none !important;
      opacity: 0 !important;
      pointer-events: none !important;
      visibility: hidden !important;
    }
    body[data-modal-open="true"] .up-satchel-wrap,
    body:has([role="dialog"][aria-modal="true"]:not(.up-midway-modal):not(.sanctum-modal-root)) .up-satchel-wrap,
    body:has(.up-midway-modal.open) .up-satchel-wrap {
      opacity: 0;
      pointer-events: none;
      transform: translateY(16px);
      z-index: 10;
    }
    @media (max-width: 767px) {
      body[data-cookie-banner="open"] .up-satchel-wrap {
        opacity: 0;
        pointer-events: none;
        transform: translateY(16px);
      }
    }
    @media (min-width: 768px) and (max-width: 1023px) {
      body[data-cookie-banner="open"] .up-satchel-wrap {
        bottom: 168px;
      }
    }
    .up-satchel-pill {
      display: flex; align-items: center; gap: 10px;
      background: linear-gradient(180deg, #131724 0%, #090b12 100%);
      border: 1.5px solid #2e364f; border-radius: 999px;
      padding: 7px 12px 7px 10px;
      box-shadow: 0 10px 28px rgba(0,0,0,0.82), inset 0 1px 0 rgba(255,255,255,0.07);
      color: #f8fafc;
    }
    .up-satchel-toggle {
      background: none; border: none; color: #94a3b8; font-size: 0.72rem;
      font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
      cursor: pointer; padding: 2px 4px;
    }
    .up-satchel-toggle:hover { color: #fde68a; }
    .up-satchel-sockets { display: flex; align-items: center; gap: 9px; padding-top: 4px; }
    .up-socket {
      position: relative; width: 32px; height: 32px; border-radius: 50%;
      background: #0f131f; border: 1.5px solid #283147;
      display: flex; align-items: center; justify-content: center;
      color: #475569; transition: all 0.22s ease;
    }
    .up-socket svg.up-mini-icon { width: 18px; height: 18px; }
    /* Standard Shard States */
    .up-socket.earned-heart { color: #fb7185; border-color: #e11d48; background: #3b0714; box-shadow: 0 0 10px rgba(225,29,72,0.5); }
    .up-socket.earned-hands { color: #fbbf24; border-color: #d97706; background: #361503; box-shadow: 0 0 10px rgba(217,119,6,0.5); }
    .up-socket.earned-brain { color: #22d3ee; border-color: #0284c7; background: #07263d; box-shadow: 0 0 10px rgba(34,211,238,0.5); }

    /* Master Key Bypass Golden Crown State */
    .up-socket.crowned {
      border: 2px solid #fde047 !important;
      animation: crownRingShimmer 2.4s ease-in-out infinite;
    }
    .up-crown-badge {
      position: absolute; top: -11px; left: 50%; transform: translateX(-50%);
      width: 18px; height: 14px; pointer-events: none;
      animation: crownFloat 2.2s ease-in-out infinite;
    }

    .up-satchel-cta {
      text-decoration: none; background: linear-gradient(180deg, #f59e0b, #b45309);
      color: #1c0a00; border: 1px solid #fde68a; border-radius: 999px;
      padding: 6px 12px; font-size: 0.75rem; font-weight: 800; letter-spacing: 0.03em;
      cursor: pointer; white-space: nowrap; transition: transform 0.14s ease, filter 0.14s ease;
    }
    .up-satchel-cta:hover { transform: translateY(-1px); filter: brightness(1.08); }

    .up-satchel-drawer {
      display: none; background: #0d111c; border: 1.5px solid #333d59;
      border-radius: 14px; padding: 12px; width: 255px;
      box-shadow: 0 16px 38px rgba(0,0,0,0.9);
    }
    .up-satchel-drawer.open { display: block; }
    .up-drawer-link {
      display: flex; justify-content: space-between; align-items: center;
      text-decoration: none; color: #e2e8f0; background: #151b2b;
      border: 1px solid #26304a; border-radius: 8px; padding: 7px 10px;
      font-size: 0.78rem; font-weight: 600; margin-top: 6px;
      transition: border-color 0.15s ease, color 0.15s ease;
    }
    .up-drawer-link:hover { border-color: #fbbf24; color: #fde68a; }

    .up-satchel-wrap.collapsed .up-satchel-sockets,
    .up-satchel-wrap.collapsed .up-satchel-cta,
    .up-satchel-wrap.collapsed .up-satchel-drawer { display: none; }

    .up-sync-toast {
      position: fixed; top: 18px; right: 18px; z-index: 10090;
      background: linear-gradient(90deg, #1e1607, #0f131f);
      border: 1.5px solid #fbbf24; color: #fef3c7; border-radius: 10px;
      padding: 10px 16px; font-family: system-ui, sans-serif; font-size: 0.82rem;
      font-weight: 700; box-shadow: 0 12px 30px rgba(0,0,0,0.85);
      transition: opacity 0.3s ease, transform 0.3s ease;
    }
  `;
  document.head.appendChild(style);

  function showSyncToast(hasCrown: boolean): void {
    const toast = document.createElement('div');
    toast.className = 'up-sync-toast';
    toast.textContent = hasCrown
      ? '👑 Golden Master Key Bypass Synced Across the Arch!'
      : '🗝️ Sanctum Satchel Synced — Shards Carried Across the Arch!';
    document.body.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-8px)';
      window.setTimeout(() => toast.remove(), 350);
    }, 3400);
  }

  const CROWN_SVG = `
    <svg class="up-crown-badge" viewBox="0 0 24 18" fill="none" aria-hidden="true">
      <path d="M2 15L4.5 5L9.5 10L12 2L14.5 10L19.5 5L22 15H2Z" fill="#FDE047" stroke="#92400E" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="2" y="15" width="20" height="2.4" rx="1" fill="#F59E0B"/>
      <circle cx="12" cy="2" r="1.5" fill="#FFFBEB"/>
    </svg>`;

  const MINI_ICONS: Record<SatchelEngine, string> = {
    heart: `<svg class="up-mini-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.6-9.3-9C.9 8.5 3.2 4.5 7.2 4.5c2.2 0 3.8 1.2 4.8 2.7 1-1.5 2.6-2.7 4.8-2.7 4 0 6.3 4 4.5 7.5-2.3 4.4-9.3 9-9.3 9z"/></svg>`,
    hands: `<svg class="up-mini-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V12m0-4a1.5 1.5 0 0 1 3 0v6.5a6.5 6.5 0 0 1-13 0V11a1.5 1.5 0 0 1 3 0v2z"/></svg>`,
    brain: `<svg class="up-mini-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9.5 4A3.5 3.5 0 0 0 6 7.5c-1.7.6-2.5 2.4-2 4.1.4 1.4 1.4 2.3 2.5 2.7A3.5 3.5 0 0 0 10 18h1V4H9.5zm5 0A3.5 3.5 0 0 1 18 7.5c1.7.6 2.5 2.4 2 4.1-.4 1.4-1.4 2.3-2.5 2.7A3.5 3.5 0 0 1 14 18h-1V4h1.5z"/></svg>`,
  };

  // Build Floating Satchel DOM (this repo is unbrokenpress.com hub)
  const host = (window.location.hostname || '').toLowerCase();
  const isSisterSite =
    host.includes('brainsblaster') || host.includes('evocrush') || host.includes('living-arch');
  const isHub = !isSisterSite;

  const wrap = document.createElement('div');
  wrap.id = 'sanctum-satchel';
  wrap.className = 'up-satchel-wrap sanctum-satchel-root';
  wrap.innerHTML = `
    <div class="up-satchel-drawer" id="upQuestDrawer">
      <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.1em;color:#fbbf24;font-weight:800;">
        3-World Sanctum Quest Map
      </div>
      <div style="font-size:0.72rem;color:#94a3b8;margin-top:2px;">Shards &amp; Golden Crowns travel with you:</div>
      <a class="up-drawer-link" data-dest="https://brainsblaster.com/" href="https://brainsblaster.com/" target="_blank" rel="noopener noreferrer"><span>🚀 Brain Blaster</span><span>→</span></a>
      <a class="up-drawer-link" data-dest="https://evocrush.com/" href="https://evocrush.com/" target="_blank" rel="noopener noreferrer"><span>🧬 Evo Crush</span><span>→</span></a>
      <a class="up-drawer-link" data-dest="https://living-arch.com/" href="https://living-arch.com/" target="_blank" rel="noopener noreferrer"><span>⚔️ The Living Arch</span><span>→</span></a>
    </div>
    <div class="up-satchel-pill">
      <button type="button" class="up-satchel-toggle" id="upSatchelCollapseBtn" title="Minimize or Expand Satchel">Satchel</button>
      <div class="up-satchel-sockets" id="upSatchelSockets"></div>
      ${
        isHub
          ? `<button type="button" class="up-satchel-cta" id="upQuestMapBtn">Quest Map ▾</button>`
          : `<a class="up-satchel-cta" id="upEnterSanctumLink" href="https://unbrokenpress.com/#sanctum">Enter Sanctum →</a>`
      }
    </div>
  `;
  document.body.appendChild(wrap);

  const socketsEl = wrap.querySelector<HTMLElement>('#upSatchelSockets')!;
  const drawerEl = wrap.querySelector<HTMLElement>('#upQuestDrawer')!;

  function renderSatchel(): void {
    const states = getEngineStates();
    const carry = buildCarryQuery();
    const labels: Record<SatchelEngine, string> = {
      heart: 'Engine I: Heart',
      hands: 'Engine II: Hands',
      brain: 'Engine III: Brain',
    };

    socketsEl.innerHTML = ENGINES.map((eng) => {
      const st = states[eng];
      const classes = ['up-socket'];
      if (st.shard) classes.push(`earned-${eng}`);
      if (st.bypass) classes.push('crowned');
      const statusText = st.bypass
        ? `${labels[eng]} — 👑 1-in-10,000 MASTER KEY BYPASS UNLOCKED!`
        : st.shard
          ? `${labels[eng]} — Shard Forged`
          : `${labels[eng]} — Locked`;
      return `
        <div class="${classes.join(' ')}" title="${statusText}" aria-label="${statusText}">
          ${st.bypass ? CROWN_SVG : ''}
          ${MINI_ICONS[eng]}
        </div>`;
    }).join('');

    const sanctumLink = wrap.querySelector<HTMLAnchorElement>('#upEnterSanctumLink');
    if (sanctumLink) {
      sanctumLink.href = `https://unbrokenpress.com/${carry ? '?' + carry : ''}#sanctum`;
    }

    wrap.querySelectorAll<HTMLAnchorElement>('.up-drawer-link').forEach((a) => {
      const base = a.getAttribute('data-dest') || '';
      a.href = `${base}${carry ? '?' + carry : ''}`;
    });
  }

  wrap.querySelector('#upSatchelCollapseBtn')?.addEventListener('click', () => {
    wrap.classList.toggle('collapsed');
  });

  const mapBtn = wrap.querySelector('#upQuestMapBtn');
  if (mapBtn) {
    mapBtn.addEventListener('click', () => drawerEl.classList.toggle('open'));
  }

  let sanctumIntersecting = false;
  let observedSanctumEl: Element | null = null;
  let sanctumObserver: IntersectionObserver | null = null;

  function isSanctumHashActive(): boolean {
    const h = (window.location.hash || '').trim().toLowerCase().replace(/^#\/?/, '#').split('?')[0];
    return (
      h === '#sanctum' ||
      h === '#three-engines' ||
      h === '#sanctum-waystation' ||
      h === '#waystation'
    );
  }

  function isStandaloneDuckStoreActive(): boolean {
    const cleanPath = (window.location.pathname || '').replace(/\/+$/, '').toLowerCase();
    const cleanHash = (window.location.hash || '').trim().toLowerCase().replace(/^#\/?/, '#').split('?')[0];
    return (
      cleanPath === '/ducks' ||
      cleanPath.startsWith('/ducks/') ||
      cleanHash === '#ducks' ||
      cleanHash === '#duck-pond' ||
      document.body.getAttribute('data-standalone-store') === 'ducks'
    );
  }

  function syncSanctumHudVisibility(): void {
    const shouldHide =
      isStandaloneDuckStoreActive() ||
      isSanctumHashActive() ||
      sanctumIntersecting ||
      document.body.getAttribute('data-sanctum-active') === 'true' ||
      document.body.getAttribute('data-sanctum-open') === 'true' ||
      Boolean(document.getElementById('sanctum')) ||
      Boolean(document.querySelector('.sanctum-modal-root'));
    wrap.classList.toggle('up-satchel-hidden-sanctum', shouldHide);
    if (shouldHide) {
      wrap.style.setProperty('display', 'none', 'important');
      drawerEl.classList.remove('open');
    } else {
      wrap.style.removeProperty('display');
    }
  }

  function bindSanctumObserver(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    const target =
      document.getElementById('sanctum') || document.querySelector('.sanctum-modal-root');
    if (target === observedSanctumEl) return;
    if (sanctumObserver) {
      sanctumObserver.disconnect();
      sanctumObserver = null;
    }
    observedSanctumEl = target;
    if (!target) {
      sanctumIntersecting = false;
      syncSanctumHudVisibility();
      return;
    }
    sanctumObserver = new IntersectionObserver(
      (entries) => {
        sanctumIntersecting = entries.some((entry) => entry.isIntersecting);
        syncSanctumHudVisibility();
      },
      { threshold: 0.01 }
    );
    sanctumObserver.observe(target);
  }

  const sanctumDomObserver = new MutationObserver(() => {
    bindSanctumObserver();
    syncSanctumHudVisibility();
  });
  sanctumDomObserver.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-sanctum-active', 'data-sanctum-open', 'data-standalone-store'],
  });

  window.addEventListener('hashchange', syncSanctumHudVisibility);
  window.addEventListener('popstate', syncSanctumHudVisibility);
  window.addEventListener('unbroken:sanctumStateChange', syncSanctumHudVisibility);

  importInboundCarry();
  renderSatchel();
  bindSanctumObserver();
  syncSanctumHudVisibility();

  // Instant reactivity when Midway Master Bypass or Barrier Shards unlock
  window.addEventListener('unbroken:masterBypassUnlocked', () => {
    renderSatchel();
    showSyncToast(true);
  });
  window.addEventListener('unbrokenpress:hunt-doors-changed', renderSatchel);
  window.addEventListener('storage', renderSatchel);
  window.setInterval(() => {
    renderSatchel();
    syncSanctumHudVisibility();
  }, 2000);
})();

export {};
