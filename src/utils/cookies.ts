/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
// ============================================================================
// UNBROKEN PRESS — PRIVACY-FIRST FUNCTIONAL COOKIE UTILITIES
// Zero advertising or third-party tracking. Used strictly for game progress,
// player preferences, reader bookmarks, coloring checklists, and quote drafts.
// ============================================================================

export type CookieConsentMode = 'unset' | 'accepted' | 'essential';

export type ColorMode =
  | 'dark'
  | 'light'
  | 'synthwave'
  | 'psychedelic'
  | 'silly'
  | 'dust'
  | 'unbroken'
  | 'christmas';

export const COOKIE_NAMES = {
  consent: 'up_cookie_consent',
  colorMode: 'up_color_mode',
  gameProfile: 'up_game_profile',
  gameStats: 'up_game_stats',
  gamesFilter: 'up_games_filter',
  coloringState: 'up_clanker_coloring',
  comicProgress: 'up_comic_progress',
  learningQuote: 'up_learning_quote',
  vaultPrefs: 'up_vault_prefs',
  fictionPrefs: 'up_fiction_prefs',
  recentSearches: 'up_recent_searches',
} as const;

export const OPTIONAL_COOKIE_KEYS: string[] = [
  COOKIE_NAMES.colorMode,
  COOKIE_NAMES.gameProfile,
  COOKIE_NAMES.gameStats,
  COOKIE_NAMES.gamesFilter,
  COOKIE_NAMES.coloringState,
  COOKIE_NAMES.comicProgress,
  COOKIE_NAMES.learningQuote,
  COOKIE_NAMES.vaultPrefs,
  COOKIE_NAMES.fictionPrefs,
  COOKIE_NAMES.recentSearches,
];

export const COOKIE_CHANGE_EVENT = 'unbrokenpress:cookies-changed';

const FALLBACK_PREFIX = 'up_cookie_fb:';

function canUseDocumentCookie(): boolean {
  return typeof document !== 'undefined' && typeof document.cookie === 'string';
}

function getCookieAttributeSuffix(maxAgeSeconds: number): string {
  const isHttps =
    typeof window !== 'undefined' && window.location?.protocol === 'https:';
  return `; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${isHttps ? '; Secure' : ''}`;
}

export function getRawCookie(name: string): string | null {
  if (canUseDocumentCookie()) {
    const encodedName = `${encodeURIComponent(name)}=`;
    const parts = document.cookie.split(';');
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(encodedName)) {
        try {
          return decodeURIComponent(trimmed.slice(encodedName.length));
        } catch {
          return trimmed.slice(encodedName.length);
        }
      }
    }
  }

  // Fallback for sandboxed third-party preview iframes that restrict document.cookie
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(`${FALLBACK_PREFIX}${name}`);
    }
  } catch {
    // Ignore storage access errors in strict privacy modes
  }

  return null;
}

export function setRawCookie(name: string, value: string, days = 180): boolean {
  const encodedValue = encodeURIComponent(value);
  // Keep every cookie comfortably below the 4096-byte browser cookie limit
  if (encodedValue.length > 3500) {
    return false;
  }

  const maxAgeSeconds = Math.max(0, Math.floor(days * 86400));
  let wroteCookie = false;

  if (canUseDocumentCookie()) {
    try {
      document.cookie = `${encodeURIComponent(name)}=${encodedValue}${getCookieAttributeSuffix(
        maxAgeSeconds
      )}`;
      wroteCookie = document.cookie
        .split(';')
        .some((c) => c.trim().startsWith(`${encodeURIComponent(name)}=`));
    } catch {
      wroteCookie = false;
    }
  }

  // Keep sandbox fallback synchronized if document.cookie was blocked by an iframe host
  if (!wroteCookie) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(`${FALLBACK_PREFIX}${name}`, value);
      }
    } catch {
      // Ignore storage access errors
    }
  }

  return true;
}

export function deleteCookie(name: string): void {
  if (canUseDocumentCookie()) {
    try {
      document.cookie = `${encodeURIComponent(name)}=${getCookieAttributeSuffix(0)}`;
    } catch {
      // Ignore
    }
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(`${FALLBACK_PREFIX}${name}`);
    }
  } catch {
    // Ignore
  }
}

export function getCookieConsent(): CookieConsentMode {
  const raw = getRawCookie(COOKIE_NAMES.consent);
  if (raw === 'accepted' || raw === 'essential') {
    return raw;
  }
  return 'unset';
}

export function areFunctionalCookiesAllowed(): boolean {
  // First-party functional cookies work seamlessly unless the visitor opts into Essential Only
  return getCookieConsent() !== 'essential';
}

