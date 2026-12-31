/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export interface PortEylisiaFormat {
  format: string;
  detail: string;
  isIsbn?: boolean;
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
  asin?: string;
  amazonUrl?: string;
  amazonCtaLabel?: string;
  paperbackIsbn: string;
  hardbackIsbn: string;
  formats: PortEylisiaFormat[];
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
  authorDisplay: 'CJ GREEN',
  imprint: 'Unbroken Press LLC',
  hook: 'An 8-wing floating luxury casino, medical, and wellness mega-resort ringed by exterior cruise piers and a central Caribbean sand lagoon—where a silent crisis traps 45,000 souls at sea, and rising volcanic land ignites a battle for sovereignty.',
};

export const PORT_EYLISIA_BOOK1_ASIN = 'B0HY64RJZW';
export const PORT_EYLISIA_BOOK1_AMAZON_URL = 'https://www.amazon.com/dp/B0HY64RJZW';

export const PORT_EYLISIA_BOOKS: PortEylisiaBook[] = [
  {
    id: 'first-class-treatment',
    catalogId: 'pe-book-1',
    bookNumber: 1,
    bookNumberLabel: 'Book 1',
    title: 'First Class Treatment',
    subtitle: 'A Port Eylisia Techno-Thriller',
    authorLine: 'CJ GREEN',
    imprint: 'Unbroken Press LLC',
    statusBadge: 'Out Now (Kindle, Paperback, Hardback)',
    releaseStatus: 'available',
    coverUrl: '/assets/covers/port-eylisia-01-first-class-treatment.jpg',
    coverAlt:
      'First Class Treatment (A Port Eylisia Techno-Thriller, Book 1) cover by CJ GREEN — 8-wing floating luxury casino, medical and wellness mega-resort with exterior cruise piers, central Caribbean sand lagoon, and approaching storm clouds',
    coverLoading: 'eager',
    settingFocus: '45,000 Souls Sealed Inside the Floating Mega-Resort',
    blurb:
      "When a luxury mega-cruise docks at Port Eylisia—an 8-wing floating luxury casino, medical, and wellness mega-resort ringed by exterior cruise piers and a central Caribbean sand lagoon—a silent crisis seals 45,000 passengers and crew aboard with no safe exit. Beneath the champagne decks and frictionless tech, security specialist Cole Mercer uncovers what the ocean really holds—and why someone is willing to sacrifice the ship to bury the truth.",
    asin: PORT_EYLISIA_BOOK1_ASIN,
    amazonUrl: PORT_EYLISIA_BOOK1_AMAZON_URL,
    amazonCtaLabel: 'Read on Amazon',
    paperbackIsbn: '979-8-953160-66-7',
    hardbackIsbn: '979-8-953160-67-4',
    formats: [
      { format: 'Paperback ASIN', detail: PORT_EYLISIA_BOOK1_ASIN, isIsbn: true },
      { format: 'Hardback ASIN', detail: 'B0HY5HD9LN', isIsbn: true },
      { format: 'Paperback ISBN-13', detail: '979-8-953160-66-7', isIsbn: true },
      { format: 'Hardback ISBN-13', detail: '979-8-953160-67-4', isIsbn: true },
    ],
  },
  {
    id: 'complimentary-upgrade',
    catalogId: 'pe-book-2',
    bookNumber: 2,
    bookNumberLabel: 'Book 2',
    title: 'Complimentary Upgrade',
    subtitle: 'A Port Eylisia Techno-Thriller',
    authorLine: 'CJ GREEN',
    imprint: 'Unbroken Press LLC',
    statusBadge: 'Coming Soon',
    releaseStatus: 'coming_soon',
    coverUrl: '/assets/covers/port-eylisia-02-complimentary-upgrade.jpg',
    coverAlt:
      'Complimentary Upgrade (A Port Eylisia Techno-Thriller, Book 2) cover by CJ GREEN — golden sunset aerial view of the 8-wing floating luxury mega-resort, exterior cruise piers, and central Caribbean lagoon',
    coverLoading: 'eager',
    settingFocus: 'Seamount Fracture & Tension-Leg Evacuation',
    blurb:
      'In the aftermath of Book 1, Callum Reid brings rival cruise lines together into an unprecedented joint consortium to rebuild Port Eylisia—an 8-wing floating luxury casino, medical, and wellness mega-resort ringed by exterior cruise piers and a central Caribbean sand lagoon. Then a distant earthquake fractures the dormant seamount below and corrosive mineral biofilms eat through the tension-leg anchors, forcing former corporate rivals to unite in an all-out maritime evacuation before the resort breaks free.',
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
    authorLine: 'CJ GREEN',
    imprint: 'Unbroken Press LLC',
    statusBadge: 'Coming Soon',
    releaseStatus: 'coming_soon',
    coverUrl: '/assets/covers/port-eylisia-03-sovereign-class.jpg',
    coverAlt:
      'Sovereign Class (A Port Eylisia Techno-Thriller, Book 3) cover by CJ GREEN — starlit 8-wing floating luxury mega-resort beside a newly risen volcanic mountain island',
    coverLoading: 'lazy',
    settingFocus: 'Law of Salvage & Emerging Volcanic Land',
    blurb:
      "After the floating mega-resort drifts clear, an international NGO claims Port Eylisia under the maritime Law of Salvage, transforming its 8 luxury casino and resort wings into clinics, research labs, and egalitarian housing around its central Caribbean sand lagoon. When cooled volcanic rock breaches the ocean surface, turning an artificial platform into real natural land, the world's powers collide over a brand-new sovereign nation.",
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
    title: '8-Wing Floating Luxury Mega-Resort',
    subtitle: 'Casino, Medical & Wellness · Central Caribbean Lagoon',
    description:
      'Engineered beyond national borders with eight luxury resort wings, exterior cruise piers, and a central Caribbean sand lagoon, Port Eylisia turns high-end maritime hospitality into a closed pressure vessel when crisis strikes.',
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
