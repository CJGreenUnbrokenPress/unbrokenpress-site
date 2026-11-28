export interface GildedLedgerFormat {
  format: string;
  detail: string;
  isIsbn?: boolean;
}

export interface GildedLedgerBook {
  id: 'velvet-and-iron' | 'the-siphon-war' | 'the-sovereign-ledger';
  catalogId: string;
  bookNumberLabel: string;
  title: string;
  subtitle: string;
  authorLine: string;
  releaseDate: string;
  releaseBadge: string;
  wordCount: string;
  progressionTier: string;
  levelRange: string;
  coverUrl: string;
  coverAlt: string;
  tagline: string;
  synopsis: string[];
  formats: GildedLedgerFormat[];
  ctaLabel: string;
  hasExcerptPreview?: boolean;
}

export interface LitRpgMechanic {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  systemTag: string;
  skills?: string[];
}

export interface GeographyStratum {
  id: string;
  elevation: string;
  name: string;
  classLabel: string;
  summary: string;
  keyLandmarks: string;
}

export interface SyndicateFigure {
  id: string;
  name: string;
  epithet: string;
  factionRole: string;
  signatureAsset: string;
  bio: string;
}

export interface SharedTimelineAnchor {
  id: string;
  marker: string;
  title: string;
  booksReferenced: string;
  description: string;
  systemReadout?: string;
}

export const GILDED_LEDGER_HERO = {
  eyebrow: 'UNBROKEN PRESS • THE UNBROKEN UNIVERSE (NORTHERN CAPITALIST ARC)',
  title: 'THE GILDED LEDGER',
  subtitle:
    'A Three-Book, 300,000-Word Gaslamp Industrial Progression Fantasy & Hard-Physics LitRPG Saga',
  launchWindow:
    'TRILOGY LAUNCHING SPRING–FALL 2027 • BOOK ONE RELEASING MARCH 26, 2027',
  primaryEpigraph: {
    label: 'The Sovereign Objective Law',
    quote:
      'Without the arch, the stones are mere rubble on the floor. Without the Keystone, the arch collapses into dust. Production precedes distribution; contract is absolute.',
  },
  secondaryEpigraph: {
    label: 'The Undercity Inversion',
    quote:
      "Lords wear the velvet. We hold the seams. No living thread is waste for another's loom.",
  },
  overviewParagraphs: [
    'Set in the vertical basalt mesa-metropolis of Minu-Grund in the shared world of Tormor—serving as the northern "Dark Mirror" counterpart to The Unbroken Mark—The Gilded Ledger follows Zevira Caelum: a brilliant seamstress and aspiring industrialist saddled with a fraudulent 52,418.82-gold foreclosure order after her surveyor father vanishes in the deep flues.',
    "Awakening her father's iron-clasped volcanic-glass ledger and an ancient Pre-Collapse cadastral auditing System, Zevira trades silk shears for star-iron bodkins—climbing from the soot-choked Lower Ditch to legally foreclose on the aristocratic creditors who tried to erase her name, before colliding headlong with the Southern Commonwealth at Mount Caldera.",
  ],
};

