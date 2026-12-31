/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export type PrequelEraGroup =
  | 'Founding Crew Origins'
  | 'First-Age & Dragon Lore'
  | 'Northern & Western Fronts';

export type PrequelReleaseStatus = 'coming_soon' | 'live' | 'available';

export type MagnetDeliveryMode = 'bookfunnel' | 'request';

function buildBookFunnelRequestMailto(title: string, seriesLabel: string): string {
  const subject = `Free BookFunnel Copy Request: ${title}`;
  const body = `Hi CJ,\n\nI would love a free BookFunnel ebook delivery link for "${title}" (${seriesLabel}) from unbrokenpress.com/vault.\n\nThank you!`;
  return `mailto:cjgreen@unbrokenpress.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface PrequelChronicle {
  id: string;
  title: string;
  pairing: string;
  group: PrequelEraGroup;
  status: PrequelReleaseStatus;
  blurb: string;
  coverImage: string;
  alt: string;
  downloadUrl?: string;
  deliveryMode: MagnetDeliveryMode;
  isDirectEpub?: boolean;
  wordCount?: number;
  releaseDate?: string;
  eraMotif: 'keystone' | 'dragon' | 'anvil' | 'glass';
}

export type MagnetSeriesId =
  | 'unbroken-mark'
  | 'hey-clanker'
  | 'gilded-ledger'
  | 'port-eylisia';

export interface FreeReaderMagnet {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  seriesId: MagnetSeriesId;
  seriesLabel: string;
  pairing: string;
  blurb: string;
  coverImage: string;
  alt: string;
  downloadUrl: string;
  deliveryMode: MagnetDeliveryMode;
  isDirectEpub: boolean;
  wordCount?: number;
  ctaLabel: string;
  companionAmazonUrl?: string;
  companionAmazonLabel?: string;
}

export const PREQUEL_FILTER_GROUPS: {
  id: 'all' | PrequelEraGroup;
  label: string;
}[] = [
  { id: 'all', label: 'All 20 Chronicles' },
  { id: 'Founding Crew Origins', label: 'Founding Crew Origins' },
  { id: 'First-Age & Dragon Lore', label: 'First-Age & Dragon Lore' },
  { id: 'Northern & Western Fronts', label: 'Northern & Western Fronts' },
];

/**
 * Maintainable single source of truth for all 20 standalone Foundation Stones
 * Unbroken Mark Prequel Chronicles (Books 0.00 through 0.16).
 * All ebook delivery routes cleanly through BookFunnel (zero raw .epub file downloads).
 */
export const PREQUEL_VAULT_DATA: PrequelChronicle[] = [
  {
    id: '0.00',
    title: 'Stone Zero: Three Lights in the Rack',
    pairing: 'Epoch Zero-Minus-One • Sealed Archival Coda (Book 0.00)',
    group: 'First-Age & Dragon Lore',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('Stone Zero: Three Lights in the Rack', 'The Unbroken Mark · Book 0.00'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 11167,
    coverImage: '/assets/covers/magnets/unbroken_mark_0_00_stone_zero_cover.jpg',
    alt: 'Stone Zero: Three Lights in the Rack — Unbroken Mark Sealed Archival Coda (Book 0.00) Cover by CJ GREEN',
    eraMotif: 'keystone',
    blurb:
      'Lords build thrones. We hold the ceiling. No living being is rubble for another. Stone Zero: Three Lights in the Rack is the sealed archival coda of Foundation Stones (Book 0.00 of The Unbroken Mark), reaching back to Epoch Zero-Minus-One and the Fall of the Three Pillars. Inside the desert dark, three warm lights burn in the rack where stone remembers every load, heat obeys real law, and five thousand winters on the wire begin.',
  },
  {
    id: '0.01',
    title: 'Before the Stone Had Names',
    pairing: "First-Age Builders' Prelude (~5,000 Winters Prior)",
    group: 'First-Age & Dragon Lore',
    status: 'live',
    downloadUrl: 'https://dl.bookfunnel.com/lii38qo4jo',
    deliveryMode: 'bookfunnel',
    isDirectEpub: false,
    wordCount: 10900,
    coverImage: '/assets/aistudio/Before_the_stone_had_names_fb763567.jpeg',
    alt: 'Before the Stone Had Names — Unbroken Mark Prequel Chronicle 0.01 Cover by CJ Green',
    eraMotif: 'keystone',
    blurb:
      'Before priests carved golden thrones or opened debt-ledgers in Veladhur, the broken ground did not know how to hold still. On the terrible winter night the Three World Engines fell, halfling pot-mender Tobi, Cleft-kin nest-mother Krr-Ma, and Stonemother Vael link hands across the black ash to lay Milestone Zero of the Cold Iron Road—forging the first promise that no living being is rubble for another.',
  },
  {
    id: '0.02',
    title: 'The Weight of Silver',
    pairing: '600 Winters Prior • Pairs with Books 4–8',
    group: 'First-Age & Dragon Lore',
    status: 'live',
    downloadUrl: 'https://dl.bookfunnel.com/ug3u80ysg5',
    deliveryMode: 'bookfunnel',
    isDirectEpub: false,
    wordCount: 12737,
    coverImage: '/assets/aistudio/The_Weight_of_silver_cover_2fe60c97.jpeg',
    alt: 'The Weight of Silver — Unbroken Mark Prequel Chronicle 0.02 Cover by CJ Green',
    eraMotif: 'dragon',
    blurb:
      "High in the crags of Silver-Run Gorge, Elder Silver Dragon Silyra forges the sacred Tenth-Ingot covenant alongside her mortal kin—long before the Sallow Cabal's star-iron collar drags her beneath the sea. Across three hundred freezing winters of captivity and slag-scraping, she holds the Western Anchor in the dark, listening through two hundred leagues of living stone for four bruised hands willing to answer her pulse.",
  },
  {
    id: '0.025',
    title: 'The Cracked Alms-Bowl',
    pairing: '~330 Winters Prior • Deep-Shaft Lineage Prelude (Book 0.025)',
    group: 'First-Age & Dragon Lore',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The Cracked Alms-Bowl', 'The Unbroken Mark · Book 0.025'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 11979,
    coverImage: '/assets/covers/magnets/unbroken_mark_0_025_the_cracked_alms_bowl_cover.jpg',
    alt: 'The Cracked Alms-Bowl — Unbroken Mark Prequel Chronicle 0.025 Cover by CJ GREEN',
    eraMotif: 'keystone',
    blurb:
      "Three hundred winters after Veladhur's High Terrace priests outlawed every old hearth-oath to bless their debt slates, five rough links of cold-hammered iron survive six flights underground behind the coal-scuttle. The Cracked Alms-Bowl tells how an outlawed mark of working-class solidarity endured inside a mended soup bowl—100% spoiler-free.",
  },
  {
    id: '0.03',
    title: 'Shaft Three',
    pairing: '35 Winters Prior • Pairs with Book 3: The Honest Mark',
    group: 'Founding Crew Origins',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('Shaft Three', 'The Unbroken Mark · Book 0.03'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 12507,
    coverImage: '/assets/aistudio/Shaft_three_cover_8ab5d036.jpeg',
    alt: 'Shaft Three — Unbroken Mark Prequel Chronicle 0.03 Cover by CJ Green',
    eraMotif: 'anvil',
    blurb:
      "Long before his pigskin eye-patch and blackthorn cane, thirty-nine-year-old timber-boss Brom Ironhand checked every granite collar on the Upper Ridge with a true brass plumb-line. Forced by greedy syndicate quotas and his father's cold orthodoxy to prop a deep seam with sap-weeping green swamp-larch, Brom faces a catastrophic collapse that takes his eye, shatters his knee, and forges an unbreakable standard.",
  },
  {
    id: '0.04',
    title: 'The Glass Seal',
    pairing: '28 Winters Prior • Pairs with Book 8: The Drowned Vault',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The Glass Seal', 'The Unbroken Mark · Book 0.04'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 13719,
    coverImage: '/assets/aistudio/The_Glass_Seal_cover_eab86908.jpeg',
    alt: 'The Glass Seal — Unbroken Mark Prequel Chronicle 0.04 Cover by CJ Green',
    eraMotif: 'glass',
    blurb:
      'Beneath the gleaming white walkways of eastern Allanar lies a submerged labyrinth of First-Age catacombs the surface elders refuse to name. When silence settles too heavy over the sunken chambers, Root-Weir diver Linnea, bowyer Soren, and deep-cast daughter Calla descend into freezing, lightless currents to test an ancient glass seal—and guard a memory the rising tide could never drown.',
  },
  {
    id: '0.05',
    title: 'The Slag-Chapel',
    pairing: '18 Winters Prior • Pairs with Book 9: The Three Anchors',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The Slag-Chapel', 'The Unbroken Mark · Book 0.05'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 13150,
    coverImage: '/assets/aistudio/The_Slag_Chapel_f6320211.jpeg',
    alt: 'The Slag-Chapel — Unbroken Mark Prequel Chronicle 0.05 Cover by CJ Green',
    eraMotif: 'anvil',
    blurb:
      "Deep below Milestone One-Twelve, where blistering volcanic vents meet the roots of the northern highway, Sava Kold and a crew of Sun-Shorn Tiefling geothermal glass-welders tend the sweating mineral domes in secret. Armed with blowpipes, smoked mica, and stubborn grace, they shape fragile underground shrines out of molten slag to keep the road's hidden lungs breathing through the dark.",
  },
  {
    id: '0.06',
    title: 'The Tenth-Night Scale',
    pairing: '12 Winters to 48 Hours Prior • Pairs with Books 2, 4 & 5',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The Tenth-Night Scale', 'The Unbroken Mark · Book 0.06'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 12093,
    coverImage: '/assets/aistudio/the_Tenth_Night_Scale_cover_66f3ef7c.jpeg',
    alt: 'The Tenth-Night Scale — Unbroken Mark Prequel Chronicle 0.06 Cover by CJ Green',
    eraMotif: 'keystone',
    blurb:
      'Out where red desert ironstone meets mountain shale, Tiefling Matriarch Xenia Ruga, Yanko, and mute Nadia of the Cinder-Kumpania answer to no syndicate bailiff. Trading full slate-weight for full weight across the waste—from a daring quicklime rescue to midnight rock-grease hauls with Danek Wainwright and Elder Bharash—Clan Ruga proves that an honest scale cuts deeper than imperial steel.',
  },
  {
    id: '0.07',
    title: 'The Quiet Arithmetic of Stone',
    pairing: '11 Winters Prior • Pairs with Books 1 & 4: Cold Iron Road',
    group: 'Founding Crew Origins',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The Quiet Arithmetic of Stone', 'The Unbroken Mark · Book 0.07'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 16882,
    coverImage: '/assets/aistudio/the_quite_arith_of_stone_cover_f5b549f8.jpeg',
    alt: 'The Quiet Arithmetic of Stone — Unbroken Mark Prequel Chronicle 0.07 Cover by CJ Green',
    eraMotif: 'anvil',
    blurb:
      "After a chieftain's ash-stave shears off his left tusk for sharing a midwinter porkchop with starving camp boys, young Grok learns to keep honest numbers in stone and bone. From surviving the Sump-Camp bat-flues as Prisoner One-Fourteen and bracing a four-ton granite culvert on his own spine to tallying thirty-nine owed cuts of salt pork, every scar leads him straight to The Broken Axle.",
  },
  {
    id: '0.08',
    title: 'The Law of the Haul',
    pairing: '7 Winters Prior • Entry Chronicle / Books 1 & 3',
    group: 'Founding Crew Origins',
    status: 'live',
    downloadUrl: 'https://dl.bookfunnel.com/5aynh3jste',
    deliveryMode: 'bookfunnel',
    isDirectEpub: false,
    wordCount: 11400,
    coverImage: '/assets/aistudio/Law_of_the_haul_cover_1d67fc20.jpeg',
    alt: 'The Law of the Haul — Unbroken Mark Prequel Chronicle 0.08 Cover by CJ Green',
    eraMotif: 'keystone',
    blurb:
      'Seven winters before the Iron Ridge erupts, eleven-year-old Elisander Wainwright practices skipping his crookedly drilled Champion Stone across the lily-rimmed Starview millpond while big sister Milicent watches the bank. Out on the steep mountain switchbacks, their father—independent master wagoner Danek Wainwright—binds forty mule-teams into an unbreakable teamster compact that refuses to bow to a hollowed brass counterweight.',
  },
  {
    id: '0.085',
    title: 'One Arm at the Stove',
    pairing: '19 Winters to Opening Eve • Barney Coe & The Broken Axle (Book 0.085)',
    group: 'Founding Crew Origins',
    status: 'live',
    downloadUrl: 'https://dl.bookfunnel.com/woi4q3uv4j',
    deliveryMode: 'bookfunnel',
    isDirectEpub: false,
    wordCount: 10500,
    coverImage: '/assets/covers/magnets/unbroken_mark_0_085_one_arm_at_the_stove_cover.jpg',
    alt: 'One Arm at the Stove — Unbroken Mark Prequel Chronicle 0.085 Cover by CJ GREEN',
    eraMotif: 'anvil',
    blurb:
      "At the foot of nine miles of iced granite switchbacks, former border pikeman Barney Coe pours his muster pay into a crooked cedar waystation with an oak door whose inner bolt stays rusted open for good. When a six-ton runaway rig shears away his left arm on black winter ice, Barney refuses to sell the boards to High Terrace bailiffs—forging a leather-and-iron stove harness and keeping the copper chicory kettle singing day and night for every tired hauler coming down the Killer Grade.",
  },
  {
    id: '0.09',
    title: "The Keystone's Measure",
    pairing: '6 Winters Prior • Unbroken Mark / Gilded Ledger Bridge',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto("The Keystone's Measure", 'The Unbroken Mark · Book 0.09'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 13412,
    coverImage: '/assets/aistudio/The_keystone_meauser_cover_18a61958.jpeg',
    alt: "The Keystone's Measure — Unbroken Mark Prequel Chronicle 0.09 Cover by CJ Green",
    eraMotif: 'keystone',
    blurb:
      'Along eighty-four miles of ancient black Glass-Road stretching toward the gaslamp metropolis of Minu-Grund, Toragian Sub-Assayer Henrik Solberg and House Olander stake their livelihoods on true structural compression. Caught between aristocratic cartels who cook their ledgers and First-Age masonry that never lies, Henrik must prove that an arch holds only when every stone carries its honest measure.',
  },
  {
    id: '0.095',
    title: 'Two Spoons of Salt',
    pairing: '2 Winters Prior • Pipwick Bramblefoot & South Wharf (Book 0.095)',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('Two Spoons of Salt', 'The Unbroken Mark · Book 0.095'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 7649,
    coverImage: '/assets/covers/magnets/unbroken_mark_0_095_two_spoons_of_salt_cover.jpg',
    alt: 'Two Spoons of Salt — Unbroken Mark Prequel Chronicle 0.095 Cover by CJ GREEN',
    eraMotif: 'keystone',
    blurb:
      "Four-foot-one halfling audit clerk Pipwick Bramblefoot sits eighteen inches off the cold slate floor inside Lord-Factor Belcor's South Wharf Annex—until he spots the red-ink fraction hiding forty-eight sand-poisoned tenement salt sacks meant for working families. Armed with double-entry math, three sticks of white chalk, and his father's marsh-alder salt-spoon, Pipwick balances the books his own way.",
  },
  {
    id: '0.10',
    title: 'The Red Vest in the Peat',
    pairing: '7 Winters Prior • Pairs with Book 2: Chainbreak',
    group: 'Founding Crew Origins',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The Red Vest in the Peat', 'The Unbroken Mark · Book 0.10'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 15962,
    coverImage: '/assets/aistudio/the_red_vest_in_the_peat_cover_7567a499.jpeg',
    alt: 'The Red Vest in the Peat — Unbroken Mark Prequel Chronicle 0.10 Cover by CJ Green',
    eraMotif: 'glass',
    blurb:
      "Long before Whisper and Echo rested at her hips, teenage street-thief Isadora ('Izzy') survived by wit and nimble boots along the frozen stilt-walks of Mudskip. Over a slate Drop board beside a warm brick boiler wall with gap-toothed little Tommy, Izzy stitches a secret pocket into a scrap of red wool—making a quiet promise that haunts every step she takes up the mountain.",
  },
  {
    id: '0.11',
    title: 'The Spill at the High Seam',
    pairing: '4 Winters Prior • Pairs with Book 1: Unbroken, Uncrowned',
    group: 'Founding Crew Origins',
    status: 'live',
    downloadUrl: 'https://dl.bookfunnel.com/dpjga6zfqo',
    deliveryMode: 'bookfunnel',
    isDirectEpub: false,
    wordCount: 11200,
    coverImage: '/assets/aistudio/The_Spill_at_the_high_seam_010f2eb1.jpeg',
    alt: 'The Spill at the High Seam — Unbroken Mark Prequel Chronicle 0.11 Cover by CJ Green',
    eraMotif: 'anvil',
    blurb:
      "During his final week inside Veladhur's gleaming marble citadel, Fourth Prince Grimslam Goldvain turns his back on royal banquets to answer weeping timber-props in Shaft Nine and tend a young scullery ward's scalded wrists. Refusing to treat trapped miners as acceptable ledger losses for King Thrain's court, Grimslam takes the red-hot five-link cheek brand of 'Defective Stone'—and walks out uncrowned and unbroken.",
  },
  {
    id: '0.12',
    title: 'The First Loaf',
    pairing: '6 Winters Prior • Pairs with Books 1–3 & Book 10',
    group: 'Founding Crew Origins',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The First Loaf', 'The Unbroken Mark · Book 0.12'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 11910,
    coverImage: '/assets/aistudio/The_first_loaf_cover_fefcf976.jpeg?v=2',
    alt: 'The First Loaf — Unbroken Mark Prequel Chronicle 0.12 Cover by CJ Green',
    eraMotif: 'keystone',
    blurb:
      "Armed with Hold Kar-Slate's hundred-year Mother-Sponge, a hard-maple rolling pin, and a stub of white quarry chalk, Duergar Master Baker Thora Slate draws a line from Cobbler's Alley straight into the mud of the Third Unbonded Sump-Camp. Even with syndicate ankle-chains bolted by her oven, Thora refuses to cut limestone dust into working miners' bread—proving a hot hearth is a fortress.",
  },
  {
    id: '0.13',
    title: "The High Rigger's Line",
    pairing: '4 Winters Prior • Pairs with Book 6: The Star-Iron Cable',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto("The High Rigger's Line", 'The Unbroken Mark · Book 0.13'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 11656,
    coverImage: '/assets/aistudio/The_high_rigger_line_cover_4f91341a.jpeg',
    alt: "The High Rigger's Line — Unbroken Mark Prequel Chronicle 0.13 Cover by CJ Green",
    eraMotif: 'anvil',
    blurb:
      'Suspended above the howling sub-zero abyss of the Chasm of Seven Echoes, Master-Rigger Hulda Plumb-Hand and the Cloud-Cleat Stone-Kin Goliaths walk forty tons of braided twelve-inch First-Age star-iron in gale-force sleet. With a brushed star-chrome wind-sparker in her mitten and frozen cliff-cleats singing under the gale, Hulda holds the sky-span where no stone takes a knee.',
  },
  {
    id: '0.14',
    title: 'The First Bellows',
    pairing: "26 Moons Prior • Pairs with Book 5: Thunder's Anvil",
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('The First Bellows', 'The Unbroken Mark · Book 0.14'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 10338,
    coverImage: '/assets/aistudio/The_first_bellows_9ad967ea.jpeg',
    alt: 'The First Bellows — Unbroken Mark Prequel Chronicle 0.14 Cover by CJ Green',
    eraMotif: 'dragon',
    blurb:
      "Deep inside the choking volcanic heat between High-Rill and Flue Trench Four, copper-scaled Dragonborn Elder Bharash, young Ardon, giant striker Vornak, and Morga brace wet canvas and iron pry-bars to hold the Breath-Wall. With High Overseer Krell's pikes threatening the nursery air-pipes overhead, the deep-smiths guard their hatchlings' lungs and keep the ancient Forge-Chant of the Anvil alive beneath the ash.",
  },
  {
    id: '0.15',
    title: 'Three Aces in the Glass Spine',
    pairing: 'Direct Feeder into Book 4: Cold Iron Road (Ch. 5)',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('Three Aces in the Glass Spine', 'The Unbroken Mark · Book 0.15'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 11688,
    coverImage: '/assets/aistudio/Three_Aces_cover_b48ae8a3.jpeg',
    alt: 'Three Aces in the Glass Spine — Unbroken Mark Prequel Chronicle 0.15 Cover by CJ Green',
    eraMotif: 'glass',
    blurb:
      "Breaking out of Bailiff Hurn's cell with eighty thousand crowns of dry Chancellery plates and a sack of rigged dice, fast-talking rock-gnome sapper Varek 'Slick' Ash-Gutter, frost-scarred arbalest sharpshooter Corporal Maricruz Del Valle, and limping ex-clerk Corvo Dres flee onto twenty leagues of razor-black volcanic obsidian—setting a fail-deadly trip-wire across the Cold Iron Road as an unexpected army marches out of the dawn.",
  },
  {
    id: '0.16',
    title: 'Songs of the Blackwater',
    pairing: 'Pairs with Book 7: The Sunken Needle',
    group: 'Northern & Western Fronts',
    status: 'live',
    downloadUrl: buildBookFunnelRequestMailto('Songs of the Blackwater', 'The Unbroken Mark · Book 0.16'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 12280,
    coverImage: '/assets/aistudio/Songs_of_the_Black_water_Cover_ea2313c1.jpeg',
    alt: 'Songs of the Blackwater — Unbroken Mark Prequel Chronicle 0.16 Cover by CJ Green',
    eraMotif: 'glass',
    blurb:
      "Across the fog-draped Dry Hummock peat marches, barefoot halfling poler Edda Sedge, Judd, and Uncle Ives navigate shifting bog-channels where brass compasses spin uselessly and imperial dredging barges poison the reeds. Guided only by four-throat terrace harmonies passed down from the First Age, they guard a living musical map to the drowned western spire before Proctor-Dredger Silt's iron hooks can tear the wetlands apart.",
  },
];

/**
 * Additional Free Standalone Reader Magnets across Hey Clanker!, The Gilded Ledger,
 * and Port Eylisia — completing the 25-Title Free Reader Magnet Library ($0.00).
 * Zero raw .epub downloads: every button routes via BookFunnel or direct BookFunnel link request.
 */
export const SERIES_READER_MAGNETS: FreeReaderMagnet[] = [
  {
    id: 'hey-clanker-guide-01',
    orderLabel: 'Field Guide 01',
    title: 'The Clanker Decoder',
    subtitle: '10 Everyday Brain Glitches You Blame on AI (and How to Spot Them Fast)',
    seriesId: 'hey-clanker',
    seriesLabel: 'Hey Clanker!',
    pairing: "Official Companion Field Guide to Don't Blame the Clanker (Book 1)",
    blurb:
      "Ever ask an AI chatbot a simple question, skim a smooth answer, and get burned five minutes later? Written by Phoenix science teacher and 25-year restaurant veteran CJ Green, The Clanker Decoder is a laugh-out-loud, plain-English pocket tune-up for your bull detector—complete with a 60-Second Warm-Up Quiz, 10 Everyday Brain Glitches paired with 10-Second Fixes, and a 1-Page Printable Checklist ('Pause Before You Blame the Bot').",
    coverImage: '/assets/covers/magnets/hey_clanker_companion_01_the_clanker_decoder_cover.jpg',
    alt: "The Clanker Decoder — Official Companion Field Guide to Don't Blame the Clanker by CJ GREEN",
    downloadUrl: buildBookFunnelRequestMailto('The Clanker Decoder', 'Hey Clanker! · Field Guide 01'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 5299,
    ctaLabel: 'Request Free BookFunnel Copy',
    companionAmazonUrl: 'https://www.amazon.com/dp/B0HP795DLG',
    companionAmazonLabel: 'Explore Book 1 on Amazon',
  },
  {
    id: 'hey-clanker-guide-02',
    orderLabel: 'Field Guide 02',
    title: '25 Questions That Make AI Actually Useful',
    subtitle: '(Instead of Confidently Wrong)',
    seriesId: 'hey-clanker',
    seriesLabel: 'Hey Clanker!',
    pairing: 'Official Companion Field Guide to Hey Clanker? (Book 2)',
    blurb:
      'Type five fuzzy words into an AI chatbot and it hands you three pages of smooth, confidently wrong fluff. Built by CJ Green, this free copy-paste playbook gives you 25 plain-English questions—spanning household life, honest step-by-step homework coaching, classrooms, and small businesses—plus the BONUS Printable 3-Step Hallucination Spot-Check Card.',
    coverImage: '/assets/covers/magnets/hey_clanker_companion_02_25_questions_ai_useful_cover.jpg',
    alt: '25 Questions That Make AI Actually Useful — Official Companion Field Guide by CJ GREEN',
    downloadUrl: buildBookFunnelRequestMailto('25 Questions That Make AI Actually Useful', 'Hey Clanker! · Field Guide 02'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 4821,
    ctaLabel: 'Request Free BookFunnel Copy',
    companionAmazonUrl: 'https://www.amazon.com/dp/B0HPYS9FY8',
    companionAmazonLabel: 'Explore Book 2 on Amazon',
  },
  {
    id: 'hey-clanker-guide-03',
    orderLabel: 'Field Guide 03',
    title: 'The Squirrel-Brain Field Guide to Weird Numbers & AI Logic',
    subtitle: '7 Hilarious Everyday Estimation Puzzles Where Common Sense Beats a Supercomputer',
    seriesId: 'hey-clanker',
    seriesLabel: 'Hey Clanker!',
    pairing: 'Official Companion Field Guide to How Many Acorns Does One Squirrel Need? (Book 3)',
    blurb:
      'How many acorns does one gray squirrel eat all winter? How high does a stack of ONE BILLION single-dollar bills reach? Written by CJ Green (with kitchen-table math help from his sixth-grade-math-teacher wife Sandra), The Squirrel-Brain Field Guide puts your bull detector to the test with the 4-Step Kitchen-Table Napkin Method, 7 hilarious estimation puzzles, and full plain-English answer keys.',
    coverImage: '/assets/covers/magnets/hey_clanker_companion_03_squirrel_brain_field_guide_cover.jpg',
    alt: 'The Squirrel-Brain Field Guide to Weird Numbers & AI Logic — Official Companion Field Guide by CJ GREEN',
    downloadUrl: buildBookFunnelRequestMailto('The Squirrel-Brain Field Guide to Weird Numbers & AI Logic', 'Hey Clanker! · Field Guide 03'),
    deliveryMode: 'request',
    isDirectEpub: false,
    wordCount: 4802,
    ctaLabel: 'Request Free BookFunnel Copy',
    companionAmazonUrl: 'https://www.amazon.com/dp/B0HSKPXZR6',
    companionAmazonLabel: 'Explore Book 3 on Amazon',
  },
  {
    id: 'gilded-ledger-0.01',
    orderLabel: 'Prequel 0.01',
    title: 'Iron on the Ditch Road',
    subtitle: 'A Prequel to The Gilded Ledger (Book 0.01)',
    seriesId: 'gilded-ledger',
    seriesLabel: 'The Gilded Ledger',
    pairing: '12 Winters Before Velvet and Iron (Book 1)',
    blurb:
      "Twelve winters before Velvet and Iron, rain hammers Minu-Grund's Lower Ditch on the night House Vance locks the Black Cut quarry gate and quadruples wheel-tolls on independent coal haulers. When First Keystone toll factors move to seize a dwarven driver's winter coal bound for twelve widows on Tallow Lane, seventeen-year-old Landon steps into an illegal boiler-house cinder pit against seven-foot furnace giant Pugs the Maul—walking out with his chin scar, his iron-banded oak club, and the first night-guard pact of the Lower Ditch.",
    coverImage: '/assets/covers/magnets/gilded_ledger_0_01_iron_on_the_ditch_road_cover.jpg',
    alt: 'Iron on the Ditch Road — A Prequel to The Gilded Ledger (Book 0.01) Cover by CJ GREEN',
    downloadUrl: 'https://dl.bookfunnel.com/118mfzlvsc',
    deliveryMode: 'bookfunnel',
    isDirectEpub: false,
    wordCount: 3655,
    ctaLabel: 'Get Free Ebook via BookFunnel',
    companionAmazonUrl: 'https://www.amazon.com/dp/B0HX19J3DY',
    companionAmazonLabel: 'Read Book 1: Velvet and Iron on Amazon',
  },
  {
    id: 'port-eylisia-0.01',
    orderLabel: 'Prequel 0.01',
    title: 'Eight Legs on a Dead Volcano',
    subtitle: 'A Founding Story of Port Eylisia (Prequel 0.01)',
    seriesId: 'port-eylisia',
    seriesLabel: 'Port Eylisia',
    pairing: 'Direct Founding Adventure Leading into First Class Treatment (Book 1)',
    blurb:
      "Two hundred and one miles out in the open Atlantic, every naval engineer in Europe laughs when maverick shipyard builder Callum Reid proposes floating an eight-kilometer luxury city over a dormant volcanic seamount. When a freak spring swell parts a braided steel tow hawser during the maiden sea trial of thousand-meter Leg One, Callum, North Sea veteran Arthur Finch, and ballast engineer Tessa Quintalio jump aboard to flood the forward cells by hand—right before Morningstar Maritime Group's white helicopter touches down with a trillion-dollar buyout and a trap in the fine print.",
    coverImage: '/assets/covers/magnets/port_eylisia_0_01_eight_legs_on_a_dead_volcano_cover.jpg',
    alt: 'Eight Legs on a Dead Volcano — A Founding Story of Port Eylisia (Prequel 0.01) Cover by CJ GREEN',
    downloadUrl: 'https://dl.bookfunnel.com/wevmqsgqr0',
    deliveryMode: 'bookfunnel',
    isDirectEpub: false,
    wordCount: 3201,
    ctaLabel: 'Get Free Ebook via BookFunnel',
    companionAmazonUrl: 'https://www.amazon.com/dp/B0HY64RJZW',
    companionAmazonLabel: 'Read Book 1: First Class Treatment on Amazon',
  },
];

export const ALL_FREE_READER_MAGNETS: FreeReaderMagnet[] = [
  ...PREQUEL_VAULT_DATA.map((p): FreeReaderMagnet => ({
    id: `prequel-${p.id}`,
    orderLabel: `Book ${p.id}`,
    title: p.title,
    subtitle: p.pairing,
    seriesId: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    pairing: p.group,
    blurb: p.blurb,
    coverImage: p.coverImage,
    alt: p.alt,
    downloadUrl: p.downloadUrl || 'https://dl.bookfunnel.com/dpjga6zfqo',
    deliveryMode: p.deliveryMode,
    isDirectEpub: false,
    wordCount: p.wordCount,
    ctaLabel:
      p.deliveryMode === 'bookfunnel'
        ? 'Get Free Ebook via BookFunnel'
        : 'Request Free BookFunnel Copy',
  })),
  ...SERIES_READER_MAGNETS,
];

export function isPrequelLive(item: PrequelChronicle): boolean {
  return (item.status === 'live' || item.status === 'available') && Boolean(item.downloadUrl);
}
