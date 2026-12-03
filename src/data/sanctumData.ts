/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export type SanctumLang = 'en' | 'es';
export type SanctumEngineId = 'heart' | 'hand' | 'brain';
export type SanctumShelfCategory = 'mythic' | 'giftcard' | 'print' | 'audio';
export type SanctumFilterId =
  | 'all'
  | 'mythic'
  | 'en'
  | 'es'
  | 'print'
  | 'audio'
  | 'giftcard';

export interface SanctumTreasureSku {
  id: string;
  skuCode: string;
  category: SanctumShelfCategory;
  subGroup: {
    en: string;
    es: string;
  };
  title: {
    en: string;
    es: string;
  };
  subtitle: {
    en: string;
    es: string;
  };
  language: 'en' | 'es' | 'global';
  fulfillment: 'us-shipping' | 'global-instant' | 'digital-card';
  isMythic: boolean;
  totalStock: number;
  remainingStock: number;
}

export interface SanctumPortalTrail {
  id: SanctumEngineId;
  emoji: string;
  name: string;
  url: string;
  engineTag: {
    en: string;
    es: string;
  };
  clueNote: {
    en: string;
    es: string;
  };
}

/**
 * Live Google Apps Script Web App endpoint for Wave 1 inventory & claim locking.
 * Leave empty for Sandbox / Preview Verification Mode (Wave 1 stock counts 1-of-1 & 3-of-3).
 * When populated, #sanctum fetches live stock via GET ?action=inventory and submits claims via POST.
 */
export const SANCTUM_LEDGER_URL: string =
  'https://script.google.com/macros/s/AKfycbx8GCWfhYY29AwJh_9duTpjNBhrj3BRfwU9EXNoxV29Gxs2Rof2ZMpN3miNLGEgRxZ5/exec';

export const SANCTUM_STORAGE_KEY = 'unbroken_sanctum_v1';
const LEGACY_SANCTUM_STORAGE_KEY = 'unbroken_sanctum_seals_v1';

/**
 * Exact cross-domain Web Crypto SHA-256 helper shared across
 * brainsblaster.com, evocrush.com, living-arch.com, and unbrokenpress.com.
 */