export const GILDED_LEDGER_BOOKS: GildedLedgerBook[] = [
  {
    id: 'velvet-and-iron',
    catalogId: 'gl-book-1',
    bookNumberLabel: 'Book One',
    title: 'Velvet and Iron',
    subtitle: 'Book One of The Gilded Ledger',
    authorLine: 'CJ Green • Unbroken Press',
    releaseDate: 'March 26, 2027',
    releaseBadge: 'COMING MARCH 26, 2027',
    wordCount: '100,000 Words',
    progressionTier: 'Levels 1 → 3 (Debt-Bound Weaver → Cadastral Architect)',
    levelRange: 'LVL 1 → 3',
    coverUrl: '/assets/aistudio/Velvet_and_Iron_Cover_57f762de.jpg',
    coverAlt: 'Velvet and Iron — Book One of The Gilded Ledger by CJ Green (Unbroken Press)',
    tagline:
      'The silk is made to shine. The rough string was told to break—until she decided to cut the silk instead.',
    synopsis: [
      'Four winters after the Sump Sabotage claimed her surveyor father Julian, seamstress Zevira Caelum faces summary erasure under a fraudulent 52,418.82-gold-mark warrant issued by House Vance. With bailiffs hammering down her cellar door, she binds herself to her father’s iron-clasped volcanic-glass ledger and steps out of the Lower Ditch in a sky-blue silk court gown reinforced with star-iron wire.',
      'Caught between the velvet-gloved legal warfare of Lord Nolan Vance and the iron-fisted solidarity of undercity enforcer Darek Iron-Clad, Zevira recruits Dragonborn metallurgist Vhaera the Brass and rogue courier Rian the Lark to uncover the Sunken Aqueduct beneath Minu-Grund—and launch Caelum Enterprises by foreclosing on her own predators.',
    ],
    formats: [
      {
        format: 'Kindle eBook',
        detail: 'Pre-Order / Releasing March 26, 2027',
      },
      {
        format: 'Trade Paperback (6" × 9")',
        detail: '979-8-953160-14-8',
        isIsbn: true,
      },
      {
        format: 'Deluxe Case-Laminate Hardcover (6" × 9")',
        detail: '979-8-953160-15-5',
        isIsbn: true,
      },
      {
        format: 'Unabridged Audiobook',
        detail: '979-8-953160-17-9',
        isIsbn: true,
      },
    ],
    ctaLabel: 'Pre-Order / Get Launch Alert — March 26, 2027',
    hasExcerptPreview: true,
  },
  {
    id: 'the-siphon-war',
    catalogId: 'gl-book-2',
    bookNumberLabel: 'Book Two',
    title: 'The Siphon War',
    subtitle: 'Book Two of The Gilded Ledger',
    authorLine: 'CJ Green • Unbroken Press',
    releaseDate: 'June 21, 2027',
    releaseBadge: 'COMING JUNE 21, 2027',
    wordCount: '100,000 Words',
    progressionTier: 'Levels 3 → 5 (Cadastral Auditor → Tectonic Vector Master)',
    levelRange: 'LVL 3 → 5',
    coverUrl: '/assets/aistudio/The_Siphon_War_Cover_28636885.jpg',
    coverAlt: 'The Siphon War — Book Two of The Gilded Ledger by CJ Green (Unbroken Press)',
    tagline: 'Seizing the vein was the audit. Holding the mountain is war.',
    synopsis: [
      'Caelum Enterprises now holds the deeds to the Cinder Seam—the richest geothermal mineral vein beneath Minu-Grund—triggering a total industrial blockade by the Obsidian Bank and the Iron Founders. When aristocratic creditors flood the vertical ventilation flues with lethal chemical gas to starve out the Lower Ditch, Zevira must ascend to Level 5 (Tectonic Vector Master) while Vhaera the Brass awakens the Pre-Collapse water siphons and geothermal foundry turbines buried in the roots of the mountain.',
      'As Nolan’s path of velvet diplomacy collides with Darek’s path of uncompromising iron, Zevira discovers that winning the industrial monopoly of Mount Caldera means inheriting an ancient debt far heavier than gold.',
    ],
    formats: [
      {
        format: 'Kindle eBook',
        detail: 'Releasing June 21, 2027',
      },
      {
        format: 'Trade Paperback (6" × 9")',
        detail: '979-8-953160-16-2',
        isIsbn: true,
      },
      {
        format: 'Deluxe Case-Laminate Hardcover (6" × 9")',
        detail: '979-8-953160-30-8',
        isIsbn: true,
      },
      {
        format: 'Unabridged Audiobook',
        detail: '979-8-953160-31-5',
        isIsbn: true,
      },
    ],
    ctaLabel: 'Pre-Order / Get Launch Alert — June 21, 2027',
  },
  {
    id: 'the-sovereign-ledger',
    catalogId: 'gl-book-3',
    bookNumberLabel: 'Book Three',
    title: 'The Sovereign Ledger',
    subtitle: 'Book Three of The Gilded Ledger',
    authorLine: 'CJ Green • Unbroken Press',
    releaseDate: 'September 3, 2027',
    releaseBadge: 'COMING SEPTEMBER 3, 2027 (LABOR DAY WEEKEND CONVERGENCE)',
    wordCount: '100,000 Words',
    progressionTier:
      'Levels 5 → 7 (Sovereign Liquidator → Grand Cadastral Sovereign — The Mortal Zenith)',
    levelRange: 'LVL 5 → 7',
    coverUrl: '/assets/aistudio/The_Sovereign_Ledger_Cover_f07cea30.jpg',
    coverAlt:
      'The Sovereign Ledger — Book Three of The Gilded Ledger by CJ Green (Unbroken Press)',
    tagline:
      'Someone always pays the bill—or the entire continent comes down.',
    synopsis: [
      'The Core Debt beneath Mount Caldera is not a banking metaphor—it is a catastrophic planetary energy deficit threatening to shear the northern mesa apart. Ascending to the Level 7 mortal ceiling as Grand Cadastral Sovereign, Zevira prepares to settle the mountain’s accounts forever—only to find the Southern Commonwealth army marching into her northern territories under Grimslam Goldvain, Grok, Milicent, and the Elder Silver Dragon Silyra.',
      'In an unforgettable Clash of Civilizations—Torag’s Keystone of Sovereign Contract against Kazgar’s Living Chain of Collective Load—Zevira and the heroes of The Unbroken Mark must navigate an armed constitutional reckoning where the ledger of Tormor is balanced in blood, iron, and fire.',
    ],
    formats: [
      {
        format: 'Grand Convergence Release',
        detail:
          'Sept 3, 2027 — Simultaneous alongside The Unbroken Mark Book 10: The Living Hearth',
      },
      {
        format: 'Trade Paperback (6" × 9")',
        detail: '979-8-953160-32-2',
        isIsbn: true,
      },
      {
        format: 'Deluxe Case-Laminate Hardcover (6" × 9")',
        detail: '979-8-953160-33-9',
        isIsbn: true,
      },
      {
        format: 'Unabridged Audiobook',
        detail: '979-8-953160-34-6',
        isIsbn: true,
      },
    ],
    ctaLabel: 'Pre-Order / Get Launch Alert — September 3, 2027',
  },
];

