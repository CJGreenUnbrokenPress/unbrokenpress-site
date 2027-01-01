export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  indexable?: boolean;
  ogSiteName?: string;
  ogImage?: string;
}

export const SITE_ORIGIN = 'https://unbrokenpress.com';
export const DEFAULT_OG_IMAGE = '/og-unbroken-press-1200x630.png';

export const ROUTE_SEO_MAP: Record<string, RouteSeoEntry> = {
  home: {
    path: '/',
    title: 'Unbroken Press | Stories That Hold the Ceiling & Tools That Sharpen the Mind',
    description:
      'Unbroken Press LLC — Independent Phoenix publishing house by educators and authors CJ & Sandra Green. Epic fantasy & LitRPG, the Hey Clanker pop-science series, K–12 Arizona Science Flip-Books, keynotes, browser games, and friendly guidance for new indie authors.',
    indexable: true,
    ogImage: DEFAULT_OG_IMAGE,
  },
  fiction: {
    path: '/fiction',
    title: 'Fiction & Worlds · The Unbroken Mark | Unbroken Press',
    description:
      'Explore thermodynamics-driven epic fantasy and LitRPG from Unbroken Press, featuring The Unbroken Mark series and The Gilded Ledger trilogy by CJ Green.',
    indexable: true,
    ogImage: '/src/assets/images/hero_living_arch_1795834648576.jpg',
  },
  'gilded-ledger': {
    path: '/gilded-ledger',
    title: 'The Gilded Ledger Trilogy by CJ GREEN · Working-Class Ledger LitRPG | Unbroken Press',
    description:
      'Lords wear the velvet. We hold the seams. Discover The Gilded Ledger trilogy by CJ GREEN — Velvet and Iron, The Siphon War, and The Sovereign Ledger — set in Minu-Grund.',
    indexable: true,
    ogImage: '/assets/covers/gilded-ledger-01-velvet-and-iron.jpg',
  },
  'port-eylisia': {
    path: '/port-eylisia',
    title: 'The Port Eylisia Trilogy by CJ GREEN — Unbroken Press LLC',
    description:
      'An 8-wing floating luxury casino, medical, and wellness mega-resort ringed by exterior cruise piers and a central Caribbean sand lagoon—where a silent crisis traps 45,000 souls at sea and rising volcanic land sparks a global battle for sovereignty. Contemporary techno-thriller trilogy by CJ GREEN.',
    indexable: true,
    ogImage: '/assets/covers/port-eylisia-01-first-class-treatment.jpg',
  },
  nonfiction: {
    path: '/nonfiction',
    title: 'The Clanker Series · Pop-Science Non-Fiction | Unbroken Press',
    description:
      'Clear, funny, human-first pop-science guides to AI and critical thinking from Unbroken Press, including Hey Clanker! and Don’t Blame the Clanker.',
    indexable: true,
    ogImage: '/src/assets/images/cover_hey_clanker.jpg',
  },
  'clanker-coloring': {
    path: '/clanker-coloring',
    title: 'Hey Clanker! Official Science Coloring Companion | Unbroken Press',
    description:
      'Preview sample pages, workshop plates, and classroom science activities from the official Hey Clanker! Coloring Companion by Unbroken Press.',
    indexable: true,
    ogImage: '/assets/aistudio/Hey_Clanker_Coloring_Companion_Front_Cover_Web.jpg',
  },
  comics: {
    path: '/comics',
    title: 'Coloring Books, Comics & Illustrated Companions (EN · ES · DE · FR) | Unbroken Press',
    description:
      'Browse all 4 official 8.5" × 11" single-sided Coloring Book series across English, Español, Deutsch, and Français — with real interior Look Inside sample coloring plates, verified Bowker ISBNs, and graphic novel previews from Unbroken Press LLC.',
    indexable: true,
    ogImage: '/src/assets/images/cover_heroes_living_arch_mockup_1795892254000.jpg',
  },
  games: {
    path: '/games',
    title: 'Unbroken Interactive · Free Browser Video Games | Unbroken Press',
    description:
      'Play free browser arcade and strategy games built by Unbroken Press Interactive, inspired by The Unbroken Mark and the Hey Clanker universe.',
    indexable: true,
    ogImage: '/src/assets/images/game_living_arch_keyart_1795834651897.jpg',
  },
  speaking: {
    path: '/speaking',
    title: 'Speaking & Keynotes · CJ & Sandra Green | Unbroken Press',
    description:
      'Book 60-minute keynotes, school convocations, and educator workshops with CJ & Sandra Green on practical AI literacy, classroom science, and resilient storytelling.',
    indexable: true,
    ogImage: DEFAULT_OG_IMAGE,
  },
  learning: {
    path: '/learning',
    title: 'Unbroken Learning · 50-State K–12 Science 2-in-1 Flip-Books | Unbroken Press',
    description:
      'Explore all 336 nationwide Grades 6–8 Science 2-in-1 Flip-Books ($16.99) & Teacher’s Editions ($39.99) by CJ GREEN & SANDRA GREEN across all 50 U.S. states, D.C. & 5 territories—with 12 Reference Guides, 4-Language Science Glossary, TpT stores, DonorsChoose & School POs.',
    indexable: true,
    ogImage: '/src/assets/images/hero_unbroken_learning_flipbooks.jpg',
  },
  vault: {
    path: '/vault',
    title: 'Free BookFunnel Vault · Multi-Book Free Collections & Downloads | Unbroken Press',
    description:
      'Browse 100% free multi-author BookFunnel collections, fantasy and non-fiction novellas, free samples, and direct BookFunnel code downloads from Unbroken Press.',
    indexable: true,
    ogImage: '/assets/aistudio/The_Spill_at_the_high_seam_010f2eb1.jpeg',
  },
  wiki: {
    path: '/wiki',
    title: 'Universe Lore Wiki & Canon Codex · The Unbroken Mark | Unbroken Press',
    description:
      'Official spoiler-free Universe Lore Wiki and Canon Codex for The Unbroken Mark by CJ Green — 59 verified characters, locations, factions, trade terms, and Author’s Commentary from Book One: Unbroken, Uncrowned.',
    indexable: true,
    ogImage: DEFAULT_OG_IMAGE,
  },
  'chamber-heart': {
    path: '/chamber-heart',
    title: 'Engine I • Heart Chamber | Unbroken Press',
    description:
      'Chamber I of the Three Doors World Engine Hunt on unbrokenpress.com — Engine I • Heart.',
    indexable: false,
  },
  'chamber-hand': {
    path: '/chamber-hand',
    title: 'Engine II • Hand Chamber | Unbroken Press',
    description:
      'Chamber II of the Three Doors World Engine Hunt on unbrokenpress.com — Engine II • Hand.',
    indexable: false,
  },
  'chamber-brain': {
    path: '/chamber-brain',
    title: 'Engine III • Brain Chamber | Unbroken Press',
    description:
      'Chamber III of the Three Doors World Engine Hunt on unbrokenpress.com — Engine III • Brain.',
    indexable: false,
  },
  'author-guidance': {
    path: '/author-guidance',
    title: 'A Friendly Hand for New Authors · Indie Publishing Guidance | Unbroken Press',
    description:
      'Honest, human-first guidance, formatting collaboration, and cooperative Resident Press webpages for new independent authors from Unbroken Press.',
    indexable: true,
  },
  partners: {
    path: '/partners',
    title: 'Resident Independent Partner Press | Unbroken Press',
    description:
      'Cooperative Resident Independent Press showcases hosted on unbrokenpress.com where fellow indie authors keep 100% of their rights and royalties.',
    indexable: false,
  },
  'narrator-ec-hart': {
    path: '/narrator/ec-hart',
    title: 'EC Hart — Featured Narrator Spotlight · Voice of The Unbroken Mark | Unbroken Press',
    description:
      'Read our magazine editorial profile of audiobook narrator and voice actor EC Hart — voice of The Unbroken Mark by CJ GREEN, featuring behind-the-mic moments, craft advice, Valmont Season 3, and Linktree/ACX booking links.',
    indexable: true,
    ogImage: DEFAULT_OG_IMAGE,
  },
  'spotlight-scott-ellis': {
    path: '/spotlight/scott-ellis',
    title: 'Scott Ellis — Indie Author Spotlight · Shadows Over Earth | Unbroken Press',
    description:
      'Read our Friends of the Forge Indie Author Spotlight on Scott Ellis — family physician by day, Christian space opera author by night — featuring Shadows Over Earth, 10 free prequels (5 in cinematic audio), and 130+ hidden Easter eggs.',
    indexable: true,
    ogImage: '/src/assets/images/spotlight_scott_ellis_shadows_over_earth.jpg',
  },
  about: {
    path: '/about',
    title: 'About Unbroken Press · Wholesale, ISBNs & Media Kit',
    description:
      'Meet Phoenix founders CJ & Sandra Green, explore Unbroken Press wholesale and library ordering details via IngramSpark, and contact our direct desk.',
    indexable: true,
  },
  esa: {
    path: '/esa',
    title: 'ClassWallet ESA & Homeschool Storefront · Unbroken Press LLC',
    description:
      'ClassWallet Verified Direct Pay Vendor storefront for 100% secular, state-standards-aligned K–8 science & math Flip-Books, digital curriculum bundles, and instant 10-second ESA invoices.',
    indexable: true,
  },
  ducks: {
    path: '/ducks',
    title: "Sandra's Duck Pond & Trading Post",
    description:
      'Browse cute local rubber duck rescues with penny-accurate tracked shipping, post neighborly duck finds, and share your happy little waddles on the Pond!',
    indexable: false,
    ogSiteName: "Sandra's Duck Pond & Trading Post",
    ogImage: '/src/assets/images/pond_shelf_panorama_1796563269113.jpg',
  },
  'duck-pond': {
    path: '/ducks/pond/',
    title: "The Duck Pond Showcase · Sandra's Duck Pond & Trading Post",
    description:
      'Come float on the Pond — share photos of your favorite rubber ducks, cozy shelves, and happy little paddlings!',
    indexable: false,
    ogSiteName: "Sandra's Duck Pond & Trading Post",
    ogImage: '/src/assets/images/pond_shelf_panorama_1796563269113.jpg',
  },
};

