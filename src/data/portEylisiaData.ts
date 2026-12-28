/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export interface PortEylisiaFormat {
  format: string;
  detail: string;
  isIsbn?: boolean;
}

export interface PortEylisiaBuyLink {
  formatLabel: string;
  // TODO: Replace placeholder '#TODO-...' hrefs with final Amazon KDP ASIN URLs after launch
  href: string;
  isTodoPlaceholder?: boolean;
}

export interface PortEylisiaBook {
  id: 'first-class-treatment' | 'complimentary-upgrade' | 'sovereign-class';
  catalogId: string;
  bookNumber: number;
  bookNumberLabel: string;
  title: string;
  subtitle: string;
  authorLine: string;
  imprint: string;
  statusBadge: string;
  releaseStatus: 'available' | 'coming_soon';
  coverUrl: string;
  coverAlt: string;
  coverLoading: 'eager' | 'lazy';
  settingFocus: string;
  blurb: string;
  paperbackIsbn: string;
  hardbackIsbn: string;
  formats: PortEylisiaFormat[];
  amazonLinks?: PortEylisiaBuyLink[];
}

export interface PortEylisiaPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const PORT_EYLISIA_HERO = {
  eyebrow: 'Contemporary Techno-Thriller Trilogy · Unbroken Press LLC',
  title: 'The Port Eylisia Trilogy',
  authorDisplay: 'CJ Green',
  imprint: 'Unbroken Press LLC',
  hook: 'A floating mega-port engineered to outsmart international borders, a crisis that traps 45,000 people at sea, and the fight over who owns the ocean when the land finally rises.',
};

// TODO: Paste final live Amazon KDP ASIN/URLs below right after launch
export const PORT_EYLISIA_BOOK1_TODO_LINKS: PortEylisiaBuyLink[] = [
  {
    formatLabel: 'Amazon Kindle',
    href: '#TODO-AMAZON-KINDLE-FIRST-CLASS-TREATMENT',
    isTodoPlaceholder: true,
  },
  {
    formatLabel: 'Amazon Paperback',
    href: '#TODO-AMAZON-PAPERBACK-FIRST-CLASS-TREATMENT',
    isTodoPlaceholder: true,
  },
  {
    formatLabel: 'Amazon Hardback',
    href: '#TODO-AMAZON-HARDBACK-FIRST-CLASS-TREATMENT',
    isTodoPlaceholder: true,
  },
];