export const LITRPG_MECHANICS: LitRpgMechanic[] = [
  {
    id: 'thermodynamics',
    title: 'First Law of Thermodynamics',
    subtitle: 'Zero "Mana" Handouts — Every Joule Is Paid in Ledger & Flesh',
    systemTag: 'LAW I · CONSERVATION OF LOAD',
    description:
      'Magic in Minu-Grund obeys strict thermodynamic accounting. Every structural transfer, kinetic deflection, or legal seizure extracts an exact caloric, thermal, or mineral cost from the caster, the star-iron conduit, or a verified collateral asset.',
    skills: ['Asset Foreclosure', 'Lien Siphon', 'Ledger Domain'],
  },
  {
    id: 'predatory-accounting',
    title: 'Granular Predatory Accounting vs. Sovereign Marks',
    subtitle: 'Precision Double-Entry Warfare Down to 0.01 Gold Marks',
    systemTag: 'LAW II · DOUBLE-ENTRY AUDIT',
    description:
      'High-Terrace houses weaponize compound surcharges, forged deeds, and rigged cadastral liens—like the infamous 52,418.82-gold-mark warrant against the Caelum estate. Zevira’s Pre-Collapse volcanic-glass leaves expose fraudulent entries in real time and convert verified production into Sovereign Marks that aristocratic courts cannot erase.',
  },
  {
    id: 'mortal-ceiling',
    title: 'The Level 7 Mortal Ceiling',
    subtitle: 'Earned Progression With Hard Structural Limits',
    systemTag: 'LAW III · MORTAL ZENITH CAP',
    description:
      'There are no god-tier level-999 shortcuts. Across 300,000 words, Zevira climbs from Level 1 (Debt-Bound Weaver) through Level 3 (Cadastral Architect) and Level 5 (Tectonic Vector Master) to the hard Level 7 mortal ceiling: Grand Cadastral Sovereign—where every rank is bought with industrial risk and audited survival.',
  },
];

