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
  coverWebpUrl: string;
  coverUrl: string;
  coverAlt: string;
  tagline: string;
  tropeTags: string[];
  synopsis: string[];
  sampleTitle: string;
  sampleExcerpt: string[];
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
  eyebrow: 'UNBROKEN PRESS • BY CJ GREEN • THE UNBROKEN UNIVERSE',
  title: 'THE GILDED LEDGER',
  authorDisplay: 'CJ GREEN',
  seriesTagline: 'Lords wear the velvet. We hold the seams.',
  subtitle:
    'A Three-Book, 300,000-Word Gaslamp Industrial Progression Fantasy & Working-Class Ledger LitRPG Trilogy',
  launchWindow:
    'TRILOGY LAUNCHING SPRING–FALL 2027 • BOOK ONE RELEASING MARCH 26, 2027',
  primaryEpigraph: {
    label: 'The Sovereign Objective Law',
    quote:
      'Without the arch, the stones are mere rubble on the floor. Without the Keystone, the arch collapses into dust. Production precedes distribution; contract is absolute.',
  },
  secondaryEpigraph: {
    label: 'The Undercity Creed',
    quote:
      "Lords wear the velvet. We hold the seams. No living thread is waste for another's loom.",
  },
  overviewParagraphs: [
    'Set in the vertical basalt mesa-metropolis of Minu-Grund—a multi-race gaslamp industrial city of humans, Dragonborn, Dwarves, Gnomes, Halflings, and Tieflings in the shared world of Tormor—The Gilded Ledger follows Zevira Caelum, a brilliant seamstress saddled with a fraudulent foreclosure warrant of 52,418.82 Gold Sovereign Marks after her surveyor father vanishes in the deep flues.',
    "Awakening her father's iron-clasped volcanic-glass ledger and an ancient Pre-Collapse cadastral auditing System, Zevira trades silk shears for bone needles and star-iron thread—pulled between the steel-plated solidarity of Landon Iron-Clad and the velvet courtroom strategy of Lord Nolan Vance as she climbs from the soot-choked Lower Ditch to foreclose on the aristocratic creditors who tried to erase her name.",
  ],
};

