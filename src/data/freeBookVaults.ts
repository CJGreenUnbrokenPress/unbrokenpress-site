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
  // === LIVE NOW: ACTIVE NON-FICTION & BUSINESS VAULTS (CLANKER SERIES) ===
  {
    id: 'business-book-showcase-jan-2027',
    title: 'Business Book Showcase — January 2027',
    category: 'nonfiction',
    badge: 'Business & Practical Non-Fiction',
    featuredUnbrokenTitle: "Featuring Don't Blame the Clanker Field Guide",
    description:
      'Actionable business, leadership, strategy, and real-world AI literacy reads for independent thinkers and builders ($0.00).',
    url: 'https://books.bookfunnel.com/business-book-showcase/bid87iqmy1',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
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

  // === LIVE NOW: WINTER BRIDGE SFF VAULTS (OPEN THROUGH MID-JANUARY 2027) ===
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

  // === LIVE NOW: JANUARY 2027 NEW YEAR SFF & DARK FANTASY VAULTS ===
  {
    id: 'free-adventures-sff-jan-2027',
    title: 'FREE Adventures in Sci-Fi & Fantasy — January 2027',
    category: 'fantasy',
    badge: 'Sci-Fi & Fantasy Adventure',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'High-stakes quests, bold new worlds, and action-packed speculative fiction adventures ready for free 1-click e-reader delivery ($0.00).',
    url: 'https://books.bookfunnel.com/freeadventures/lfhbx3hbzw',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'epic-sff-jan-2027',
    title: 'Free Epic Sci-Fi & Fantasy — January 2027',
    category: 'fantasy',
    badge: 'Epic Sci-Fi & Fantasy',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Sweeping epic fantasy realms, star-spanning science fiction, and independent series starters unlocked free all January ($0.00).',
    url: 'https://books.bookfunnel.com/jansff2222/gyh2lvfrvj',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'epic-sff-romance-jan-2027',
    title: 'Free Epic Sci-Fi & Fantasy Romance — January 2027',
    category: 'fantasy',
    badge: 'Epic SFF & Fantasy',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Character-driven epic fantasy and speculative fiction adventures with unforgettable bonds, loyalty, and secondary-world stakes ($0.00).',
    url: 'https://books.bookfunnel.com/jansffr1111/m1sbjl686h',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'free-fantasy-scifi-jan-2027',
    title: 'Free Fantasy & Science Fiction for January 2027',
    category: 'fantasy',
    badge: 'January Indie SFF',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Fresh January showcase of free fantasy and science fiction novels, novellas, and series starters ready for 1-click e-reader delivery ($0.00).',
    url: 'https://books.bookfunnel.com/januaryfantasy/a411fhj0u1',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'dragons-dangerous-creatures-jan-2027',
    title: 'Dragons & Other Dangerous Creatures — January 2027',
    category: 'fantasy',
    badge: 'Dragons & Mythic Beasts',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Fire-breathing legends, subterranean monsters, and perilous creatures prowling across independent fantasy worlds ($0.00).',
    url: 'https://books.bookfunnel.com/dragonfantasy/5jpoi8yz4g',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'sff-newsletter-promo-jan-2027',
    title: 'Fantasy & Science Fiction Newsletter Showcase — Jan 2027',
    category: 'fantasy',
    badge: 'Curated Indie SFF',
    featuredUnbrokenTitle: 'Featuring The Law of the Haul',
    description:
      'Handpicked independent fantasy and sci-fi adventures, origin novellas, and speculative series starters free for January readers.',
    url: 'https://books.bookfunnel.com/fansci-finewsjan/gf3c8b9szi',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'not-so-cozy-jan-2027',
    title: 'Not-So-Cozy January Reads',
    category: 'fantasy',
    badge: 'Dark & Gritty Reads',
    featuredUnbrokenTitle: 'Featuring The Spill at the High Seam',
    description:
      'Sharp edges, high stakes, and darker speculative tales for readers who like their winter fantasy gritty instead of cozy ($0.00).',
    url: 'https://books.bookfunnel.com/notsocozyreads/3n2mg4qohw',
    liveFrom: '2027-01-01T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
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
    title: 'ONGOING Best Free Fantasy Reads — 2027 Guild Vault',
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
  {
    id: 'nonfiction-curious-minds-2027',
    title: 'Non-fiction for curious minds 2027',
    category: 'nonfiction',
    badge: 'Curious Minds · AI & Non-Fiction',
    featuredUnbrokenTitle: 'Featuring Hey Clanker Companion 02 — 25 Questions That Make AI Actually Useful',
    description:
      'Curated 2027 nonfiction, pop-science, and practical AI literacy guides for curious minds ready to ask sharper questions ($0.00).',
    url: 'https://books.bookfunnel.com/uoolicorn_fitness/gfsnfinihq',
    liveFrom: '2027-01-17T00:01:00Z',
    expiresAt: '2027-02-18T07:59:59Z',
  },

  // === UPCOMING EVENTS: MID-JANUARY & FEBRUARY 2027 AUTO-UNLOCK BOOKFUNNEL PROMOS ===
  {
    id: 'epic-sff-jan15-feb15-2027',
    title: 'Free Epic Sci-Fi & Fantasy — Mid-Winter Showcase',
    category: 'fantasy',
    badge: 'Epic Sci-Fi & Fantasy',
    featuredUnbrokenTitle: 'Featuring The Slag-Chapel',
    description:
      'Mid-January through mid-February epic fantasy and science fiction showcase packed with free indie novels and origin novellas ($0.00).',
    url: 'https://books.bookfunnel.com/jansff4444/985n7qi5t1',
    liveFrom: '2027-01-15T00:01:00Z',
    expiresAt: '2027-02-16T07:59:59Z',
  },
  {
    id: 'free-adventures-sff-feb-2027',
    title: 'FREE Adventures in Sci-Fi & Fantasy — Feb 2027',
    category: 'fantasy',
    badge: 'Sci-Fi & Fantasy Adventure',
    featuredUnbrokenTitle: 'Featuring The Tenth-Night Scale',
    description:
      'Bold speculative fiction adventures, high-stakes quests, and standalone prequels unlocked free for February 2027 readers ($0.00).',
    url: 'https://books.bookfunnel.com/freeadventures/f2lsemfj6r',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'free-fantasy-scifi-feb-2027',
    title: 'Free Fantasy & Science Fiction Ebooks for February',
    category: 'fantasy',
    badge: 'February Indie SFF',
    featuredUnbrokenTitle: 'Featuring Iron on the Ditch Road',
    description:
      'Fresh February collection of free indie fantasy and science fiction novels, prequels, and series starters ready for 1-click e-reader delivery ($0.00).',
    url: 'https://books.bookfunnel.com/febfantasy/xqlje0smnk',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'fantasy-scifi-mania-feb-2027',
    title: 'Fantasy & Sci-Fi Mania — Feb 2027',
    category: 'fantasy',
    badge: 'Epic Fantasy & Sci-Fi',
    featuredUnbrokenTitle: 'Featuring The Quiet Arithmetic of Stone',
    description:
      'Action-packed February SFF event featuring sprawling fantasy realms, gritty heroes, and free series entry points ($0.00).',
    url: 'https://books.bookfunnel.com/2027-feb-fantasy-mania/v4vrb4yucl',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'whispers-other-worlds-feb-2027',
    title: 'Whispers of Other Worlds — Feb 2027',
    category: 'fantasy',
    badge: 'Speculative Worlds',
    featuredUnbrokenTitle: "Featuring The Keystone's Measure",
    description:
      'Immersive secondary-world fantasy, mysterious architecture, and speculative fiction freebies curated for February 2027 ($0.00).',
    url: 'https://books.bookfunnel.com/woow-february-2027/6au56qfg36',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'epic-sff-feb-2027',
    title: 'Free Epic Sci-Fi & Fantasy — Feb 2027',
    category: 'fantasy',
    badge: 'Epic Sci-Fi & Fantasy',
    featuredUnbrokenTitle: 'Featuring Two Spoons of Salt',
    description:
      'Sweeping epic fantasy and speculative fiction series starters unlocked free all February via BookFunnel ($0.00).',
    url: 'https://books.bookfunnel.com/sffjan1111/izpbmtvsmb',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'not-so-sweet-feb-2027',
    title: 'Not-So-Sweet February Reads',
    category: 'fantasy',
    badge: 'Dark & Gritty Reads',
    featuredUnbrokenTitle: 'Featuring The Red Vest in the Peat',
    description:
      'Sharp edges, gritty survivors, and darker speculative tales for readers skipping the sugary Valentine clichés ($0.00).',
    url: 'https://books.bookfunnel.com/notsosweetreads/g1gm7zie3c',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'dystopia-ever-after-feb-2027',
    title: 'Dystopia Ever After — Feb 2027',
    category: 'fantasy',
    badge: 'Sci-Fi & Dystopian Thriller',
    featuredUnbrokenTitle: 'Featuring Eight Legs on a Dead Volcano',
    description:
      'High-stakes dystopian, techno-thriller, and near-future sci-fi worlds unlocked free for February 2027 readers ($0.00).',
    url: 'https://books.bookfunnel.com/dystopia-ever-after-free-2027-2/fs581q77gt',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'freebooksfriday-feb-2027',
    title: 'FREE Sci-Fi & Fantasy List Builder — Feb 2027',
    category: 'fantasy',
    badge: 'Pure Zero-Romance SFF',
    featuredUnbrokenTitle: 'Featuring The First Loaf',
    description:
      'Zero-romance epic fantasy, grimdark, LitRPG, and hard sci-fi curated for pure speculative fiction fans all February ($0.00).',
    url: 'https://books.bookfunnel.com/freebooksfriday-2027-02-01/r348n1zeyu',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'tools-for-creatives-feb-mar-2027',
    title: 'Tools For Creatives — Feb/Mar 2027',
    category: 'nonfiction',
    badge: 'Non-Fiction & Creative Tools',
    featuredUnbrokenTitle: 'Featuring The Clanker Decoder',
    description:
      'Practical field guides, creative toolkits, and plain-English AI & productivity playbooks for independent makers and thinkers ($0.00).',
    url: 'https://books.bookfunnel.com/toolsforcreatives00/2zgwcmk45j',
    liveFrom: '2027-02-08T00:01:00Z',
    expiresAt: '2027-03-09T07:59:59Z',
  },

  // === UPCOMING EVENTS: JAN–MAR 2027 EXPANDED BOOKFUNNEL GROUP PROMOS (17 NEW) ===
  {
    id: 'free-scifi-fantasy-jan-18-2027',
    title: 'Free Sci-Fi & Fantasy Reads January 2027',
    category: 'fantasy',
    badge: 'Sci-Fi & Fantasy Reads',
    featuredUnbrokenTitle: 'Featuring The Glass Seal (Book 0.04)',
    description:
      'Late-January speculative fiction showcase featuring free indie fantasy and science fiction novellas, prequels, and series starters ($0.00).',
    url: 'https://books.bookfunnel.com/free-scifi-fantasy-january-2027/tvxf7n5zp2',
    liveFrom: '2027-01-18T00:01:00Z',
    expiresAt: '2027-02-01T07:59:59Z',
  },
  {
    id: 'pages-of-possibility-nf-2027',
    title: 'Pages of Possibility: A Nonfiction Book Giveaway',
    category: 'nonfiction',
    badge: 'Non-Fiction & AI Logic',
    featuredUnbrokenTitle: 'Featuring Hey Clanker Companion 03 — The Squirrel-Brain Field Guide',
    description:
      'Curated nonfiction giveaway packed with practical guides, pop-science playbooks, and everyday estimation puzzles ($0.00).',
    url: 'https://books.bookfunnel.com/pagesofpossibility2027/n37dc1k8e7',
    liveFrom: '2027-01-24T00:01:00Z',
    expiresAt: '2027-02-08T07:59:59Z',
  },
  {
    id: 'love-for-books-feb-2027',
    title: 'A Little Love for Books: A February Reading Collection',
    category: 'nonfiction',
    badge: 'February Non-Fiction',
    featuredUnbrokenTitle: 'Featuring Hey Clanker Companion 03 — The Squirrel-Brain Field Guide',
    description:
      'February reading collection bringing together approachable nonfiction, clever field guides, and kitchen-table logic ($0.00).',
    url: 'https://books.bookfunnel.com/loveforbooks/7n8gmui2g7',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'wizard-did-it-mystery-sff-feb-2027',
    title: 'The Wizard Did It! Solve the Mystery in Fantasy and Science Fiction (February)',
    category: 'fantasy',
    badge: 'Fantasy & Sci-Fi Mystery',
    featuredUnbrokenTitle: 'Featuring The Quiet Arithmetic of Stone (Book 0.07)',
    description:
      'Speculative whodunits, hidden ledgers, and high-stakes mysteries woven through fantasy and science fiction worlds ($0.00).',
    url: 'https://books.bookfunnel.com/fantasymystery/zslfs66i5r',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'february-free-fantasy-scifi-2027',
    title: 'February: Free Fantasy & SciFi',
    category: 'fantasy',
    badge: 'February Indie SFF',
    featuredUnbrokenTitle: "Featuring The High Rigger's Line (Book 0.13)",
    description:
      'Soaring fantasy worlds, star-iron adventures, and independent science fiction freebies ready for 1-click e-reader delivery ($0.00).',
    url: 'https://books.bookfunnel.com/fantasyscicifebruary/ebqlgq2oye',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'february-fantastical-escapes-2027',
    title: "February's Fantastical Escapes",
    category: 'fantasy',
    badge: 'Fantastical Escapes',
    featuredUnbrokenTitle: 'Featuring The First Bellows (Book 0.14)',
    description:
      'Escape winter with immersive secondary-world fantasy, forge-born legends, and free standalone prequels ($0.00).',
    url: 'https://books.bookfunnel.com/february_fantastical_escapes/21cin05ew8',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-01T07:59:59Z',
  },
  {
    id: 'freaky-february-tales-2027',
    title: 'Freaky February Tales',
    category: 'fantasy',
    badge: 'Dark & Weird SFF',
    featuredUnbrokenTitle: 'Featuring The Slag-Chapel (Book 0.05)',
    description:
      'Strange, shadowy, and subterranean speculative tales for readers craving something bolder than sweet romance ($0.00).',
    url: 'https://books.bookfunnel.com/freakyfebruaryreads/7bdny3kjso',
    liveFrom: '2027-02-01T00:01:00Z',
    expiresAt: '2027-03-03T07:59:59Z',
  },
  {
    id: 'gockel-sff-mid-feb-2027',
    title: 'FREE Sci-fi, Fantasy, & Paranormal Mid February 2027',
    category: 'fantasy',
    badge: '100+ Mid-Feb Freebies',
    featuredUnbrokenTitle: 'Featuring The Red Vest in the Peat (Book 0.10)',
    description:
      'Mid-February through mid-March speculative fiction mega-showcase packed with free novels, novellas, and series starters ($0.00).',
    url: 'https://books.bookfunnel.com/free-sci-fi-fantasy-paranormal-mid-february-2027/s4musnc32q',
    liveFrom: '2027-02-13T00:01:00Z',
    expiresAt: '2027-03-16T06:59:59Z',
  },
  {
    id: 'epic-sff-feb15-mar15-2027',
    title: 'Free Epic Sci-Fi & Fantasy — Mid-Feb Showcase',
    category: 'fantasy',
    badge: 'Epic Sci-Fi & Fantasy',
    featuredUnbrokenTitle: 'Featuring Three Aces in the Glass Spine (Book 0.15)',
    description:
      'Mid-February through mid-March epic fantasy and science fiction showcase brimming with high-stakes indie worlds ($0.00).',
    url: 'https://books.bookfunnel.com/sfffeb3333/uajif601h9',
    liveFrom: '2027-02-15T00:01:00Z',
    expiresAt: '2027-03-16T06:59:59Z',
  },
  {
    id: 'freebooksfriday-feb15-mar14-2027',
    title: 'FREE Sci-Fi & Fantasy List Builder / Feb 15–Mar 14, 2027',
    category: 'fantasy',
    badge: 'Pure Zero-Romance SFF',
    featuredUnbrokenTitle: 'Featuring Songs of the Blackwater (Book 0.16)',
    description:
      'Zero-romance epic fantasy, grimdark, LitRPG, and hard sci-fi curated for pure speculative fiction fans ($0.00).',
    url: 'https://books.bookfunnel.com/freebooksfriday-2027-02-15/m2ozt0gdxr',
    liveFrom: '2027-02-15T00:01:00Z',
    expiresAt: '2027-03-15T06:59:59Z',
  },
  {
    id: 'treasures-of-darkness-2027-02',
    title: 'Treasures of Darkness - 2027.02',
    category: 'fantasy',
    badge: 'Dark Fantasy & Shadows',
    featuredUnbrokenTitle: 'Featuring The Cracked Alms-Bowl (Book 0.025)',
    description:
      'Gritty underground fantasy, outlawed marks, and shadowed realms unlocked free from late February through late March ($0.00).',
    url: 'https://books.bookfunnel.com/treasuresofdarkness02/5wd2ah1xd8',
    liveFrom: '2027-02-28T00:01:00Z',
    expiresAt: '2027-03-29T06:59:59Z',
  },
  {
    id: 'free-adventures-sff-mar-2027',
    title: 'FREE Adventures in Sci-fi & Fantasy - March 2027',
    category: 'fantasy',
    badge: 'Sci-Fi & Fantasy Adventure',
    featuredUnbrokenTitle: 'Featuring Before the Stone Had Names (Book 0.01)',
    description:
      'Bold speculative quests, First-Age legends, and action-packed indie adventures unlocked free all March 2027 ($0.00).',
    url: 'https://books.bookfunnel.com/freeadventures/co8h2pudrc',
    liveFrom: '2027-03-01T00:01:00Z',
    expiresAt: '2027-04-01T06:59:59Z',
  },
  {
    id: 'march-free-fantasy-scifi-2027',
    title: 'March: Free Fantasy & SciFi',
    category: 'fantasy',
    badge: 'March Indie SFF',
    featuredUnbrokenTitle: 'Featuring The Weight of Silver (Book 0.02)',
    description:
      'Spring showcase of free indie fantasy and science fiction novels, dragon lore novellas, and series starters ($0.00).',
    url: 'https://books.bookfunnel.com/fantasyscifimarch/1pl9iwagt6',
    liveFrom: '2027-03-01T00:01:00Z',
    expiresAt: '2027-04-01T06:59:59Z',
  },
  {
    id: 'dystopia-ever-after-mar-2027',
    title: 'Dystopia Ever After March 2027 Newsletter Builder',
    category: 'fantasy',
    badge: 'Sci-Fi & Dystopian Thriller',
    featuredUnbrokenTitle: 'Featuring Eight Legs on a Dead Volcano (Port Eylisia 0.01)',
    description:
      'High-stakes dystopian, techno-thriller, and near-future sci-fi worlds unlocked free for March 2027 readers ($0.00).',
    url: 'https://books.bookfunnel.com/dystopia-ever-after-free-2027-3/fszt5ypxf4',
    liveFrom: '2027-03-01T00:01:00Z',
    expiresAt: '2027-04-01T06:59:59Z',
  },
  {
    id: 'freebooksfriday-mar-2027',
    title: 'FREE Sci-Fi & Fantasy List Builder / Mar 1–31, 2027',
    category: 'fantasy',
    badge: 'Pure Zero-Romance SFF',
    featuredUnbrokenTitle: 'Featuring The First Loaf (Book 0.12)',
    description:
      'Zero-romance epic fantasy, grimdark, LitRPG, and hard sci-fi curated for pure speculative fiction fans all March ($0.00).',
    url: 'https://books.bookfunnel.com/freebooksfriday-2027-03-01/ml4nv2rfip',
    liveFrom: '2027-03-01T00:01:00Z',
    expiresAt: '2027-04-01T06:59:59Z',
  },
  {
    id: 'dark-tales-ill-fortune-mar-2027',
    title: 'Dark Tales of Ill Fortune',
    category: 'fantasy',
    badge: 'Dark Fantasy & Peril',
    featuredUnbrokenTitle: 'Featuring The Glass Seal (Book 0.04)',
    description:
      'Perilous bargains, submerged ruins, and dark speculative fiction for readers who like their March tales sharp-edged ($0.00).',
    url: 'https://books.bookfunnel.com/darktalesofillfortune/kpcszeyz8g',
    liveFrom: '2027-03-01T00:01:00Z',
    expiresAt: '2027-04-01T06:59:59Z',
  },
  {
    id: 'not-so-lucky-mar-2027',
    title: 'Not-So-Lucky March Reads',
    category: 'fantasy',
    badge: 'Dark & Gritty Reads',
    featuredUnbrokenTitle: 'Featuring Stone Zero: Three Lights in the Rack (Book 0.00)',
    description:
      'Gritty survivors, hard-won hope, and darker speculative tales for readers who skip the lucky clovers ($0.00).',
    url: 'https://books.bookfunnel.com/notsoluckyreads/2lqrd6ynqc',
    liveFrom: '2027-03-01T00:01:00Z',
    expiresAt: '2027-04-01T06:59:59Z',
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
