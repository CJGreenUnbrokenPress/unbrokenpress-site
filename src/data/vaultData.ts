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
  startDate: string; // YYYY-MM-DD (local time)
  endDate: string; // YYYY-MM-DD (local time)
  badge: string;
  url: string;
}

export type VaultGenreBucket =
  | 'Dark & Epic Fantasy'
  | 'Found Family'
  | 'Non-Fiction & Science';

export interface BookFunnelGroupPromo {
  id: string;
  title: string;
  organizer: string;
  genre: string;
  buckets: VaultGenreBucket[];
  featured: string;
  startDate: string; // YYYY-MM-DD (local time)
  endDate: string; // YYYY-MM-DD (local time)
  url: string;
  highlight: string;
  rawEntryCount: number;
  ownBooksIncluded: number;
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
// public/vault-live-stats.json has not been generated yet.
export const OVERLAP_DEDUPE_FACTOR = 0.78;

// 3 evergreen free Unbroken Press titles:
// 1) The Spill at the High Seam, 2) The Law of the Haul,
// 3) The "Strawberry Test & Silicon Slingshot" Field Guide
export const EVERGREEN_UNBROKEN_FREE_COUNT = 3;

// ============================================================================
// LOCAL DATE AUTO-EXPIRY & SCHEDULE ENGINE
// Compares local midnight dates (YYYY-MM-DD) so promotions open automatically
// on startDate (00:00:00) and vanish automatically after endDate (23:59:59).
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

export function getDaysRemaining(endDate: string, now: Date = new Date()): number {
  const todayMidnight = parseLocalIsoDate(getLocalTodayIso(now));
  const endMidnight = parseLocalIsoDate(endDate);
  const diffMs = endMidnight.getTime() - todayMidnight.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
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
    ctaLabel: 'Download Free via BookFunnel',
    url: 'https://dl.bookfunnel.com/5aynh3jste',
    accent: 'amber',
  },
  {
    id: 'dl-law-of-the-haul',
    title: 'The Law of the Haul: Wainwright Family Origin Novella',
    subtitle: 'A Standalone Prequel to The Unbroken Mark',
    category: 'Fantasy Prequel',
    description:
      'Ride the high Starview timber grades with Danek, Milicent, and gap-toothed young Eli Wainwright—and see how a crookedly drilled river-slate became the Champion Stone.',
    ctaLabel: 'Claim Free in the Fantasy Vault',
    url: 'https://books.bookfunnel.com/bestfreefantasyreads/1bp2xm1sk1',
    accent: 'amber',
  },
  {
    id: 'dl-strawberry-guide',
    title: 'The "Strawberry Test & Silicon Slingshot" Field Guide',
    subtitle: "Free 2-Chapter Companion from #1 Category Bestseller Don't Blame the Clanker",
    category: 'Non-Fiction Field Guide',
    description:
      "Test why a multi-billion-dollar AI trips counting the three R's in 'strawberry'—and learn the 3-step kitchen-table playbook for auditing 40-page corporate contracts and medical bills.",
    ctaLabel: 'Download Free Non-Fiction Guide',
    url: 'https://books.bookfunnel.com/bfhostrdrmagnetnlnf/8p2iuo1amu',
    accent: 'yellow',
  },
  {
    id: 'dl-clanker-hub',
    title: "Don't Blame the Clanker — Universal Multi-Format Hub",
    subtitle: 'All Retail Links + Dynamic 2-Voice Audiobook',
    category: 'Universal Book Link',
    description:
      'One-click access to Kindle, Paperback, Hardcover, and the 2-Voice Audiobook edition.',
    ctaLabel: 'Open Universal Book Hub',
    url: 'https://buy.bookfunnel.com/34qtpx4ktz',
    accent: 'emerald',
  },
];

// ============================================================================
// 2. TIME-SENSITIVE $0.00 AMAZON KINDLE FREE RUNS (AUTO-FILTERED BY DATE)
// ============================================================================