export const EXTRA_STATIC_REDIRECT_PATHS: { path: string; targetKey: string }[] = [
  { path: '/spill', targetKey: 'vault' },
  { path: '/lore', targetKey: 'wiki' },
  { path: '/codex', targetKey: 'wiki' },
  { path: '/three-doors', targetKey: 'games' },
  { path: '/books', targetKey: 'fiction' },
  { path: '/keynotes', targetKey: 'speaking' },
  { path: '/the-unbroken-mark', targetKey: 'fiction' },
  { path: '/the-gilded-ledger', targetKey: 'gilded-ledger' },
  { path: '/for-fellow-authors', targetKey: 'author-guidance' },
  { path: '/velvet-and-iron', targetKey: 'gilded-ledger' },
  { path: '/the-siphon-war', targetKey: 'gilded-ledger' },
  { path: '/the-sovereign-ledger', targetKey: 'gilded-ledger' },
  { path: '/the-port-eylisia-trilogy', targetKey: 'port-eylisia' },
  { path: '/first-class-treatment', targetKey: 'port-eylisia' },
  { path: '/complimentary-upgrade', targetKey: 'port-eylisia' },
  { path: '/sovereign-class', targetKey: 'port-eylisia' },
  { path: '/ec-hart', targetKey: 'narrator-ec-hart' },
  { path: '/narrator', targetKey: 'narrator-ec-hart' },
  { path: '/scott-ellis', targetKey: 'spotlight-scott-ellis' },
  { path: '/coloring', targetKey: 'comics' },
  { path: '/coloring-books', targetKey: 'comics' },
];
