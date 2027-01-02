/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import {
  BOOKFUNNEL_VAULTS,
  BookFunnelVault,
  getVaultCloseDateIsoPt,
  VaultCategory,
} from './freeBookVaults';

export type PromoDateStatus = 'live' | 'upcoming' | 'expired';

export interface DirectFreeDownload {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  ctaLabel: string;
  url: string;
  accent: 'amber' | 'yellow' | 'emerald';
}

export interface LimitedFreeKindleRun {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD (local time fallback)
  endDate: string; // YYYY-MM-DD (local time fallback)
  startUtc?: string; // Exact ISO UTC start (optional)
  endUtc?: string; // Exact ISO UTC end (optional)
  badge: string;
  url: string;
}

export interface BookFunnelGroupPromo extends BookFunnelVault {
  slug: string;
  organizer: string;
  endDate: string; // YYYY-MM-DD (PT closing date for compact ticker/table labels)
  rawEntryCount: number;
  ownBooksIncluded: number;
  bannerImage?: string;
  fallbackCoverImage?: string;
}

export type PartnerBadgeType =
  | 'Collaborator'
  | 'Friend Pick'
  | 'Partner Spotlight'
  | 'Sponsored Indie Ad';

export interface PartnerActionLink {
  label: string;
  url: string;
  kind?: 'primary' | 'secondary';
}

export interface PartnerSpotlight {
  id: string;
  title: string;
  authorOrCreator: string;
  badgeType: PartnerBadgeType;
  genre: string;
  description: string;
  promoHighlights?: string[];
  imageUrl?: string;
  ctaLabel: string;
  targetUrl: string;
  secondaryLinks?: PartnerActionLink[];
  active: boolean;
}

// Conservative multi-board SFF overlap deduplication factor used only when
// public/vault-live-stats.json does not yet contain an exact fingerprint scan for a board.
export const OVERLAP_DEDUPE_FACTOR = 0.78;

// 3 evergreen free Unbroken Press titles:
// 1) The Spill at the High Seam, 2) The Law of the Haul,
// 3) The "Strawberry Test & Silicon Slingshot" Field Guide
export const EVERGREEN_UNBROKEN_FREE_COUNT = 3;

// ============================================================================
// DATE AUTO-EXPIRY & SCHEDULE ENGINE
// - Limited Kindle Runs compare local midnight dates (YYYY-MM-DD).
// - BookFunnel Vaults compare exact UTC liveFrom / expiresAt ISO timestamps.
// ============================================================================

export function getLocalTodayIso(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalIsoDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

export function parseLocalEndOfDay(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 23, 59, 59, 999);
}

export function getDateWindowStatus(
  startDate: string,
  endDate: string,
  now: Date = new Date()
): PromoDateStatus {
  const startMs = parseLocalIsoDate(startDate).getTime();
  const endMs = parseLocalEndOfDay(endDate).getTime();
  const nowMs = now.getTime();
  if (nowMs < startMs) return 'upcoming';
  if (nowMs > endMs) return 'expired';
  return 'live';
}

export function getVaultIsoWindowStatus(
  liveFrom: string,
  expiresAt: string,
  now: Date = new Date()
): PromoDateStatus {
  const nowMs = now.getTime();
  const startMs = new Date(liveFrom).getTime();
  const endMs = new Date(expiresAt).getTime();
  if (nowMs < startMs) return 'upcoming';
  if (nowMs > endMs) return 'expired';
  return 'live';
}