export const limitedFreeKindleRuns: LimitedFreeKindleRun[] = [
  {
    id: 'kindle-honest-mark-bf',
    title: 'The Honest Mark (Book Three of The Unbroken Mark)',
    startDate: '2026-11-28',
    endDate: '2026-11-29',
    badge: '48-HOUR BLACK FRIDAY $0.00 KINDLE FREEBIE!',
    url: 'https://www.amazon.com/dp/B0HL3XT8D2',
  },
  {
    id: 'kindle-clanker-cm',
    title: "Don't Blame the Clanker (Clanker Series Book 1)",
    startDate: '2026-11-30',
    endDate: '2026-12-01',
    badge: 'CYBER MONDAY $0.00 KINDLE FREEBIE!',
    url: 'https://www.amazon.com/dp/B0HP795DLG',
  },
  {
    id: 'kindle-chainbreak-dec',
    title: 'Chainbreak (Book Two of The Unbroken Mark)',
    startDate: '2026-12-11',
    endDate: '2026-12-15',
    badge: 'LIMITED $0.00 KINDLE FREE RUN!',
    url: 'https://www.amazon.com/dp/B0HK31VLHQ',
  },
  {
    id: 'kindle-honest-mark-holiday',
    title: 'The Honest Mark (Holiday Pre-Launch $0.00 Encore)',
    startDate: '2026-12-17',
    endDate: '2026-12-19',
    badge: 'HOLIDAY $0.00 KINDLE ENCORE!',
    url: 'https://www.amazon.com/dp/B0HL3XT8D2',
  },
];

// ============================================================================
// 3. MULTI-AUTHOR BOOKFUNNEL GROUP PROMOS (21 VERIFIED BOARDS)
// Verified baseline rawEntryCount & ownBooksIncluded values are automatically
// superseded when public/vault-live-stats.json is generated by npm run sync:vault.
// ============================================================================

