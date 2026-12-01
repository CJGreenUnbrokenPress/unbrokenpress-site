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
  liveFrom: string; // ISO UTC (BookFunnel unlocks at 00:01 UTC)
  expiresAt: string; // ISO UTC (BookFunnel closes at 23:59:59 PT = 07:59:59 UTC next day)
}

export const BOOKFUNNEL_VAULTS: BookFunnelVault[] = [
  // === LIVE NOW: DECEMBER 2026 EPIC & DARK FANTASY VAULTS ===
  {
    id: 'dark-fantasy-dec-2026',
    title: 'Dark Fantasy Newsletter — December Showcase',
    category: 'fantasy',
    badge: 'Grimdark & Dark Fantasy',
    featuredUnbrokenTitle: 'Featuring Unbroken Mark Prequel Fiction',
    description:
      'Morally grey heroes, high-stakes subterranean worlds, and complete standalone dark fantasy novels & novellas ($0.00).',
    url: 'https://books.bookfunnel.com/darkfantdec/vjukl0xl4l',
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
      'Escape into brand-new secondary worlds, sword & sorcery, and full-length epic fantasy quests from fellow indie builders.',
    url: 'https://books.bookfunnel.com/fantasy-adventure/rhj4sz2l1d',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'winter-nights-sff-dec-2026',
    title: 'Free Fantasy & Sci-Fi for Winter Nights',
    category: 'fantasy',
    badge: 'Wide Indie SFF Vault',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Stock your Kindle, Kobo, phone, or tablet for long December nights with complete zero-cost fantasy and sci-fi stories.',
    url: 'https://books.bookfunnel.com/winter-nights-free-fantasy-scifi/4dzpgxobui',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'fantastic-friendships-dec-2026',
    title: 'Fantastic Friendships in Fantasy & Sci-Fi',
    category: 'fantasy',
    badge: 'Found Family & Loyalty',
    featuredUnbrokenTitle: 'Featuring The Unbroken Mark Origins',
    description:
      'Stories of bruised crews, unbreakable solidarity, and found-family alliances across speculative fiction.',
    url: 'https://books.bookfunnel.com/friendfantasy/j8bndhhj6e',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'sff-mania-dec-2026',
    title: 'Fantasy & Sci-Fi Mania — December 2026',
    category: 'fantasy',
    badge: 'Multi-Subgenre SFF',
    featuredUnbrokenTitle: 'Featuring Unbroken Mark Prequel Chronicles',
    description:
      'Dozens of complete, action-driven fantasy and science fiction adventures ready for instant e-reader download.',
    url: 'https://books.bookfunnel.com/2026-december-fantasy-mania/wq2c71vzuv',
    liveFrom: '2026-12-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },
  {
    id: 'ongoing-best-free-fantasy-2026',
    title: 'Best Free Fantasy Reads — Year-End Mega Vault',
    category: 'fantasy',
    badge: '100+ Free Indie Reads',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam & The Law of the Haul',
    description:
      'Our largest ongoing fantasy shelf featuring over a hundred free series starters, novellas, and epic adventures.',
    url: 'https://books.bookfunnel.com/bestfreefantasyreads/1bp2xm1sk1',
    liveFrom: '2026-10-01T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },

  // === LIVE NOW: NON-FICTION, POP-SCIENCE & MEMOIR VAULTS (CLANKER SERIES) ===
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
    id: 'unique-reader-magnets-nf',
    title: 'Unique Non-Fiction Reader Magnets Showcase',
    category: 'nonfiction',
    badge: 'Official BookFunnel Non-Fiction',
    featuredUnbrokenTitle: 'Featuring The Strawberry Test & Silicon Slingshot Guide',
    description:
      'Curated non-fiction field guides, pop-science samplers, and practical playbooks from independent non-fiction authors.',
    url: 'https://books.bookfunnel.com/bfhostrdrmagnetnlnf/8p2iuo1amu',
    liveFrom: '2026-11-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'front-porch-cozy-season-2026',
    title: 'The Front Porch Book Fair — Cozy Season',
    category: 'nonfiction',
    badge: 'Holiday Showcase',
    featuredUnbrokenTitle: "Featuring Don't Blame the Clanker Sampler",
    description:
      'Pull up a chair and browse warm, sharp, human-centered stories and non-fiction field guides for the holiday season.',
    url: 'https://books.bookfunnel.com/frontporch/2gp9z3ivfu',
    liveFrom: '2026-11-16T00:01:00Z',
    expiresAt: '2027-01-01T07:59:59Z',
  },

  // === PRE-SCHEDULED AUTO-UNLOCK VAULTS (DEC 15, 2026 & JAN 1, 2027) ===
  {
    id: 'gockel-sff-dec15-jan18',
    title: 'FREE Sci-Fi, Fantasy & Paranormal — Holiday Bridge',
    category: 'fantasy',
    badge: '100+ Holiday Freebies',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul & The Spill at the High Seam',
    description:
      'Massive mid-winter speculative fiction showcase bridging Christmas and New Year with full novels and novellas.',
    url: 'https://books.bookfunnel.com/free-sci-fi-fantasy-paranormal-dec-15-jan-15/78qcxgoiia',
    liveFrom: '2026-12-15T00:01:00Z',
    expiresAt: '2027-01-19T07:59:59Z',
  },
  {
    id: 'epic-sff-dec15-jan15',
    title: 'Free Epic Sci-Fi & Fantasy — Winter Vault',
    category: 'fantasy',
    badge: 'Epic SFF',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'High-stakes epic fantasy and science fiction worlds unlocked free for winter break readers.',
    url: 'https://books.bookfunnel.com/sffdec3333/l808n0q44m',
    liveFrom: '2026-12-15T00:01:00Z',
    expiresAt: '2027-01-16T07:59:59Z',
  },
  {
    id: 'freebooksfriday-jan-2027',
    title: 'FREE Sci-Fi & Fantasy List Builder — January 2027',
    category: 'fantasy',
    badge: 'Pure Zero-Romance SFF',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Strictly zero-romance epic fantasy, grimdark, LitRPG, and hard sci-fi curated for pure speculative fiction fans.',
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
];

export function getActiveBookVaults(now: Date = new Date()): BookFunnelVault[] {
  return BOOKFUNNEL_VAULTS.filter(
    (vault) => now >= new Date(vault.liveFrom) && now <= new Date(vault.expiresAt)
  );
}

export function getUpcomingBookVaults(now: Date = new Date()): BookFunnelVault[] {
  return BOOKFUNNEL_VAULTS.filter((vault) => now < new Date(vault.liveFrom)).sort(
    (a, b) => new Date(a.liveFrom).getTime() - new Date(b.liveFrom).getTime()
  );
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
export function formatVaultCloseDate(expiresAtIso: string): string {
  return new Date(expiresAtIso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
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