export const PORT_EYLISIA_BOOKS: PortEylisiaBook[] = [
  {
    id: 'first-class-treatment',
    catalogId: 'pe-book-1',
    bookNumber: 1,
    bookNumberLabel: 'Book 1',
    title: 'First Class Treatment',
    subtitle: 'A Port Eylisia Techno-Thriller',
    authorLine: 'CJ Green',
    imprint: 'Unbroken Press LLC',
    statusBadge: 'Out Now (Kindle, Paperback, Hardback)',
    releaseStatus: 'available',
    coverUrl: '/assets/aistudio/Gemini_Generated_Image__14__1a468698.jpeg',
    coverAlt:
      'First Class Treatment (The Port Eylisia Trilogy, Book 1) cover by CJ Green — octagonal steel floating mega-port ring surrounded by stormy ocean waves beneath a dark radar-grid sky',
    coverLoading: 'eager',
    settingFocus: '45,000 Souls Sealed Inside the Steel Ring',
    blurb:
      "When a luxury mega-cruise docks at Port Eylisia, the world's most ambitious floating sovereign port, a silent crisis seals 45,000 passengers and crew inside a steel ring with no safe exit. Beneath the champagne decks and frictionless tech, security specialist Cole Mercer uncovers what the ocean really holds—and why someone is willing to sacrifice the ship to bury the truth.",
    paperbackIsbn: '979-8-953160-66-7',
    hardbackIsbn: '979-8-953160-67-4',
    formats: [
      { format: 'Kindle eBook', detail: 'Out Now' },
      { format: 'Paperback ISBN-13', detail: '979-8-953160-66-7', isIsbn: true },
      { format: 'Hardback ISBN-13', detail: '979-8-953160-67-4', isIsbn: true },
    ],
    amazonLinks: PORT_EYLISIA_BOOK1_TODO_LINKS,
  },
  {
    id: 'complimentary-upgrade',
    catalogId: 'pe-book-2',
    bookNumber: 2,
    bookNumberLabel: 'Book 2',
    title: 'Complimentary Upgrade',
    subtitle: 'A Port Eylisia Techno-Thriller',
    authorLine: 'CJ Green',
    imprint: 'Unbroken Press LLC',
    statusBadge: 'Coming Soon',
    releaseStatus: 'coming_soon',
    coverUrl: '/assets/aistudio/Gemini_Generated_Image_5a687d678134626a_df9d059f.jpeg',
    coverAlt:
      'Complimentary Upgrade (The Port Eylisia Trilogy, Book 2) cover by CJ Green — illuminated floating ring city with approaching cruise liners and a glowing volcanic fissure rupturing the seabed',
    coverLoading: 'eager',
    settingFocus: 'Seamount Fracture & Tension-Leg Evacuation',
    blurb:
      'In the aftermath of Book 1, Callum Reid brings rival cruise lines together into an unprecedented joint consortium to rebuild Port Eylisia into a shared floating city of brand piers and live-aboard homes. Then a distant earthquake fractures the dormant seamount below and corrosive mineral biofilms eat through the tension-leg anchors, forcing former corporate rivals to unite in an all-out maritime evacuation before the ring breaks free.',
    paperbackIsbn: '979-8-953160-68-1',
    hardbackIsbn: '979-8-953160-69-8',
    formats: [
      { format: 'Paperback ISBN-13', detail: '979-8-953160-68-1', isIsbn: true },
      { format: 'Hardback ISBN-13', detail: '979-8-953160-69-8', isIsbn: true },
    ],
  },
  {
    id: 'sovereign-class',
    catalogId: 'pe-book-3',
    bookNumber: 3,
    bookNumberLabel: 'Book 3',
    title: 'Sovereign Class',
    subtitle: 'A Port Eylisia Techno-Thriller',
    authorLine: 'CJ Green',
    imprint: 'Unbroken Press LLC',
    statusBadge: 'Coming Soon',
    releaseStatus: 'coming_soon',
    coverUrl: '/assets/aistudio/Gemini_Generated_Image_5a687d678134626a__1__33321237.jpeg',
    coverAlt:
      'Sovereign Class (The Port Eylisia Trilogy, Book 3) cover by CJ Green — floating mega-port platform beside a newly surfaced volcanic rock island under breaking storm clouds and golden sunbeams',
    coverLoading: 'lazy',
    settingFocus: 'Law of Salvage & Emerging Volcanic Land',
    blurb:
      "After the floating ring drifts clear, an international NGO claims Port Eylisia under the maritime Law of Salvage, transforming luxury towers into clinics, research labs, and egalitarian housing. When cooled volcanic rock breaches the ocean surface, turning an artificial platform into real natural land, the world's powers collide over a brand-new sovereign nation.",
    paperbackIsbn: '979-8-953160-70-4',
    hardbackIsbn: '979-8-953160-71-1',
    formats: [
      { format: 'Paperback ISBN-13', detail: '979-8-953160-70-4', isIsbn: true },
      { format: 'Hardback ISBN-13', detail: '979-8-953160-71-1', isIsbn: true },
    ],
  },
];

export const PORT_EYLISIA_PILLARS: PortEylisiaPillar[] = [
  {
    index: '01',
    title: 'Engineering Beyond Borders',
    subtitle: 'International Waters · Floating Mega-Port',
    description:
      'Built outside national jurisdiction as a frictionless octagonal maritime hub, Port Eylisia turns international cruise infrastructure into a closed pressure vessel when crisis strikes.',
  },
  {
    index: '02',
    title: 'Real-World Marine Physics',
    subtitle: 'Seamounts, Biofilms & Tension-Leg Anchors',
    description:
      'From structural anchor shear and deep-sea volcanic tremors to multi-fleet evacuation logistics, every escalation follows real maritime engineering and oceanography.',
  },
  {
    index: '03',
    title: 'Salvage to Sovereignty',
    subtitle: 'Maritime Law · Emerging Natural Land',
    description:
      'Across three escalating volumes, the ring evolves from private luxury enclave to consortium city to contested humanitarian nation when cooled volcanic rock breaches the sea.',
  },
];