export const bookFunnelGroupPromos: BookFunnelGroupPromo[] = [
  {
    id: 'bf-best-free-fantasy',
    title: 'Best Free Fantasy Reads (Ongoing Showcase)',
    organizer: 'Indie Fantasy Collective',
    genre: 'Epic & Dark Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2026-10-01',
    endDate: '2026-12-31',
    url: 'https://books.bookfunnel.com/bestfreefantasyreads/1bp2xm1sk1',
    highlight: '50+ Free Fantasy Novels & Novellas',
    rawEntryCount: 52,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-unique-nonfiction',
    title: 'Unique Non-Fiction Reader Magnets Showcase',
    organizer: 'BookFunnel Non-Fiction',
    genre: 'Non-Fiction & Science',
    buckets: ['Non-Fiction & Science'],
    featured: "Don't Blame the Clanker Field Guide",
    startDate: '2026-11-01',
    endDate: '2027-02-28',
    url: 'https://books.bookfunnel.com/bfhostrdrmagnetnlnf/8p2iuo1amu',
    highlight: 'Free Practical Guides, Science & Big Ideas',
    rawEntryCount: 27,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-nov-dark-crow',
    title: 'November Fantasy Giveaway',
    organizer: 'Dark Crow Books',
    genre: 'Dark & Epic Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2026-11-15',
    endDate: '2026-12-15',
    url: 'https://books.bookfunnel.com/november-dark-crow-books-fantasy-giveaway/2h684nt76j',
    highlight: 'Dozens of Gritty Fantasy Worlds',
    rawEntryCount: 31,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-finding-home',
    title: 'Finding Home: Stories of Friendship, Belonging & Found Family',
    organizer: 'Kat McCarthy',
    genre: 'Found Family SFF',
    buckets: ['Found Family', 'Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2026-11-01',
    endDate: '2026-11-30',
    url: 'https://books.bookfunnel.com/finding-home-2/ekb9ar2wf8',
    highlight: 'Stories Where No One Gets Left Behind',
    rawEntryCount: 29,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-human-written-nov',
    title: 'Human-Written Genre Fiction: Full Novels & Novellas',
    organizer: 'R.L. Balladrael',
    genre: 'Speculative Fiction',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2026-11-01',
    endDate: '2026-11-30',
    url: 'https://books.bookfunnel.com/human-written-novels/8uec0cr79u',
    highlight: 'Handcrafted Sci-Fi & Fantasy',
    rawEntryCount: 45,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-darkfant-nov',
    title: 'Dark Fantasy Newsletter – November',
    organizer: 'Jenn',
    genre: 'Dark Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Law of the Haul',
    startDate: '2026-11-01',
    endDate: '2026-11-30',
    url: 'https://books.bookfunnel.com/darkfantnov/ngpbdphp9h',
    highlight: 'Unforgiving Worlds & High Stakes',
    rawEntryCount: 14,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-free-sff-nov-gockel',
    title: 'FREE Sci-Fi & Fantasy November',
    organizer: 'C. Gockel',
    genre: 'Sci-Fi & Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2026-11-01',
    endDate: '2026-11-30',
    url: 'https://books.bookfunnel.com/free-sci-fi-fantasy-nov2026/v5fyv4hjyk',
    highlight: '38+ Free November SFF Reads',
    rawEntryCount: 39,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-free-sff-nov-gillis',
    title: 'Free Sci-Fi & Fantasy Reads – November 2026',
    organizer: 'Joe Gillis',
    genre: 'Sci-Fi & Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Law of the Haul',
    startDate: '2026-11-01',
    endDate: '2026-11-30',
    url: 'https://books.bookfunnel.com/free-scifi-fantasy-november-2026/75vmxsdk0i',
    highlight: 'Standalone Starters & Prequels',
    rawEntryCount: 57,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-gift-of-connection',
    title: 'The Gift of Connection: Memoir, Self-Help & Personal Growth',
    organizer: 'Linda Dunn',
    genre: 'Non-Fiction & Growth',
    buckets: ['Non-Fiction & Science'],
    featured: "Don't Blame the Clanker",
    startDate: '2026-12-01',
    endDate: '2026-12-28',
    url: 'https://books.bookfunnel.com/gift_of_connection/ei5pox2jwr',
    highlight: 'Human Connection & Grounded Wisdom',
    rawEntryCount: 28,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-winter-nights-dec',
    title: 'Free Fantasy & Sci-Fi for Winter Nights (Dec 2026)',
    organizer: 'Evan J. Wilder',
    genre: 'Zero-Romance SFF',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    url: 'https://books.bookfunnel.com/winter-nights-free-fantasy-scifi/4dzpgxobui',
    highlight: 'Pure Adventure & Worldbuilding for Winter',
    rawEntryCount: 54,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-fantastic-friendships-dec',
    title: 'Fantastic Friendships in Fantasy & Science Fiction',
    organizer: 'December SFF',
    genre: 'Found Family & Allies',
    buckets: ['Found Family', 'Dark & Epic Fantasy'],
    featured: 'The Law of the Haul',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    url: 'https://books.bookfunnel.com/friendfantasy/j8bndhhj6e',
    highlight: 'Loyal Crews & Shared Weight',
    rawEntryCount: 36,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-darkfant-dec',
    title: 'Dark Fantasy Newsletter – December',
    organizer: 'Jenn',
    genre: 'Dark Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Law of the Haul',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    url: 'https://books.bookfunnel.com/darkfantdec/vjukl0xl4l',
    highlight: 'Winter Grimdark & Gritty Quests',
    rawEntryCount: 44,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-fantasy-mania-dec',
    title: 'Fantasy & Sci-Fi Mania – December 2026',
    organizer: 'Ryver Knight & Kris Ruhler',
    genre: 'Sci-Fi & Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Law of the Haul',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    url: 'https://books.bookfunnel.com/2026-december-fantasy-mania/wq2c71vzuv',
    highlight: 'Holiday Mega-Bundle of Free SFF',
    rawEntryCount: 72,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-front-porch-dec',
    title: 'The Front Porch Book Fair – Cozy Season',
    organizer: 'Front Porch Fair',
    genre: 'Multi-Genre & Non-Fiction',
    buckets: ['Non-Fiction & Science', 'Found Family'],
    featured: "Don't Blame the Clanker",
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    url: 'https://books.bookfunnel.com/frontporch/2gp9z3ivfu',
    highlight: 'Fireside Reads & Independent Voices',
    rawEntryCount: 32,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-indie-adventure-dec',
    title: 'Indie Fantasy Adventure (December)',
    organizer: 'Joe Vasicek',
    genre: 'Epic & Sword-and-Sorcery',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    url: 'https://books.bookfunnel.com/fantasy-adventure/rhj4sz2l1d',
    highlight: 'Secondary-World Quests & Adventure',
    rawEntryCount: 48,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-holiday-bridge-gockel',
    title: 'FREE Sci-Fi, Fantasy, & Paranormal (Holiday Bridge)',
    organizer: 'C. Gockel',
    genre: 'Sci-Fi & Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Law of the Haul & The Spill at the High Seam',
    startDate: '2026-12-15',
    endDate: '2027-01-18',
    url: 'https://books.bookfunnel.com/free-sci-fi-fantasy-paranormal-dec-15-jan-15/78qcxgoiia',
    highlight: 'Double-Feature Holiday Vault',
    rawEntryCount: 75,
    ownBooksIncluded: 2,
  },
  {
    id: 'bf-epic-sff-winter-toney',
    title: 'Free Epic Sci-Fi & Fantasy (Winter)',
    organizer: 'Jay Toney',
    genre: 'Epic SFF',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Law of the Haul',
    startDate: '2026-12-15',
    endDate: '2027-01-15',
    url: 'https://books.bookfunnel.com/sffdec3333/l808n0q44m',
    highlight: 'Big Worlds & Epic Scale',
    rawEntryCount: 52,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-2027-ongoing-fantasy',
    title: '2027 ONGOING Mid-Year Free Fantasy Promo',
    organizer: 'Morgan A. Drake',
    genre: 'Epic & Dark Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam & The Law of the Haul',
    startDate: '2027-01-01',
    endDate: '2028-06-30',
    url: 'https://books.bookfunnel.com/bestfreefantasyreads/sbdflvjjzm',
    highlight: '2027–2028 Flagship Free Fantasy Vault',
    rawEntryCount: 74,
    ownBooksIncluded: 2,
  },
  {
    id: 'bf-dragons-jan27',
    title: 'Dragons & Other Dangerous Creatures',
    organizer: 'H.C. Southwark',
    genre: 'Creature & Epic Fantasy',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Law of the Haul',
    startDate: '2027-01-01',
    endDate: '2027-01-31',
    url: 'https://books.bookfunnel.com/dragonfantasy/5jpoi8yz4g',
    highlight: 'Dragons, Monsters & Formidable Beasts',
    rawEntryCount: 40,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-magic-objects-jan27',
    title: 'Choose Your Weapon: Magical Objects in SFF',
    organizer: 'H.C. Southwark',
    genre: 'Artifact & Epic SFF',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2027-01-01',
    endDate: '2027-01-31',
    url: 'https://books.bookfunnel.com/magicobject/hpt3az1iq3',
    highlight: 'Relics, Forged Iron & Power',
    rawEntryCount: 38,
    ownBooksIncluded: 1,
  },
  {
    id: 'bf-list-builder-jan27',
    title: 'FREE Sci-Fi & Fantasy List Builder (Jan 2027)',
    organizer: 'Jack Shilkaitis',
    genre: 'Zero-Romance SFF',
    buckets: ['Dark & Epic Fantasy'],
    featured: 'The Spill at the High Seam',
    startDate: '2027-01-01',
    endDate: '2027-01-31',
    url: 'https://books.bookfunnel.com/freebooksfriday-2027-01-01/roj2n3ni35',
    highlight: 'Kick Off 2027 With Free SFF',
    rawEntryCount: 65,
    ownBooksIncluded: 1,
  },
];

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
    // Primary CTA points directly to EC Hart's verified TikTok voice-acting profile & Audible catalog
    ctaLabel: 'Follow @ec.hart.voices on TikTok',
    targetUrl: 'https://www.tiktok.com/@ec.hart.voices',
    secondaryLinks: [
      {
        label: "Explore EC Hart's Audible Catalog",
        url: 'https://www.audible.com/search?searchNarrator=EC+Hart',
        kind: 'secondary',
      },
      {
        label: 'Hear Him on Unbroken, Uncrowned',
        url: 'https://www.amazon.com/dp/B0HKGK33L7',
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
    targetUrl: 'https://unbrokenpress.com/#vault',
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
    targetUrl: 'https://unbrokenpress.com/#vault',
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
    targetUrl: 'https://unbrokenpress.com/#vault',
    active: false,
  },
];
