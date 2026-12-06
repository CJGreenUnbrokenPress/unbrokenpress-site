/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import {
  callDuckApi,
  DuckHouseBootstrapPayload,
  isSafeDuckImageUrl,
  normalizeBootstrapResponse,
} from './duckHouseData';

export const DUCK_POND_REACTIONS_STORAGE_KEY = 'sandra_duck_pond_my_reactions_v1';

export type PondCategory =
  | 'Whole Duck Family'
  | 'Latest Store Rescue'
  | 'Holiday & Seasonal Cuties'
  | 'Travel & Cruise Ducks'
  | 'All-Time Favorites';

export const POND_CATEGORIES: PondCategory[] = [
  'Whole Duck Family',
  'Latest Store Rescue',
  'Holiday & Seasonal Cuties',
  'Travel & Cruise Ducks',
  'All-Time Favorites',
];

export type PondFilterCategory = 'All Paddlings' | PondCategory;
export type PondSortMode = 'newest' | 'most-loved' | 'wishlist';
export type PondReactionKey = 'cute' | 'envy' | 'waddle';
export type LivePondReactionName = 'soCute' | 'sweetEnvy' | 'happyWaddle';

export const WISHLIST_RIBBON_THRESHOLD = 10;

export interface PondComment {
  id: string;
  authorName: string;
  note: string;
  createdAt: string;
}

export interface DuckPondPost {
  id: string;
  collectorName: string;
  paddlingCount?: number;
  cityState?: string;
  category: PondCategory;
  story: string;
  imageUrl: string;
  reactions: {
    cute: number;
    envy: number;
    waddle: number;
  };
  comments: PondComment[];
  pinned?: boolean;
  isStarterSample?: boolean;
  createdAt: string;
}

export type MyPondReactionsMap = Record<string, Partial<Record<PondReactionKey, boolean>>>;

const DUCK_HOST_SESSION_STORAGE_KEY = 'sandra_duck_host_session_v1';

/**
 * Tab-scoped Host Caretaking session shared between /ducks and /ducks/pond/.
 * Persisted ONLY in sessionStorage (never localStorage) so accidental phone
 * pull-to-refresh does not lock Sandra out mid-session, while wiping cleanly
 * as soon as she closes her browser tab.
 */
interface HostSessionState {
  adminToken: string;
}

function loadHostSessionFromTabStorage(): HostSessionState {
  if (typeof window === 'undefined') {
    return { adminToken: '' };
  }
  try {
    const raw = window.sessionStorage.getItem(DUCK_HOST_SESSION_STORAGE_KEY);
    if (!raw) return { adminToken: '' };
    const parsed = JSON.parse(raw) as Partial<HostSessionState> | null;
    if (!parsed || typeof parsed !== 'object') {
      return { adminToken: '' };
    }
    return {
      adminToken: typeof parsed.adminToken === 'string' ? parsed.adminToken : '',
    };
  } catch {
    return { adminToken: '' };
  }
}

