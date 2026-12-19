export interface GildedLedgerFormat {
  format: string;
  detail: string;
  isIsbn?: boolean;
}

/**
 * Flip `releaseStatus` from 'target_launch' (or 'upcoming') to 'available'
 * and populate `liveUrl` once KDP / retail links go live.
 */
export type BookReleaseStatus = 'target_launch' | 'available' | 'upcoming';

export interface GildedLedgerBook {
  id: 'velvet-and-iron' | 'the-siphon-war' | 'the-sovereign-ledger';
  catalogId: string;
  excerptAnchor: 'excerpt-book-1' | 'excerpt-book-2' | 'excerpt-book-3';
  bookNumberLabel: string;
  title: string;
  subtitle: string;
  authorLine: string;
  releaseStatus: BookReleaseStatus;
  releaseDate: string;
  releaseMeta: string;
  releaseBadge: string;
  liveUrl?: string;
  wordCount: string;
  progressionTier: string;
  levelRange: string;
  coverWebpUrl: string;
  coverUrl: string;
  coverAlt: string;
  coverLoading: 'eager' | 'lazy';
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

export type CastFactionGroup = 'caelum-allies' | 'vance-bank-watch';

export interface SyndicateFigure {
  id: string;
  slug: string;
  factionGroup: CastFactionGroup;
  factionLabel: string;
  race: string;
  name: string;
  monogram: string;
  epithet: string;
  factionRole: string;
  signatureAsset: string;
  portraitWebpUrl: string;
  portraitJpgUrl: string;
  portraitAlt: string;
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
  eyebrow: 'UNBROKEN PRESS • COMPLETE TRILOGY SHOWCASE',
  title: 'THE GILDED LEDGER',
  authorDisplay: 'CJ GREEN',
  seriesTagline: 'Lords wear the velvet. We hold the seams.',
  elevatorPitchLead:
    "A working-class YA dark industrial fantasy and hard-cost LitRPG trilogy set in the vertical basalt city of Minu-Grund, where every spark costs heat, every coin carries real weight, and survival means turning the rich man's contract against him.",
  launchWindow:
    'BOOK ONE TARGET LAUNCH: DECEMBER 20, 2026 • COMPLETE TRILOGY 2026–2027',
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
    "Awakening her father's iron-clasped volcanic-glass ledger and an ancient Pre-Collapse cadastral auditing System, Zevira trades silk shears for a glowing star-iron needle and thread—pulled between the steel-plated solidarity of Landon Iron-Clad and the velvet courtroom strategy of Lord Nolan Vance as she climbs from the soot-choked Lower Ditch to foreclose on the aristocratic creditors who tried to erase her name.",
  ],
};

