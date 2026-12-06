export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  indexable?: boolean;
  ogSiteName?: string;
  ogImage?: string;
}

export const SITE_ORIGIN = 'https://unbrokenpress.com';

export const ROUTE_SEO_MAP: Record<string, RouteSeoEntry> = {
  home: {
    path: '/',
    title: 'Unbroken Press | Stories That Hold the Ceiling & Tools That Sharpen the Mind',
    description:
      'Unbroken Press LLC — Independent Phoenix publishing house by educators and authors CJ & Sandra Green. Epic fantasy & LitRPG, the Hey Clanker pop-science series, K–12 Arizona Science Flip-Books, keynotes, browser games, and friendly guidance for new indie authors.',
    indexable: true,
  },
  fiction: {
    path: '/fiction',
    title: 'Fiction & Worlds · The Unbroken Mark | Unbroken Press',
    description:
      'Explore thermodynamics-driven epic fantasy and LitRPG from Unbroken Press, featuring The Unbroken Mark series and The Gilded Ledger trilogy by CJ Green.',
    indexable: true,
  },
  'gilded-ledger': {
    path: '/gilded-ledger',
    title: 'The Gilded Ledger Trilogy · Gaslamp Industrial LitRPG | Unbroken Press',
    description:
      'Discover The Gilded Ledger trilogy — Velvet & Iron, The Siphon War, and The Sovereign Ledger — gaslamp industrial fantasy and LitRPG published by Unbroken Press.',
    indexable: true,
  },
  nonfiction: {
    path: '/nonfiction',
    title: 'The Clanker Series · Pop-Science Non-Fiction | Unbroken Press',
    description:
      'Clear, funny, human-first pop-science guides to AI and critical thinking from Unbroken Press, including Hey Clanker! and Don’t Blame the Clanker.',
    indexable: true,
  },
  'clanker-coloring': {
    path: '/clanker-coloring',
    title: 'Hey Clanker! Official Science Coloring Companion | Unbroken Press',
    description:
      'Preview sample pages, workshop plates, and classroom science activities from the official Hey Clanker! Coloring Companion by Unbroken Press.',
    indexable: true,
  },
  comics: {
    path: '/comics',
    title: 'Comics, Graphic Novels & Companions | Unbroken Press',
    description:
      'Browse sequential art, graphic novel previews, and illustrated workshop companions from Unbroken Press LLC in Phoenix, Arizona.',
    indexable: true,
  },
  games: {
    path: '/games',
    title: 'Unbroken Interactive · Free Browser Video Games | Unbroken Press',
    description:
      'Play free browser arcade and strategy games built by Unbroken Press Interactive, inspired by The Unbroken Mark and the Hey Clanker universe.',
    indexable: true,
  },
  speaking: {
    path: '/speaking',
    title: 'Speaking & Keynotes · CJ & Sandra Green | Unbroken Press',
    description:
      'Book 60-minute keynotes, school convocations, and educator workshops with CJ & Sandra Green on practical AI literacy, classroom science, and resilient storytelling.',
    indexable: true,
  },
  learning: {
    path: '/learning',
    title: 'Unbroken Learning · K–12 Arizona Science Flip-Books | Unbroken Press',
    description:
      'AzSCI-ready 7th and 8th grade Arizona Science Flip-Books, classroom desk references, and streamlined school purchase order quotes from Unbroken Learning.',
    indexable: true,
  },
  vault: {
    path: '/vault',
    title: 'Free Vault & Friends · Reader Magnets & Indie Guild | Unbroken Press',
    description:
      'Unlock free bonus chapters, reader magnets, printable guides, and indie author spotlights in the Unbroken Press Free Vault.',
    indexable: true,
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
  about: {
    path: '/about',
    title: 'About Unbroken Press · Wholesale, ISBNs & Media Kit',
    description:
      'Meet Phoenix founders CJ & Sandra Green, explore Unbroken Press wholesale and library ordering details via IngramSpark, and contact our direct desk.',
    indexable: true,
  },
  ducks: {
    path: '/ducks',
    title: "Sandra's Duck Trading House — Cute Collector Duck Finds & Fair Tracked Shipping",
    description:
      "Browse Sandra's verified collector rubber ducks with penny-accurate multi-carrier tracked shipping from Phoenix, AZ (85032), explore neighborly finds, and visit The Duck Pond Showcase!",
    indexable: false,
    ogSiteName: "Sandra's Duck Trading House",
    ogImage: '/src/assets/images/pond_shelf_panorama_1796563269113.jpg',
  },
  'duck-pond': {
    path: '/ducks/pond/',
    title: 'The Duck Pond Showcase — Share Your Happy Little Waddles & Duck Families!',
    description:
      'Come float on the pond! A wholesome community photo gallery for rubber duck collectors to share happy little waddles, favorite store rescues, cruise ducks, and cozy duck families.',
    indexable: false,
    ogSiteName: 'The Duck Pond Showcase',
    ogImage: '/src/assets/images/pond_shelf_panorama_1796563269113.jpg',
  },
};

export const EXTRA_STATIC_REDIRECT_PATHS: { path: string; targetKey: string }[] = [
  { path: '/spill', targetKey: 'vault' },
  { path: '/three-doors', targetKey: 'vault' },
  { path: '/books', targetKey: 'fiction' },
  { path: '/keynotes', targetKey: 'speaking' },
  { path: '/the-unbroken-mark', targetKey: 'fiction' },
  { path: '/the-gilded-ledger', targetKey: 'gilded-ledger' },
  { path: '/for-fellow-authors', targetKey: 'author-guidance' },
  { path: '/velvet-and-iron', targetKey: 'gilded-ledger' },
  { path: '/the-siphon-war', targetKey: 'gilded-ledger' },
  { path: '/the-sovereign-ledger', targetKey: 'gilded-ledger' },
];