export async function unbrokenSha256(str: string): Promise<string> {
  const buf = new TextEncoder().encode(str.trim().toLowerCase());
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export type HeartShardSlotId = 'slot1' | 'slot2' | 'slot3';

export interface HeartShardSlotConfig {
  id: HeartShardSlotId;
  slotNumber: 1 | 2 | 3;
  prefix: 'HRT1' | 'HRT2' | 'HRT3';
  siteCode: 'bb' | 'ec' | 'la';
  realmName: string;
  url: string;
  emoji: string;
}

export const HEART_SHARD_SLOTS: HeartShardSlotConfig[] = [
  {
    id: 'slot1',
    slotNumber: 1,
    prefix: 'HRT1',
    siteCode: 'bb',
    realmName: "Mr. Green's Brain Blaster",
    url: 'https://brainsblaster.com',
    emoji: '🚀',
  },
  {
    id: 'slot2',
    slotNumber: 2,
    prefix: 'HRT2',
    siteCode: 'ec',
    realmName: "Mr. Green's Evo Crush",
    url: 'https://evocrush.com',
    emoji: '🧬',
  },
  {
    id: 'slot3',
    slotNumber: 3,
    prefix: 'HRT3',
    siteCode: 'la',
    realmName: 'The Living Arch',
    url: 'https://living-arch.com',
    emoji: '🏛️',
  },
];

const HEART_SHARD_REGEX = /^hrt([123])-([a-z0-9]{4})-([0-9a-f]{8})$/;
const MASTER_HEART_KEY_REGEX =
  /^heart-([a-z0-9]{4})-([a-z0-9]{4})-([a-z0-9]{4})-([0-9a-f]{10})$/;

export interface HeartShardValidation {
  status: 'empty' | 'valid' | 'wrong-slot' | 'invalid';
  payload?: string;
  normalizedShard?: string;
  detectedSlot?: number;
}

export async function verifyHeartShard(
  slotId: HeartShardSlotId,
  rawInput: string
): Promise<HeartShardValidation> {
  const cleaned = String(rawInput || '').trim().toLowerCase();
  if (!cleaned) return { status: 'empty' };

  const match = HEART_SHARD_REGEX.exec(cleaned);
  if (!match) return { status: 'invalid' };

  const [, slotStr, payload, seal] = match;
  const detectedSlot = Number(slotStr);
  const slotCfg = HEART_SHARD_SLOTS.find((s) => s.id === slotId);
  if (!slotCfg) return { status: 'invalid' };

  if (detectedSlot !== slotCfg.slotNumber) {
    return { status: 'wrong-slot', detectedSlot };
  }

  const expected = (
    await unbrokenSha256(`unbroken-heart-v1:${slotCfg.siteCode}:${payload}`)
  ).slice(0, 8);

  if (seal !== expected) {
    return { status: 'invalid' };
  }

  return {
    status: 'valid',
    payload,
    normalizedShard: `${slotCfg.prefix}-${payload.toUpperCase()}-${seal.toUpperCase()}`,
  };
}

export async function forgeMasterHeartKey(
  p1: string,
  p2: string,
  p3: string
): Promise<string> {
  const c1 = p1.trim().toLowerCase();
  const c2 = p2.trim().toLowerCase();
  const c3 = p3.trim().toLowerCase();
  const masterSeal = (
    await unbrokenSha256(`unbroken-master-heart-v1:${c1}:${c2}:${c3}`)
  ).slice(0, 10);
  return `HEART-${c1.toUpperCase()}-${c2.toUpperCase()}-${c3.toUpperCase()}-${masterSeal.toUpperCase()}`;
}

export interface MasterHeartKeyValidation {
  valid: boolean;
  normalizedKey?: string;
  payloads?: [string, string, string];
}

export async function verifyMasterHeartKey(
  rawInput: string
): Promise<MasterHeartKeyValidation> {
  const cleaned = String(rawInput || '').trim().toLowerCase();
  const match = MASTER_HEART_KEY_REGEX.exec(cleaned);
  if (!match) return { valid: false };

  const [, p1, p2, p3, masterSeal] = match;
  const expected = (
    await unbrokenSha256(`unbroken-master-heart-v1:${p1}:${p2}:${p3}`)
  ).slice(0, 10);

  if (masterSeal !== expected) {
    return { valid: false };
  }

  return {
    valid: true,
    normalizedKey: `HEART-${p1.toUpperCase()}-${p2.toUpperCase()}-${p3.toUpperCase()}-${masterSeal.toUpperCase()}`,
    payloads: [p1, p2, p3],
  };
}

export type HandShardSlotId = 'slot1' | 'slot2' | 'slot3';

export interface HandShardSlotConfig {
  id: HandShardSlotId;
  slotNumber: 1 | 2 | 3;
  prefix: 'HND1' | 'HND2' | 'HND3';
  siteCode: 'bb' | 'ec' | 'la';
  realmName: string;
  url: string;
  emoji: string;
}

export const HAND_SHARD_SLOTS: HandShardSlotConfig[] = [
  {
    id: 'slot1',
    slotNumber: 1,
    prefix: 'HND1',
    siteCode: 'bb',
    realmName: "Mr. Green's Brain Blaster",
    url: 'https://brainsblaster.com',
    emoji: '🚀',
  },
  {
    id: 'slot2',
    slotNumber: 2,
    prefix: 'HND2',
    siteCode: 'ec',
    realmName: "Mr. Green's Evo Crush",
    url: 'https://evocrush.com',
    emoji: '🧬',
  },
  {
    id: 'slot3',
    slotNumber: 3,
    prefix: 'HND3',
    siteCode: 'la',
    realmName: 'The Living Arch',
    url: 'https://living-arch.com',
    emoji: '🏛️',
  },
];

const HAND_SHARD_REGEX = /^hnd([123])-([a-z0-9]{4})-([0-9a-f]{8})$/;
const MASTER_HAND_KEY_REGEX =
  /^hand-([a-z0-9]{4})-([a-z0-9]{4})-([a-z0-9]{4})-([0-9a-f]{10})$/;

export interface HandShardValidation {
  status: 'empty' | 'valid' | 'wrong-slot' | 'invalid';
  payload?: string;
  normalizedShard?: string;
  detectedSlot?: number;
}

export async function verifyHandShard(
  slotId: HandShardSlotId,
  rawInput: string
): Promise<HandShardValidation> {
  const cleaned = String(rawInput || '').trim().toLowerCase();
  if (!cleaned) return { status: 'empty' };

  const match = HAND_SHARD_REGEX.exec(cleaned);
  if (!match) return { status: 'invalid' };

  const [, slotStr, payload, seal] = match;
  const detectedSlot = Number(slotStr);
  const slotCfg = HAND_SHARD_SLOTS.find((s) => s.id === slotId);
  if (!slotCfg) return { status: 'invalid' };

  if (detectedSlot !== slotCfg.slotNumber) {
    return { status: 'wrong-slot', detectedSlot };
  }

  const expected = (
    await unbrokenSha256(`unbroken-hand-v1:${slotCfg.siteCode}:${payload}`)
  ).slice(0, 8);

  if (seal !== expected) {
    return { status: 'invalid' };
  }

  return {
    status: 'valid',
    payload,
    normalizedShard: `${slotCfg.prefix}-${payload.toUpperCase()}-${seal.toUpperCase()}`,
  };
}

export async function forgeMasterHandKey(
  p1: string,
  p2: string,
  p3: string
): Promise<string> {
  const c1 = p1.trim().toLowerCase();
  const c2 = p2.trim().toLowerCase();
  const c3 = p3.trim().toLowerCase();
  const masterSeal = (
    await unbrokenSha256(`unbroken-master-hand-v1:${c1}:${c2}:${c3}`)
  ).slice(0, 10);
  return `HAND-${c1.toUpperCase()}-${c2.toUpperCase()}-${c3.toUpperCase()}-${masterSeal.toUpperCase()}`;
}

export interface MasterHandKeyValidation {
  valid: boolean;
  normalizedKey?: string;
  payloads?: [string, string, string];
}

export async function verifyMasterHandKey(
  rawInput: string
): Promise<MasterHandKeyValidation> {
  const cleaned = String(rawInput || '').trim().toLowerCase();
  const match = MASTER_HAND_KEY_REGEX.exec(cleaned);
  if (!match) return { valid: false };

  const [, p1, p2, p3, masterSeal] = match;
  const expected = (
    await unbrokenSha256(`unbroken-master-hand-v1:${p1}:${p2}:${p3}`)
  ).slice(0, 10);

  if (masterSeal !== expected) {
    return { valid: false };
  }

  return {
    valid: true,
    normalizedKey: `HAND-${p1.toUpperCase()}-${p2.toUpperCase()}-${p3.toUpperCase()}-${masterSeal.toUpperCase()}`,
    payloads: [p1, p2, p3],
  };
}

export type BrainShardSlotId = 'slot1' | 'slot2' | 'slot3';

export interface BrainShardSlotConfig {
  id: BrainShardSlotId;
  slotNumber: 1 | 2 | 3;
  prefix: 'BRN1' | 'BRN2' | 'BRN3';
  siteCode: 'bb' | 'ec' | 'la';
  realmName: string;
  url: string;
  emoji: string;
}

export const BRAIN_SHARD_SLOTS: BrainShardSlotConfig[] = [
  {
    id: 'slot1',
    slotNumber: 1,
    prefix: 'BRN1',
    siteCode: 'bb',
    realmName: "Mr. Green's Brain Blaster",
    url: 'https://brainsblaster.com',
    emoji: '🚀',
  },
  {
    id: 'slot2',
    slotNumber: 2,
    prefix: 'BRN2',
    siteCode: 'ec',
    realmName: "Mr. Green's Evo Crush",
    url: 'https://evocrush.com',
    emoji: '🧬',
  },
  {
    id: 'slot3',
    slotNumber: 3,
    prefix: 'BRN3',
    siteCode: 'la',
    realmName: 'The Living Arch',
    url: 'https://living-arch.com',
    emoji: '🏛️',
  },
];

const BRAIN_SHARD_REGEX = /^brn([123])-([a-z0-9]{4})-([0-9a-f]{8})$/;
const MASTER_BRAIN_KEY_REGEX =
  /^brain-([a-z0-9]{4})-([a-z0-9]{4})-([a-z0-9]{4})-([0-9a-f]{10})$/;

export interface BrainShardValidation {
  status: 'empty' | 'valid' | 'wrong-slot' | 'invalid';
  payload?: string;
  normalizedShard?: string;
  detectedSlot?: number;
}

export async function verifyBrainShard(
  slotId: BrainShardSlotId,
  rawInput: string
): Promise<BrainShardValidation> {
  const cleaned = String(rawInput || '').trim().toLowerCase();
  if (!cleaned) return { status: 'empty' };

  const match = BRAIN_SHARD_REGEX.exec(cleaned);
  if (!match) return { status: 'invalid' };

  const [, slotStr, payload, seal] = match;
  const detectedSlot = Number(slotStr);
  const slotCfg = BRAIN_SHARD_SLOTS.find((s) => s.id === slotId);
  if (!slotCfg) return { status: 'invalid' };

  if (detectedSlot !== slotCfg.slotNumber) {
    return { status: 'wrong-slot', detectedSlot };
  }

  const expected = (
    await unbrokenSha256(`unbroken-brain-v1:${slotCfg.siteCode}:${payload}`)
  ).slice(0, 8);

  if (seal !== expected) {
    return { status: 'invalid' };
  }

  return {
    status: 'valid',
    payload,
    normalizedShard: `${slotCfg.prefix}-${payload.toUpperCase()}-${seal.toUpperCase()}`,
  };
}

export async function forgeMasterBrainKey(
  p1: string,
  p2: string,
  p3: string
): Promise<string> {
  const c1 = p1.trim().toLowerCase();
  const c2 = p2.trim().toLowerCase();
  const c3 = p3.trim().toLowerCase();
  const masterSeal = (
    await unbrokenSha256(`unbroken-master-brain-v1:${c1}:${c2}:${c3}`)
  ).slice(0, 10);
  return `BRAIN-${c1.toUpperCase()}-${c2.toUpperCase()}-${c3.toUpperCase()}-${masterSeal.toUpperCase()}`;
}

export interface MasterBrainKeyValidation {
  valid: boolean;
  normalizedKey?: string;
  payloads?: [string, string, string];
}

export async function verifyMasterBrainKey(
  rawInput: string
): Promise<MasterBrainKeyValidation> {
  const cleaned = String(rawInput || '').trim().toLowerCase();
  const match = MASTER_BRAIN_KEY_REGEX.exec(cleaned);
  if (!match) return { valid: false };

  const [, p1, p2, p3, masterSeal] = match;
  const expected = (
    await unbrokenSha256(`unbroken-master-brain-v1:${p1}:${p2}:${p3}`)
  ).slice(0, 10);

  if (masterSeal !== expected) {
    return { valid: false };
  }

  return {
    valid: true,
    normalizedKey: `BRAIN-${p1.toUpperCase()}-${p2.toUpperCase()}-${p3.toUpperCase()}-${masterSeal.toUpperCase()}`,
    payloads: [p1, p2, p3],
  };
}

/**
 * Composite Grand Vault Proof Digest across all three Master Engine Keys.
 */
export async function computeGrandVaultProof(
  heartKey: string,
  handKey: string,
  brainKey: string
): Promise<string> {
  const digest = await unbrokenSha256(
    `unbroken-3engines-v1:${heartKey}:${handKey}:${brainKey}`
  );
  return digest.slice(0, 12).toUpperCase();
}

/**
 * Precomputed SHA-256 hex digests of normalized engine seals.
 * ZERO plaintext passphrases, BookFunnel URLs, or gift card codes exist in client code.
 */
const SANCTUM_KEY_HASHES: Record<SanctumEngineId, string> = {
  heart: 'bc55aba01bda9d32bd95d4555b12784b6f00a15712eb55bea7a48c525bfc4d17',
  hand: 'bc7ce4684367ad550fa30291fadb5da28320e11a9c5c47a3396a0fece9005b84',
  brain: '4ffd51c1032ea283de29b3bef35368153a4579941ddbd26f7e769c3f1e909a72',
};

export interface SanctumSealState {
  heart: boolean;
  hand: boolean;
  brain: boolean;
}

export interface SanctumHeartShardsState {
  slot1: string;
  slot2: string;
  slot3: string;
}

export interface SanctumHandShardsState {
  slot1: string;
  slot2: string;
  slot3: string;
}

export interface SanctumBrainShardsState {
  slot1: string;
  slot2: string;
  slot3: string;
}

export interface SanctumRecordedClaim {
  skuId: string;
  skuTitle: string;
  grandProof: string;
  canonName: string;
  claimedAt: string;
  mode: 'live-ledger' | 'sandbox-preview';
}

export type SanctumFortuneKind =
  | 'brainsblaster'
  | 'evocrush'
  | 'livingarch'
  | 'forge-ready'
  | 'golden-master';

export interface SanctumFortuneRecord {
  kind: SanctumFortuneKind;
  missingCodes: string[];
  dispensedAt: string;
  slipNumber: number;
}

export interface SanctumFortuneState {
  dropsCount: number;
  lastFortune: SanctumFortuneRecord | null;
  goldenAcornSeal: boolean;
  goldenSealEarnedAt: string | null;
}

export const DEFAULT_SANCTUM_FORTUNE_STATE: SanctumFortuneState = {
  dropsCount: 0,
  lastFortune: null,
  goldenAcornSeal: false,
  goldenSealEarnedAt: null,
};

const VALID_FORTUNE_KINDS: readonly SanctumFortuneKind[] = [
  'brainsblaster',
  'evocrush',
  'livingarch',
  'forge-ready',
  'golden-master',
];

function sanitizeFortuneState(raw: unknown): SanctumFortuneState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_SANCTUM_FORTUNE_STATE };
  const obj = raw as Partial<SanctumFortuneState>;
  const dropsCount =
    typeof obj.dropsCount === 'number' && Number.isFinite(obj.dropsCount) && obj.dropsCount >= 0
      ? Math.floor(obj.dropsCount)
      : 0;

  let lastFortune: SanctumFortuneRecord | null = null;
  if (obj.lastFortune && typeof obj.lastFortune === 'object') {
    const lf = obj.lastFortune as Partial<SanctumFortuneRecord>;
    if (lf.kind && VALID_FORTUNE_KINDS.includes(lf.kind)) {
      lastFortune = {
        kind: lf.kind,
        missingCodes: Array.isArray(lf.missingCodes)
          ? lf.missingCodes.filter((c): c is string => typeof c === 'string').slice(0, 9)
          : [],
        dispensedAt:
          typeof lf.dispensedAt === 'string' && lf.dispensedAt
            ? lf.dispensedAt
            : new Date().toISOString(),
        slipNumber:
          typeof lf.slipNumber === 'number' && Number.isFinite(lf.slipNumber) && lf.slipNumber > 0
            ? Math.floor(lf.slipNumber)
            : Math.max(1, dropsCount),
      };
    }
  }

  return {
    dropsCount,
    lastFortune,
    goldenAcornSeal: Boolean(obj.goldenAcornSeal),
    goldenSealEarnedAt:
      typeof obj.goldenSealEarnedAt === 'string' && obj.goldenSealEarnedAt
        ? obj.goldenSealEarnedAt
        : null,
  };
}

export interface SanctumPersistedState {
  seals: SanctumSealState;
  heartShards: SanctumHeartShardsState;
  masterHeartKey: string | null;
  handShards: SanctumHandShardsState;
  masterHandKey: string | null;
  brainShards: SanctumBrainShardsState;
  masterBrainKey: string | null;
  canonName: string;
  claimedByProof: Record<string, SanctumRecordedClaim>;
  sandboxStockOverrides: Record<string, number>;
  fortuneState: SanctumFortuneState;
}

const DEFAULT_PERSISTED_STATE: SanctumPersistedState = {
  seals: { heart: false, hand: false, brain: false },
  heartShards: { slot1: '', slot2: '', slot3: '' },
  masterHeartKey: null,
  handShards: { slot1: '', slot2: '', slot3: '' },
  masterHandKey: null,
  brainShards: { slot1: '', slot2: '', slot3: '' },
  masterBrainKey: null,
  canonName: '',
  claimedByProof: {},
  sandboxStockOverrides: {},
  fortuneState: { ...DEFAULT_SANCTUM_FORTUNE_STATE },
};

