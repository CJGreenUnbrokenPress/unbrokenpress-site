/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export type VaultCategory = 'fantasy' | 'nonfiction';

export interface BookFunnelVault {
  id: string;
  title: string;
  category: VaultCategory;
  badge: string;
  featuredUnbrokenTitle: string;
  description: string;
  url: string;
  liveFrom: string; // ISO UTC (BookFunnel opens at 00:01 UTC)
  expiresAt: string; // ISO UTC (BookFunnel closes at 23:59:59 PT = 07:59:59 UTC next day)
}

export const BOOKFUNNEL_VAULTS: BookFunnelVault[] = [
  // === LIVE NOW: 7 DECEMBER 2026 EPIC & DARK FANTASY VAULTS ===
  {
    id: 'fantastic-friendships-dec-2026',
    title: 'Fantastic Friendships in Fantasy & Sci-Fi',
    category: 'fantasy',
    badge: 'Found Family & Loyalty',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Stories of bruised crews, unbreakable solidarity, and found-family alliances across speculative fiction ($0.00).',
    url: 'https://books.bookfunnel.com/friendfantasy/j8bndhhj6e',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'free-sff-reads-dec-2026',
    title: 'Free Sci-Fi & Fantasy Reads — December 2026',
    category: 'fantasy',
    badge: 'Curated Indie SFF',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Fresh December collection of complete standalone fantasy and science fiction adventures ready for 1-click e-reader delivery.',
    url: 'https://books.bookfunnel.com/free-scifi-fantasy-december-2026/k56rpi0iqo',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'dark-fantasy-dec-2026',
    title: 'Dark Fantasy Newsletter — December Showcase',
    category: 'fantasy',
    badge: 'Grimdark & Dark Fantasy',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Morally grey survivors, subterranean iron worlds, and gritty dark fantasy novels and novellas ($0.00).',
    url: 'https://books.bookfunnel.com/darkfantdec/vjukl0xl4l',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'sff-mania-dec-2026',
    title: 'Fantasy & Sci-Fi Mania — December 2026',
    category: 'fantasy',
    badge: 'Multi-Subgenre SFF',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Dozens of action-driven fantasy and science fiction adventures from independent worldbuilders.',
    url: 'https://books.bookfunnel.com/2026-december-fantasy-mania/wq2c71vzuv',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'indie-fantasy-adventure-dec-2026',
    title: 'Indie Fantasy Adventure — December Collection',
    category: 'fantasy',
    badge: 'Epic Quests & Secondary Worlds',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Escape into secondary worlds, sword and sorcery, and high-stakes quests with zero cost and zero DRM.',
    url: 'https://books.bookfunnel.com/fantasy-adventure/rhj4sz2l1d',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'winter-nights-sff-dec-2026',
    title: 'Free Fantasy & Sci-Fi for Winter Nights',
    category: 'fantasy',
    badge: 'Winter SFF Vault',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Stock your Kindle, Kobo, tablet, or phone for long winter nights with free speculative fiction.',
    url: 'https://books.bookfunnel.com/winter-nights-free-fantasy-scifi/4dzpgxobui',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'ongoing-best-free-fantasy-2026',
    title: 'Best Free Fantasy Reads — Year-End Mega Vault',
    category: 'fantasy',
    badge: '100+ Free Indie Reads',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Our largest ongoing 2026 fantasy shelf featuring over a hundred free series starters, novellas, and epic adventures.',
    url: 'https://books.bookfunnel.com/bestfreefantasyreads/1bp2xm1sk1',
    liveFrom: '2026-10-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },

  // === LIVE NOW: 3 NON-FICTION, POP-SCIENCE & MEMOIR VAULTS (CLANKER SERIES) ===
  {
    id: 'gift-of-connection-dec-2026',
    title: 'The Gift of Connection: Memoir, Self-Help & Growth',
    category: 'nonfiction',
    badge: 'Memoir & Human Insight',
    featuredUnbrokenTitle: "Featuring Don't Blame the Clanker Field Guide",
    description:
      'Real-world memoirs, practical perspective, and grounded personal-growth reads for thoughtful winter reading.',
    url: 'https://books.bookfunnel.com/gift_of_connection/ei5pox2jwr',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2026-12-29T07:59:59Z',
  },
  {
    id: 'front-porch-cozy-season-2026',
    title: 'The Front Porch Book Fair — Cozy Season',
    category: 'nonfiction',
    badge: 'Holiday Showcase',
    featuredUnbrokenTitle: "Featuring Don't Blame the Clanker Field Guide",
    description:
      'Pull up a chair and browse warm, sharp, human-centered stories and non-fiction field guides for the holiday season.',
    url: 'https://books.bookfunnel.com/frontporch/2gp9z3ivfu',
    liveFrom: '2026-11-16T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'unique-reader-magnets-nf',
    title: 'Unique Non-Fiction Reader Magnets Showcase',
    category: 'nonfiction',
    badge: 'Pop-Science & Field Guides',
    featuredUnbrokenTitle: 'Featuring The Strawberry Test & Silicon Slingshot Guide',
    description:
      'Curated non-fiction field guides, pop-science samplers, and practical playbooks from independent non-fiction authors.',
    url: 'https://books.bookfunnel.com/bfhostrdrmagnetnlnf/8p2iuo1amu',
    liveFrom: '2026-11-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },

  // === AUTO-UNLOCKS DECEMBER 15, 2026 (2 HOLIDAY BRIDGE VAULTS) ===
  {
    id: 'gockel-sff-dec15-jan18',
    title: 'FREE Sci-Fi, Fantasy & Paranormal — Holiday Bridge',
    category: 'fantasy',
    badge: '100+ Holiday Freebies',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul & The Spill at the High Seam',
    description:
      'Massive holiday speculative fiction showcase bridging Christmas and New Year with full novels and novellas.',
    url: 'https://books.bookfunnel.com/free-sci-fi-fantasy-paranormal-dec-15-jan-15/78qcxgoiia',
    liveFrom: '2026-12-15T00:01:00Z',
    expiresAt: '2027-01-19T07:59:59Z',
  },
  {
    id: 'epic-sff-dec15-jan15',
    title: 'Free Epic Sci-Fi & Fantasy — Winter Break Vault',
    category: 'fantasy',
    badge: 'Epic SFF',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'High-stakes epic fantasy and science fiction worlds unlocked free for winter break readers.',
    url: 'https://books.bookfunnel.com/sffdec3333/l808n0q44m',
    liveFrom: '2026-12-15T00:01:00Z',
    expiresAt: '2027-01-16T07:59:59Z',
  },

  // === AUTO-UNLOCKS JANUARY 1, 2027 (5 NEW YEAR SFF VAULTS) ===
  {
    id: 'dark-fantasy-jan-2027',
    title: 'Dark Fantasy Newsletter — January Showcase',
    category: 'fantasy',
    badge: 'Grimdark & Dark Fantasy',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Kick off 2027 in the shadows with morally grey survivors, dangerous bargains, and gritty dark fantasy.',
    url: 'https://books.bookfunnel.com/darkfantnovjan/voac9qdwws',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'magical-new-year-2027',
    title: 'Magical New Year — 2027 Sci-Fi & Fantasy Vault',
    category: 'fantasy',
    badge: 'New Year SFF',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Ring in the new year with free fantasy and science fiction series starters, standalone novellas, and adventures.',
    url: 'https://books.bookfunnel.com/magicalnewyear/ld3azg48qr',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-05T07:59:59Z',
  },
  {
    id: 'freebooksfriday-jan-2027',
    title: 'FREE Sci-Fi & Fantasy List Builder — January 2027',
    category: 'fantasy',
    badge: 'Pure Zero-Romance SFF',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Zero-romance epic fantasy, grimdark, LitRPG, and hard sci-fi curated for pure speculative fiction fans.',
    url: 'https://books.bookfunnel.com/freebooksfriday-2027-01-01/roj2n3ni35',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'choose-your-weapon-jan-2027',
    title: 'Choose Your Weapon: Magical Objects in SFF',
    category: 'fantasy',
    badge: 'Artifacts & Forged Lore',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Speculative adventures forged around ancient relics, living chains, and dangerous artifacts.',
    url: 'https://books.bookfunnel.com/magicobject/hpt3az1iq3',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'ongoing-best-free-fantasy-2027',
    title: 'Best Free Fantasy Reads — 2027 Guild Vault',
    category: 'fantasy',
    badge: '100+ Free Indie Reads',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam & The Law of the Haul',
    description:
      'Year-round flagship collection of over a hundred free indie fantasy novels, novellas, and series starters.',
    url: 'https://books.bookfunnel.com/bestfreefantasyreads/sbdflvjjzm',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2028-07-01T07:59:59Z',
  },

  // === AUTO-UNLOCKS JANUARY 15–16, 2027 (2 MID-WINTER FANTASY & NON-FICTION VAULTS) ===
  {
    id: 'gockel-sff-jan15-feb15-2027',
    title: 'FREE Sci-Fi, Fantasy & Paranormal — Mid-Winter Vault',
    category: 'fantasy',
    badge: '100+ Winter Freebies',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Mid-January through mid-February speculative fiction showcase packed with free full novels and novellas.',
    url: 'https://books.bookfunnel.com/free-sci-fi-fantasy-paranormal-jan-15-2027/onzq23vdcg',
    liveFrom: '2027-01-15T00:01:00Z',
    expiresAt: '2027-02-16T07:59:59Z',
  },
  {
    id: 'front-porch-fireside-finds-2027',
    title: 'The Front Porch Book Fair — Fireside Finds',
    category: 'nonfiction',
    badge: 'Winter Non-Fiction & Stories',
    featuredUnbrokenTitle: "Featuring Don't Blame the Clanker Field Guide",
    description:
      'Warm, human-centered nonfiction, memoirs, and lifelong-learning guides for fireside winter reading.',
    url: 'https://books.bookfunnel.com/frontporch/ieb3bo7a3w',
    liveFrom: '2027-01-16T00:01:00Z',
    expiresAt: '2027-03-16T07:59:59Z',
  },
];

export function getActiveBookVaults(now: Date = new Date()): BookFunnelVault[] {
  return BOOKFUNNEL_VAULTS.filter(
    (vault) => now >= new Date(vault.liveFrom) && now <= new Date(vault.expiresAt)
  );
}

export function getUpcomingVaultCount(now: Date = new Date()): number {
  return BOOKFUNNEL_VAULTS.filter((vault) => now < new Date(vault.liveFrom)).length;
}

export function getUpcomingBookVaults(now: Date = new Date()): BookFunnelVault[] {
  return BOOKFUNNEL_VAULTS.filter((vault) => now < new Date(vault.liveFrom)).sort(
    (a, b) => new Date(a.liveFrom).getTime() - new Date(b.liveFrom).getTime()
  );
}

// ============================================================================
// SCHEDULED LATE-DECEMBER HOLIDAY MILESTONES (ZERO-TOUCH CRUISE AUTOMATION)
// ============================================================================

export const HONEST_MARK_FREE_START_UTC = '2026-12-17T08:00:00Z';
export const HONEST_MARK_FREE_END_UTC = '2026-12-20T07:59:59Z';
export const COLD_IRON_ROAD_LAUNCH_UTC = '2026-12-24T07:00:00Z';

export function isHonestMarkFreeKindleWindow(now: Date = new Date()): boolean {
  const ms = now.getTime();
  return (
    ms >= new Date(HONEST_MARK_FREE_START_UTC).getTime() &&
    ms <= new Date(HONEST_MARK_FREE_END_UTC).getTime()
  );
}

export function isColdIronRoadReleased(now: Date = new Date()): boolean {
  return now.getTime() >= new Date(COLD_IRON_ROAD_LAUNCH_UTC).getTime();
}

export function getColdIronRoadBadge(now: Date = new Date()): string {
  return isColdIronRoadReleased(now)
    ? 'NEW RELEASE · OUT NOW ON KINDLE & KINDLE+'
    : 'RELEASES DEC 24, 2026 · PRE-ORDER ON KINDLE';
}

export function getColdIronRoadCtaLabel(now: Date = new Date()): string {
  return isColdIronRoadReleased(now) ? 'Read on Kindle & Kindle+' : 'Pre-Order on Kindle';
}

/**
 * Formats a BookFunnel UTC liveFrom timestamp as its opening date (UTC day).
 */
export function formatVaultOpenDate(liveFromIso: string): string {
  return new Date(liveFromIso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Formats a BookFunnel UTC expiresAt timestamp as its closing date in Pacific Time
 * (BookFunnel closes boards at 23:59:59 PT = 07:59:59 UTC the next morning).
 */
export function formatVaultCloseDate(expiresAtIso: string, includeYear = false): string {
  return new Date(expiresAtIso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {}),
    timeZone: 'America/Los_Angeles',
  });
}

/**
 * Returns YYYY-MM-DD in Pacific Time for compact LED ticker / table grouping.
 */
export function getVaultCloseDateIsoPt(expiresAtIso: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(expiresAtIso));
  return parts;
}