export function notifyCookieStateChange(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(COOKIE_CHANGE_EVENT));
  }
}

export function setCookieConsent(mode: 'accepted' | 'essential'): void {
  setRawCookie(COOKIE_NAMES.consent, mode, 365);
  if (mode === 'essential') {
    clearAllFunctionalCookies();
  } else {
    notifyCookieStateChange();
  }
}

export function clearAllFunctionalCookies(): void {
  for (const key of OPTIONAL_COOKIE_KEYS) {
    deleteCookie(key);
  }
  notifyCookieStateChange();
}

export function getJsonCookie<T>(name: string, fallback: T): T {
  if (name !== COOKIE_NAMES.consent && !areFunctionalCookiesAllowed()) {
    return fallback;
  }
  const raw = getRawCookie(name);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (parsed !== null && typeof parsed === 'object') {
      return parsed as T;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function setJsonCookie<T>(name: string, value: T, days = 180): boolean {
  if (name !== COOKIE_NAMES.consent && !areFunctionalCookiesAllowed()) {
    return false;
  }
  try {
    return setRawCookie(name, JSON.stringify(value), days);
  } catch {
    return false;
  }
}

export function getStringCookie(name: string, fallback = ''): string {
  if (name !== COOKIE_NAMES.consent && !areFunctionalCookiesAllowed()) {
    return fallback;
  }
  const raw = getRawCookie(name);
  return raw !== null ? raw : fallback;
}

export function setStringCookie(name: string, value: string, days = 180): boolean {
  if (name !== COOKIE_NAMES.consent && !areFunctionalCookiesAllowed()) {
    return false;
  }
  return setRawCookie(name, value, days);
}

// ============================================================================
// TYPED GAME ARCADE COOKIE HELPERS
// ============================================================================

export type PreferredControls = 'Auto' | 'Mouse & Keyboard' | 'Mobile Touch' | 'Gamepad';
export type PreferredLaunchMode = 'modal' | 'new-tab';

export interface GamePlayerProfile {
  initials: string;
  preferredControls: PreferredControls;
  preferredLaunch: PreferredLaunchMode;
}

export interface GamePersonalBest {
  score: string;
  note?: string;
  updatedAt: string;
}

export interface GameArcadeStats {
  lastPlayedId: string | null;
  lastPlayedAt: string | null;
  playCounts: Record<string, number>;
  favorites: string[];
  personalBests: Record<string, GamePersonalBest>;
}

export const DEFAULT_GAME_PROFILE: GamePlayerProfile = {
  initials: '',
  preferredControls: 'Auto',
  preferredLaunch: 'modal',
};

export const DEFAULT_GAME_STATS: GameArcadeStats = {
  lastPlayedId: null,
  lastPlayedAt: null,
  playCounts: {},
  favorites: [],
  personalBests: {},
};

export function loadGameProfile(): GamePlayerProfile {
  const saved = getJsonCookie<Partial<GamePlayerProfile>>(
    COOKIE_NAMES.gameProfile,
    DEFAULT_GAME_PROFILE
  );
  return {
    initials: typeof saved.initials === 'string' ? saved.initials.slice(0, 3).toUpperCase() : '',
    preferredControls:
      saved.preferredControls === 'Mouse & Keyboard' ||
      saved.preferredControls === 'Mobile Touch' ||
      saved.preferredControls === 'Gamepad'
        ? saved.preferredControls
        : 'Auto',
    preferredLaunch: saved.preferredLaunch === 'new-tab' ? 'new-tab' : 'modal',
  };
}

export function saveGameProfile(profile: GamePlayerProfile): GamePlayerProfile {
  const cleaned: GamePlayerProfile = {
    initials: profile.initials.replace(/[^a-zA-Z0-9]/g, '').slice(0, 3).toUpperCase(),
    preferredControls: profile.preferredControls,
    preferredLaunch: profile.preferredLaunch,
  };
  setJsonCookie(COOKIE_NAMES.gameProfile, cleaned, 180);
  notifyCookieStateChange();
  return cleaned;
}

export function loadGameStats(): GameArcadeStats {
  const saved = getJsonCookie<Partial<GameArcadeStats>>(
    COOKIE_NAMES.gameStats,
    DEFAULT_GAME_STATS
  );
  return {
    lastPlayedId: typeof saved.lastPlayedId === 'string' ? saved.lastPlayedId : null,
    lastPlayedAt: typeof saved.lastPlayedAt === 'string' ? saved.lastPlayedAt : null,
    playCounts:
      saved.playCounts && typeof saved.playCounts === 'object' ? saved.playCounts : {},
    favorites: Array.isArray(saved.favorites)
      ? saved.favorites.filter((id): id is string => typeof id === 'string')
      : [],
    personalBests:
      saved.personalBests && typeof saved.personalBests === 'object'
        ? saved.personalBests
        : {},
  };
}

export function recordGamePlay(gameId: string): GameArcadeStats {
  const current = loadGameStats();
  const next: GameArcadeStats = {
    ...current,
    lastPlayedId: gameId,
    lastPlayedAt: new Date().toISOString(),
    playCounts: {
      ...current.playCounts,
      [gameId]: (current.playCounts[gameId] || 0) + 1,
    },
  };
  setJsonCookie(COOKIE_NAMES.gameStats, next, 180);
  notifyCookieStateChange();
  return next;
}

export function toggleFavoriteGame(gameId: string): GameArcadeStats {
  const current = loadGameStats();
  const exists = current.favorites.includes(gameId);
  const next: GameArcadeStats = {
    ...current,
    favorites: exists
      ? current.favorites.filter((id) => id !== gameId)
      : [...current.favorites, gameId],
  };
  setJsonCookie(COOKIE_NAMES.gameStats, next, 180);
  notifyCookieStateChange();
  return next;
}

export function saveGamePersonalBest(
  gameId: string,
  score: string,
  note?: string
): GameArcadeStats {
  const current = loadGameStats();
  const trimmedScore = score.trim().slice(0, 36);
  const trimmedNote = (note || '').trim().slice(0, 48);
  const nextBests = { ...current.personalBests };

  if (!trimmedScore) {
    delete nextBests[gameId];
  } else {
    nextBests[gameId] = {
      score: trimmedScore,
      ...(trimmedNote ? { note: trimmedNote } : {}),
      updatedAt: new Date().toISOString(),
    };
  }

  const next: GameArcadeStats = {
    ...current,
    personalBests: nextBests,
  };
  setJsonCookie(COOKIE_NAMES.gameStats, next, 180);
  notifyCookieStateChange();
  return next;
}

// Christmas Mode is the default sitewide theme until January 1, 2027 (local time),
// after which the site automatically returns to Unbroken Mode as the default.
export const CHRISTMAS_DEFAULT_END_LOCAL = new Date(2027, 0, 1, 0, 0, 0, 0);

export function isChristmasDefaultWindow(now: Date = new Date()): boolean {
  return now.getTime() < CHRISTMAS_DEFAULT_END_LOCAL.getTime();
}

export function getDefaultColorMode(now: Date = new Date()): ColorMode {
  return isChristmasDefaultWindow(now) ? 'christmas' : 'unbroken';
}

export function loadColorMode(defaultMode: ColorMode = getDefaultColorMode()): ColorMode {
  const raw = getStringCookie(COOKIE_NAMES.colorMode, '');
  if (
    raw === 'unbroken' ||
    raw === 'christmas' ||
    raw === 'dark' ||
    raw === 'light' ||
    raw === 'synthwave' ||
    raw === 'psychedelic' ||
    raw === 'silly' ||
    raw === 'dust'
  ) {
    return raw;
  }
  return defaultMode;
}

export function saveColorMode(mode: ColorMode): void {
  setStringCookie(COOKIE_NAMES.colorMode, mode, 365);
  notifyCookieStateChange();
}

export function getActiveCookieSummary(): {
  hasGameData: boolean;
  hasReaderData: boolean;
  hasSitePrefs: boolean;
  activeCount: number;
} {
  const hasGameData = Boolean(
    getRawCookie(COOKIE_NAMES.gameProfile) ||
      getRawCookie(COOKIE_NAMES.gameStats) ||
      getRawCookie(COOKIE_NAMES.gamesFilter)
  );
  const hasReaderData = Boolean(
    getRawCookie(COOKIE_NAMES.coloringState) || getRawCookie(COOKIE_NAMES.comicProgress)
  );
  const hasSitePrefs = Boolean(
    getRawCookie(COOKIE_NAMES.colorMode) ||
      getRawCookie(COOKIE_NAMES.learningQuote) ||
      getRawCookie(COOKIE_NAMES.vaultPrefs) ||
      getRawCookie(COOKIE_NAMES.fictionPrefs) ||
      getRawCookie(COOKIE_NAMES.recentSearches)
  );
  const activeCount = OPTIONAL_COOKIE_KEYS.filter((k) => Boolean(getRawCookie(k))).length;

  return { hasGameData, hasReaderData, hasSitePrefs, activeCount };
}