export function normalizeSanctumInput(value: string): string {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export async function sha256Hex(rawInput: string): Promise<string> {
  return unbrokenSha256(normalizeSanctumInput(rawInput));
}

export function loadMidwayMasterBypasses(): Record<SanctumEngineId, boolean> {
  const result: Record<SanctumEngineId, boolean> = { heart: false, hand: false, brain: false };
  try {
    const raw = window.localStorage.getItem('unbroken_midway_master_bypasses_v1');
    const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    result.heart = Boolean(
      parsed.heart || window.localStorage.getItem('unbroken_master_key_heart') === 'true'
    );
    result.hand = Boolean(
      parsed.hands ||
        parsed.hand ||
        window.localStorage.getItem('unbroken_master_key_hands') === 'true' ||
        window.localStorage.getItem('unbroken_master_key_hand') === 'true'
    );
    result.brain = Boolean(
      parsed.brain || window.localStorage.getItem('unbroken_master_key_brain') === 'true'
    );
  } catch {
    // Ignore storage parse failures
  }
  return result;
}

export function loadSanctumState(): SanctumPersistedState {
  const bypasses = loadMidwayMasterBypasses();
  const applyBypasses = (state: SanctumPersistedState): SanctumPersistedState => ({
    ...state,
    seals: {
      heart: state.seals.heart || bypasses.heart,
      hand: state.seals.hand || bypasses.hand,
      brain: state.seals.brain || bypasses.brain,
    },
    masterHeartKey:
      state.masterHeartKey || (bypasses.heart ? 'HEART-MDWY-7777-LUCK-BYPASS' : null),
    masterHandKey:
      state.masterHandKey || (bypasses.hand ? 'HAND-MDWY-7777-LUCK-BYPASS' : null),
    masterBrainKey:
      state.masterBrainKey || (bypasses.brain ? 'BRAIN-MDWY-7777-LUCK-BYPASS' : null),
  });

  try {
    const raw = window.localStorage.getItem(SANCTUM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SanctumPersistedState>;
      return applyBypasses({
        seals: {
          heart: Boolean(parsed.seals?.heart),
          hand: Boolean(parsed.seals?.hand),
          brain: Boolean(parsed.seals?.brain),
        },
        heartShards: {
          slot1: typeof parsed.heartShards?.slot1 === 'string' ? parsed.heartShards.slot1 : '',
          slot2: typeof parsed.heartShards?.slot2 === 'string' ? parsed.heartShards.slot2 : '',
          slot3: typeof parsed.heartShards?.slot3 === 'string' ? parsed.heartShards.slot3 : '',
        },
        masterHeartKey:
          typeof parsed.masterHeartKey === 'string' && parsed.masterHeartKey
            ? parsed.masterHeartKey
            : null,
        handShards: {
          slot1: typeof parsed.handShards?.slot1 === 'string' ? parsed.handShards.slot1 : '',
          slot2: typeof parsed.handShards?.slot2 === 'string' ? parsed.handShards.slot2 : '',
          slot3: typeof parsed.handShards?.slot3 === 'string' ? parsed.handShards.slot3 : '',
        },
        masterHandKey:
          typeof parsed.masterHandKey === 'string' && parsed.masterHandKey
            ? parsed.masterHandKey
            : null,
        brainShards: {
          slot1: typeof parsed.brainShards?.slot1 === 'string' ? parsed.brainShards.slot1 : '',
          slot2: typeof parsed.brainShards?.slot2 === 'string' ? parsed.brainShards.slot2 : '',
          slot3: typeof parsed.brainShards?.slot3 === 'string' ? parsed.brainShards.slot3 : '',
        },
        masterBrainKey:
          typeof parsed.masterBrainKey === 'string' && parsed.masterBrainKey
            ? parsed.masterBrainKey
            : null,
        canonName: typeof parsed.canonName === 'string' ? parsed.canonName : '',
        claimedByProof:
          parsed.claimedByProof && typeof parsed.claimedByProof === 'object'
            ? parsed.claimedByProof
            : {},
        sandboxStockOverrides:
          parsed.sandboxStockOverrides && typeof parsed.sandboxStockOverrides === 'object'
            ? parsed.sandboxStockOverrides
            : {},
        fortuneState: sanitizeFortuneState(parsed.fortuneState),
      });
    }

    // Seamless one-way read of any prior seals saved under the v0 key
    const legacyRaw = window.localStorage.getItem(LEGACY_SANCTUM_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as Partial<SanctumSealState>;
      return applyBypasses({
        ...DEFAULT_PERSISTED_STATE,
        seals: {
          heart: Boolean(legacy.heart),
          hand: Boolean(legacy.hand),
          brain: Boolean(legacy.brain),
        },
      });
    }
    return applyBypasses(DEFAULT_PERSISTED_STATE);
  } catch {
    return applyBypasses(DEFAULT_PERSISTED_STATE);
  }
}

export function saveSanctumState(state: SanctumPersistedState): void {
  try {
    window.localStorage.setItem(SANCTUM_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

export function loadSanctumSeals(): SanctumSealState {
  return loadSanctumState().seals;
}

export function saveSanctumSeals(seals: SanctumSealState): void {
  const current = loadSanctumState();
  saveSanctumState({ ...current, seals });
}

export interface SanctumVerifyResponse {
  valid: boolean;
  mode:
    | 'ledger'
    | 'local-sha256'
    | 'master-heart-key'
    | 'master-hand-key'
    | 'master-brain-key';
  masterHeartKey?: string;
  masterHandKey?: string;
  masterBrainKey?: string;
  error?: boolean;
}

export async function verifySanctumEngineKey(
  engine: SanctumEngineId,
  rawInput: string
): Promise<SanctumVerifyResponse> {
  const normalized = normalizeSanctumInput(rawInput);
  if (!normalized) {
    return { valid: false, mode: SANCTUM_LEDGER_URL ? 'ledger' : 'local-sha256' };
  }

  // Allow returning players to paste a forged Master Heart Key directly into Socket 1
  if (engine === 'heart' && MASTER_HEART_KEY_REGEX.test(normalized)) {
    const masterCheck = await verifyMasterHeartKey(normalized);
    if (masterCheck.valid && masterCheck.normalizedKey) {
      return {
        valid: true,
        mode: 'master-heart-key',
        masterHeartKey: masterCheck.normalizedKey,
      };
    }
    return { valid: false, mode: 'master-heart-key' };
  }

  // Allow returning players to paste a forged Master Hand Key directly into Socket 2
  if (engine === 'hand' && MASTER_HAND_KEY_REGEX.test(normalized)) {
    const masterCheck = await verifyMasterHandKey(normalized);
    if (masterCheck.valid && masterCheck.normalizedKey) {
      return {
        valid: true,
        mode: 'master-hand-key',
        masterHandKey: masterCheck.normalizedKey,
      };
    }
    return { valid: false, mode: 'master-hand-key' };
  }

  // Allow returning players to paste a forged Master Brain Key directly into Socket 3
  if (engine === 'brain' && MASTER_BRAIN_KEY_REGEX.test(normalized)) {
    const masterCheck = await verifyMasterBrainKey(normalized);
    if (masterCheck.valid && masterCheck.normalizedKey) {
      return {
        valid: true,
        mode: 'master-brain-key',
        masterBrainKey: masterCheck.normalizedKey,
      };
    }
    return { valid: false, mode: 'master-brain-key' };
  }

  const hash = await sha256Hex(normalized);
  return {
    valid: hash === SANCTUM_KEY_HASHES[engine],
    mode: 'local-sha256',
  };
}

export interface SanctumShippingAddress {
  recipientName: string;
  street1: string;
  street2: string;
  city: string;
  state: string;
  zip: string;
}

export interface SanctumLiveClaimPayload {
  action: 'claim';
  skuId: string;
  skuTitle: string;
  heartKey: string;
  handKey: string;
  brainKey: string;
  grandProof: string;
  email: string;
  canonName: string;
  shippingAddress: string;
  lang: SanctumLang;
}

export interface SanctumClaimResult {
  submitted: boolean;
  mode: 'live-ledger' | 'sandbox-preview';
  referenceCode: string;
  remaining?: number;
  errorMessage?: string;
}

export interface SanctumLiveInventoryItem {
  remaining: number;
  maxStock?: number;
  title?: string;
}

export interface SanctumLiveInventoryResult {
  ok: boolean;
  stock: Record<string, number> | null;
  items: Record<string, SanctumLiveInventoryItem> | null;
}

/**
 * Fetch live remaining inventory from Google Apps Script when SANCTUM_LEDGER_URL is configured.
 * Uses zero custom headers and redirect: 'follow' to avoid CORS preflight failures on GAS.
 * Marks ok: true ONLY when response.json() explicitly returns ok === true.
 */
export async function fetchLiveSanctumInventory(): Promise<SanctumLiveInventoryResult> {
  if (!SANCTUM_LEDGER_URL) return { ok: false, stock: null, items: null };
  try {
    const sep = SANCTUM_LEDGER_URL.includes('?') ? '&' : '?';
    const res = await fetch(`${SANCTUM_LEDGER_URL}${sep}action=inventory`, {
      method: 'GET',
      redirect: 'follow',
    });
    if (!res.ok) return { ok: false, stock: null, items: null };
    const data = (await res.json()) as unknown;

    if (!data || typeof data !== 'object') {
      return { ok: false, stock: null, items: null };
    }

    const obj = data as Record<string, unknown>;
    if (obj.ok !== true) {
      return { ok: false, stock: null, items: null };
    }

    const skuCodeToId = new Map<string, string>(
      SANCTUM_TREASURES.map((item) => [item.skuCode.toUpperCase(), item.id])
    );
    const resolveKey = (rawKey: string): string => {
      const trimmed = rawKey.trim();
      return skuCodeToId.get(trimmed.toUpperCase()) || trimmed;
    };

    const map: Record<string, number> = {};
    const itemsMap: Record<string, SanctumLiveInventoryItem> = {};
    const source =
      (obj.items && typeof obj.items === 'object' && obj.items) ||
      (obj.inventory && typeof obj.inventory === 'object' && obj.inventory) ||
      (obj.stock && typeof obj.stock === 'object' && obj.stock) ||
      (obj.skus && typeof obj.skus === 'object' && obj.skus) ||
      obj;

    if (Array.isArray(source)) {
      source.forEach((row) => {
        if (row && typeof row === 'object') {
          const r = row as Record<string, unknown>;
          const rawId = String(r.skuId || r.id || r.skuCode || r.sku || '');
          const rem = Number(r.remaining ?? r.remainingStock ?? r.stock);
          const max = Number(r.maxStock ?? r.totalStock);
          const title = typeof r.title === 'string' ? r.title.trim() : '';
          if (rawId && Number.isFinite(rem)) {
            const key = resolveKey(rawId);
            const safeRem = Math.max(0, rem);
            map[key] = safeRem;
            itemsMap[key] = {
              remaining: safeRem,
              ...(Number.isFinite(max) && max > 0 ? { maxStock: Math.max(1, max) } : {}),
              ...(title ? { title } : {}),
            };
          }
        }
      });
    } else {
      Object.entries(source as Record<string, unknown>).forEach(([k, v]) => {
        const record = v && typeof v === 'object' ? (v as Record<string, unknown>) : null;
        const rem =
          typeof v === 'number'
            ? v
            : record
              ? Number(record.remaining ?? record.remainingStock ?? record.stock)
              : NaN;
        const max = record ? Number(record.maxStock ?? record.totalStock) : NaN;
        const title = record && typeof record.title === 'string' ? record.title.trim() : '';
        if (Number.isFinite(rem)) {
          const key = resolveKey(k);
          const safeRem = Math.max(0, rem);
          map[key] = safeRem;
          itemsMap[key] = {
            remaining: safeRem,
            ...(Number.isFinite(max) && max > 0 ? { maxStock: Math.max(1, max) } : {}),
            ...(title ? { title } : {}),
          };
        }
      });
    }

    return { ok: true, stock: map, items: itemsMap };
  } catch {
    return { ok: false, stock: null, items: null };
  }
}

/**
 * Submit a Vault Breaker treasure claim to Google Apps Script using a CORS-safe simple POST
 * (Content-Type: text/plain;charset=utf-8 + redirect: 'follow') so browsers never trigger a
 * failing OPTIONS preflight. Surfaces exact server result.error messages whenever ok === false.
 */
export async function submitSanctumLiveClaim(
  payload: SanctumLiveClaimPayload
): Promise<SanctumClaimResult> {
  const referenceCode = `UNBROKEN-3E-${payload.grandProof}`;

  if (SANCTUM_LEDGER_URL) {
    try {
      const response = await fetch(SANCTUM_LEDGER_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();
      let data: {
        ok?: boolean;
        success?: boolean;
        remaining?: number;
        error?: string;
        message?: string;
        referenceCode?: string;
      } | null = null;

      try {
        data = JSON.parse(rawText) as {
          ok?: boolean;
          success?: boolean;
          remaining?: number;
          error?: string;
          message?: string;
          referenceCode?: string;
        };
      } catch {
        data = null;
      }

      if (!data) {
        return {
          submitted: false,
          mode: 'live-ledger',
          referenceCode,
          errorMessage: !response.ok
            ? `Live ledger returned HTTP ${response.status}.`
            : 'Unexpected non-JSON response from live ledger.',
        };
      }

      const ok = data.ok === true || (data.ok === undefined && data.success === true);
      if (!ok) {
        return {
          submitted: false,
          mode: 'live-ledger',
          referenceCode,
          errorMessage: data.error || data.message || 'Claim was rejected by the live ledger.',
        };
      }

      return {
        submitted: true,
        mode: 'live-ledger',
        referenceCode: data.referenceCode || referenceCode,
        remaining: typeof data.remaining === 'number' ? Math.max(0, data.remaining) : undefined,
      };
    } catch (err) {
      const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
      return {
        submitted: false,
        mode: 'live-ledger',
        referenceCode,
        errorMessage: `Unable to reach live ledger endpoint${detail}.`,
      };
    }
  }

  return {
    submitted: true,
    mode: 'sandbox-preview',
    referenceCode,
  };
}

export const SANCTUM_PORTAL_TRAILS: SanctumPortalTrail[] = [
  {
    id: 'brain',
    emoji: '🚀',
    name: "Mr. Green's Brain Blaster",
    url: 'https://brainsblaster.com/',
    engineTag: {
      en: 'Engine III · Brain Trail',
      es: 'Motor III · Rastro del Cerebro',
    },
    clueNote: {
      en: 'Arcade science & reason signal',
      es: 'Señal arcade de ciencia y razón',
    },
  },
  {
    id: 'hand',
    emoji: '🧬',
    name: "Mr. Green's Evo Crush",
    url: 'https://evocrush.com/',
    engineTag: {
      en: 'Engine II · Hand Trail',
      es: 'Motor II · Rastro de la Mano',
    },
    clueNote: {
      en: 'Adaptive craft & iron endurance',
      es: 'Oficio adaptativo y temple de hierro',
    },
  },
  {
    id: 'heart',
    emoji: '🏛️',
    name: 'The Living Arch',
    url: 'https://living-arch.com/',
    engineTag: {
      en: 'Engine I · Heart Trail',
      es: 'Motor I · Rastro del Corazón',
    },
    clueNote: {
      en: 'Tactical siege & hearthstone oath',
      es: 'Asedio táctico y juramento del hogar',
    },
  },
];

/**
 * Exact 41-SKU / 115-Claim Vault Inventory:
 * - 4 Mythic Crown Jewels (1 of 1 each = 4 claims)
 * - 4 Popular Brand $5 Digital Gift Cards (3 of 3 each = 12 claims)
 * - 18 Signed Paperback & Print Shelf (3 of 3 each = 54 claims)
 * - 15 Instant ElevenLabs Audiobooks (3 of 3 each = 45 claims)
 * Total: 41 SKUs · 115 Claims
 */
export const SANCTUM_TREASURES: SanctumTreasureSku[] = [
  // =========================================================================
  // 1. CROWN JEWEL MYTHIC RESERVE — 4 SKUs / 4 Claims (1 of 1 Remaining)
  // =========================================================================
  {
    id: 'LA-PRT-EN',
    skuCode: 'LA-PRT-EN',
    category: 'mythic',
    subGroup: { en: 'Crown Jewel · Signed Print', es: 'Joya de la Corona · Impreso Firmado' },
    title: {
      en: 'The Living Arch: Books 1–3 Omnibus — Signed Paperback (EN)',
      es: 'The Living Arch: Books 1–3 Omnibus — Signed Paperback (EN)',
    },
    subtitle: {
      en: 'Numbered 1-of-1 Mythic Reserve omnibus edition hand-signed & Kintsugi stamped.',
      es: 'Ómnibus Mítico 1 de 1 numerado, firmado a mano y con sello Kintsugi.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: true,
    totalStock: 1,
    remainingStock: 1,
  },
  {
    id: 'LA-PRT-ES',
    skuCode: 'LA-PRT-ES',
    category: 'mythic',
    subGroup: { en: 'Crown Jewel · Signed Print', es: 'Joya de la Corona · Impreso Firmado' },
    title: {
      en: 'El Arco Viviente: Libros 1–3 Ómnibus — Rústica Firmada (ES)',
      es: 'El Arco Viviente: Libros 1–3 Ómnibus — Rústica Firmada (ES)',
    },
    subtitle: {
      en: 'Single 1-of-1 Spanish Mythic omnibus print reserve with author archival inscription.',
      es: 'Única reserva mítica ómnibus 1 de 1 en español con dedicatoria de archivo del autor.',
    },
    language: 'es',
    fulfillment: 'us-shipping',
    isMythic: true,
    totalStock: 1,
    remainingStock: 1,
  },
  {
    id: 'LA-AUD-EN',
    skuCode: 'LA-AUD-EN',
    category: 'mythic',
    subGroup: { en: 'Crown Jewel · ElevenLabs Audio', es: 'Joya de la Corona · Audio ElevenLabs' },
    title: {
      en: 'The Living Arch: Books 1–3 Omnibus — ElevenLabs Audiobook (EN)',
      es: 'The Living Arch: Books 1–3 Omnibus — ElevenLabs Audiobook (EN)',
    },
    subtitle: {
      en: '1-of-1 Mythic omnibus audio master unlock delivered worldwide upon ledger verification.',
      es: 'Desbloqueo maestro de audiolibro ómnibus mítico 1 de 1 entregado globalmente.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: true,
    totalStock: 1,
    remainingStock: 1,
  },
  {
    id: 'LA-AUD-ES',
    skuCode: 'LA-AUD-ES',
    category: 'mythic',
    subGroup: { en: 'Crown Jewel · ElevenLabs Audio', es: 'Joya de la Corona · Audio ElevenLabs' },
    title: {
      en: 'El Arco Viviente: Libros 1–3 Ómnibus — Audiolibro ElevenLabs (ES)',
      es: 'El Arco Viviente: Libros 1–3 Ómnibus — Audiolibro ElevenLabs (ES)',
    },
    subtitle: {
      en: '1-of-1 Spanish ElevenLabs omnibus master release for global instant dispatch.',
      es: 'Lanzamiento maestro ómnibus 1 de 1 en español por ElevenLabs con entrega global.',
    },
    language: 'es',
    fulfillment: 'global-instant',
    isMythic: true,
    totalStock: 1,
    remainingStock: 1,
  },

  // =========================================================================
  // 2. $5 POPULAR BRAND DIGITAL GIFT CARDS — 4 SKUs / 12 Claims (3 of 3)
  // =========================================================================
  {
    id: 'GC-SBUX',
    skuCode: 'GC-SBUX',
    category: 'giftcard',
    subGroup: { en: 'Global Digital Gift Card · $5', es: 'Tarjeta Digital Global · $5' },
    title: {
      en: '$5 Starbucks Digital Gift Card',
      es: '$5 Starbucks Digital Gift Card',
    },
    subtitle: {
      en: 'Dispatched via verified ledger email after claim confirmation.',
      es: 'Enviada por correo del registro verificado tras confirmar el reclamo.',
    },
    language: 'global',
    fulfillment: 'digital-card',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'GC-AMZN',
    skuCode: 'GC-AMZN',
    category: 'giftcard',
    subGroup: { en: 'Global Digital Gift Card · $5', es: 'Tarjeta Digital Global · $5' },
    title: {
      en: '$5 Amazon Digital Gift Card',
      es: '$5 Amazon Digital Gift Card',
    },
    subtitle: {
      en: 'Verified digital claim code dispatched directly by Unbroken Press ledger.',
      es: 'Código digital verificado enviado directamente desde el registro de Unbroken Press.',
    },
    language: 'global',
    fulfillment: 'digital-card',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'GC-TRGT',
    skuCode: 'GC-TRGT',
    category: 'giftcard',
    subGroup: { en: 'Global Digital Gift Card · $5', es: 'Tarjeta Digital Global · $5' },
    title: {
      en: '$5 Target Digital Gift Card',
      es: '$5 Target Digital Gift Card',
    },
    subtitle: {
      en: 'Redeemable online or in-store; issued through the verified claim desk.',
      es: 'Canjeable en línea o en tienda; emitida por el despacho verificado.',
    },
    language: 'global',
    fulfillment: 'digital-card',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'GC-PLAY',
    skuCode: 'GC-PLAY',
    category: 'giftcard',
    subGroup: { en: 'Global Digital Gift Card · $5', es: 'Tarjeta Digital Global · $5' },
    title: {
      en: '$5 Google Play / Apple Digital Gift Card',
      es: '$5 Google Play / Apple Digital Gift Card',
    },
    subtitle: {
      en: 'Select Google Play or Apple store credit during verified claim fulfillment.',
      es: 'Elige crédito de Google Play o Apple al completar el reclamo verificado.',
    },
    language: 'global',
    fulfillment: 'digital-card',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // =========================================================================
  // 3. SIGNED PAPERBACK & PRINT SHELF — 18 SKUs / 54 Claims (3 of 3, US Shipping)
  // =========================================================================
  // Signed English Core Fiction — The Unbroken Mark (6 SKUs)
  {
    id: 'FIC-PRT-EN-1',
    skuCode: 'FIC-PRT-EN-1',
    category: 'print',
    subGroup: { en: 'The Unbroken Mark (EN) · Signed', es: 'The Unbroken Mark (EN) · Firmado' },
    title: {
      en: 'Unbroken, Uncrowned (The Unbroken Mark, Book 1 — Signed)',
      es: 'Unbroken, Uncrowned (The Unbroken Mark, Book 1 — Signed)',
    },
    subtitle: {
      en: 'Book 1 of The Unbroken Mark saga, hand-signed by CJ Green.',
      es: 'Libro 1 de la saga The Unbroken Mark, firmado a mano por CJ Green.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-PRT-EN-2',
    skuCode: 'FIC-PRT-EN-2',
    category: 'print',
    subGroup: { en: 'The Unbroken Mark (EN) · Signed', es: 'The Unbroken Mark (EN) · Firmado' },
    title: {
      en: 'Chainbreak (The Unbroken Mark, Book 2 — Signed)',
      es: 'Chainbreak (The Unbroken Mark, Book 2 — Signed)',
    },
    subtitle: {
      en: 'Book 2 of The Unbroken Mark saga, hand-signed from Phoenix archive stock.',
      es: 'Libro 2 de la saga The Unbroken Mark, firmado a mano del archivo de Phoenix.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-PRT-EN-3',
    skuCode: 'FIC-PRT-EN-3',
    category: 'print',
    subGroup: { en: 'The Unbroken Mark (EN) · Signed', es: 'The Unbroken Mark (EN) · Firmado' },
    title: {
      en: 'The Honest Mark (The Unbroken Mark, Book 3 — Signed)',
      es: 'The Honest Mark (The Unbroken Mark, Book 3 — Signed)',
    },
    subtitle: {
      en: 'Book 3 of The Unbroken Mark saga, hand-signed collector paperback.',
      es: 'Libro 3 de la saga The Unbroken Mark en rústica de colección firmada.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-PRT-EN-4',
    skuCode: 'FIC-PRT-EN-4',
    category: 'print',
    subGroup: { en: 'The Unbroken Mark (EN) · Signed', es: 'The Unbroken Mark (EN) · Firmado' },
    title: {
      en: 'Cold Iron Road (The Unbroken Mark, Book 4 — Signed)',
      es: 'Cold Iron Road (The Unbroken Mark, Book 4 — Signed)',
    },
    subtitle: {
      en: 'Book 4 of The Unbroken Mark saga, signed by the author.',
      es: 'Libro 4 de la saga The Unbroken Mark, firmado por el autor.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-PRT-EN-5',
    skuCode: 'FIC-PRT-EN-5',
    category: 'print',
    subGroup: { en: 'The Unbroken Mark (EN) · Signed', es: 'The Unbroken Mark (EN) · Firmado' },
    title: {
      en: "Thunder's Anvil (The Unbroken Mark, Book 5 — Signed)",
      es: "Thunder's Anvil (The Unbroken Mark, Book 5 — Signed)",
    },
    subtitle: {
      en: 'Book 5 of The Unbroken Mark saga, signed for Vault Breakers.',
      es: 'Libro 5 de la saga The Unbroken Mark, firmado para Rompebóvedas.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-PRT-EN-6',
    skuCode: 'FIC-PRT-EN-6',
    category: 'print',
    subGroup: { en: 'The Unbroken Mark (EN) · Signed', es: 'The Unbroken Mark (EN) · Firmado' },
    title: {
      en: 'The Star-Iron Cable (The Unbroken Mark, Book 6 — Signed)',
      es: 'The Star-Iron Cable (The Unbroken Mark, Book 6 — Signed)',
    },
    subtitle: {
      en: 'Book 6 of The Unbroken Mark saga, hand-signed collector edition.',
      es: 'Libro 6 de la saga The Unbroken Mark, edición de colección firmada.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // Signed Spanish Core Fiction — La Marca Firme (3 SKUs)
  {
    id: 'FIC-PRT-ES-1',
    skuCode: 'FIC-PRT-ES-1',
    category: 'print',
    subGroup: { en: 'La Marca Firme (ES) · Signed', es: 'La Marca Firme (ES) · Firmado' },
    title: {
      en: 'Inquebrantable, Sin Corona (La Marca Firme, Libro 1 — Firmado ES)',
      es: 'Inquebrantable, Sin Corona (La Marca Firme, Libro 1 — Firmado ES)',
    },
    subtitle: {
      en: 'Official Spanish Book 1 paperback hand-signed by CJ Green.',
      es: 'Edición oficial en español del Libro 1 firmada a mano por CJ Green.',
    },
    language: 'es',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-PRT-ES-2',
    skuCode: 'FIC-PRT-ES-2',
    category: 'print',
    subGroup: { en: 'La Marca Firme (ES) · Signed', es: 'La Marca Firme (ES) · Firmado' },
    title: {
      en: 'Rompocadenas (La Marca Firme, Libro 2 — Firmado ES)',
      es: 'Rompocadenas (La Marca Firme, Libro 2 — Firmado ES)',
    },
    subtitle: {
      en: 'Official Spanish Book 2 paperback hand-signed from the vault.',
      es: 'Segunda entrega en español firmada a mano desde la bóveda.',
    },
    language: 'es',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-PRT-ES-3',
    skuCode: 'FIC-PRT-ES-3',
    category: 'print',
    subGroup: { en: 'La Marca Firme (ES) · Signed', es: 'La Marca Firme (ES) · Firmado' },
    title: {
      en: 'La Marca Limpia (La Marca Firme, Libro 3 — Firmado ES)',
      es: 'La Marca Limpia (La Marca Firme, Libro 3 — Firmado ES)',
    },
    subtitle: {
      en: 'Official Spanish Book 3 paperback from the signed collector shelf.',
      es: 'Tercer volumen en español reservado en la bóveda de colección.',
    },
    language: 'es',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // Signed English Nonfiction — The Clanker Series (3 SKUs)
  {
    id: 'NF-PRT-EN-1',
    skuCode: 'NF-PRT-EN-1',
    category: 'print',
    subGroup: { en: 'The Clanker Series (EN) · Signed', es: 'The Clanker Series (EN) · Firmado' },
    title: {
      en: "Don't Blame the Clanker (The Clanker Series, Book 1 — Signed)",
      es: "Don't Blame the Clanker (The Clanker Series, Book 1 — Signed)",
    },
    subtitle: {
      en: 'Book 1 of The Clanker Series, signed by CJ & Sandra Green.',
      es: 'Libro 1 de The Clanker Series, firmado por CJ y Sandra Green.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-PRT-EN-2',
    skuCode: 'NF-PRT-EN-2',
    category: 'print',
    subGroup: { en: 'The Clanker Series (EN) · Signed', es: 'The Clanker Series (EN) · Firmado' },
    title: {
      en: 'Hey Clanker? (The Clanker Series, Book 2 — Signed)',
      es: 'Hey Clanker? (The Clanker Series, Book 2 — Signed)',
    },
    subtitle: {
      en: 'Book 2 of The Clanker Series, hand-signed collector paperback.',
      es: 'Libro 2 de The Clanker Series, edición firmada por los autores.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-PRT-EN-3',
    skuCode: 'NF-PRT-EN-3',
    category: 'print',
    subGroup: { en: 'The Clanker Series (EN) · Signed', es: 'The Clanker Series (EN) · Firmado' },
    title: {
      en: 'Hey Clanker, How Many Acorns Does One Squirrel Need? (Book 3 — Signed)',
      es: 'Hey Clanker, How Many Acorns Does One Squirrel Need? (Book 3 — Signed)',
    },
    subtitle: {
      en: 'Book 3 of The Clanker Series, signed print edition for US delivery.',
      es: 'Libro 3 de The Clanker Series, edición impresa firmada para envío en EE. UU.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // Signed Spanish Nonfiction — Serie Clanker (3 SKUs)
  {
    id: 'NF-PRT-ES-1',
    skuCode: 'NF-PRT-ES-1',
    category: 'print',
    subGroup: { en: 'Serie Clanker (ES) · Signed', es: 'Serie Clanker (ES) · Firmado' },
    title: {
      en: 'No Culpes al Clanker (Serie Clanker, Libro 1 — Firmado ES)',
      es: 'No Culpes al Clanker (Serie Clanker, Libro 1 — Firmado ES)',
    },
    subtitle: {
      en: 'Spanish Book 1 of Serie Clanker, hand-signed from the archive.',
      es: 'Libro 1 en español de la Serie Clanker, firmado a mano del archivo.',
    },
    language: 'es',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-PRT-ES-2',
    skuCode: 'NF-PRT-ES-2',
    category: 'print',
    subGroup: { en: 'Serie Clanker (ES) · Signed', es: 'Serie Clanker (ES) · Firmado' },
    title: {
      en: '¿Oye, Clanker? (Serie Clanker, Libro 2 — Firmado ES)',
      es: '¿Oye, Clanker? (Serie Clanker, Libro 2 — Firmado ES)',
    },
    subtitle: {
      en: 'Spanish Book 2 of Serie Clanker, signed collector paperback.',
      es: 'Libro 2 en español de la Serie Clanker, edición firmada.',
    },
    language: 'es',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-PRT-ES-3',
    skuCode: 'NF-PRT-ES-3',
    category: 'print',
    subGroup: { en: 'Serie Clanker (ES) · Signed', es: 'Serie Clanker (ES) · Firmado' },
    title: {
      en: 'Oye, Clanker, ¿Cuántas Bellotas Necesita una Sola Ardilla? (Libro 3 — Firmado ES)',
      es: 'Oye, Clanker, ¿Cuántas Bellotas Necesita una Sola Ardilla? (Libro 3 — Firmado ES)',
    },
    subtitle: {
      en: 'Spanish Book 3 of Serie Clanker, hand-signed collector edition.',
      es: 'Libro 3 en español de la Serie Clanker, edición firmada a mano.',
    },
    language: 'es',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // Signed Comics / Story Companions & Graphic Novel (3 SKUs)
  {
    id: 'COM-PRT-1',
    skuCode: 'COM-PRT-1',
    category: 'print',
    subGroup: { en: 'Coloring & Story Companion · Signed', es: 'Compañero de Historia e Ilustración · Firmado' },
    title: {
      en: 'Heroes of the Living Arch: Coloring & Story Companion (Signed)',
      es: 'Heroes of the Living Arch: Coloring & Story Companion (Signed)',
    },
    subtitle: {
      en: 'Signed illustrated story & coloring companion shipped from Unbroken Press.',
      es: 'Compañero ilustrado de historias para colorear firmado por el creador.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'COM-PRT-2',
    skuCode: 'COM-PRT-2',
    category: 'print',
    subGroup: { en: 'Workshop & Science Companion · Signed', es: 'Compañero de Taller y Ciencia · Firmado' },
    title: {
      en: 'Hey Clanker! Workshop & Science Coloring Companion (Signed)',
      es: 'Hey Clanker! Workshop & Science Coloring Companion (Signed)',
    },
    subtitle: {
      en: 'Signed hands-on workshop & science coloring companion from the vault.',
      es: 'Compañero de taller y ciencia para colorear firmado desde la bóveda.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'GN-PRT-1',
    skuCode: 'GN-PRT-1',
    category: 'print',
    subGroup: { en: 'Graphic Novel · Signed', es: 'Novela Gráfica · Firmado' },
    title: {
      en: 'Unbroken, Uncrowned: The Graphic Novel — Vol. 1: The Red Scarf Trail (Signed)',
      es: 'Unbroken, Uncrowned: The Graphic Novel — Vol. 1: The Red Scarf Trail (Signed)',
    },
    subtitle: {
      en: 'Full-color Volume 1 Graphic Novel hand-signed and sealed for US dispatch.',
      es: 'Novela gráfica Volumen 1 a todo color, firmada y sellada para envío en EE. UU.',
    },
    language: 'en',
    fulfillment: 'us-shipping',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // =========================================================================
  // 4. INSTANT ELEVENLABS AUDIOBOOKS — 15 SKUs / 45 Claims (3 of 3, Global)
  // =========================================================================
  // 6 English Core Fiction ElevenLabs Audiobooks
  {
    id: 'FIC-AUD-EN-1',
    skuCode: 'FIC-AUD-EN-1',
    category: 'audio',
    subGroup: { en: 'The Unbroken Mark (EN) · Audio', es: 'The Unbroken Mark (EN) · Audio' },
    title: {
      en: 'Unbroken, Uncrowned (Book 1 — ElevenLabs Audiobook)',
      es: 'Unbroken, Uncrowned (Book 1 — ElevenLabs Audiobook)',
    },
    subtitle: {
      en: 'Complete Book 1 ElevenLabs audiobook dispatched globally via verified claim.',
      es: 'Audiolibro completo del Libro 1 en ElevenLabs entregado globalmente.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-AUD-EN-2',
    skuCode: 'FIC-AUD-EN-2',
    category: 'audio',
    subGroup: { en: 'The Unbroken Mark (EN) · Audio', es: 'The Unbroken Mark (EN) · Audio' },
    title: {
      en: 'Chainbreak (Book 2 — ElevenLabs Audiobook)',
      es: 'Chainbreak (Book 2 — ElevenLabs Audiobook)',
    },
    subtitle: {
      en: 'Full Studio ElevenLabs Book 2 performance with global instant access.',
      es: 'Interpretación completa ElevenLabs del Libro 2 con acceso global.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-AUD-EN-3',
    skuCode: 'FIC-AUD-EN-3',
    category: 'audio',
    subGroup: { en: 'The Unbroken Mark (EN) · Audio', es: 'The Unbroken Mark (EN) · Audio' },
    title: {
      en: 'The Honest Mark (Book 3 — ElevenLabs Audiobook)',
      es: 'The Honest Mark (Book 3 — ElevenLabs Audiobook)',
    },
    subtitle: {
      en: 'Unabridged Book 3 English ElevenLabs edition for worldwide listeners.',
      es: 'Edición íntegra del Libro 3 en inglés de ElevenLabs para todo el mundo.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-AUD-EN-4',
    skuCode: 'FIC-AUD-EN-4',
    category: 'audio',
    subGroup: { en: 'The Unbroken Mark (EN) · Audio', es: 'The Unbroken Mark (EN) · Audio' },
    title: {
      en: 'Cold Iron Road (Book 4 — ElevenLabs Audiobook)',
      es: 'Cold Iron Road (Book 4 — ElevenLabs Audiobook)',
    },
    subtitle: {
      en: 'Dramatic Book 4 ElevenLabs narration for instant international download.',
      es: 'Narración dramática del Libro 4 en ElevenLabs para descarga global.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-AUD-EN-5',
    skuCode: 'FIC-AUD-EN-5',
    category: 'audio',
    subGroup: { en: 'The Unbroken Mark (EN) · Audio', es: 'The Unbroken Mark (EN) · Audio' },
    title: {
      en: "Thunder's Anvil (Book 5 — ElevenLabs Audiobook)",
      es: "Thunder's Anvil (Book 5 — ElevenLabs Audiobook)",
    },
    subtitle: {
      en: 'Unabridged Book 5 English audio master delivered globally after verification.',
      es: 'Master de audio del Libro 5 en inglés entregado globalmente.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-AUD-EN-6',
    skuCode: 'FIC-AUD-EN-6',
    category: 'audio',
    subGroup: { en: 'The Unbroken Mark (EN) · Audio', es: 'The Unbroken Mark (EN) · Audio' },
    title: {
      en: 'The Star-Iron Cable (Book 6 — ElevenLabs Audiobook)',
      es: 'The Star-Iron Cable (Book 6 — ElevenLabs Audiobook)',
    },
    subtitle: {
      en: 'Full Book 6 ElevenLabs audiobook ready for global instant download.',
      es: 'Audiolibro completo del Libro 6 en ElevenLabs para descarga global.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // 3 English Nonfiction ElevenLabs Audiobooks — The Clanker Series
  {
    id: 'NF-AUD-EN-1',
    skuCode: 'NF-AUD-EN-1',
    category: 'audio',
    subGroup: { en: 'The Clanker Series (EN) · Audio', es: 'The Clanker Series (EN) · Audio' },
    title: {
      en: "Don't Blame the Clanker (Book 1 — ElevenLabs Audiobook)",
      es: "Don't Blame the Clanker (Book 1 — ElevenLabs Audiobook)",
    },
    subtitle: {
      en: 'Book 1 ElevenLabs audio edition ready for instant global download.',
      es: 'Edición de audio del Libro 1 lista para descarga global instantánea.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-AUD-EN-2',
    skuCode: 'NF-AUD-EN-2',
    category: 'audio',
    subGroup: { en: 'The Clanker Series (EN) · Audio', es: 'The Clanker Series (EN) · Audio' },
    title: {
      en: 'Hey Clanker? (Book 2 — ElevenLabs Audiobook)',
      es: 'Hey Clanker? (Book 2 — ElevenLabs Audiobook)',
    },
    subtitle: {
      en: 'Complete Book 2 English ElevenLabs nonfiction volume delivered worldwide.',
      es: 'Volumen completo de no ficción Libro 2 en inglés por ElevenLabs.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-AUD-EN-3',
    skuCode: 'NF-AUD-EN-3',
    category: 'audio',
    subGroup: { en: 'The Clanker Series (EN) · Audio', es: 'The Clanker Series (EN) · Audio' },
    title: {
      en: 'Hey Clanker, How Many Acorns Does One Squirrel Need? (Book 3 — Audiobook)',
      es: 'Hey Clanker, How Many Acorns Does One Squirrel Need? (Book 3 — Audiobook)',
    },
    subtitle: {
      en: 'Book 3 ElevenLabs audiobook delivered globally for curious minds.',
      es: 'Audiolibro del Libro 3 en ElevenLabs entregado globalmente.',
    },
    language: 'en',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // 3 Spanish Core Fiction ElevenLabs Audiobooks — La Marca Firme
  {
    id: 'FIC-AUD-ES-1',
    skuCode: 'FIC-AUD-ES-1',
    category: 'audio',
    subGroup: { en: 'La Marca Firme (ES) · Audio', es: 'La Marca Firme (ES) · Audio' },
    title: {
      en: 'Inquebrantable, Sin Corona (Libro 1 — Audiolibro ElevenLabs ES)',
      es: 'Inquebrantable, Sin Corona (Libro 1 — Audiolibro ElevenLabs ES)',
    },
    subtitle: {
      en: 'Full Spanish ElevenLabs voice production for instant worldwide download.',
      es: 'Producción completa de voz ElevenLabs en español con descarga global.',
    },
    language: 'es',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-AUD-ES-2',
    skuCode: 'FIC-AUD-ES-2',
    category: 'audio',
    subGroup: { en: 'La Marca Firme (ES) · Audio', es: 'La Marca Firme (ES) · Audio' },
    title: {
      en: 'Rompocadenas (Libro 2 — Audiolibro ElevenLabs ES)',
      es: 'Rompocadenas (Libro 2 — Audiolibro ElevenLabs ES)',
    },
    subtitle: {
      en: 'Second Spanish saga volume mastered with ElevenLabs audio.',
      es: 'Segundo volumen de la saga en español masterizado con ElevenLabs.',
    },
    language: 'es',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'FIC-AUD-ES-3',
    skuCode: 'FIC-AUD-ES-3',
    category: 'audio',
    subGroup: { en: 'La Marca Firme (ES) · Audio', es: 'La Marca Firme (ES) · Audio' },
    title: {
      en: 'La Marca Limpia (Libro 3 — Audiolibro ElevenLabs ES)',
      es: 'La Marca Limpia (Libro 3 — Audiolibro ElevenLabs ES)',
    },
    subtitle: {
      en: 'Third Spanish fiction audiobook unlocked globally upon verification.',
      es: 'Tercer audiolibro de ficción en español desbloqueado globalmente.',
    },
    language: 'es',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },

  // 3 Spanish Nonfiction ElevenLabs Audiobooks — Serie Clanker
  {
    id: 'NF-AUD-ES-1',
    skuCode: 'NF-AUD-ES-1',
    category: 'audio',
    subGroup: { en: 'Serie Clanker (ES) · Audio', es: 'Serie Clanker (ES) · Audio' },
    title: {
      en: 'No Culpes al Clanker (Libro 1 — Audiolibro ElevenLabs ES)',
      es: 'No Culpes al Clanker (Libro 1 — Audiolibro ElevenLabs ES)',
    },
    subtitle: {
      en: 'Spanish Book 1 Serie Clanker audiobook for global instant delivery.',
      es: 'Audiolibro en español del Libro 1 de Serie Clanker con entrega global.',
    },
    language: 'es',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-AUD-ES-2',
    skuCode: 'NF-AUD-ES-2',
    category: 'audio',
    subGroup: { en: 'Serie Clanker (ES) · Audio', es: 'Serie Clanker (ES) · Audio' },
    title: {
      en: '¿Oye, Clanker? (Libro 2 — Audiolibro ElevenLabs ES)',
      es: '¿Oye, Clanker? (Libro 2 — Audiolibro ElevenLabs ES)',
    },
    subtitle: {
      en: 'Complete Spanish Book 2 Serie Clanker audio master delivered worldwide.',
      es: 'Master completo del Libro 2 de Serie Clanker entregado a todo el mundo.',
    },
    language: 'es',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
  {
    id: 'NF-AUD-ES-3',
    skuCode: 'NF-AUD-ES-3',
    category: 'audio',
    subGroup: { en: 'Serie Clanker (ES) · Audio', es: 'Serie Clanker (ES) · Audio' },
    title: {
      en: 'Oye, Clanker, ¿Cuántas Bellotas Necesita una Sola Ardilla? (Libro 3 — Audiolibro ElevenLabs ES)',
      es: 'Oye, Clanker, ¿Cuántas Bellotas Necesita una Sola Ardilla? (Libro 3 — Audiolibro ElevenLabs ES)',
    },
    subtitle: {
      en: 'Spanish Book 3 Serie Clanker audiobook delivered globally.',
      es: 'Audiolibro en español del Libro 3 de Serie Clanker con entrega global.',
    },
    language: 'es',
    fulfillment: 'global-instant',
    isMythic: false,
    totalStock: 3,
    remainingStock: 3,
  },
];

export const SANCTUM_TOTAL_SKUS = SANCTUM_TREASURES.length; // 41
export const SANCTUM_TOTAL_CLAIMS = SANCTUM_TREASURES.reduce(
  (sum, item) => sum + item.totalStock,
  0
); // 115

export interface SanctumCopyBundle {
  kicker: string;
  title: string;
  subtitle: string;
  calmLightsOn: string;
  calmLightsOff: string;
  audioMuted: string;
  audioPlaying: string;
  closeLabel: string;
  crtLabel: string;
  crtSub: string;
  crtPaused: string;
  sealsHeading: string;
  sealsSub: string;
  sealsProgress: (unlocked: number) => string;
  sockets: Record<
    SanctumEngineId,
    {
      title: string;
      roman: string;
      placeholder: string;
      verifyBtn: string;
      verifyingBtn: string;
      unlockedBadge: string;
      lockedBadge: string;
      successMsg: string;
      failMsg: string;
      errorMsg: string;
    }
  >;
  trailsHeading: string;
  trailsSub: string;
  openTrail: string;
  candyHeading: string;
  candySub: string;
  sealedGlassBanner: string;
  sealedGlassSub: string;
  unlockedGlassBanner: string;
  unlockedGlassSub: string;
  filters: Record<SanctumFilterId, string>;
  sectionHeaders: Record<
    SanctumShelfCategory,
    {
      title: string;
      subtitle: string;
      badge: string;
    }
  >;
  remainingLabel: (rem: number, total: number) => string;
  fulfillmentTags: {
    'us-shipping': string;
    'global-instant': string;
    'digital-card': string;
  };
  langTags: {
    en: string;
    es: string;
    global: string;
  };
  selectToClaim: string;
  lockedItemBtn: string;
  prestigeHeading: string;
  prestigeBadge: string;
  prestigeSub: string;
  prestigeItems: { title: string; desc: string }[];
  claimModalTitle: string;
  claimModalSub: string;
  claimNameLabel: string;
  claimNamePlaceholder: string;
  claimEmailLabel: string;
  claimEmailPlaceholder: string;
  claimSubmitBtn: string;
  claimCancelBtn: string;
  claimDoneTitle: string;
  claimDoneBody: string;
  claimRefLabel: string;
  noFilterMatches: string;
  footerLegalNote: string;
}

export const SANCTUM_COPY: Record<SanctumLang, SanctumCopyBundle> = {
  en: {
    kicker: 'PRIVATE ARCHIVE · NOIR KINTSUGI BACK-ROOM PARLOR',
    title: 'The Three-Engine Sanctum & Grand Candy Shop',
    subtitle:
      'Step behind the velvet blinds. Verify all three World Engine seals forged across our interactive realms to unseal the armored glass and claim 1 live treasure plus your eternal Vault Breaker Prestige Pack.',
    calmLightsOn: 'Calm Lights: On',
    calmLightsOff: 'Calm Lights',
    audioMuted: 'Mute',
    audioPlaying: 'Music Box On',
    closeLabel: 'Leave Sanctum',
    crtLabel: 'CH. 03 · 1929 PARLOR CRT',
    crtSub: 'Skeleton Waltz · Procedural Silhouette',
    crtPaused: 'Paused (Calm Mode)',
    sealsHeading: 'The Three Forged Engine Keyholes',
    sealsSub:
      'Every seal is hashed locally with SHA-256 before verification—zero plaintext secrets ever reside in your browser.',
    sealsProgress: (u) => `${u} of 3 Engine Seals Verified`,
    sockets: {
      heart: {
        title: 'THE HEART KEY SOCKET',
        roman: 'ENGINE I · CRIMSON HEARTH',
        placeholder: 'Paste Master HEART-… key or seal…',
        verifyBtn: 'Verify Seal',
        verifyingBtn: 'Hashing…',
        unlockedBadge: 'SEAL UNLOCKED',
        lockedBadge: 'SEALED',
        successMsg: 'Engine I · Heart seal verified and latched.',
        failMsg: 'Seal rejected. Check spacing and spelling.',
        errorMsg: 'Verification ledger unreachable. Try again shortly.',
      },
      hand: {
        title: 'THE HAND KEY SOCKET',
        roman: 'ENGINE II · FORGED ANVIL',
        placeholder: 'Paste Master HAND-… key or seal…',
        verifyBtn: 'Verify Seal',
        verifyingBtn: 'Hashing…',
        unlockedBadge: 'SEAL UNLOCKED',
        lockedBadge: 'SEALED',
        successMsg: 'Engine II · Hand seal verified and latched.',
        failMsg: 'Seal rejected. Check spacing and spelling.',
        errorMsg: 'Verification ledger unreachable. Try again shortly.',
      },
      brain: {
        title: 'THE BRAIN KEY SOCKET',
        roman: 'ENGINE III · COBALT SYNAPSE',
        placeholder: 'Paste Master BRAIN-… key or seal…',
        verifyBtn: 'Verify Seal',
        verifyingBtn: 'Hashing…',
        unlockedBadge: 'SEAL UNLOCKED',
        lockedBadge: 'SEALED',
        successMsg: 'Engine III · Brain seal verified and latched.',
        failMsg: 'Seal rejected. Check spacing and spelling.',
        errorMsg: 'Verification ledger unreachable. Try again shortly.',
      },
    },
    trailsHeading: 'Trail Satchel · Where the Three Keys Are Forged',
    trailsSub: 'Each portal opens in a new tab without disturbing your Sanctum session.',
    openTrail: 'Enter Realm',
    candyHeading: 'Armored-Glass "Candy Shop" Vault Showcase',
    candySub: '41 curated archive SKUs · 115 live claims across Mythic Reserves, $5 eGift Cards, Signed Print, and Instant ElevenLabs Audio.',
    sealedGlassBanner: 'Unlock All 3 Engine Keys Above to Claim 1 Item From Live Stock',
    sealedGlassSub:
      'Browse and filter the full 41-treasure vault behind armored glass while you assemble the three seals.',
    unlockedGlassBanner: 'Armored Vault Glass Unsealed — Choose 1 Treasure From Live Stock',
    unlockedGlassSub:
      'All three World Engine seals are verified. Select any available SKU below to prepare your claim alongside the Vault Breaker Prestige Pack.',
    filters: {
      all: 'All 41 Treasures',
      mythic: '1-of-1 Mythic',
      en: 'English',
      es: 'Español',
      print: 'Signed Print (US)',
      audio: 'Instant ElevenLabs Audio',
      giftcard: '$5 Gift Cards',
    },
    sectionHeaders: {
      mythic: {
        title: 'Crown Jewel Mythic Reserve',
        subtitle: 'Single-copy archival heirlooms of The Living Arch & El Arco Viviente.',
        badge: '4 SKUs · 4 Claims (1 of 1)',
      },
      giftcard: {
        title: '$5 Popular Brand Digital Gift Cards',
        subtitle: 'Digital gift credit dispatched through the verified claim desk.',
        badge: '4 SKUs · 12 Claims (3 of 3)',
      },
      print: {
        title: 'Signed Paperback & Print Shelf',
        subtitle: 'Hand-signed core fiction, Spanish editions, Clanker non-fiction, comics & visual companion.',
        badge: '18 SKUs · 54 Claims (US Shipping)',
      },
      audio: {
        title: 'Instant ElevenLabs Audiobooks',
        subtitle: 'Full-length English & Spanish ElevenLabs voice masters ready for worldwide download.',
        badge: '15 SKUs · 45 Claims (Global Instant)',
      },
    },
    remainingLabel: (rem, total) => `${rem} of ${total} Remaining`,
    fulfillmentTags: {
      'us-shipping': 'US Shipping Only',
      'global-instant': 'Global Instant Download',
      'digital-card': 'Digital eGift Dispatch',
    },
    langTags: {
      en: 'English',
      es: 'Español',
      global: 'Universal',
    },
    selectToClaim: 'Select to Claim',
    lockedItemBtn: 'Sealed Behind Glass',
    prestigeHeading: 'Always-Included Vault Breaker Prestige Pack',
    prestigeBadge: 'UNLIMITED · INCLUDED WITH EVERY 3-KEY UNLOCK',
    prestigeSub:
      'Even after every physical shelf empties, every seeker who cracks all three World Engines earns permanent canon recognition inside the Unbroken Press archive.',
    prestigeItems: [
      {
        title: 'Sequential Vault Breaker Rank',
        desc: 'Permanently numbered rank (e.g. Vault Breaker #001, #002…) stamped in order of three-seal completion.',
      },
      {
        title: 'Canon Character / Ledger Name Registry',
        desc: 'Submit your chosen handle or name for immortalization in the official Unbroken Press Canon Ledger.',
      },
      {
        title: 'Dual-Layer Steganographic QR Trophy Certificate',
        desc: 'Printable & digital archival certificate bearing your cryptographic verification seal and hidden steganographic QR mark.',
      },
    ],
    claimModalTitle: 'Stage Your Vault Claim',
    claimModalSub:
      'Complete your Vault Breaker ledger entry for this SKU. Delivery codes and shipping dispatch are processed strictly server-side in the Wave 4 ledger.',
    claimNameLabel: 'Canon Ledger / Character Name',
    claimNamePlaceholder: 'How should your name appear in the Canon Ledger?',
    claimEmailLabel: 'Dispatch Email Address',
    claimEmailPlaceholder: 'you@example.com',
    claimSubmitBtn: 'Record Verified Claim',
    claimCancelBtn: 'Back to Shelf',
    claimDoneTitle: 'Vault Breaker Seal Recorded',
    claimDoneBody:
      'Your selection and Prestige Pack reservation have been staged with a cryptographic receipt code. Live Wave 4 ledger fulfillment dispatches official digital links or US shipping confirmations by email.',
    claimRefLabel: 'Cryptographic Receipt',
    noFilterMatches: 'No treasures match this filter combination.',
    footerLegalNote:
      'Copyright (c) 2026 Unbroken Press LLC · WCAG 2.3.1 Safe (<3 Hz) · Zero Plaintext Secrets · Erik Satie Gymnopédie No. 1 (1888, Public Domain)',
  },
  es: {
    kicker: 'ARCHIVO PRIVADO · SALÓN TRASERO NOIR KINTSUGI',
    title: 'El Santuario de los Tres Motores y Gran Tienda de Tesoros',
    subtitle:
      'Cruza las persianas venecianas. Verifica los tres sellos de los Motores del Mundo forjados en nuestros reinos interactivos para abrir el cristal blindado y reclamar 1 tesoro en vivo más tu Paquete de Prestigio Rompebóvedas.',
    calmLightsOn: 'Luz Serena: Sí',
    calmLightsOff: 'Luz Serena',
    audioMuted: 'Silencio',
    audioPlaying: 'Caja Musical: Sí',
    closeLabel: 'Salir del Santuario',
    crtLabel: 'CANAL 03 · CRT DE SALÓN 1929',
    crtSub: 'Danza Macabra · Silueta Procedural',
    crtPaused: 'En pausa (Luz Serena)',
    sealsHeading: 'Las Tres Cerraduras Forjadas de los Motores',
    sealsSub:
      'Cada sello se cifra localmente con SHA-256 antes de verificarse: nunca existen secretos en texto plano dentro del navegador.',
    sealsProgress: (u) => `${u} de 3 Sellos de Motor Verificados`,
    sockets: {
      heart: {
        title: 'CERRADURA DEL CORAZÓN',
        roman: 'MOTOR I · HOGAR CARMESÍ',
        placeholder: 'Pega llave HEART-… o sello…',
        verifyBtn: 'Verificar Sello',
        verifyingBtn: 'Cifrando…',
        unlockedBadge: 'SELLO ABIERTO',
        lockedBadge: 'SELLADO',
        successMsg: 'Motor I · Sello del Corazón verificado y asegurado.',
        failMsg: 'Sello rechazado. Revisa espacios y ortografía.',
        errorMsg: 'Registro de verificación no disponible. Intenta de nuevo.',
      },
      hand: {
        title: 'CERRADURA DE LA MANO',
        roman: 'MOTOR II · YUNQUE FORJADO',
        placeholder: 'Pega llave HAND-… o sello…',
        verifyBtn: 'Verificar Sello',
        verifyingBtn: 'Cifrando…',
        unlockedBadge: 'SELLO ABIERTO',
        lockedBadge: 'SELLADO',
        successMsg: 'Motor II · Sello de la Mano verificado y asegurado.',
        failMsg: 'Sello rechazado. Revisa espacios y ortografía.',
        errorMsg: 'Registro de verificación no disponible. Intenta de nuevo.',
      },
      brain: {
        title: 'CERRADURA DEL CEREBRO',
        roman: 'MOTOR III · SINAPSIS COBALTO',
        placeholder: 'Pega llave BRAIN-… o sello…',
        verifyBtn: 'Verificar Sello',
        verifyingBtn: 'Cifrando…',
        unlockedBadge: 'SELLO ABIERTO',
        lockedBadge: 'SELLADO',
        successMsg: 'Motor III · Sello del Cerebro verificado y asegurado.',
        failMsg: 'Sello rechazado. Revisa espacios y ortografía.',
        errorMsg: 'Registro de verificación no disponible. Intenta de nuevo.',
      },
    },
    trailsHeading: 'Alforja de Rastros · Donde se Forjan las Tres Llaves',
    trailsSub: 'Cada portal se abre en una nueva pestaña sin cerrar tu sesión del Santuario.',
    openTrail: 'Entrar al Reino',
    candyHeading: 'Vitrina Blindada "Candy Shop" de la Bóveda',
    candySub: '41 referencias de archivo · 115 reclamos activos entre Reservas Míticas, Tarjetas de $5, Impresos Firmados y Audio ElevenLabs.',
    sealedGlassBanner: 'Desbloquea las 3 Llaves de Motor Arriba para Reclamar 1 Artículo del Stock',
    sealedGlassSub:
      'Explora y filtra los 41 tesoros tras el cristal blindado mientras reúnes los tres sellos.',
    unlockedGlassBanner: 'Cristal Blindado Abierto — Elige 1 Tesoro del Stock Disponible',
    unlockedGlassSub:
      'Los tres sellos están verificados. Selecciona cualquier artículo disponible abajo junto con tu Paquete de Prestigio Rompebóvedas.',
    filters: {
      all: 'Los 41 Tesoros',
      mythic: 'Mítico 1-de-1',
      en: 'Inglés',
      es: 'Español',
      print: 'Impreso Firmado (EE. UU.)',
      audio: 'Audio ElevenLabs Instantáneo',
      giftcard: 'Tarjetas de $5',
    },
    sectionHeaders: {
      mythic: {
        title: 'Reserva Mítica Joya de la Corona',
        subtitle: 'Ejemplares únicos de archivo de The Living Arch y El Arco Viviente.',
        badge: '4 SKUs · 4 Reclamos (1 de 1)',
      },
      giftcard: {
        title: 'Tarjetas Digitales de $5 de Marcas Populares',
        subtitle: 'Crédito digital enviado a través del despacho verificado.',
        badge: '4 SKUs · 12 Reclamos (3 de 3)',
      },
      print: {
        title: 'Estante de Papel Firmado e Impresos',
        subtitle: 'Ficción principal firmada, ediciones en español, no ficción Clanker, cómics y guía visual.',
        badge: '18 SKUs · 54 Reclamos (Envío EE. UU.)',
      },
      audio: {
        title: 'Audiolibros Instantáneos ElevenLabs',
        subtitle: 'Producciones completas en inglés y español listas para descarga mundial.',
        badge: '15 SKUs · 45 Reclamos (Global Instantáneo)',
      },
    },
    remainingLabel: (rem, total) => `${rem} de ${total} Disponibles`,
    fulfillmentTags: {
      'us-shipping': 'Solo Envío EE. UU.',
      'global-instant': 'Descarga Instantánea Global',
      'digital-card': 'Envío Digital eGift',
    },
    langTags: {
      en: 'Inglés',
      es: 'Español',
      global: 'Universal',
    },
    selectToClaim: 'Seleccionar para Reclamar',
    lockedItemBtn: 'Sellado tras Cristal',
    prestigeHeading: 'Paquete de Prestigio Rompebóvedas Siempre Incluido',
    prestigeBadge: 'ILIMITADO · INCLUIDO CON CADA DESBLOQUEO DE 3 LLAVES',
    prestigeSub:
      'Incluso cuando los estantes físicos se agoten, cada buscador que abra los tres Motores del Mundo obtiene reconocimiento permanente en el archivo oficial de Unbroken Press.',
    prestigeItems: [
      {
        title: 'Rango Secuencial de Rompebóvedas',
        desc: 'Número de rango permanente (ej. Rompebóvedas #001, #002…) asignado según el orden de desbloqueo.',
      },
      {
        title: 'Registro de Nombre en el Canon / Libro Mayor',
        desc: 'Inscribe tu alias o nombre elegido para quedar inmortalizado en el Libro Mayor oficial de Unbroken Press.',
      },
      {
        title: 'Certificado Trofeo con QR Esteganográfico Doble',
        desc: 'Certificado digital e imprimible con sello criptográfico de verificación y marca QR esteganográfica.',
      },
    ],
    claimModalTitle: 'Preparar Tu Reclamo de Bóveda',
    claimModalSub:
      'Completa tu registro de Rompebóvedas para este SKU. Los códigos digitales y envíos se procesan exclusivamente en el servidor de la Fase 4.',
    claimNameLabel: 'Nombre en el Libro Mayor del Canon',
    claimNamePlaceholder: '¿Cómo debe aparecer tu nombre en el Registro?',
    claimEmailLabel: 'Correo Electrónico de Entrega',
    claimEmailPlaceholder: 'tu@correo.com',
    claimSubmitBtn: 'Registrar Reclamo Verificado',
    claimCancelBtn: 'Volver al Estante',
    claimDoneTitle: 'Sello de Rompebóvedas Registrado',
    claimDoneBody:
      'Tu selección y tu Paquete de Prestigio quedaron preparados con recibo criptográfico. El despacho de la Fase 4 enviará los enlaces digitales o confirmaciones de envío por correo.',
    claimRefLabel: 'Recibo Criptográfico',
    noFilterMatches: 'Ningún tesoro coincide con este filtro.',
    footerLegalNote:
      'Copyright (c) 2026 Unbroken Press LLC · Seguro WCAG 2.3.1 (<3 Hz) · Cero Secretos en Texto Plano · Erik Satie Gymnopédie N.º 1 (1888, Dominio Público)',
  },
};