export function getDaysRemainingUntilIso(expiresAtIso: string, now: Date = new Date()): number {
  const diffMs = new Date(expiresAtIso).getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export function formatShortDate(isoDate: string): string {
  const date = parseLocalIsoDate(isoDate);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// ============================================================================
// 1. DIRECT UNBROKEN PRESS FREE DOWNLOADS (EVERGREEN)
// ============================================================================

export const directFreeDownloads: DirectFreeDownload[] = [
  {
    id: 'dl-high-seam',
    title: 'The Spill at the High Seam: A Prequel Chronicle to The Unbroken Mark',
    subtitle: "Grimslam Goldvain's Origin Story (Standalone Novella)",
    category: 'Fantasy Prequel',
    description:
      "Before Grimslam bore the five-link slave brand across his cheek, he was fourth son of King Thrain Goldvain. Discover the scalding palace spill that broke a royal covenant and forged the priest of the Beggar's God.",
    ctaLabel: 'Get Free Ebook via BookFunnel',
    url: 'https://dl.bookfunnel.com/dpjga6zfqo',
    accent: 'amber',
  },
  {
    id: 'dl-law-of-the-haul',
    title: 'The Law of the Haul: Wainwright Family Origin Novella',
    subtitle: 'A Standalone Prequel to The Unbroken Mark',
    category: 'Fantasy Prequel',
    description:
      'Ride the high Starview timber grades with Danek, Milicent, and gap-toothed young Eli Wainwright—and see how a crookedly drilled river-slate became the Champion Stone.',
    ctaLabel: 'Get Free Ebook via BookFunnel',
    url: 'https://dl.bookfunnel.com/5aynh3jste',
    accent: 'amber',
  },
  {
    id: 'dl-strawberry-guide',
    title: 'The "Strawberry Test & Silicon Slingshot" Field Guide',
    subtitle: "Free 2-Chapter Companion from #1 Category Bestseller Don't Blame the Clanker",
    category: 'Non-Fiction Field Guide',
    description:
      "Test why a multi-billion-dollar AI trips counting the three R's in 'strawberry'—and learn the 3-step kitchen-table playbook for auditing 40-page corporate contracts and medical bills.",
    ctaLabel: 'Get Free Guide via BookFunnel',
    url: 'https://books.bookfunnel.com/bfhostrdrmagnetnlnf/8p2iuo1amu',
    accent: 'yellow',
  },
];

// ============================================================================
// 2. TIME-SENSITIVE $0.00 AMAZON KINDLE FREE RUNS (AUTO-FILTERED BY DATE)
// (Expired Nov–Dec 2026 Kindle free runs retired.)
// ============================================================================

export const limitedFreeKindleRuns: LimitedFreeKindleRun[] = [];

// ============================================================================
// 3. AUTO-DATE-GATED BOOKFUNNEL GROUP PROMOS (DERIVED FROM freeBookVaults.ts)
// Single source of truth: BOOKFUNNEL_VAULTS in src/data/freeBookVaults.ts.
// Baseline organizer & entry counts are automatically superseded when
// public/vault-live-stats.json has an exact fingerprint scan for the board.
// ============================================================================

const VAULT_BOARD_META: Record<
  string,
  { organizer: string; rawEntryCount: number; ownBooksIncluded: number }
> = {
  'business-book-showcase-jan-2027': { organizer: 'Angelica Larios', rawEntryCount: 40, ownBooksIncluded: 1 },
  'unique-reader-magnets-nf': { organizer: 'BookFunnel Non-Fiction', rawEntryCount: 27, ownBooksIncluded: 1 },
  'gockel-sff-dec15-jan18': { organizer: 'C. Gockel', rawEntryCount: 105, ownBooksIncluded: 2 },
  'epic-sff-dec15-jan15': { organizer: 'Jay Toney', rawEntryCount: 52, ownBooksIncluded: 1 },
  'free-adventures-sff-jan-2027': { organizer: 'Adrian Murphy', rawEntryCount: 54, ownBooksIncluded: 1 },
  'epic-sff-jan-2027': { organizer: 'Jay Toney', rawEntryCount: 52, ownBooksIncluded: 1 },
  'epic-sff-romance-jan-2027': { organizer: 'Jay Toney', rawEntryCount: 48, ownBooksIncluded: 1 },
  'free-fantasy-scifi-jan-2027': { organizer: 'H.C. Southwark', rawEntryCount: 52, ownBooksIncluded: 1 },
  'dragons-dangerous-creatures-jan-2027': { organizer: 'H.C. Southwark', rawEntryCount: 44, ownBooksIncluded: 1 },
  'sff-newsletter-promo-jan-2027': { organizer: 'Maxie Thorn', rawEntryCount: 46, ownBooksIncluded: 1 },
  'not-so-cozy-jan-2027': { organizer: 'Lynn M. Kristopher', rawEntryCount: 42, ownBooksIncluded: 1 },
  'dark-fantasy-jan-2027': { organizer: 'Jenn · Dark Fantasy Collective', rawEntryCount: 44, ownBooksIncluded: 1 },
  'magical-new-year-2027': { organizer: 'New Year SFF Collective', rawEntryCount: 64, ownBooksIncluded: 1 },
  'freebooksfriday-jan-2027': { organizer: 'Jack Shilkaitis', rawEntryCount: 65, ownBooksIncluded: 1 },
  'choose-your-weapon-jan-2027': { organizer: 'H.C. Southwark', rawEntryCount: 38, ownBooksIncluded: 1 },
  'ongoing-best-free-fantasy-2027': { organizer: 'Morgan A. Drake', rawEntryCount: 105, ownBooksIncluded: 2 },
  'gockel-sff-jan15-feb15-2027': { organizer: 'C. Gockel', rawEntryCount: 105, ownBooksIncluded: 1 },
  'front-porch-fireside-finds-2027': { organizer: 'Front Porch Book Fair', rawEntryCount: 34, ownBooksIncluded: 1 },
  'nonfiction-curious-minds-2027': { organizer: 'Curious Minds Non-Fiction Collective', rawEntryCount: 38, ownBooksIncluded: 1 },
  'epic-sff-jan15-feb15-2027': { organizer: 'Jay Toney', rawEntryCount: 50, ownBooksIncluded: 1 },
  'free-adventures-sff-feb-2027': { organizer: 'Adrian Murphy', rawEntryCount: 54, ownBooksIncluded: 1 },
  'free-fantasy-scifi-feb-2027': { organizer: 'H.C. Southwark', rawEntryCount: 52, ownBooksIncluded: 1 },
  'fantasy-scifi-mania-feb-2027': { organizer: 'SFF Mania Collective', rawEntryCount: 48, ownBooksIncluded: 1 },
  'whispers-other-worlds-feb-2027': { organizer: 'Whispers of Other Worlds', rawEntryCount: 44, ownBooksIncluded: 1 },
  'epic-sff-feb-2027': { organizer: 'Jay Toney', rawEntryCount: 52, ownBooksIncluded: 1 },
  'not-so-sweet-feb-2027': { organizer: 'Lynn M. Kristopher', rawEntryCount: 42, ownBooksIncluded: 1 },
  'dystopia-ever-after-feb-2027': { organizer: 'Dystopia Ever After Collective', rawEntryCount: 40, ownBooksIncluded: 1 },
  'freebooksfriday-feb-2027': { organizer: 'Jack Shilkaitis', rawEntryCount: 65, ownBooksIncluded: 1 },
  'tools-for-creatives-feb-mar-2027': { organizer: 'Tools For Creatives Collective', rawEntryCount: 36, ownBooksIncluded: 1 },
  'free-scifi-fantasy-jan-18-2027': { organizer: 'Indie SFF Collective', rawEntryCount: 44, ownBooksIncluded: 1 },
  'pages-of-possibility-nf-2027': { organizer: 'Pages of Possibility Collective', rawEntryCount: 36, ownBooksIncluded: 1 },
  'love-for-books-feb-2027': { organizer: 'February Reading Collective', rawEntryCount: 38, ownBooksIncluded: 1 },
  'wizard-did-it-mystery-sff-feb-2027': { organizer: 'H.C. Southwark', rawEntryCount: 40, ownBooksIncluded: 1 },
  'february-free-fantasy-scifi-2027': { organizer: 'Monthly Indie SFF Collective', rawEntryCount: 48, ownBooksIncluded: 1 },
  'february-fantastical-escapes-2027': { organizer: 'Fantastical Escapes Collective', rawEntryCount: 42, ownBooksIncluded: 1 },
  'freaky-february-tales-2027': { organizer: 'Freaky Reads Collective', rawEntryCount: 40, ownBooksIncluded: 1 },
  'gockel-sff-mid-feb-2027': { organizer: 'C. Gockel', rawEntryCount: 105, ownBooksIncluded: 1 },
  'epic-sff-feb15-mar15-2027': { organizer: 'Jay Toney', rawEntryCount: 50, ownBooksIncluded: 1 },
  'freebooksfriday-feb15-mar14-2027': { organizer: 'Jack Shilkaitis', rawEntryCount: 65, ownBooksIncluded: 1 },
  'treasures-of-darkness-2027-02': { organizer: 'Treasures of Darkness Collective', rawEntryCount: 42, ownBooksIncluded: 1 },
  'free-adventures-sff-mar-2027': { organizer: 'Adrian Murphy', rawEntryCount: 54, ownBooksIncluded: 1 },
  'march-free-fantasy-scifi-2027': { organizer: 'Monthly Indie SFF Collective', rawEntryCount: 48, ownBooksIncluded: 1 },
  'dystopia-ever-after-mar-2027': { organizer: 'Dystopia Ever After Collective', rawEntryCount: 40, ownBooksIncluded: 1 },
  'freebooksfriday-mar-2027': { organizer: 'Jack Shilkaitis', rawEntryCount: 65, ownBooksIncluded: 1 },
  'dark-tales-ill-fortune-mar-2027': { organizer: 'Dark Tales Collective', rawEntryCount: 42, ownBooksIncluded: 1 },
  'not-so-lucky-mar-2027': { organizer: 'Lynn M. Kristopher', rawEntryCount: 42, ownBooksIncluded: 1 },
};

// Promos whose BookFunnel pages do not expose a public organizer header banner.
// These fall back gracefully to the featured Unbroken Press cover thumbnail.
const FALLBACK_PROMO_COVERS: Record<string, string> = {
  'unique-reader-magnets-nf':
    '/assets/covers/magnets/hey_clanker_companion_01_the_clanker_decoder_cover.jpg',
  'nonfiction-curious-minds-2027':
    '/assets/covers/magnets/hey_clanker_companion_02_25_questions_ai_useful_cover.jpg',
};

function extractBookFunnelSlug(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.pathname.split('/').filter(Boolean)[0] || '';
  } catch {
    return '';
  }
}

export const bookFunnelGroupPromos: BookFunnelGroupPromo[] = BOOKFUNNEL_VAULTS.map((vault) => {
  const meta = VAULT_BOARD_META[vault.id] || {
    organizer: 'Indie BookFunnel Collective',
    rawEntryCount: 40,
    ownBooksIncluded: 1,
  };
  const fallbackCoverImage = FALLBACK_PROMO_COVERS[vault.id];
  const bannerImage = fallbackCoverImage
    ? undefined
    : `/images/promo-banners/${vault.id}.jpg`;
  return {
    ...vault,
    slug: extractBookFunnelSlug(vault.url),
    organizer: meta.organizer,
    endDate: getVaultCloseDateIsoPt(vault.expiresAt),
    rawEntryCount: meta.rawEntryCount,
    ownBooksIncluded: meta.ownBooksIncluded,
    bannerImage,
    fallbackCoverImage,
  };
});

export type { VaultCategory };

// ============================================================================
// 4. FRIENDS OF THE FORGE, COLLABORATORS & INDIE BOOK SPOTLIGHT PANELS
// Flip `active: true` and paste cover URL, blurb & link to activate a slot!
// ============================================================================

export const partnerSpotlights: PartnerSpotlight[] = [
  {
    id: 'partner-ec-hart',
    title: 'EC Hart — Voice Actor, Audio Drama Performer & Audiobook Producer',
    authorOrCreator: 'EC Hart · Official Narrator of The Unbroken Mark',
    badgeType: 'Collaborator',
    genre: 'Voice Acting & Audiobook Narration',
    description:
      'Independent voice actor and audiobook narrator bringing gritty baritone warmth, distinct character voices, and studio-grade production to dark fantasy, sci-fi, audio dramas, and non-fiction. Hear EC Hart across The Unbroken Mark (Unbroken, Uncrowned & Chainbreak) and his wider Audible catalog—or follow his voice-acting work online.',
    promoHighlights: [
      'Narrator of The Unbroken Mark audiobooks (Grimslam, Brom, Grok & Iron Ridge)',
      'Voice actor, audiobook narrator & audio drama performer — open to indie author collaborations',
      'Follow his voice-acting clips & studio sessions on TikTok (@ec.hart.voices · main @TheOffishallEli)',
    ],
    ctaLabel: 'Follow @ec.hart.voices on TikTok',
    targetUrl: 'https://www.tiktok.com/@ec.hart.voices',
    secondaryLinks: [
      {
        label: "Explore EC Hart's Audible Catalog",
        url: 'https://www.audible.com/search?searchNarrator=EC+Hart',
        kind: 'secondary',
      },
      {
        label: 'Hear Him on Unbroken, Uncrowned (Audible)',
        url: 'https://www.audible.com/pd/Unbroken-Uncrowned-Book-One-of-THE-UNBROKEN-MARK-Audiobook/B0HT4HZW13',
        kind: 'secondary',
      },
      {
        label: 'Listen / Order Chainbreak on Audible (B0HYL54M27)',
        url: 'https://www.audible.com/pd/B0HYL54M27',
        kind: 'secondary',
      },
    ],
    active: true,
  },
  {
    id: 'partner-template-friend-pick',
    title: '[Friend Pick Slot — Ready to Activate]',
    authorOrCreator: 'Fellow Indie Author Name',
    badgeType: 'Friend Pick',
    genre: 'Epic Fantasy / Sci-Fi',
    description:
      'Swap in a favorite independent novel or novella from a trusted fellow author here, set active: true, and paste their cover URL and Amazon or BookFunnel link.',
    imageUrl: '',
    ctaLabel: 'Explore on Amazon',
    targetUrl: 'https://unbrokenpress.com/vault',
    active: false,
  },
  {
    id: 'partner-template-swap',
    title: '[Partner Spotlight Slot — Ready to Activate]',
    authorOrCreator: 'Newsletter & Website Swap Partner',
    badgeType: 'Partner Spotlight',
    genre: 'Dark Fantasy / Non-Fiction',
    description:
      'Reserved for cross-promotion partner swaps with human-first indie authors and small presses. Flip active: true to publish immediately.',
    imageUrl: '',
    ctaLabel: 'Claim Partner Book',
    targetUrl: 'https://unbrokenpress.com/vault',
    active: false,
  },
  {
    id: 'partner-template-sponsored',
    title: '[Sponsored Indie Ad Slot — Ready to Activate]',
    authorOrCreator: 'Featured Indie Press / Author',
    badgeType: 'Sponsored Indie Ad',
    genre: 'Speculative Fiction / Pop-Science',
    description:
      'Transparently labeled FTC-compliant sponsored book spotlight slot on unbrokenpress.com. Flip active: true and add cover art + retail URL to go live.',
    imageUrl: '',
    ctaLabel: 'Check Out Featured Book',
    targetUrl: 'https://unbrokenpress.com/vault',
    active: false,
  },
];