function saveHostSessionToTabStorage(state: HostSessionState): void {
  if (typeof window === 'undefined') return;
  try {
    if (!state.adminToken) {
      window.sessionStorage.removeItem(DUCK_HOST_SESSION_STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(DUCK_HOST_SESSION_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore restricted storage mode gracefully
  }
}

let hostSession: HostSessionState = loadHostSessionFromTabStorage();

const hostSessionListeners = new Set<() => void>();

export function getInMemoryHostSession(): HostSessionState {
  return hostSession;
}

export function isHostCaretakingUnlocked(): boolean {
  return Boolean(hostSession.adminToken);
}

export function setInMemoryHostSession(next: Partial<HostSessionState>): void {
  hostSession = { ...hostSession, ...next };
  saveHostSessionToTabStorage(hostSession);
  hostSessionListeners.forEach((fn) => fn());
}

export function clearInMemoryHostSession(): void {
  hostSession = { adminToken: '' };
  saveHostSessionToTabStorage(hostSession);
  hostSessionListeners.forEach((fn) => fn());
}

export function subscribeHostSession(listener: () => void): () => void {
  hostSessionListeners.add(listener);
  return () => {
    hostSessionListeners.delete(listener);
  };
}

/**
 * Anti-spam & family-friendly content guard for Pond stories, collector names, and kind notes.
 * Blocks http://, https://, www., bare website domains, and profanity.
 */
const URL_LINK_REGEX =
  /(?:https?:\/\/|www\.|[a-z0-9-]+\.(?:com|net|org|io|co|biz|info|xyz|ru|gg|ly|me|shop|store|us|uk|ca|tv|link)\b)/i;

const PROFANITY_REGEX =
  /\b(?:fuck(?:ing|ed|er|s)?|shit(?:ty|ting|s)?|bitch(?:es|y)?|asshole(?:s)?|bastard(?:s)?|cunt(?:s)?|dick(?:s|head)?|pussy|whore(?:s)?|slut(?:s)?|motherfucker(?:s)?|bullshit|goddamn|jackass|dumbass|faggot|retard(?:ed)?|nigger|nigga)\b/i;

export function validateFamilyFriendlyPondText(
  text: string,
  fieldLabel = 'message'
): { valid: boolean; error?: string } {
  const trimmed = text.trim();
  if (!trimmed) {
    return { valid: false, error: `Please enter a ${fieldLabel} before sharing.` };
  }
  if (URL_LINK_REGEX.test(trimmed)) {
    return {
      valid: false,
      error:
        'Website links (http://, https://, www., or .com links) are blocked so The Duck Pond stays 100% spam-free!',
    };
  }
  if (PROFANITY_REGEX.test(trimmed)) {
    return {
      valid: false,
      error:
        'Please keep your words warm and family-friendly — The Duck Pond is a wholesome space for collectors of all ages!',
    };
  }
  return { valid: true };
}

export function mapReactionKeyToApi(key: PondReactionKey): LivePondReactionName {
  if (key === 'cute') return 'soCute';
  if (key === 'envy') return 'sweetEnvy';
  return 'happyWaddle';
}

export const STARTER_POND_POSTS: DuckPondPost[] = [
  {
    id: 'pond-starter-shelf-panorama',
    collectorName: 'Linda M.',
    paddlingCount: 42,
    cityState: 'Mesa, AZ',
    category: 'Whole Duck Family',
    story:
      'My husband built this sunny pine wall shelf for our living room so our whole paddling could finally float together! Every single duck came from a road trip, classroom gift, or lucky Target run.',
    imageUrl: '/src/assets/images/pond_shelf_panorama_1796563269113.jpg',
    reactions: {
      cute: 23,
      envy: 14,
      waddle: 19,
    },
    comments: [
      {
        id: 'c-starter-1',
        authorName: 'Sandra G.',
        note: 'Oh Linda, that sunlit wooden shelf is pure joy! Those little astronauts on the end stole my heart.',
        createdAt: '2026-11-26T16:10:00.000Z',
      },
      {
        id: 'c-starter-2',
        authorName: 'Cheryl P.',
        note: 'What a cheerful paddling! The unicorn twins tucked right next to the pirates made me smile.',
        createdAt: '2026-11-27T14:22:00.000Z',
      },
    ],
    pinned: true,
    isStarterSample: true,
    createdAt: '2026-11-25T18:00:00.000Z',
  },
  {
    id: 'pond-starter-holiday-tower',
    collectorName: 'Carol & Dave H.',
    paddlingCount: 25,
    cityState: 'Boise, ID',
    category: 'Holiday & Seasonal Cuties',
    story:
      'Set up our five-tier cozy winter tower next to the tree last night! Our grandkids love picking which gingerbread or snowman duck gets the top spot each week in December.',
    imageUrl: '/src/assets/images/pond_holiday_tower_1796563270882.jpg',
    reactions: {
      cute: 27,
      envy: 12,
      waddle: 16,
    },
    comments: [
      {
        id: 'c-starter-3',
        authorName: 'Marissa K.',
        note: 'That clear display tower with the twinkle lights behind it looks magical! Adding gingerbread ducks to my list.',
        createdAt: '2026-11-28T09:40:00.000Z',
      },
    ],
    pinned: false,
    isStarterSample: true,
    createdAt: '2026-11-26T15:30:00.000Z',
  },
  {
    id: 'pond-starter-cruise-balcony',
    collectorName: 'Tanya B.',
    paddlingCount: 18,
    cityState: 'Tampa, FL',
    category: 'Travel & Cruise Ducks',
    story:
      'Morning ocean breeze on Deck 8 before we hid twelve little cruise cuties around the ship! These three tropical buddies got to stay with us for the whole sailing.',
    imageUrl: '/src/assets/images/pond_cruise_balcony_1796563270833.jpg',
    reactions: {
      cute: 18,
      envy: 9,
      waddle: 14,
    },
    comments: [
      {
        id: 'c-starter-4',
        authorName: 'Denise R.',
        note: 'Their tiny straw sun hats and flower leis are adorable! Hope you had the best cruise!',
        createdAt: '2026-11-28T17:15:00.000Z',
      },
    ],
    pinned: false,
    isStarterSample: true,
    createdAt: '2026-11-27T11:20:00.000Z',
  },
  {
    id: 'pond-starter-gardener-rescue',
    collectorName: 'Becky W.',
    paddlingCount: 14,
    cityState: 'Chandler, AZ',
    category: 'Latest Store Rescue',
    story:
      'Spotted this sweet little gardener duck tucked behind the potted herbs at a neighborhood garden shop! Her tiny tin watering can and green overalls matched my kitchen daisies.',
    imageUrl: '/src/assets/images/pond_gardener_rescue_1796563272575.jpg',
    reactions: {
      cute: 15,
      envy: 8,
      waddle: 9,
    },
    comments: [
      {
        id: 'c-starter-5',
        authorName: 'Patty L.',
        note: 'What a lucky rescue! The woven straw hat and overalls are just too precious.',
        createdAt: '2026-11-29T12:05:00.000Z',
      },
    ],
    pinned: false,
    isStarterSample: true,
    createdAt: '2026-11-28T13:45:00.000Z',
  },
  {
    id: 'pond-starter-desk-waddle',
    collectorName: 'Ms. Alvarez (Room 204)',
    paddlingCount: 6,
    cityState: 'Austin, TX',
    category: 'All-Time Favorites',
    story:
      'My little desk waddle cheers on my fifth graders every single morning! Whenever someone finishes a tough math page, they get to pick which duck sits by their pencil box for the afternoon.',
    imageUrl: '/src/assets/images/pond_desk_waddle_1796563272054.jpg',
    reactions: {
      cute: 22,
      envy: 7,
      waddle: 17,
    },
    comments: [
      {
        id: 'c-starter-6',
        authorName: 'Sandra G.',
        note: 'Fellow teacher cheer! My sixth graders adore our classroom ducks too—such a sweet encouragement tradition.',
        createdAt: '2026-11-29T19:30:00.000Z',
      },
    ],
    pinned: false,
    isStarterSample: true,
    createdAt: '2026-11-29T08:15:00.000Z',
  },
  {
    id: 'pond-starter-spring-picnic',
    collectorName: 'Hannah & Lily K.',
    paddlingCount: 22,
    cityState: 'Portland, OR',
    category: 'Holiday & Seasonal Cuties',
    story:
      'My daughter Lily arranged a backyard daisy picnic for our pastel spring bunny-ear trio! Sunshine, gingham, and happy little waddles all afternoon.',
    imageUrl: '/src/assets/images/pond_spring_picnic_1796563272190.jpg',
    reactions: {
      cute: 25,
      envy: 11,
      waddle: 15,
    },
    comments: [
      {
        id: 'c-starter-7',
        authorName: 'Nora S.',
        note: 'Lily has an amazing eye for photos! Those floral raincoats and bunny ears belong in a storybook.',
        createdAt: '2026-11-30T10:12:00.000Z',
      },
    ],
    pinned: false,
    isStarterSample: true,
    createdAt: '2026-11-30T09:00:00.000Z',
  },
];

export function normalizePondPosts(rawList: unknown[]): DuckPondPost[] {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item): DuckPondPost | null => {
      const id = String(item.id || '').trim();
      const collectorName = String(item.collectorName || '').trim();
      if (!id || !collectorName) return null;

      const nestedReactions =
        item.reactions && typeof item.reactions === 'object'
          ? (item.reactions as Record<string, unknown>)
          : {};

      const cute = Math.max(
        0,
        Math.floor(Number(item.soCute ?? nestedReactions.soCute ?? nestedReactions.cute ?? 0) || 0)
      );
      const envy = Math.max(
        0,
        Math.floor(
          Number(item.sweetEnvy ?? nestedReactions.sweetEnvy ?? nestedReactions.envy ?? 0) || 0
        )
      );
      const waddle = Math.max(
        0,
        Math.floor(
          Number(item.happyWaddle ?? nestedReactions.happyWaddle ?? nestedReactions.waddle ?? 0) ||
            0
        )
      );

      let rawComments: unknown[] = [];
      if (Array.isArray(item.comments)) {
        rawComments = item.comments;
      } else if (typeof item.comments === 'string' && item.comments.trim()) {
        try {
          const parsed = JSON.parse(item.comments) as unknown;
          if (Array.isArray(parsed)) rawComments = parsed;
        } catch {
          rawComments = [];
        }
      }

      const comments: PondComment[] = rawComments
        .filter((c): c is Record<string, unknown> => Boolean(c && typeof c === 'object'))
        .map((c, idx) => ({
          id: String(c.id || `c-${id}-${idx}`),
          authorName: String(c.author ?? c.authorName ?? 'Kind Collector').slice(0, 50),
          note: String(c.text ?? c.note ?? '').slice(0, 220),
          createdAt:
            typeof c.createdAt === 'string' && c.createdAt
              ? c.createdAt
              : new Date().toISOString(),
        }))
        .filter((c) => Boolean(c.note.trim()));

      const rawCount = Number(item.paddlingCount);
      const paddlingCount =
        Number.isFinite(rawCount) && rawCount > 0 ? Math.min(9999, Math.floor(rawCount)) : undefined;

      const rawCat = String(item.category || '');
      const category = (
        POND_CATEGORIES.includes(rawCat as PondCategory) ? rawCat : 'Whole Duck Family'
      ) as PondCategory;

      const pinnedVal = item.pinned;
      const pinned =
        pinnedVal === true || pinnedVal === 'true' || pinnedVal === 'TRUE' || pinnedVal === 1;

      return {
        id,
        collectorName: collectorName.slice(0, 60),
        paddlingCount,
        cityState:
          typeof item.cityState === 'string' && item.cityState.trim()
            ? item.cityState.trim().slice(0, 50)
            : undefined,
        category,
        story: String(item.story || '').slice(0, 280),
        imageUrl: isSafeDuckImageUrl(item.imageUrl) ? String(item.imageUrl) : '',
        reactions: { cute, envy, waddle },
        comments,
        pinned,
        isStarterSample: false,
        createdAt:
          typeof item.createdAt === 'string' && item.createdAt
            ? item.createdAt
            : new Date().toISOString(),
      };
    })
    .filter((p): p is DuckPondPost => Boolean(p));
}

/**
 * Keeps the 6 wholesome starter inspiration cards floating alongside any newly
 * uploaded live Pond posts so The Duck Pond Showcase always feels warm on Day 1.
 */
export function mergeLiveAndStarterPondPosts(rawLiveList: unknown[]): DuckPondPost[] {
  const livePosts = normalizePondPosts(rawLiveList);
  const liveIds = new Set(livePosts.map((p) => p.id));
  const starterExtras = STARTER_POND_POSTS.filter((s) => !liveIds.has(s.id));
  return [...livePosts, ...starterExtras];
}

export function loadMyPondReactions(): MyPondReactionsMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(DUCK_POND_REACTIONS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as MyPondReactionsMap;
  } catch {
    return {};
  }
}