export const GILDED_LEDGER_BOOKS: GildedLedgerBook[] = [
  {
    id: 'velvet-and-iron',
    catalogId: 'gl-book-1',
    excerptAnchor: 'excerpt-book-1',
    bookNumberLabel: 'Book One',
    title: 'Velvet and Iron',
    subtitle: 'Book One of The Gilded Ledger',
    authorLine: 'CJ GREEN • Unbroken Press',
    // Flip to 'available' and add liveUrl once KDP goes live
    releaseStatus: 'target_launch',
    releaseDate: 'Dec 20, 2026',
    releaseMeta: 'Book One • Target: Dec 20, 2026 (Pending KDP Live)',
    releaseBadge: 'TARGET LAUNCH: DEC 20, 2026',
    wordCount: '100,000 Words',
    progressionTier: 'Levels 1 → 3 (Debt-Bound Weaver → Cadastral Architect)',
    levelRange: 'LVL 1 → 3',
    coverWebpUrl: '/assets/covers/gilded-ledger-01-velvet-and-iron.webp',
    coverUrl: '/assets/covers/gilded-ledger-01-velvet-and-iron.jpg',
    coverAlt:
      'Book cover for Velvet and Iron (The Gilded Ledger, Book 1) by CJ GREEN: Zevira Caelum holding a glowing star-iron needle between Landon Iron-Clad and Nolan Vance beneath rain-soaked brass pipes of Minu-Grund.',
    coverLoading: 'eager',
    tagline:
      'She was handed a forged debt meant to break her. She turned it into a crowbar.',
    tropeTags: [
      'Working-Class Ledger LitRPG',
      'Love Triangle: Zevira / Landon Iron-Clad / Nolan Vance',
      'Multi-Race Minu-Grund',
      'Foreclosure Revenge & Star-Iron Craft',
    ],
    synopsis: [
      'Four winters after the Sump Sabotage claimed her surveyor father Julian, Lower Ditch seamstress Zevira Caelum faces summary erasure under a fraudulent foreclosure warrant of 52,418.82 Gold Sovereign Marks issued by House Vance. With bailiffs hammering down her cellar door, she binds herself to her father’s iron-clasped volcanic-glass ledger and steps beneath the rain-soaked brass aqueducts of Minu-Grund in a blue silk gown reinforced with star-iron wire—armed with a glowing needle and a Pre-Collapse auditing System that counts every Silver Mark and Gold Sovereign Mark to the hundredth.',
      'Caught in a razor-edged tug-of-war between undercity protector Landon Iron-Clad’s steel-fisted loyalty and aristocrat Lord Nolan Vance’s velvet legal warfare, Zevira rallies Dragonborn metallurgist Vhaera the Brass and aerial courier Rian the Lark across Minu-Grund’s multi-race undercity to reclaim the Sunken Aqueduct—and launch Caelum Enterprises by foreclosing on her own predators.',
    ],
    sampleTitle: 'Teaser Sample · Chapter One ("The Cold Cellar")',
    sampleExcerpt: [
      'Down in the Lower Ditch of Minu-Grund, squeezed between two towering basalt cliffs, every two seconds a dull vibration shook the timber joists overhead—the slow piston-heartbeat of the planetary engine five miles beneath the mountain.',
      'Zevira pressed her thumb into the star-iron well on her father’s volcanic-glass ledger. Blue phosphor text flared across the dark stone: CADASTRAL INDENTURE #4881 — TOTAL LIABILITY: 52,418.82 GOLD SOVEREIGN MARKS — IMMEDIATE SUMMARY SEIZURE.',
      'Not a debt. An execution order written in Silver Marks, compound penalties, and noble ink. She lifted her glowing star-iron needle just as the heavy oak cellar door exploded inward off its hinges.',
    ],
    formats: [
      {
        format: 'Kindle eBook',
        detail: 'Target Launch: Dec 20, 2026 (Pending KDP Live)',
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
    ctaLabel: 'Get Launch Alert — Target Dec 20, 2026',
    hasExcerptPreview: true,
  },
  {
    id: 'the-siphon-war',
    catalogId: 'gl-book-2',
    excerptAnchor: 'excerpt-book-2',
    bookNumberLabel: 'Book Two',
    title: 'The Siphon War',
    subtitle: 'Book Two of The Gilded Ledger',
    authorLine: 'CJ GREEN • Unbroken Press',
    releaseStatus: 'upcoming',
    releaseDate: 'June 21, 2027',
    releaseMeta: 'Book Two • June 21, 2027',
    releaseBadge: 'COMING JUNE 21, 2027',
    wordCount: '100,000 Words',
    progressionTier: 'Levels 3 → 5 (Cadastral Auditor → Tectonic Vector Master)',
    levelRange: 'LVL 3 → 5',
    coverWebpUrl: '/assets/covers/gilded-ledger-02-the-siphon-war.webp',
    coverUrl: '/assets/covers/gilded-ledger-02-the-siphon-war.jpg',
    coverAlt:
      'Book cover for The Siphon War (The Gilded Ledger, Book 2) by CJ GREEN: Zevira Caelum weaving glowing amber threads under lightning and burning steam pipes, flanked by Landon Iron-Clad and Nolan Vance.',
    coverLoading: 'lazy',
    tagline:
      "They locked the gates and starved the furnaces. She turned the mountain's own pressure against them.",
    tropeTags: [
      'Working-Class Ledger LitRPG',
      'Love Triangle Under Fire: Landon vs. Nolan',
      'Multi-Race Industrial Siege',
      'Amber Star-Iron Threadcraft & Bronze Siphons',
    ],
    synopsis: [
      'Caelum Enterprises now holds the audited deeds to the Cinder Seam—the richest geothermal mineral vein beneath Minu-Grund—and the Obsidian Bank answers by locking the gates and starving the furnaces. When High-Terrace creditors choke Silver Mark payrolls and flood the vertical ventilation flues with lethal gas to break the multi-race workers of the Lower Ditch, Zevira weaves glowing amber star-iron threads at lethal voltage to ascend to Level 5 (Tectonic Vector Master) while Vhaera the Brass fires the ancient bronze water siphons and geothermal foundry turbines buried in the mountain’s roots.',
      'With lightning cracking over bursting steam pipes, Landon Iron-Clad holds the flooded viaducts with steel and battered crews while Lord Nolan Vance risks his house name and rolled blueprints beside the furnaces—forcing Zevira to decide whose hand she trusts when holding Mount Caldera unlocks a debt far heavier than Gold Sovereign Marks.',
    ],
    sampleTitle: 'Teaser Sample · The Bronze Siphon Viaduct',
    sampleExcerpt: [
      'Three bronze pressure mains blew in sequence along the East Siphon, showering the flooded canal in scalding steam and sparks. Across the slick stone arch, Landon Iron-Clad planted his boots in waist-deep storm runoff, wet blade raised between the bailiff line and the crew pumps.',
      'Behind the manifold wall, Lord Nolan Vance rolled out a soot-stained Pre-Collapse schematic with one hand and braced a heavy pipe wrench in the other—his velvet coat ruined, his eyes fixed on Zevira.',
      'Zevira lifted both palms. Glowing amber star-iron threads snapped taut between her fingers, binding the bursting conduit into her ledger’s load column—every kilojoule tallied, every Silver Mark of stolen pressure turned back toward the High Terraces.',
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
    excerptAnchor: 'excerpt-book-3',
    bookNumberLabel: 'Book Three',
    title: 'The Sovereign Ledger',
    subtitle: 'Book Three of The Gilded Ledger',
    authorLine: 'CJ GREEN • Unbroken Press',
    releaseStatus: 'upcoming',
    releaseDate: 'September 3, 2027',
    releaseMeta: 'Book Three • September 3, 2027',
    releaseBadge: 'COMING SEPTEMBER 3, 2027',
    wordCount: '100,000 Words',
    progressionTier:
      'Levels 5 → 7 (Sovereign Liquidator → Grand Cadastral Sovereign — The Mortal Zenith)',
    levelRange: 'LVL 5 → 7',
    coverWebpUrl: '/assets/covers/gilded-ledger-03-the-sovereign-ledger.webp',
    coverUrl: '/assets/covers/gilded-ledger-03-the-sovereign-ledger.jpg',
    coverAlt:
      'Book cover for The Sovereign Ledger (The Gilded Ledger, Book 3) by CJ GREEN: Zevira Caelum beside a hovering open ledger and spinning star-iron needle inside a vaulted hall, flanked by Landon Iron-Clad and Nolan Vance.',
    coverLoading: 'lazy',
    tagline:
      "Every debt has a creditor. The city's oldest bill isn't owed in gold.",
    tropeTags: [
      'Working-Class Ledger LitRPG Finale',
      'Love Triangle Reckoning in the High Assembly',
      'Multi-Race Minu-Grund & Continental Convergence',
      'Level 7 Mortal Zenith',
    ],
    synopsis: [
      'The Core Debt beneath Mount Caldera is not a banking metaphor—it is a catastrophic planetary energy deficit threatening to shear the northern mesa apart. Stepping onto the vaulted stone floor of the High Assembly with a hovering open ledger and spinning star-iron needle blazing before her, Zevira Caelum reaches the hard Level 7 mortal ceiling as Grand Cadastral Sovereign—auditing every rigged crest, every stolen Gold Sovereign Mark, and every unpaid debt of Minu-Grund’s ruling houses.',
      'With armored Landon Iron-Clad at her left hand and Lord Nolan Vance at her right, Zevira prepares to settle the mountain’s oldest bill forever—only for the Southern Commonwealth expedition to arrive at her border under Grimslam Goldvain, Grok, Milicent, and the Elder Silver Dragon Silyra. In an unforgettable constitutional reckoning—Torag’s Keystone of Sovereign Contract against Kazgar’s Living Chain of Collective Load—the final ledger of Tormor is balanced in blood, iron, and fire.',
    ],
    sampleTitle: 'Teaser Sample · Reckoning in the High Assembly',
    sampleExcerpt: [
      'Heraldic shields lay cracked across the marble flagstones of the High Assembly where the Keystone lords had dropped them. High above the nave, stained glass caught the amber glow of the ledger hovering open between Zevira’s hands.',
      'To her left stood Landon Iron-Clad in scarred plate, naked steel angled toward the dais; to her right stood Lord Nolan Vance in formal embroidered coat, no longer pleading before the court—standing beside the woman dismantling it.',
      'Zevira drew the spinning star-iron needle across the luminous air. Gold Sovereign Marks and Silver Marks alike snapped into a single unforgeable balance sheet. "Your accounts are called," she told the Assembly. "And this time, the people holding the seams are the ones reading the total."',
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
    subtitle: 'Zero "Mana" Handouts — Every Spark Costs Real Heat & Flesh',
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

export const CAST_FACTION_TABS: {
  id: CastFactionGroup;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'caelum-allies',
    label: 'The Caelum Syndicate & Lower Ditch Allies',
    shortLabel: 'Caelum Syndicate & Allies',
    description:
      'Seamstresses, steel protectors, runaway heirs, Dragonborn smiths, tenement book-keepers, and multi-race Minu-Grund artisans holding the seams.',
  },
  {
    id: 'vance-bank-watch',
    label: 'House Vance, Obsidian Bank & City Watch',
    shortLabel: 'House Vance, Bank & Watch',
    description:
      'High-Terrace lords, Obsidian Bank financiers, High Council brokers, Iron Guild champions, and City Debt Watch bailiffs enforcing foreclosure writs.',
  },
];

export const CINDER_SYNDICATE_FIGURES: SyndicateFigure[] = [
  // === GROUP A: THE CAELUM SYNDICATE & LOWER DITCH ALLIES (9 PROFILES) ===
  {
    id: 'zevira',
    slug: 'zevira-caelum',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate',
    race: 'Human',
    name: 'Zevira Caelum',
    monogram: 'ZC',
    epithet: 'The Sovereign Pivot',
    factionRole: 'Protagonist, Seamstress & Grease-Boiler · Levels 1 → 7',
    signatureAsset: 'Glowing Star-Iron Needle, Threadcraft & Volcanic-Glass Ledger',
    portraitWebpUrl: '/assets/characters/zevira-caelum.webp',
    portraitJpgUrl: '/assets/characters/zevira-caelum.jpg',
    portraitAlt:
      'Candid character portrait of Zevira Caelum holding a leather-bound ledger in a rain-slick gaslamp alley of Minu-Grund',
    bio: 'A razor-sharp seamstress and grease-boiler who refuses to be liquidated by a fraudulent warrant of 52,418.82 Gold Sovereign Marks. Combining couture needlework with ruthless double-entry contract law, she turns Minu-Grund’s own legal architecture into a crowbar of industrial sovereignty.',
  },
  {
    id: 'landon',
    slug: 'landon-iron-clad',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate',
    race: 'Human',
    name: 'Landon Iron-Clad',
    monogram: 'LI',
    epithet: 'The Path of Iron',
    factionRole: 'Lower Ditch Fighter & Steel Protector',
    signatureAsset: 'Heavy Leather Apron, Pipe Wrench & Undercity Solidarity',
    portraitWebpUrl: '/assets/characters/landon-iron-clad.webp',
    portraitJpgUrl: '/assets/characters/landon-iron-clad.jpg',
    portraitAlt:
      'Candid character portrait of Landon Iron-Clad leaning beside a forge vise in a leather work apron outside a Lower Ditch workshop',
    bio: 'Broad-shouldered, soot-smudged, and forged beside the iron workshops and wet cobbles of the Lower Ditch. Landon trusts steel, honest labor, and the multi-race crews who hold the ceiling over noble ink—standing as Zevira’s steadfast protector whenever House Vance sends muscle down the flues.',
  },
  {
    id: 'nolan',
    slug: 'nolan-vance',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate',
    race: 'Human',
    name: 'Lord Nolan Vance',
    monogram: 'NV',
    epithet: 'The Path of Velvet',
    factionRole: 'Runaway Vance Heir & Charter Strategist',
    signatureAsset: 'Wax-Sealed Charters, Blueprints & High Assembly Leverage',
    portraitWebpUrl: '/assets/characters/nolan-vance.webp',
    portraitJpgUrl: '/assets/characters/nolan-vance.jpg',
    portraitAlt:
      'Candid character portrait of Lord Nolan Vance in a rain-spattered velvet-collared coat holding a wax-sealed charter beneath iron arches in Minu-Grund',
    bio: 'Suave, calculating, and fluent in the silent violence of High-Terrace finance. Having broken ranks with his own bloodline, Nolan brings wax-sealed charters, legal cunning, and courtroom precision to the Caelum Syndicate—testing whether velvet diplomacy can bend iron without snapping.',
  },
  {
    id: 'grunna',
    slug: 'grunna-the-brass',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate / Lower Foundry',
    race: 'Dragonborn',
    name: 'Grunna the Brass',
    monogram: 'GB',
    epithet: 'The Forge and Breath',
    factionRole: 'Dragonborn Foundry Smith & Turbine Engineer',
    signatureAsset: 'Forge Tongs, Molten Star-Iron & Bronze Siphons',
    portraitWebpUrl: '/assets/characters/grunna-the-brass.webp',
    portraitJpgUrl: '/assets/characters/grunna-the-brass.jpg',
    portraitAlt:
      'Candid character portrait of Grunna the Brass, a brass-scaled Dragonborn smith in a leather forge apron working glowing star-iron over an anvil',
    bio: 'A formidable brass-scaled Dragonborn foundry smith who reads molten star-iron and pressure valves the way bankers read ledgers. When blockades starve the furnaces in The Siphon War, Grunna’s mastery of heavy ironwork and Pre-Collapse siphons turns the mountain’s own pressure into a weapon.',
  },
  {
    id: 'tobias',
    slug: 'tobias-ray',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate',
    race: 'Human',
    name: 'Master Tobias Ray',
    monogram: 'TR',
    epithet: 'The Honest Column',
    factionRole: 'Tenement Book-Keeper & Cadastral Clerk',
    signatureAsset: 'Brass Oil Lamp, Inked Calipers & Tenement Ledgers',
    portraitWebpUrl: '/assets/characters/tobias-ray.webp',
    portraitJpgUrl: '/assets/characters/tobias-ray.jpg',
    portraitAlt:
      'Candid character portrait of Master Tobias Ray seated at a lamp-lit wooden desk with spectacles, brass dividers, and bound ledgers',
    bio: 'Ink-stained, sharp-eyed behind wire spectacles, and keeper of every honest Silver Mark earned across the Lower Ditch tenements. Master Tobias Ray knows where every hidden surcharge and doctored deed sits—giving Zevira the forensic accounting spine to audit the High Terraces in open court.',
  },
  {
    id: 'digby',
    slug: 'digby-the-cat',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate',
    race: 'Cat',
    name: 'Digby',
    monogram: 'DG',
    epithet: 'Watchman of the Warm Flue',
    factionRole: 'Foundry & Cellar Cat Mascot',
    signatureAsset: 'Silent Paws, Pipe-Crawl Scouting & Morale Keeper',
    portraitWebpUrl: '/assets/characters/digby-the-cat.webp',
    portraitJpgUrl: '/assets/characters/digby-the-cat.jpg',
    portraitAlt:
      'Candid character portrait of Digby, a brown-and-white tabby cat perched on a brass-bound wooden chest inside a brick foundry workshop beside a rain-streaked window and iron steam pipes',
    bio: 'Unbothered by foreclosure writs and fiercely territorial over the warm grease-shop grates. Digby patrols the cellar rafters and foundry vents, catching prowlers and rats long before City Debt Watch boots reach the landing.',
  },
  {
    id: 'fennel',
    slug: 'fennel-willowcomb',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate / Multi-Race Minu-Grund',
    race: 'Wood Elf',
    name: 'Fennel Willowcomb',
    monogram: 'FW',
    epithet: 'Keeper of the Clear Pane',
    factionRole: 'Steward & Glass-Polisher',
    signatureAsset: 'Precision Polishing Cloths, Household Logistics & Quiet Ear',
    portraitWebpUrl: '/assets/characters/fennel-willowcomb.webp',
    portraitJpgUrl: '/assets/characters/fennel-willowcomb.jpg',
    portraitAlt:
      'Candid character portrait of Fennel Willowcomb, a silver-blond Wood Elf steward with pointed ears in a dark waistcoat inspecting a freshly polished wine glass by a rain-streaked parlor window',
    bio: 'Quiet, observant, and meticulous in a city built on soot and brass. As steward and glass-polisher across Minu-Grund’s tiered parlors, Fennel sees through aristocratic vanity and moves vital intelligence across the multi-race working quarters without drawing a glance.',
  },
  {
    id: 'brixie',
    slug: 'brixie-copperpin',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate / Multi-Race Minu-Grund',
    race: 'Gnome',
    name: 'Brixie Copperpin',
    monogram: 'BC',
    epithet: 'The Brass Gear',
    factionRole: 'Clockwork Tinkerer & Brass Artisan',
    signatureAsset: 'Brass Magnifying Goggles, Clockwork Regulators & Star-Iron Couplings',
    portraitWebpUrl: '/assets/characters/brixie-copperpin.webp',
    portraitJpgUrl: '/assets/characters/brixie-copperpin.jpg',
    portraitAlt:
      'Candid character portrait of Brixie Copperpin, a smiling red-haired Gnome artisan with pointed ears, brass magnifying goggles, a leather apron holding a clockwork brass bird, and a wrench beside a gear-covered workbench',
    bio: 'Relentlessly inventive and never seen without brass goggles, micro-wrenches, and a pocket full of copper pins and brass escapements. Brixie calibrates the Caelum Syndicate’s precision pressure gauges, loom mechanisms, and signal relays when every fraction of a degree matters.',
  },
  {
    id: 'eagan',
    slug: 'foreman-eagan',
    factionGroup: 'caelum-allies',
    factionLabel: 'Caelum Syndicate',
    race: 'Human',
    name: 'Foreman Eagan',
    monogram: 'FE',
    epithet: 'The Pressure Gauge',
    factionRole: 'Steam-Ring Engineer & Shift Foreman',
    signatureAsset: 'Shift Clipboard, Boiler Keys & Valve Crew Command',
    portraitWebpUrl: '/assets/characters/foreman-eagan.webp',
    portraitJpgUrl: '/assets/characters/foreman-eagan.jpg',
    portraitAlt:
      'Candid character portrait of Foreman Eagan, a weathered soot-streaked steam-ring engineer in a dark work coat holding a wooden clipboard and pencil inside a lantern-lit brick pipe tunnel',
    bio: 'Veteran of a hundred scalding boiler shifts who commands the fierce loyalty of the steam-ring crews. When the High Terraces choke off fuel and pressure, Foreman Eagan keeps Minu-Grund’s working turbines breathing one bolted flange at a time.',
  },

  // === GROUP B: HOUSE VANCE, OBSIDIAN BANK & CITY WATCH (8 PROFILES) ===
  {
    id: 'godfrey-vance',
    slug: 'lord-godfrey-vance',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'House Vance',
    race: 'Human',
    name: 'Lord Godfrey Vance',
    monogram: 'GV',
    epithet: 'The Velvet Patriarch',
    factionRole: 'Aristocratic Enforcer & Rival Head of House Vance',
    signatureAsset: 'Silver-Capped Cane, Estate Deeds & Probate Court Influence',
    portraitWebpUrl: '/assets/characters/lord-godfrey-vance.webp',
    portraitJpgUrl: '/assets/characters/lord-godfrey-vance.jpg',
    portraitAlt:
      'Candid character portrait of Lord Godfrey Vance in a fur-trimmed velvet coat overlooking the smoking spires of Minu-Grund from a High Terrace balcony',
    bio: 'Patriarch of House Vance and master of High-Terrace intimidation. From his iron-railed balcony above the coal-smoke line, Lord Godfrey treats the Lower Ditch as expendable collateral—wielding fraudulent Gold Sovereign Mark warrants to crush any rival who dares climb the mesa.',
  },
  {
    id: 'lord-upton',
    slug: 'lord-upton',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'Obsidian Bank',
    race: 'Human',
    name: 'Lord Upton',
    monogram: 'LU',
    epithet: 'The Vault Oligarch',
    factionRole: 'Cartel Financier & Obsidian Bank Oligarch',
    signatureAsset: 'Brass-Clasped Bank Ledger & Sovereign Credit Monopolies',
    portraitWebpUrl: '/assets/characters/lord-upton.webp',
    portraitJpgUrl: '/assets/characters/lord-upton.jpg',
    portraitAlt:
      'Candid character portrait of Lord Upton descending the marble steps of the Obsidian Bank in black wool coat with a brass-clasped ledger',
    bio: 'Cold, impeccably tailored, and fluent in compound interest as an instrument of conquest. Descending the granite steps of the Obsidian Bank with leather-gloved precision, Lord Upton turns Silver Mark wages and whole industrial wards into leveraged Gold Sovereign Mark debt.',
  },
  {
    id: 'pugs-the-maul',
    slug: 'pugs-the-maul',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'Iron Guild',
    race: 'Human',
    name: 'Pugs the Maul',
    monogram: 'PM',
    epithet: 'The Pit Champion',
    factionRole: 'Giant Coal-Dusted Furnace-Hand & Pit Champion',
    signatureAsset: 'Wrapped Fists, Heavy Iron Knuckle-Rings & Raw Force',
    portraitWebpUrl: '/assets/characters/pugs-the-maul.webp',
    portraitJpgUrl: '/assets/characters/pugs-the-maul.jpg',
    portraitAlt:
      'Candid character portrait of Pugs the Maul leaning against a soot-stained brick alley wall with taped forearms and heavy iron rings',
    bio: 'A towering, cauliflower-eared pit bruiser hired by the Iron Guild whenever legal paperwork fails to move stubborn tenants. With wrapped forearms and heavy iron rings over coal-scarred knuckles, Pugs enforces industrial monopolies one shattered doorframe at a time.',
  },
  {
    id: 'arch-chancellor-pettigrew',
    slug: 'arch-chancellor-pettigrew',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'High Council',
    race: 'Human',
    name: 'Arch-Chancellor Pettigrew',
    monogram: 'AP',
    epithet: 'Keeper of the Great Siphon',
    factionRole: 'High Council Power-Broker over the Great Siphon',
    signatureAsset: 'Council Decrees, Siphon Concessions & High Assembly Gavels',
    portraitWebpUrl: '/assets/characters/arch-chancellor-pettigrew.webp',
    portraitJpgUrl: '/assets/characters/arch-chancellor-pettigrew.jpg',
    portraitAlt:
      'Candid character portrait of Arch-Chancellor Pettigrew in fur-trimmed plum brocade robes and ceremonial gold chain of office holding a velvet scroll tube beneath a stone archway before the High Council dome',
    bio: 'Master of procedural deadlock and supreme broker over the Great Siphon’s water and pressure allocations. Pettigrew hides decades of catastrophic Core Debt behind gilded parliamentary ceremony—until Zevira forces the High Assembly to open its books.',
  },
  {
    id: 'bailiff-frisk',
    slug: 'bailiff-frisk',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'City Debt Watch',
    race: 'Human',
    name: 'Bailiff Frisk',
    monogram: 'BF',
    epithet: 'The Summary Writ',
    factionRole: 'Lead Bailiff & Debt Enforcer',
    signatureAsset: 'Wax-Sealed Foreclosure Ledger, Brass Stylus & Seizure Writs',
    portraitWebpUrl: '/assets/characters/bailiff-frisk.webp',
    portraitJpgUrl: '/assets/characters/bailiff-frisk.jpg',
    portraitAlt:
      'Candid character portrait of Bailiff Frisk, a gaunt bespectacled debt officer in a rain-darkened gray uniform coat clutching a wax-sealed foreclosure ledger and brass stylus under an iron awning',
    bio: 'Relentless, petty, and eager to collect commission in Silver Marks and Gold Sovereign Marks on every workshop he shutters. Bailiff Frisk arrives at dawn with stamped writs and watchmen—never expecting a seamstress to counter-audit his authority on the spot.',
  },
  {
    id: 'assayer-niles',
    slug: 'assayer-niles',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'City Bounty',
    race: 'Human',
    name: 'Assayer Niles',
    monogram: 'AN',
    epithet: 'The Rigged Balance',
    factionRole: 'City Bounty Assayer',
    signatureAsset: 'Brass Loupe, Weighted Assay Scales & Coin Valuation Pouch',
    portraitWebpUrl: '/assets/characters/assayer-niles.webp',
    portraitJpgUrl: '/assets/characters/assayer-niles.jpg',
    portraitAlt:
      'Candid character portrait of Assayer Niles in an olive tweed coat with a brass jeweler’s loupe around his neck holding a silver coin pouch outside an assay shop window lined with brass balance scales',
    bio: 'Cool-eyed evaluator of ore purity, seized estates, and live bounties posted by the consortium houses. Assayer Niles treats every human life in the Lower Ditch as a line-item appraisal—until Zevira’s volcanic-glass leaves expose his doctored weights.',
  },
  {
    id: 'captain-huck',
    slug: 'captain-huck',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'Praetorian Watch',
    race: 'Human',
    name: 'Captain Huck',
    monogram: 'CH',
    epithet: 'Iron of the Spire',
    factionRole: 'Palace Guard Commander',
    signatureAsset: 'Riveted Dark-Steel Plate, Broadsword & Terrace Checkpoints',
    portraitWebpUrl: '/assets/characters/captain-huck.webp',
    portraitJpgUrl: '/assets/characters/captain-huck.jpg',
    portraitAlt:
      'Candid character portrait of Captain Huck, a battle-scarred commander in riveted steel breastplate, leather skullcap, and crimson surcoat with hand on his sword hilt before a stone portcullis gate',
    bio: 'Disciplined commander of the Praetorian Watch guarding the cable-lift viaducts and High Assembly chambers. Captain Huck keeps the strata sealed by steel and curfew—standing directly in Zevira’s path when the undercity marches upward.',
  },
  {
    id: 'baron-dinsmore',
    slug: 'baron-dinsmore',
    factionGroup: 'vance-bank-watch',
    factionLabel: 'High Terrace',
    race: 'Human',
    name: 'Baron Dinsmore',
    monogram: 'BD',
    epithet: 'The Silk Speculator',
    factionRole: 'High Terrace Aristocratic Rival',
    signatureAsset: 'Silver Pocket Watch, Syndicate Shares & High Assembly Votes',
    portraitWebpUrl: '/assets/characters/baron-dinsmore.webp',
    portraitJpgUrl: '/assets/characters/baron-dinsmore.jpg',
    portraitAlt:
      'Candid character portrait of Baron Dinsmore in an emerald-and-black damask brocade coat with black velvet capelet inspecting a silver pocket watch under carved limestone colonnade arches',
    bio: 'Polished, opportunistic, and hungry to carve up House Vance’s industrial concessions during the Siphon blockade. Baron Dinsmore bets Gold Sovereign Marks on whichever faction bleeds first—learning too late that Caelum Enterprises never forgets a predatory bid.',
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
