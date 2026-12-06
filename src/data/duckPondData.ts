/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import { DUCK_HOUSE_API_URL, isSafeDuckImageUrl } from './duckHouseData';

export const DUCK_POND_POSTS_STORAGE_KEY = 'sandra_duck_pond_posts_v1';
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
  previewUnlocked: boolean;
}

function loadHostSessionFromTabStorage(): HostSessionState {
  if (typeof window === 'undefined') {
    return { adminToken: '', previewUnlocked: false };
  }
  try {
    const raw = window.sessionStorage.getItem(DUCK_HOST_SESSION_STORAGE_KEY);
    if (!raw) return { adminToken: '', previewUnlocked: false };
    const parsed = JSON.parse(raw) as Partial<HostSessionState> | null;
    if (!parsed || typeof parsed !== 'object') {
      return { adminToken: '', previewUnlocked: false };
    }
    return {
      adminToken: typeof parsed.adminToken === 'string' ? parsed.adminToken : '',
      previewUnlocked: Boolean(parsed.previewUnlocked),
    };
  } catch {
    return { adminToken: '', previewUnlocked: false };
  }
}

function saveHostSessionToTabStorage(state: HostSessionState): void {
  if (typeof window === 'undefined') return;
  try {
    if (!state.adminToken && !state.previewUnlocked) {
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
  return DUCK_HOUSE_API_URL ? Boolean(hostSession.adminToken) : hostSession.previewUnlocked;
}

export function setInMemoryHostSession(next: Partial<HostSessionState>): void {
  hostSession = { ...hostSession, ...next };
  saveHostSessionToTabStorage(hostSession);
  hostSessionListeners.forEach((fn) => fn());
}

export function clearInMemoryHostSession(): void {
  hostSession = { adminToken: '', previewUnlocked: false };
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

export function loadLocalPondPosts(): DuckPondPost[] {
  if (typeof window === 'undefined') return STARTER_POND_POSTS;
  try {
    const raw = window.localStorage.getItem(DUCK_POND_POSTS_STORAGE_KEY);
    if (!raw) return STARTER_POND_POSTS;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return STARTER_POND_POSTS;
    return parsed
      .filter((item): item is Partial<DuckPondPost> => Boolean(item && typeof item === 'object'))
      .filter((rec) => typeof rec.id === 'string' && typeof rec.collectorName === 'string')
      .map((item) => ({
        id: String(item.id),
        collectorName: String(item.collectorName).slice(0, 60),
        paddlingCount:
          typeof item.paddlingCount === 'number' && item.paddlingCount > 0
            ? Math.min(9999, Math.floor(item.paddlingCount))
            : undefined,
        cityState: typeof item.cityState === 'string' ? item.cityState.slice(0, 50) : undefined,
        category: (POND_CATEGORIES.includes(item.category as PondCategory)
          ? item.category
          : 'Whole Duck Family') as PondCategory,
        story: String(item.story || '').slice(0, 280),
        imageUrl: isSafeDuckImageUrl(item.imageUrl) ? String(item.imageUrl) : '',
        reactions: {
          cute: Math.max(0, Math.floor(Number(item.reactions?.cute) || 0)),
          envy: Math.max(0, Math.floor(Number(item.reactions?.envy) || 0)),
          waddle: Math.max(0, Math.floor(Number(item.reactions?.waddle) || 0)),
        },
        comments: Array.isArray(item.comments)
          ? item.comments
              .filter(
                (c): c is PondComment =>
                  Boolean(c && typeof c === 'object' && typeof c.id === 'string')
              )
              .map((c) => ({
                id: String(c.id),
                authorName: String(c.authorName || 'Kind Collector').slice(0, 50),
                note: String(c.note || '').slice(0, 220),
                createdAt:
                  typeof c.createdAt === 'string' ? c.createdAt : new Date().toISOString(),
              }))
          : [],
        pinned: Boolean(item.pinned),
        isStarterSample: Boolean(item.isStarterSample),
        createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
      }));
  } catch {
    return STARTER_POND_POSTS;
  }
}

export function saveLocalPondPosts(posts: DuckPondPost[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DUCK_POND_POSTS_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // Ignore storage quota issues cleanly
  }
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
 * Compresses a Pond Showcase photo via HTML5 Canvas up to 1200px max dimension
 * while STRICTLY preserving the original photo aspect ratio (wide panoramas,
 * tall display towers, and close-up portraits all keep their true shape!).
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
    const maxEdge = 1200;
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

    let dataUrl = canvas.toDataURL('image/webp', 0.84);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.84);
    }
    const approxKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
    return { dataUrl, width: targetW, height: targetH, approxKb };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function fetchLivePondPosts(): Promise<DuckPondPost[] | null> {
  if (!DUCK_HOUSE_API_URL) return null;
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/pond`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { posts?: DuckPondPost[] } | DuckPondPost[];
    const list = Array.isArray(data) ? data : data.posts;
    if (!Array.isArray(list)) return null;
    return list.map((item) => ({
      ...item,
      imageUrl: isSafeDuckImageUrl(item.imageUrl) ? item.imageUrl : '',
      reactions: {
        cute: Math.max(0, Number(item.reactions?.cute) || 0),
        envy: Math.max(0, Number(item.reactions?.envy) || 0),
        waddle: Math.max(0, Number(item.reactions?.waddle) || 0),
      },
      comments: Array.isArray(item.comments) ? item.comments : [],
    }));
  } catch {
    return null;
  }
}

export async function syncPondPostCreate(
  post: DuckPondPost
): Promise<{ ok: boolean; post?: DuckPondPost; error?: string }> {
  if (!DUCK_HOUSE_API_URL) return { ok: true, post };
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/pond`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post),
    });
    if (!res.ok) {
      return { ok: false, error: `Could not share to The Duck Pond (${res.status}).` };
    }
    const data = (await res.json().catch(() => ({}))) as { post?: DuckPondPost };
    return { ok: true, post: data.post || post };
  } catch {
    return { ok: false, error: 'Could not reach The Duck Pond server. Saved locally for now.' };
  }
}

export async function syncPondReactionToggle(
  postId: string,
  reaction: PondReactionKey,
  delta: 1 | -1
): Promise<void> {
  if (!DUCK_HOUSE_API_URL) return;
  try {
    await fetch(
      `${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/pond/${encodeURIComponent(postId)}/react`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reaction, delta }),
      }
    );
  } catch {
    // Graceful optimistic local update
  }
}

export async function syncPondCommentCreate(
  postId: string,
  comment: PondComment
): Promise<{ ok: boolean; error?: string }> {
  if (!DUCK_HOUSE_API_URL) return { ok: true };
  try {
    const res = await fetch(
      `${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/pond/${encodeURIComponent(postId)}/comments`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comment),
      }
    );
    if (!res.ok) {
      return { ok: false, error: `Could not save your kind note (${res.status}).` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error saving note.' };
  }
}