export const GILDED_LEDGER_BOOKS: GildedLedgerBook[] = [
  {
    id: 'velvet-and-iron',
    catalogId: 'gl-book-1',
    bookNumberLabel: 'Book 1',
    title: 'Velvet and Iron',
    subtitle: 'Book 1 of The Gilded Ledger',
    authorLine: 'CJ GREEN • Unbroken Press',
    releaseDate: 'March 26, 2027',
    releaseBadge: 'COMING MARCH 26, 2027',
    wordCount: '100,000 Words',
    progressionTier: 'Levels 1 → 3 (Debt-Bound Weaver → Cadastral Architect)',
    levelRange: 'LVL 1 → 3',
    coverWebpUrl: '/assets/covers/gilded-ledger-01-velvet-and-iron.webp',
    coverUrl: '/assets/covers/gilded-ledger-01-velvet-and-iron.jpg',
    coverAlt:
      'Velvet and Iron (The Gilded Ledger, Book 1) cover by CJ GREEN — Zevira holding a glowing bone needle, flanked by Landon Iron-Clad and Lord Nolan Vance against the brass aqueducts of Minu-Grund',
    tagline:
      'Lords wear the velvet. We hold the seams—and Zevira Caelum just picked up the glowing needle.',
    tropeTags: [
      'Working-Class Ledger LitRPG',
      'Love Triangle: Zevira / Landon Iron-Clad / Lord Nolan Vance',
      'Multi-Race Minu-Grund',
      'Foreclosure Revenge & Couture Craft',
    ],
    synopsis: [
      'Four winters after the Sump Sabotage claimed her surveyor father Julian, Lower Ditch seamstress Zevira Caelum faces summary erasure under a fraudulent foreclosure warrant of 52,418.82 Gold Sovereign Marks issued by House Vance. With bailiffs hammering down her cellar door, she binds herself to her father’s iron-clasped volcanic-glass ledger and steps beneath the brass aqueducts of Minu-Grund in a blue silk gown reinforced with star-iron wire—armed with a glowing bone needle and a Pre-Collapse auditing System that counts every Silver Mark and Gold Sovereign Mark to the hundredth.',
      'Caught in a razor-edged tug-of-war between undercity protector Landon Iron-Clad’s steel-fisted loyalty and aristocrat Lord Nolan Vance’s velvet legal warfare, Zevira rallies Dragonborn metallurgist Vhaera the Brass and aerial courier Rian the Lark across Minu-Grund’s multi-race undercity to reclaim the Sunken Aqueduct—and launch Caelum Enterprises by foreclosing on her own predators.',
    ],
    sampleTitle: 'Teaser Sample · Chapter One ("The Cold Cellar")',
    sampleExcerpt: [
      'Down in the Lower Ditch of Minu-Grund, squeezed between two towering basalt cliffs, every two seconds a dull vibration shook the timber joists overhead—the slow piston-heartbeat of the planetary engine five miles beneath the mountain.',
      'Zevira pressed her thumb into the star-iron well on her father’s volcanic-glass ledger. Blue phosphor text flared across the dark stone: CADASTRAL INDENTURE #4881 — TOTAL LIABILITY: 52,418.82 GOLD SOVEREIGN MARKS — IMMEDIATE SUMMARY SEIZURE.',
      'Not a debt. An execution order written in Silver Marks, compound penalties, and noble ink. She lifted her glowing bone needle just as the heavy oak cellar door exploded inward off its hinges.',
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
    bookNumberLabel: 'Book 2',
    title: 'The Siphon War',
    subtitle: 'Book 2 of The Gilded Ledger',
    authorLine: 'CJ GREEN • Unbroken Press',
    releaseDate: 'June 21, 2027',
    releaseBadge: 'COMING JUNE 21, 2027',
    wordCount: '100,000 Words',
    progressionTier: 'Levels 3 → 5 (Cadastral Auditor → Tectonic Vector Master)',
    levelRange: 'LVL 3 → 5',
    coverWebpUrl: '/assets/covers/gilded-ledger-02-the-siphon-war.webp',
    coverUrl: '/assets/covers/gilded-ledger-02-the-siphon-war.jpg',
    coverAlt:
      'The Siphon War (The Gilded Ledger, Book 2) cover by CJ GREEN — Zevira weaving golden star-iron threads between Landon Iron-Clad and Lord Nolan Vance amid bursting bronze siphon pipes',
    tagline: 'Seizing the vein was the audit. Holding the mountain is war.',
    tropeTags: [
      'Working-Class Ledger LitRPG',
      'Love Triangle Under Fire: Landon vs. Nolan',
      'Multi-Race Industrial Siege',
      'Star-Iron Threadcraft & Bronze Siphons',
    ],
    synopsis: [
      'Caelum Enterprises now holds the audited deeds to the Cinder Seam—the richest geothermal mineral vein beneath Minu-Grund—and the Obsidian Bank answers with a total industrial blockade. When High-Terrace creditors cut the Silver Mark payrolls and flood the vertical ventilation flues with lethal gas to break the multi-race workers of the Lower Ditch, Zevira must weave golden star-iron threads at lethal voltage to ascend to Level 5 (Tectonic Vector Master) while Vhaera the Brass fires the ancient bronze water siphons and geothermal foundry turbines buried in the mountain’s roots.',
      'With lightning cracking over bursting siphon mains, Landon Iron-Clad holds the flooded viaducts with steel and battered crews while Lord Nolan Vance risks his house name and rolled blueprints in the smoke beside the furnaces—forcing Zevira to decide whose hand she trusts when winning Mount Caldera unlocks a debt far heavier than Gold Sovereign Marks.',
    ],
    sampleTitle: 'Teaser Sample · The Bronze Siphon Viaduct',
    sampleExcerpt: [
      'Three bronze pressure mains blew in sequence along the East Siphon, showering the flooded canal in scalding steam and sparks. Across the slick stone arch, Landon Iron-Clad planted his boots in waist-deep storm runoff, wet blade raised between the bailiff line and the crew pumps.',
      'Behind the manifold wall, Lord Nolan Vance rolled out a soot-stained Pre-Collapse schematic with one hand and braced a heavy pipe wrench in the other—his velvet coat ruined, his eyes fixed on Zevira.',
      'Zevira lifted both palms. Golden star-iron threads snapped taut between her fingers, binding the bursting conduit into her ledger’s load column—every kilojoule tallied, every Silver Mark of stolen pressure turned back toward the High Terraces.',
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
    bookNumberLabel: 'Book 3',
    title: 'The Sovereign Ledger',
    subtitle: 'Book 3 of The Gilded Ledger',
    authorLine: 'CJ GREEN • Unbroken Press',
    releaseDate: 'September 3, 2027',
    releaseBadge: 'COMING SEPTEMBER 3, 2027 (LABOR DAY WEEKEND CONVERGENCE)',
    wordCount: '100,000 Words',
    progressionTier:
      'Levels 5 → 7 (Sovereign Liquidator → Grand Cadastral Sovereign — The Mortal Zenith)',
    levelRange: 'LVL 5 → 7',
    coverWebpUrl: '/assets/covers/gilded-ledger-03-the-sovereign-ledger.webp',
    coverUrl: '/assets/covers/gilded-ledger-03-the-sovereign-ledger.jpg',
    coverAlt:
      'The Sovereign Ledger (The Gilded Ledger, Book 3) cover by CJ GREEN — Zevira commanding a floating golden ledger before Landon Iron-Clad and Lord Nolan Vance inside the High Assembly',
    tagline:
      'Someone always pays the bill—or the entire continent comes down.',
    tropeTags: [
      'Working-Class Ledger LitRPG Finale',
      'Love Triangle Reckoning in the High Assembly',
      'Multi-Race Minu-Grund & Continental Convergence',
      'Level 7 Mortal Zenith',
    ],
    synopsis: [
      'The Core Debt beneath Mount Caldera is not a banking metaphor—it is a catastrophic planetary energy deficit threatening to shear the northern mesa apart. Stepping onto the vaulted stone floor of the High Assembly with a floating golden ledger blazing before her, Zevira Caelum reaches the hard Level 7 mortal ceiling as Grand Cadastral Sovereign—auditing every rigged crest, every stolen Gold Sovereign Mark, and every unpaid debt of Minu-Grund’s ruling houses.',
      'With armored Landon Iron-Clad at her left hand and Lord Nolan Vance at her right, Zevira prepares to settle the mountain’s accounts forever—only for the Southern Commonwealth expedition to arrive at her border under Grimslam Goldvain, Grok, Milicent, and the Elder Silver Dragon Silyra. In an unforgettable constitutional reckoning—Torag’s Keystone of Sovereign Contract against Kazgar’s Living Chain of Collective Load—the final ledger of Tormor is balanced in blood, iron, and fire.',
    ],
    sampleTitle: 'Teaser Sample · Reckoning in the High Assembly',
    sampleExcerpt: [
      'Heraldic shields lay cracked across the marble flagstones of the High Assembly where the Keystone lords had dropped them. High above the nave, stained glass caught the amber glow of the ledger hovering open between Zevira’s hands.',
      'To her left stood Landon Iron-Clad in scarred plate, naked steel angled toward the dais; to her right stood Lord Nolan Vance in formal embroidered coat, no longer pleading before the court—standing beside the woman dismantling it.',
      'Zevira drew the bone needle across the luminous air. Gold Sovereign Marks and Silver Marks alike snapped into a single unforgeable balance sheet. "Your accounts are called," she told the Assembly. "And this time, the people holding the seams are the ones reading the total."',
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
      'Magic in Minu-Grund obeys strict thermodynamic accounting. Every structural weave, kinetic deflection, or legal seizure extracts an exact caloric, thermal, or mineral cost from the caster, the star-iron conduit, or a verified collateral asset.',
    skills: ['Asset Foreclosure', 'Lien Siphon', 'Ledger Domain'],
  },
  {
    id: 'predatory-accounting',
    title: 'Silver Marks & Gold Sovereign Marks',
    subtitle: 'Precision Double-Entry Warfare Down to 0.01 Silver Marks',
    systemTag: 'LAW II · DOUBLE-ENTRY AUDIT',
    description:
      'High-Terrace houses weaponize compound surcharges, forged deeds, and rigged cadastral liens—like the infamous 52,418.82 Gold Sovereign Mark warrant against the Caelum estate. Zevira’s Pre-Collapse volcanic-glass leaves audit every Silver Mark and Gold Sovereign Mark in real time, exposing fraudulent entries aristocratic courts cannot erase.',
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
    name: 'The High Terraces & High Assembly',
    classLabel: 'Keystone Aristocracy & Obsidian Bank Towers',
    summary:
      'Sun-washed basalt spires perched above the coal-smoke inversion line. Vaulted High Assembly halls, velvet couture salons, and the fortified counting houses of House Vance and the First Keystone Consortium govern Minu-Grund’s Gold Sovereign Marks from clean air.',
    keyLandmarks: 'The High Assembly · Vance Manor · Obsidian Bank Spire',
  },
  {
    id: 'middle-terraces',
    elevation: '+400 FT · MID-SHELF',
    name: 'The Middle Terraces',
    classLabel: 'Multi-Race Guild Factors, Assay Offices & Loom-Works',
    summary:
      'Tiered stone arcades lit by brass gaslamps and linked by cable-driven freight lifts. Human, Dwarf, Gnome, Halfling, Tiefling, and Dragonborn master tailors, assayers, and bonded clerks balance on a razor edge between upward patronage and summary foreclosure.',
    keyLandmarks: 'Iron Founders Exchange · Brass Aqueducts · Silk & Tallow Markets',
  },
  {
    id: 'lower-ditch',
    elevation: '-800 FT · FISSURE FLOOR',
    name: 'Lower Ditch & The Black Cut',
    classLabel: 'Working-Class Multi-Race Undercity & Caelum Cellar',
    summary:
      'Carved 800 feet below the High Terraces inside a narrow volcanic fissure where sulfur smoke, wet river slate, and tallow grease cling to every brick. Here, seamstresses, stokers, and dockside crews scrape by in Silver Marks and hold the seams while lords wear the velvet.',
    keyLandmarks: 'Caelum Grease-Shop & Cellar · Black Cut Tenements · Flue Gate Seven',
  },
  {
    id: 'roots-mountain',
    elevation: '-1,100 FT · DEEP CONDUIT',
    name: 'Roots of the Mountain',
    classLabel: '300 Feet Deeper — Pre-Collapse Engine Architecture',
    summary:
      'Three hundred feet beneath the Lower Ditch floor, the stone thumps every two seconds to the planetary World Engine buried five miles below. Flooded first-age conduits, bronze water siphons, dormant geothermal foundry turbines, and the mineral-rich Cinder Seam sleep in scalding dark.',
    keyLandmarks: 'The Cinder Seam · Bronze Siphon Mains · Sunken Aqueduct of Torag',
  },
];

export const CINDER_SYNDICATE_FIGURES: SyndicateFigure[] = [
  {
    id: 'zevira',
    name: 'Zevira Caelum',
    epithet: 'The Sovereign Pivot',
    factionRole: 'Founder of Caelum Enterprises · Levels 1 → 7',
    signatureAsset: 'Glowing Bone Needle, Star-Iron Thread & Volcanic-Glass Ledger',
    bio: 'A razor-sharp seamstress and surveyor’s daughter who refuses to be liquidated by a rigged warrant of 52,418.82 Gold Sovereign Marks. Combining couture needlework with ruthless double-entry contract law, she turns Minu-Grund’s own legal architecture into a weapon of liberation and industrial sovereignty.',
  },
  {
    id: 'landon',
    name: 'Landon Iron-Clad',
    epithet: 'The Path of Iron',
    factionRole: 'Lower Ditch Protector & Undercity Enforcer',
    signatureAsset: 'Broadblade, Scarred Iron Plate & Undercity Solidarity',
    bio: 'Broad-shouldered, blunt, and forged in the rain-slick alleys and flooded canals of the Black Cut. Landon trusts steel, loyalty, and the multi-race crews who keep the mountain standing over noble ink—pulling Zevira toward the people holding the seams whenever profit threatens to cost a soul.',
  },
  {
    id: 'nolan',
    name: 'Lord Nolan Vance',
    epithet: 'The Path of Velvet',
    factionRole: 'Heir to House Vance · Aristocratic Strategist',
    signatureAsset: 'First Keystone Consortium Seals, Blueprints & Assembly Leverage',
    bio: 'Suave, calculating, and fluent in the silent violence of High-Terrace finance. Nolan believes survival demands silk gloves, schematics, and courtroom precision—challenging Zevira to master the High Assembly’s own rules even as his loyalty to his house begins to fracture beside her.',
  },
  {
    id: 'vhaera',
    name: 'Vhaera the Brass',
    epithet: 'The Forge and Breath',
    factionRole: 'Dragonborn Metallurgist & Chief Turbine Engineer',
    signatureAsset: 'Brass Respirator Mask, Smelting Hammer & Bronze Siphons',
    bio: 'A scarred brass-scaled Dragonborn smith who reads pressure valves and molten star-iron the way bankers read ledgers. When chemical gas floods the flues in The Siphon War, Vhaera’s mastery of Pre-Collapse bronze water siphons and foundry turbines becomes the difference between suffocation and industrial revolution.',
  },
  {
    id: 'rian',
    name: 'Rian the Lark',
    epithet: 'The Wire and Song',
    factionRole: 'High-Wire Courier, Wire-Tapper & Intelligence Broker',
    signatureAsset: 'Signal-Line Grapples & Undercity Cipher Network',
    bio: 'Fast-tongued, nimble across Minu-Grund’s aerial cableways, and fluent in every whisper moving between the High Terraces and the Black Cut. Rian intercepts foreclosure warrants before bailiffs break doors and keeps the Cinder Syndicate one heartbeat ahead of the Obsidian Bank.',
  },
];

export const SHARED_UNIVERSE_ANCHORS: SharedTimelineAnchor[] = [
  {
    id: 'corrupt-reach',
    marker: 'SHARED ANTAGONIST NETWORK',
    title: 'The Shared Corrupt Reach',
    booksReferenced: 'Active across both Northern & Southern Tormor',
    description:
      'The same predatory financial machinery strangles both ends of the continent: the Obsidian Bank, consortium broker Orin Stonehand, and ruthless enforcer Bailiff Malakar Hurn enforce rigged scales in the south and forged Gold Sovereign Mark liens in Minu-Grund alike.',
  },
  {
    id: 'day-zero',
    marker: 'DAY 0 • OCTOBER 14, 542 P.C. AT 22:15 HOURS',
    title: 'The Resonance Shift',
    booksReferenced: 'Chainbreak (Ch. 18) ⇄ Velvet and Iron (Ch. 8)',
    description:
      'At the exact same second across Tormor, Izzy strikes deep bedrock inside Shaft Seven (Chainbreak, Ch. 18) while Zevira stands outside Vance Manor (Velvet and Iron, Ch. 8). Both hemispheres feel the planetary World Engine jolt—triggering an unmistakable cross-continental diagnostic across Zevira’s volcanic-glass ledger.',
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
      'Both flagship sagas release simultaneously on September 3, 2027 in a historic side-by-side convergence: Zevira Caelum’s Northern Keystone industrial order collides directly with Grimslam Goldvain, Grok, Milicent, and Elder Silver Dragon Silyra’s Southern Living Chain at Mount Caldera.',
  },
];
