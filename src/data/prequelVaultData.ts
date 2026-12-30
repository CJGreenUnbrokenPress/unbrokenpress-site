/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export type PrequelEraGroup =
  | 'Founding Crew Origins'
  | 'First-Age & Dragon Lore'
  | 'Northern & Western Fronts';

export type PrequelReleaseStatus = 'coming_soon' | 'live' | 'available';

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
  releaseDate?: string;
  eraMotif: 'keystone' | 'dragon' | 'anvil' | 'glass';
}

export const PREQUEL_FILTER_GROUPS: {
  id: 'all' | PrequelEraGroup;
  label: string;
}[] = [
  { id: 'all', label: 'All 16 Chronicles' },
  { id: 'Founding Crew Origins', label: 'Founding Crew Origins' },
  { id: 'First-Age & Dragon Lore', label: 'First-Age & Dragon Lore' },
  { id: 'Northern & Western Fronts', label: 'Northern & Western Fronts' },
];

/**
 * Maintainable single source of truth for all 16 standalone ~10,000-word
 * Unbroken Mark Prequel Chronicles.
 *
 * To flip any chronicle live:
 *   1. Change `status` from `'coming_soon'` to `'live'` (or `'available'`).
 *   2. Set `downloadUrl` to its direct BookFunnel / Reader Vault URL.
 *   3. Update `coverImage` if replacing the cover asset in `/public/assets/aistudio/`.
 */
export const PREQUEL_VAULT_DATA: PrequelChronicle[] = [
  {
    id: '0.01',
    title: 'Before the Stone Had Names',
    pairing: "First-Age Builders' Prelude (~5,000 Winters Prior)",
    group: 'First-Age & Dragon Lore',
    status: 'coming_soon',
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
    status: 'coming_soon',
    coverImage: '/assets/aistudio/The_Weight_of_silver_cover_2fe60c97.jpeg',
    alt: 'The Weight of Silver — Unbroken Mark Prequel Chronicle 0.02 Cover by CJ Green',
    eraMotif: 'dragon',
    blurb:
      "High in the crags of Silver-Run Gorge, Elder Silver Dragon Silyra forges the sacred Tenth-Ingot covenant alongside her mortal kin—long before the Sallow Cabal's star-iron collar drags her beneath the sea. Across three hundred freezing winters of captivity and slag-scraping, she holds the Western Anchor in the dark, listening through two hundred leagues of living stone for four bruised hands willing to answer her pulse.",
  },
  {
    id: '0.03',
    title: 'Shaft Three',
    pairing: '35 Winters Prior • Pairs with Book 3: The Honest Mark',
    group: 'Founding Crew Origins',
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    coverImage: '/assets/aistudio/Law_of_the_haul_cover_1d67fc20.jpeg',
    alt: 'The Law of the Haul — Unbroken Mark Prequel Chronicle 0.08 Cover by CJ Green',
    eraMotif: 'keystone',
    blurb:
      'Seven winters before the Iron Ridge erupts, eleven-year-old Elisander Wainwright practices skipping his crookedly drilled Champion Stone across the lily-rimmed Starview millpond while big sister Milicent watches the bank. Out on the steep mountain switchbacks, their father—independent master wagoner Danek Wainwright—binds forty mule-teams into an unbreakable teamster compact that refuses to bow to a hollowed brass counterweight.',
  },
  {
    id: '0.09',
    title: "The Keystone's Measure",
    pairing: '6 Winters Prior • Unbroken Mark / Gilded Ledger Bridge',
    group: 'Northern & Western Fronts',
    status: 'coming_soon',
    coverImage: '/assets/aistudio/The_keystone_meauser_cover_18a61958.jpeg',
    alt: "The Keystone's Measure — Unbroken Mark Prequel Chronicle 0.09 Cover by CJ Green",
    eraMotif: 'keystone',
    blurb:
      'Along eighty-four miles of ancient black Glass-Road stretching toward the gaslamp metropolis of Minu-Grund, Toragian Sub-Assayer Henrik Solberg and House Olander stake their livelihoods on true structural compression. Caught between aristocratic cartels who cook their ledgers and First-Age masonry that never lies, Henrik must prove that an arch holds only when every stone carries its honest measure.',
  },
  {
    id: '0.10',
    title: 'The Red Vest in the Peat',
    pairing: '7 Winters Prior • Pairs with Book 2: Chainbreak',
    group: 'Founding Crew Origins',
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    status: 'coming_soon',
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
    status: 'coming_soon',
    coverImage: '/assets/aistudio/Songs_of_the_Black_water_Cover_ea2313c1.jpeg',
    alt: 'Songs of the Blackwater — Unbroken Mark Prequel Chronicle 0.16 Cover by CJ Green',
    eraMotif: 'glass',
    blurb:
      "Across the fog-draped Dry Hummock peat marches, barefoot halfling poler Edda Sedge, Judd, and Uncle Ives navigate shifting bog-channels where brass compasses spin uselessly and imperial dredging barges poison the reeds. Guided only by four-throat terrace harmonies passed down from the First Age, they guard a living musical map to the drowned western spire before Proctor-Dredger Silt's iron hooks can tear the wetlands apart.",
  },
];

export function isPrequelLive(item: PrequelChronicle): boolean {
  return (item.status === 'live' || item.status === 'available') && Boolean(item.downloadUrl);
}