export function saveMyPondReactions(map: MyPondReactionsMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DUCK_POND_REACTIONS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

/**
 * Compresses a Pond Showcase photo via HTML5 Canvas while preserving natural
 * aspect ratio AND fitting cleanly inside Google Sheets' 50,000-char cell limit.
 */
export async function compressPondPhotoFile(
  file: File
): Promise<{ dataUrl: string; width: number; height: number; approxKb: number }> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a photo image (JPG, PNG, HEIC, or WebP).');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Photo file is larger than 15 MB. Please choose a smaller photo.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read that photo file.'));
      el.src = objectUrl;
    });

    const natW = Math.max(1, img.naturalWidth);
    const natH = Math.max(1, img.naturalHeight);
    const maxEdge = 800;
    const scale = Math.min(1, maxEdge / Math.max(natW, natH));
    const targetW = Math.max(1, Math.round(natW * scale));
    const targetH = Math.max(1, Math.round(natH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Photo compression is unavailable in this browser.');
    }

    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetW, targetH);

    let quality = 0.78;
    let dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }
    while (dataUrl.length > 46000 && quality > 0.32) {
      quality = Math.round((quality - 0.1) * 100) / 100;
      dataUrl = dataUrl.startsWith('data:image/webp')
        ? canvas.toDataURL('image/webp', quality)
        : canvas.toDataURL('image/jpeg', quality);
    }
    const approxKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
    return { dataUrl, width: targetW, height: targetH, approxKb };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function syncPondPostCreate(post: {
  collectorName: string;
  paddlingCount?: number;
  cityState?: string;
  category: PondCategory;
  story: string;
  imageUrl: string;
}): Promise<{
  ok: boolean;
  post?: DuckPondPost;
  bootstrap?: DuckHouseBootstrapPayload;
  error?: string;
}> {
  try {
    const data = await callDuckApi<{
      post?: unknown;
      bootstrap?: unknown;
    }>('post-pond-item', {
      post: {
        collectorName: post.collectorName,
        paddlingCount: post.paddlingCount ?? '',
        cityState: post.cityState ?? '',
        category: post.category,
        story: post.story,
        imageUrl: post.imageUrl,
      },
    });
    const bootstrap = data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined;
    const normalizedPost = data.post ? normalizePondPosts([data.post])[0] : undefined;
    return { ok: true, post: normalizedPost, bootstrap };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : 'Could not share to The Duck Pond right now. Please try again.',
    };
  }
}

export async function syncPondReactionToggle(
  postId: string,
  reaction: PondReactionKey,
  delta: 1 | -1
): Promise<void> {
  // Only persist live Google Sheet posts (whose IDs start with pond_)
  if (!postId.startsWith('pond_')) return;
  try {
    await callDuckApi('react-pond-item', {
      id: postId,
      reaction: mapReactionKeyToApi(reaction),
      delta,
    });
  } catch {
    // Keep optimistic local reaction state gracefully
  }
}

export async function syncPondCommentCreate(
  postId: string,
  author: string,
  text: string
): Promise<{ ok: boolean; bootstrap?: DuckHouseBootstrapPayload; error?: string }> {
  if (!postId.startsWith('pond_')) {
    return { ok: true };
  }
  try {
    const data = await callDuckApi<{ bootstrap?: unknown }>('comment-pond-item', {
      id: postId,
      author: author.trim().slice(0, 50),
      text: text.trim().slice(0, 220),
    });
    const bootstrap = data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined;
    return { ok: true, bootstrap };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not save your kind note right now.',
    };
  }
}