export const MINU_GRUND_STRATA: GeographyStratum[] = [
  {
    id: 'high-terraces',
    elevation: '+1,200 FT · CREST',
    name: 'The High Terraces',
    classLabel: 'Keystone Aristocracy & Obsidian Bank Towers',
    summary:
      'Sun-washed basalt spires perched above the coal-smoke inversion line. Marble probate courts, velvet couture salons, and the fortified counting houses of House Vance and the First Keystone Consortium govern the mountain from clean air.',
    keyLandmarks: 'Vance Manor · Obsidian Bank Spire · Hall of Cadastral Probate',
  },
  {
    id: 'middle-terraces',
    elevation: '+400 FT · MID-SHELF',
    name: 'The Middle Terraces',
    classLabel: 'Guild Factors, Assay Offices & Loom-Works',
    summary:
      'Tiered stone arcades lit by brass gaslamps and linked by cable-driven freight lifts. Master tailors, metallurgical assayers, and bonded clerks balance on a razor edge between upward patronage and summary foreclosure.',
    keyLandmarks: 'Iron Founders Exchange · Cable-Lift Viaducts · Silk & Tallow Markets',
  },
  {
    id: 'lower-ditch',
    elevation: '-800 FT · FISSURE FLOOR',
    name: 'Lower Ditch & The Black Cut',
    classLabel: 'Working-Class Undercity & Caelum Cellar',
    summary:
      'Carved 800 feet below the High Terraces inside a narrow volcanic fissure where sulfur smoke, wet river slate, and tallow grease cling to every brick. Here, seamstresses, stokers, and union riggers hold the seams while aristocrats wear the velvet.',
    keyLandmarks: 'Caelum Grease-Shop & Cellar · Black Cut Tenements · Flue Gate Seven',
  },
  {
    id: 'roots-mountain',
    elevation: '-1,100 FT · DEEP CONDUIT',
    name: 'Roots of the Mountain',
    classLabel: '300 Feet Deeper — Pre-Collapse Engine Architecture',
    summary:
      'Three hundred feet beneath the Lower Ditch floor, the stone thumps every two seconds to the planetary World Engine buried five miles below. Flooded first-age conduits, dormant geothermal foundry turbines, and the mineral-rich Cinder Seam sleep in scalding dark.',
    keyLandmarks: 'The Cinder Seam · Geothermal Foundry Turbines · Sunken Aqueduct of Torag',
  },
];

