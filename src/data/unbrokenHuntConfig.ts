// ============================================================================
// UNBROKEN PRESS (unbrokenpress.com) — THREE DOORS KEY PHRASE HANDLER
// Engines: Heart ("Engine I • Heart"), Hand ("Engine II • Hand"), Brain ("Engine III • Brain")
// ============================================================================

export type HuntEngineId = 'heart' | 'hand' | 'brain';

export interface UnlockedDoorsState {
  heart: boolean;
  hand: boolean;
  brain: boolean;
}

export interface VerifyPhraseResult {
  valid: boolean;
  engine: HuntEngineId | null;
  url: string | null;
  reason?: 'empty' | 'mismatch';
  unlockedState?: UnlockedDoorsState;
}

export interface HuntEngineMeta {
  id: HuntEngineId;
  roman: 'I' | 'II' | 'III';
  label: string;
  shortName: string;
  chamberTitle: string;
  locationLabel: string;
  creedLine: string;
  lockedHint: string;
  unlockedSummary: string;
  accentBorder: string;
  accentBadge: string;
  accentGlow: string;
}

export const HUNT_STATE_EVENT = 'unbrokenpress:hunt-doors-changed';

export const UNBROKEN_HUNT_CONFIG = {
  storageKey: 'unbroken_hunt_doors',
  // Replace these placeholder phrases with your exact secret key phrases (case-insensitive matching)
  phrases: {
    heart: 'REPLACE-WITH-HEART-PHRASE',
    hand: 'REPLACE-WITH-HAND-PHRASE',
    brain: 'REPLACE-WITH-BRAIN-PHRASE',
  } as Record<HuntEngineId, string>,
  // Replace these placeholder paths with your actual destination URLs on unbrokenpress.com
  destinations: {
    heart: 'https://unbrokenpress.com/chamber-heart',
    hand: 'https://unbrokenpress.com/chamber-hand',
    brain: 'https://unbrokenpress.com/chamber-brain',
  } as Record<HuntEngineId, string>,
};

export const UNBROKEN_HUNT_ENGINES: HuntEngineMeta[] = [
  {
    id: 'heart',
    roman: 'I',
    label: 'Engine I • Heart',
    shortName: 'Heart',
    chamberTitle: 'Chamber I — The Heart of the Mountain',
    locationLabel: 'Chainbreak · Shaft Seven Bedrock Conduit',
    creedLine: '«Lords build thrones. We hold the ceiling.»',
    lockedHint: 'Seek the key phrase tied to the first World Engine beneath the Iron Ridge.',
    unlockedSummary:
      'The bedrock seal of Engine I has yielded. You stand inside the Heart chamber beneath Chainbreak, where four outcasts became the living Fourth Chain.',
    accentBorder: 'border-amber-500/45',
    accentBadge: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
    accentGlow: 'shadow-[0_0_28px_rgba(245,158,11,0.16)]',
  },
  {
    id: 'hand',
    roman: 'II',
    label: 'Engine II • Hand',
    shortName: 'Hand',
    chamberTitle: "Chamber II — The Hand at Thunder's Anvil",
    locationLabel: 'The Sun-Shorn Waste · Northern Volcanic Forge',
    creedLine: '«No neck was forged for a collar.»',
    lockedHint: 'Seek the key phrase forged along the Cold Iron Road and the northern sky-anvil.',
    unlockedSummary:
      "The iron collar of Engine II has broken open. You stand inside the Hand chamber of Thunder's Anvil, where grounded steel channels the storm.",
    accentBorder: 'border-orange-500/45',
    accentBadge: 'border-orange-400/40 bg-orange-500/15 text-orange-300',
    accentGlow: 'shadow-[0_0_28px_rgba(249,115,22,0.16)]',
  },
  {
    id: 'brain',
    roman: 'III',
    label: 'Engine III • Brain',
    shortName: 'Brain',
    chamberTitle: 'Chamber III — The Sunken Needle & Vault',
    locationLabel: 'Western Cypress Marshes · First-Age Memory Archive',
    creedLine: '«Memory runs deeper than stone.»',
    lockedHint: 'Seek the key phrase hidden in the drowned western vaults and silver archive.',
    unlockedSummary:
      'The obsidian seal of Engine III has parted. You stand inside the Brain chamber beneath the Sunken Needle, where First-Age memory endures.',
    accentBorder: 'border-sky-400/45',
    accentBadge: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
    accentGlow: 'shadow-[0_0_28px_rgba(56,189,248,0.16)]',
  },
];

export function getHuntEngineMeta(id: HuntEngineId): HuntEngineMeta {
  return UNBROKEN_HUNT_ENGINES.find((e) => e.id === id) || UNBROKEN_HUNT_ENGINES[0];
}

export function normalizePhrase(value: unknown): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function loadUnlockedDoors(): UnlockedDoorsState {
  try {
    const raw =
      typeof window !== 'undefined'
        ? window.localStorage.getItem(UNBROKEN_HUNT_CONFIG.storageKey)
        : null;
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      heart: Boolean(parsed?.heart),
      hand: Boolean(parsed?.hand),
      brain: Boolean(parsed?.brain),
    };
  } catch {
    return { heart: false, hand: false, brain: false };
  }
}

export function saveUnlockedDoor(engineId: HuntEngineId): UnlockedDoorsState {
  const current = loadUnlockedDoors();
  current[engineId] = true;
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(UNBROKEN_HUNT_CONFIG.storageKey, JSON.stringify(current));
      window.dispatchEvent(new CustomEvent(HUNT_STATE_EVENT));
    }
  } catch {
    // Ignore storage quota or private-mode errors
  }
  return current;
}

/**
 * Verifies a phrase for a specific engine ("heart" | "hand" | "brain")
 * or identifies which engine matches a standalone phrase.
 */
export function verifyUnbrokenPhrase(
  inputPhrase: string,
  engineId: HuntEngineId | null = null
): VerifyPhraseResult {
  const cleaned = normalizePhrase(inputPhrase);
  if (!cleaned) {
    return { valid: false, engine: null, url: null, reason: 'empty' };
  }

  const targetEngines: HuntEngineId[] = engineId
    ? [engineId]
    : ['heart', 'hand', 'brain'];

  for (const id of targetEngines) {
    const expected = normalizePhrase(UNBROKEN_HUNT_CONFIG.phrases[id]);
    if (expected && cleaned === expected) {
      const unlockedState = saveUnlockedDoor(id);
      return {
        valid: true,
        engine: id,
        url: UNBROKEN_HUNT_CONFIG.destinations[id] || 'https://unbrokenpress.com',
        unlockedState,
      };
    }
  }

  return { valid: false, engine: engineId, url: null, reason: 'mismatch' };
}

/**
 * Resolves a configured destination URL into an internal SPA chamber view if it points
 * to an unbrokenpress.com chamber path, or returns null for external redirects.
 */
export function resolveInternalChamberView(
  destinationUrl: string
): 'chamber-heart' | 'chamber-hand' | 'chamber-brain' | null {
  try {
    const parsed = new URL(destinationUrl, 'https://unbrokenpress.com');
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host !== 'unbrokenpress.com') return null;
    const cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (
      cleanPath === 'chamber-heart' ||
      cleanPath === 'chamber-hand' ||
      cleanPath === 'chamber-brain'
    ) {
      return cleanPath;
    }
    return null;
  } catch {
    return null;
  }
}