export const CINDER_SYNDICATE_FIGURES: SyndicateFigure[] = [
  {
    id: 'zevira',
    name: 'Zevira Caelum',
    epithet: 'The Sovereign Pivot',
    factionRole: 'Founder of Caelum Enterprises · Levels 1 → 7',
    signatureAsset: 'Star-Iron Bodkins & Iron-Clasped Volcanic-Glass Ledger',
    bio: 'A razor-sharp seamstress and surveyor’s daughter who refuses to be liquidated by a rigged 52,418.82-gold-mark warrant. Combining couture craftsmanship with ruthless double-entry contract law, she turns Minu-Grund’s own legal architecture into a weapon of liberation and industrial sovereignty.',
  },
  {
    id: 'nolan',
    name: 'Lord Nolan Vance',
    epithet: 'The Path of Velvet',
    factionRole: 'Heir to House Vance · Aristocratic Strategist',
    signatureAsset: 'First Keystone Consortium Seals & Courtroom Leverage',
    bio: 'Suave, calculating, and fluent in the silent violence of High-Terrace finance. Nolan believes stability requires silk gloves over iron chains—testing whether Zevira can outmaneuver the ruling class inside its own velvet parlors without becoming what she despises.',
  },
  {
    id: 'darek',
    name: 'Darek Iron-Clad',
    epithet: 'The Path of Iron',
    factionRole: 'Lower Ditch Enforcer & Dockside Organizer',
    signatureAsset: 'Riveted Star-Iron Gauntlets & Undercity Solidarity',
    bio: 'Broad-shouldered, blunt, and forged by the Black Cut’s brutal work-gangs. Darek trusts steel walls and collective muscle over noble ink—standing as the counterweight to Nolan’s aristocratic bargaining whenever Caelum Enterprises must choose between profit and the people holding the roof.',
  },
  {
    id: 'vhaera',
    name: 'Vhaera the Brass',
    epithet: 'The Forge and Breath',
    factionRole: 'Dragonborn Metallurgist & Chief Turbine Engineer',
    signatureAsset: 'Brass Respirator Mask, Smelting Hammer & Geothermal Siphons',
    bio: 'A scarred brass-scaled Dragonborn smith who reads pressure valves and molten star-iron the way bankers read ledgers. When chemical gas floods the flues in The Siphon War, Vhaera’s mastery of Pre-Collapse water siphons and foundry turbines becomes the difference between suffocation and industrial revolution.',
  },
  {
    id: 'rian',
    name: 'Rian the Lark',
    epithet: 'The Wire and Song',
    factionRole: 'High-Wire Courier, Wire-Tapper & Intelligence Broker',
    signatureAsset: 'Signal-Line Grapples & Undercity Cipher Network',
    bio: 'Fast-tongued, nimble across Minu-Grund’s aerial cableways, and fluent in every whisper moving between the High Terraces and the Black Cut. Rian intercepts warrants before bailiffs break doors and keeps the Cinder Syndicate one heartbeat ahead of the Obsidian Bank.',
  },
];

export const SHARED_UNIVERSE_ANCHORS: SharedTimelineAnchor[] = [
  {
    id: 'corrupt-reach',
    marker: 'SHARED ANTAGONIST NETWORK',
    title: 'The Shared Corrupt Reach',
    booksReferenced: 'Active across both Northern & Southern Tormor',
    description:
      'The same predatory financial machinery strangles both ends of the continent: the Obsidian Bank, consortium broker Orin Stonehand, and ruthless enforcer Bailiff Malakar Hurn enforce rigged scales in Iron Ridge and forged foreclosure liens in Minu-Grund alike.',
  },
  {
    id: 'day-zero',
    marker: 'DAY 0 • OCTOBER 14, 542 P.C. AT 22:15 HOURS',
    title: 'The Resonance Shift',
    booksReferenced: 'Chainbreak (Ch. 18) ⇄ Velvet and Iron (Ch. 8)',
    description:
      'At the exact same second across Tormor, Izzy strikes deep bedrock inside Shaft Seven (Chainbreak, Ch. 18) while Zevira stands outside Vance Manor (Velvet and Iron, Ch. 8). Both worlds feel the planetary World Engine jolt—triggering an unmistakable cross-continental diagnostic across Zevira’s volcanic-glass ledger.',
    systemReadout:
      '[SYSTEM ALERT // 542.10.14 22:15:00] [Sub-Surface Resonance Anomaly] — Southern Anchor Harmonic Detected · Vector Bearing: South-Southwest · Planetary Core Load Shifted',
  },
  {
    id: 'convergence-2027',
    marker: 'SEPTEMBER 3, 2027 • LABOR DAY WEEKEND',
    title: 'The Clash of Civilizations',
    booksReferenced:
      'The Sovereign Ledger (Book 3) ⇄ The Living Hearth (Book 10)',
    description:
      'Both flagship sagas release simultaneously on September 3, 2027 in a historic side-by-side convergence: Zevira Caelum’s Northern Keystone capitalism collides directly with Grimslam Goldvain, Grok, Milicent, and Elder Silver Dragon Silyra’s Southern Living Chain at Mount Caldera.',
  },
];
