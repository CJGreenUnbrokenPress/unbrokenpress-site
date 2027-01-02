/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export type WikiCategory = 'Characters' | 'Locations & Factions' | 'Terms & Craft';

export type WikiProperty =
  | 'unbroken-mark'
  | 'port-eylisia'
  | 'gilded-ledger'
  | 'clanker-series'
  | 'unbroken-learning';

export type WikiHubTab = 'universe' | 'clanker' | 'classroom';

export interface WikiPropertyMeta {
  id: WikiProperty;
  hubTab: WikiHubTab;
  label: string;
  shortLabel: string;
  tagline: string;
  badgeClasses: string;
  accentText: string;
  targetView: 'fiction' | 'port-eylisia' | 'gilded-ledger' | 'nonfiction' | 'learning';
}

export const WIKI_PROPERTIES: WikiPropertyMeta[] = [
  {
    id: 'unbroken-mark',
    hubTab: 'universe',
    label: 'The Unbroken Mark & Foundation Stones',
    shortLabel: 'The Unbroken Mark',
    tagline: 'Working-class dark fantasy · Iron Ridge, Stone Zero, Star-Iron Span & the Living Arch',
    badgeClasses: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
    accentText: 'text-amber-300',
    targetView: 'fiction',
  },
  {
    id: 'port-eylisia',
    hubTab: 'universe',
    label: 'The Port Eylisia Trilogy',
    shortLabel: 'Port Eylisia',
    tagline: 'Contemporary maritime techno-thriller · Five-mile floating city at sea',
    badgeClasses: 'border-sky-400/45 bg-sky-500/15 text-sky-200',
    accentText: 'text-sky-300',
    targetView: 'port-eylisia',
  },
  {
    id: 'gilded-ledger',
    hubTab: 'universe',
    label: 'The Gilded Ledger Trilogy',
    shortLabel: 'The Gilded Ledger',
    tagline: 'Gaslamp industrial LitRPG · Vertical mesa-metropolis of Minu-Grund',
    badgeClasses: 'border-[#C99E4C]/55 bg-[#C99E4C]/15 text-[#F5DDA0]',
    accentText: 'text-[#E8C97E]',
    targetView: 'gilded-ledger',
  },
  {
    id: 'clanker-series',
    hubTab: 'clanker',
    label: 'Hey Clanker! AI & Tech Wiki',
    shortLabel: 'Hey Clanker! AI',
    tagline: 'Pop-science & AI literacy · Strawberry Test, Martingale Cliff, Prompt Engineering & Companions',
    badgeClasses: 'border-yellow-300/45 bg-yellow-300/15 text-yellow-200',
    accentText: 'text-yellow-300',
    targetView: 'nonfiction',
  },
  {
    id: 'unbroken-learning',
    hubTab: 'classroom',
    label: 'Unbroken Learning · Nonfiction & Classroom Wiki',
    shortLabel: 'Unbroken Learning',
    tagline: 'Pedagogy, CER science inquiry, 4-language ELL scaffolding, 180-Day Math Fluency & IEP/504 advocacy',
    badgeClasses: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    accentText: 'text-emerald-300',
    targetView: 'learning',
  },
];

export interface WikiEntry {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  category: WikiCategory;
  property?: WikiProperty;
  series: string;
  bookTag: string;
  spoilerFreeCanon: string;
  authorCommentary: string;
}

export function getEntryProperty(entry: WikiEntry): WikiProperty {
  if (entry.property) return entry.property;
  const s = entry.series.toLowerCase();
  if (s.includes('port eylisia')) return 'port-eylisia';
  if (s.includes('gilded ledger')) return 'gilded-ledger';
  if (s.includes('clanker')) return 'clanker-series';
  if (s.includes('unbroken learning')) return 'unbroken-learning';
  return 'unbroken-mark';
}

export function getEntryHubTab(entry: WikiEntry): WikiHubTab {
  const prop = getEntryProperty(entry);
  if (prop === 'clanker-series') return 'clanker';
  if (prop === 'unbroken-learning') return 'classroom';
  return 'universe';
}

export const WIKI_CATEGORIES: ('All' | WikiCategory)[] = [
  'All',
  'Characters',
  'Locations & Factions',
  'Terms & Craft',
];

export const WIKI_CANON_ENTRIES: WikiEntry[] = [
  {
    id: 'wiki-01',
    slug: 'grimslam-goldvain',
    name: 'Grimslam Goldvain',
    aliases: ['Brother Grim'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Disgraced fourth son of King Thrain Aldren Goldvain and wandering priest of Kazgar the Unbroken, known among working folk as the Beggar\'s God. Four winters ago, when Grimslam knelt in boiling mutton broth on the palace stairs to pull scalding burns from a fourteen-year-old kitchen girl\'s wrists, his royal father pressed a white-hot five-link slave brand—"Defective Stone"—across his left cheek and shoulder. Wearing stripped star-iron ring-mail with the royal crest chiseled off and carrying a four-pound blackthorn mason\'s hammer, he heals by pulling shock and trauma across his own body and grounding nine-tenths of the load into cold iron and mountain bedrock, paying the honest one-tenth balance in his own aching bones.',
    authorCommentary:
      'I built Grimslam\'s conduit healing around real physical thermodynamics—"you are the wire, never the pot"—because in working-class dark fantasy, mercy should never feel like free, weightless magic. Every wound he mends costs him real sweat and cramped knuckles, anchoring the saga\'s core creed that true leadership means stepping off the dry porch to hold the ceiling with everyone else.',
  },
  {
    id: 'wiki-02',
    slug: 'grok',
    name: 'Grok',
    aliases: ['Prisoner One-Fourteen'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Seven-foot half-orc heavy timber-hauler and survivor of the High Council\'s Third Unbonded Sump-Camp, marked by faded overseer whip-scars and a left lower tusk sheared off at the gumline for refusing to crawl for scraps. Across one massive shoulder rides an eighteen-inch steel butcher\'s cleaver; tucked dry inside his boiled-leather vest sits a mutton-stained scrap of grease-paper recording the twelve silver coins and two sacks of salt pork Rehan\'s clerk wiped off the Crown Cut tally-board with a wet sponge. Though terrifying in close-quarters combat, he calms panicked mules with a gentle touch, guards children on narrow cliff-ledges, and harbors a deep dread of fluttering cave-bats in tight flues.',
    authorCommentary:
      'Grok flips the tired fantasy cliché of the dim-witted half-orc brute on its head. In company camps where crooked clerks cheat laborers with rigged boards, keeping an exact count in your head and on hidden paper is an act of fierce human dignity. His quiet gentleness alongside raw pit-strength makes him the emotional anchor of the line.',
  },
  {
    id: 'wiki-03',
    slug: 'brom-ironhand',
    name: 'Brom Ironhand',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Seventy-four-year-old dwarven master mason, structural rigger, and veteran drift-miner of the Iron Ridge. Thirty-five winters before Book One, his own father—Chief Master Mason Thorek Ironhand—forced Brom\'s crew in Shaft Three to brace a wet granite shelf with cheap, green swamp-larch timber instead of seasoned mountain oak to hit a company quota. When the ceiling failed, Brom shoved his young partner clear at the cost of a shattered, unbending left knee and a left eye covered ever since by a dried pigskin patch. Leaning on an iron-shod blackthorn cane with a bent pit-nail wired beneath its horn grip, he reads fault-lines, mortar rot, and load-bearing math through his boot-soles.',
    authorCommentary:
      'After twenty-five years managing real working crews before teaching eighth-grade science, I wanted a hero whose superpower is decades of blue-collar trade mastery and grumpy institutional memory. Down in the dark, a crippled seventy-four-year-old carpenter who understands leverage, acoustics, and rotten timber is deadlier than ten young swordsmen.',
  },
  {
    id: 'wiki-04',
    slug: 'isadora',
    name: 'Isadora',
    aliases: ['Izzy'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Sharp-eyed street thief, lockpick, and shadow-scout raised in Veladhur\'s Tallow Tenements and the freezing swamp-slums of Mudskip. Dressed in chimney-soot leather and wool-muffled boots, she carries twin ox-bone daggers—Whisper at her right hip and Echo at her left—and lives by her strict "ten-pace rule," never letting any stranger stand close enough to grab her collar or block an exit. She comes up the Iron Ridge trailing Rehan\'s edge-scouts after hearing a rumor of a stolen brass Ashgate magistrate\'s stamp hidden at Crown Cut, lifting an eerie, backward-hooked five-link black iron token along the way—until torn red wool on the mountain thorns drags buried grief to the surface.',
    authorCommentary:
      'Isadora\'s compulsive pocket-counting and distrust of closed doors aren\'t edgy rogue quirks; they are realistic survival reflexes forged in childhood poverty where adults meant danger. Watching a lone-wolf survivor collide with people who guard each other\'s backs without a contract drives one of my favorite arcs in the book.',
  },
  {
    id: 'wiki-05',
    slug: 'milicent-wainwright',
    name: 'Milicent Wainwright',
    aliases: ['Milli'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Nineteen-year-old Starview Basin timber-hauler, tracker, and dead-eye archer trained on both a fast ash hunting bow and heavy laminated mountain recurves. The fiercely protective elder daughter of independent convoy master Danek Wainwright, she grew up reading wet switchback grades, stubborn mules, and crooked bailiffs from the high footboard of an ore-wagon. When seven of Rehan\'s highway raiders ambush the fortieth cart in the mountain fog to extort her father\'s First-Age tunnel charts, she fights like a cornered mountain-cat—kicking knees, biting a kidnapper\'s thumb to the bone, and deliberately raking her torn crimson wool scarf across blackberry briars to mark her trail uphill.',
    authorCommentary:
      'Nothing ruins a rescue story faster than a passive captive waiting around to be saved. Even with her wrists bound to a spruce cabin post, Milicent works her ropes millimeter by millimeter, reads her captors\' politics, and thinks with the steady, disciplined breath of a working mountain freight-driver.',
  },
  {
    id: 'wiki-06',
    slug: 'rehan',
    name: 'Rehan',
    aliases: ['The Butcher of the Sump'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Ruthless outlaw syndicate boss feared across the Iron Ridge as "The Butcher of the Sump." Operating out of the fortified sorting-sheds and cavernous lower staging pit of the abandoned dwarven Crown Cut quarry, he commands forty hired highway cutthroats, sappers, and pit-fighters from a crude command-chair welded out of scrap rail-iron and broken miner\'s picks. He preys on unbonded mountain haulers, cheats camp workers out of winter rations with crossbows and a wet sponge, and takes quiet silver from high-terrace Veladhur patrons to execute abductions and deep-tunnel demolitions that city magistrates cannot put on public paper.',
    authorCommentary:
      'Rehan embodies the ugly partnership between street-level brutality and white-collar corruption. Polished councilmen in clean velvet cuffs love men like Rehan because they can hire an outlaw hammer to smash independent working families, then call him a common bandit if the smoke ever drifts back toward the capital.',
  },
  {
    id: 'wiki-07',
    slug: 'kessa-varn',
    name: 'Kessa Varn',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Twenty-nine-year-old former Iron Ridge ore-hauler now sitting watch in a grease-darkened hauler\'s coat inside Rehan\'s upper log cabin with a curved skinning knife across her knees. Born to proud mountain working stock—her mother kept the old Ridge watch-ledger and her uncle ran the west tram until a quarry accident crushed his chest—she watched Veladhur clerks arrive on the day of his burial with a forged tax-lien to stamp their good ore as slag and chain the family\'s mules. Left freezing in the ditch without a roof, she took outlaw guard-silver rather than starve, though three winters in Rehan\'s camp haven\'t killed her eye for bad rock or working-class decency.',
    authorCommentary:
      'Kessa represents the moral gray zone of predatory company towns. When rigged laws strip honest families of everything overnight, good people get cornered into terrible compromises—and testing whether "cracked stone" can still hold real weight under fire is central to this story.',
  },
  {
    id: 'wiki-08',
    slug: 'elisander-wainwright',
    name: 'Elisander Wainwright',
    aliases: ['Eli'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Eleven-year-old gap-toothed apprentice teamster, Danek Wainwright\'s young son, and Milicent\'s devoted little brother. Swimming in an oversized hand-me-down wool hauler\'s shirt, he wears a crookedly drilled gray slate skipping-stone on a leather neck-thong—his prized "Champion Stone" from beating Milicent with six skips across the Starview millpond. When Rehan\'s raiders ambush their rear ore-cart in the fog and drive a rusted spear through his right shoulder, he refuses to run and leave his sister thinking he abandoned her, hiding her dry bowstrings in his shirt and steering the burning runaway wagon down the killer grade to beg for help in the mud.',
    authorCommentary:
      'Elisander is the moral tuning fork of Book One. Eleven-year-old kids don\'t calculate odds or legal liabilities when someone they love is in trouble—they pull the brake-rope until their mittens smoke. Every adult at The Broken Axle is measured by whether they answer Eli\'s cry or look at their boots.',
  },
  {
    id: 'wiki-09',
    slug: 'hannibal',
    name: 'Hannibal',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Broad-bellied, cruel highway raider stationed inside Rehan\'s upper log watch-cabin above the Lazy Door. One of the seven ambushers on the mountain road—the man who puts a rusted iron spear through eleven-year-old Elisander\'s shoulder—he spends his watch frying stolen slabs of salt-bacon at the cabin stove and threatening captives with a red-hot fire-poker for ten coppers a shift. Beneath the greasy collar of his stained buff coat clinks a dirty hemp trophy-cord holding a swamp-orphan\'s carved willow duck-whistle alongside three tiny, swamp-rotted copper child\'s rings taken at a reed-road toll-shack.',
    authorCommentary:
      'In a story that shows real empathy for desperate laborers pushed onto bad payrolls by debt-laws, Hannibal draws the hard moral line. Hunger can explain a desperate hand on a gate-spear, as Brom points out, yet it never excuses predators who delight in cruelty toward helpless children—"rotten timber" that has to be cut from the frame.',
  },
  {
    id: 'wiki-10',
    slug: 'high-council-of-veladhur',
    name: 'Council',
    aliases: ['High Council of Veladhur'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'The High Council of Veladhur—the ruling oligarchy of senior magistrates, royal factors, temple canons, and syndicate financiers governing the southern territories from the capital\'s marble upper terraces. Rather than ruling by open conquest alone, the Council maintains control over mines, timber basins, and haul-roads through weaponized paperwork: road-wear surcharges, rigged brass toll-scales, thin silver washes over lead-cored coins, and the Unbonded Debt Decrees that turn a worker\'s injury or bad winter into multi-generational family servitude.',
    authorCommentary:
      'Growing up, fantasy empires always ruled with dark wizards on skull thrones, whereas in real adult life, nothing crushes working families faster than a polite clerk with a rigged ledger and a legal foreclosure stamp. Designing the High Council around predatory contracts and municipal debt makes every confrontation at a toll-gate feel uncomfortably real and earned.',
  },
  {
    id: 'wiki-11',
    slug: 'danek-wainwright',
    name: 'Danek Wainwright',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Broad-shouldered, steady-voiced master of an independent forty-wagon Starview Basin timber and ore convoy, and devoted father of Milicent and Elisander. A seasoned mountain freight-driver who knows axle-caps, brake-heat, and legal toll-weights to the ounce, he publicly exposes Bailiff Malakar Hurn\'s rigged counterweight and flicks a cracked, lead-cored bribe coin back into the mud at High Divide Turnout. Inherited down his family line are rare survey charts—and memorized turns—mapping ancient First-Age drainage cuts beneath the Iron Ridge that Veladhur\'s syndicates are desperate to seize before winter locks the passes.',
    authorCommentary:
      'I modeled Danek on the best veteran crew leaders I worked beside over decades in high-pressure kitchens and freight yards—the rare boss who never has to shout or puff out his chest because every worker in the line knows he will put his own boot on the scale before letting a bully cheat his people.',
  },
  {
    id: 'wiki-12',
    slug: 'veladhur',
    name: 'Veladhur',
    aliases: [],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'The vertically tiered stone capital south of the Iron Ridge, carved into rising terraces that mirror the rigid caste theology of Torag\'s Arch. High on the sunlit upper terraces—behind thick glass windows smelling of cedarwood and beeswax—sit the High Seat palace of House Goldvain, the vaulted Council records halls, and polished marble cathedrals. Far below at the wet basin rim sprawl the coal-choked workshops of Coalglass, the cramped Tallow Tenements of the Low Gut, and the freezing peat-marshes of Mudskip, where quarry widows and unbonded haulers bear the city\'s weight.',
    authorCommentary:
      'Cities in fantasy often feel like flat RPG shopping menus, so I built Veladhur on strict vertical physics: clean air, dry stone, and legal immunity sit uphill, while soot, runoff, and compound interest flow straight down into the tenements. Even when our crew is miles north in the fog, Veladhur\'s shadow hangs over every conversation.',
  },
  {
    id: 'wiki-13',
    slug: 'korvane',
    name: 'Korvane',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Scarred, bull-necked human pit-fighter and chief field enforcer among Rehan\'s four deadliest lieutenants at Crown Cut quarry. Clad in greased iron gauntlets, hardened leather thigh-guards, and heavy steel breastplate, he wields a broad-bladed steel sword with flat, businesslike lethality—"the boss hates waste." He leads the seven-man road ambush that wrenches Milicent Wainwright off her family\'s rear ore-cart, dragging a screaming draft-mule down by the bridle with one mailed fist, and anchors Rehan\'s front line in the lower staging pit whenever steel comes out.',
    authorCommentary:
      'Every close-quarters tactical fight needs an anvil threat who forces the heroes out of solo heroics into real teamwork. Korvane isn\'t a theatrical villain who monologues; he\'s a brutal veteran cage-brawler who punishes a half-second of hesitation or bad footing, forcing Grok, Brom, and Grimslam to cover each other\'s blind spots just to survive.',
  },
  {
    id: 'wiki-14',
    slug: 'master-mason-thorek-ironhand',
    name: 'Master Mason Thorek Ironhand',
    aliases: ['Thorek'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Brom Ironhand\'s late, iron-willed father and founder of the Ironhand & Sons quarry charter that worked Crown Cut forty winters before Book One. A proud traditionalist with a smashed black thumbnail and unyielding devotion to Torag\'s Keystone hierarchy, Thorek tolerated a rough miners\' shrine to Kazgar in his stone office only to keep lower-ward drill-crews signing winter contracts. Thirty-five winters ago in Shaft Three, ignoring Old Venn\'s warning of a deep water-pocket, he ordered twenty-three-year-old Brom to set cheap, sap-weeping green swamp-larch props to meet a signed Council quota—triggering the cave-in that crippled his own son.',
    authorCommentary:
      'Thorek haunts every step Brom takes on the mountain because family betrayal cuts deeper than a stranger\'s blade. He shows how pride in craft curdles into tragedy the moment a foreman starts worshipping production schedules and high-table approval more than the men standing under his roof.',
  },
  {
    id: 'wiki-15',
    slug: 'barney-coe',
    name: 'Barney Coe',
    aliases: ['Barnaby', 'Barnaby "Barney" Coe'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Gruff, keen-eyed one-armed tapster (Barnaby "Barney" Coe) who owns and runs The Broken Axle, the roadside teamster tavern at the foot of the Iron Ridge killer grade. Clamping a curved brass elbow-hook over his plank counter to steady vinegar jugs and wipe tin chicory mugs, he treats despised drifters like human beings—giving seven-foot Grok fair wood-splitting trades for hot turnip-mash and warning young skinners away from predatory toll-gate surgeons. When every armed patron on his porch cowers from Rehan\'s name, Barney wordlessly unhooks clean linen bandages and fresh well-water to toss at Grimslam\'s boots.',
    authorCommentary:
      'Twenty-five years in commercial restaurants taught me that the crustiest barkeep in the room is usually the first person to feed a hungry kid out the back door. Barney proves you don\'t need two hands or a warhammer to stand in the Living Chain—you give what\'s in reach when a neighbor bleeds.',
  },
  {
    id: 'wiki-16',
    slug: 'rusk',
    name: 'Rusk',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Wire-thin, sadistic twin-dagger killer serving among Rehan\'s four elite lieutenants in the Crown Cut staging pit. Fast on his feet and grinning like a starved fox, he leads the initial leap over the Wainwright wagon wheel in the fog—where nineteen-year-old Milicent sinks her teeth to the bone into his dirty thumb before he tears open the empty false boot under the driver\'s seat. Fighting with mocking high-low feints ("Watch the wrong hand!"), he delights in eliminating witnesses and preying on opponents he thinks pain has made small.',
    authorCommentary:
      'In designing the quarry pit showdown alongside tabletop combat pacing, Rusk acts as the dark mirror to Isadora—two fast, twin-blade street fighters trained in dirty alleys. The crucial difference is arrogance: Rusk fights to humiliate people he views as prey, whereas Mudskip taught Izzy to turn a bully\'s overcommitted weight straight against him.',
  },
  {
    id: 'wiki-17',
    slug: 'bailiff-hurn',
    name: 'Bailiff Hurn',
    aliases: ['Bailiff Malakar Hurn'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Corrupt High Council road-registrar (Bailiff Malakar Hurn) stationed atop a dry cedar counting-platform at High Divide Turnout in a tightly buttoned yellow Council surcoat flanked by hired pike-guards. Too fastidious to step down into the gray mud beside the forty steaming mule-teams he taxes, Hurn rests a crooked thumb on his brass scale-chain to fabricate overweight fines, passes lead-cored silver bribes on behalf of Councilman Orin Stonehand, and carries a seven-year history of nailing forged default papers to Starview family barns behind outlaw muscle.',
    authorCommentary:
      'Opening the entire ten-book saga with Hurn tapping a rigged brass scale in the rain establishes the real stakes of Tormor on page one. Before anyone swings a sword or casts a blessing, readers meet the smug, dry-booted official who uses rigged weights and legal surcharges to bleed working families dry one wagonload at a time.',
  },
  {
    id: 'wiki-18',
    slug: 'kazgar',
    name: 'Kazgar',
    aliases: ['Kazgar the Unbroken', 'The Chain-Breaker', "The Beggar's God"],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Kazgar the Unbroken—called the Chain-Breaker by drift-hands and mocked as "the Beggar\'s God" in Veladhur\'s upper terraces—is the working-class deity of miners, teamsters, smiths, and unbonded laborers. Having no marble cathedrals or gold offering-bowls, Kazgar is honored wherever five rough iron chain-links are driven into dark basalt above a tallow soot-cup, darkened by the calloused thumbs of workers heading under bad rock. His First Law teaches that nothing comes from nothing, no living being is rubble for another, and survival in the dark depends on many backs sharing one heavy beam.',
    authorCommentary:
      'With a background studying theology before decades of blue-collar management and classroom teaching, I wanted a fantasy faith that smelled like wet wool, woodsmoke, and shared bread rather than stained glass. Kazgar doesn\'t drop magic rescues from the sky; his grace only moves when one person reaches into the mud to steady another.',
  },
  {
    id: 'wiki-19',
    slug: 'dharrox-emberjaw',
    name: 'Dharrox Emberjaw',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Towering, copper-scaled Dragonborn heavy breaker standing beside Rehan\'s welded iron chair in the Crown Cut pit, his dull scales scarred by deep-foundry slag and thin curls of gray sulfur-smoke leaking between his fangs with every slow breath. Wielding a terrifying five-foot, forty-pound sharpened iron rail-cleaver in one clawed hand, Dharrox never laughs when highway raiders brag about burning out farmsteads. Instead, he swings on command because Rehan holds the predatory coal-quota mortgage-lien over his enslaved clan-brothers and twenty freezing Dragonborn hatchlings up north at the titan-forge of Thunder\'s Anvil.',
    authorCommentary:
      'Dharrox gives readers an early window into the wider continental scale of debt-slavery across Tormor. Even the scariest heavy hitter in the enemy\'s yard isn\'t fighting out of bloodlust—"Orders are weight," he says, showing how syndicate paper chains the strongest warriors through the children they are trying to keep warm.',
  },
  {
    id: 'wiki-20',
    slug: 'councilman-orin-stonehand',
    name: 'Councilman Orin Stonehand',
    aliases: ['Orin'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Sixty-eight-year-old Senior Magistrate on Veladhur\'s High Council—preserved in the prime of dwarven middle age by upper-terrace air and zero days of manual labor, with a beard trimmed to the sixteenth of an inch, immaculate purple velvet cuffs, and a dark wax-stain permanently worn into his right thumb from stamping fifty decrees a day. Secretly bleeding red ink on eighty thousand silver in maturing northern syndicate loans while buying rare elven medicine for his sick young daughter upstairs, he hires outlaw boss Rehan for eight hundred silver and supplies purple-sealed Council stone-acid to breach ancient seals beneath the Iron Ridge.',
    authorCommentary:
      'The most dangerous villains never see themselves as monsters in the mirror. Orin kisses his sick little girl\'s forehead on the third floor, then walks downstairs and signs a "no living witnesses" kidnapping warrant as coldly as balancing a grain column—showing how institutional power detaches men from human blood.',
  },
  {
    id: 'wiki-21',
    slug: 'torag',
    name: 'Torag',
    aliases: ['Stonefather'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Torag the Stonefather, supreme state deity of Veladhur\'s royal court, high magistracy, and banking syndicates. Worshipped beneath soaring marble vaults, seven-linked golden chains, and square-cut granite arches over silver offering-bowls, Torag\'s official temple doctrine preaches that civilization is a mason\'s arch: kings, lords, and creditors sit high above the mud as polished keystones, while common miners and haulers are born as rough foundation rubble meant to bear crushing pressure in obedient silence lest the sky fall.',
    authorCommentary:
      'Every unjust economic system invents a sermon explaining why the people at the top deserve silk and the people at the bottom deserve gravel. Contrasting Torag\'s cold Keystone pyramid against Kazgar\'s horizontal Living Chain turns architectural physics into the philosophical spine of the whole ten-book saga—even down to rival wall-shrines facing off in an old quarry office.',
  },
  {
    id: 'wiki-22',
    slug: 'champion-stone',
    name: 'Champion Stone',
    aliases: [],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'A flat, river-smoothed disk of gray creek slate from the lily-rimmed gristmill pond in the Starview Basin, crookedly drilled through one corner and strung on a plain leather thong around eleven-year-old Elisander Wainwright\'s neck. Earned on an early October afternoon when gap-toothed Eli skipped the stone six times all the way to the willow roots—beating his older sister Milicent\'s four skips, despite her lifelong teasing that his big toe crossed the mud-line by two inches—it clicks softly against borrowed mail as they descend into the dark.',
    authorCommentary:
      'In big epic fantasies full of ancient enchanted swords and glowing royal crowns, I wanted the most unforgettable talisman in Book One to be a totally ordinary, crookedly drilled skipping-stone between a brother and sister. It carries zero magical stats, yet every time Eli touches that slate rock for courage, readers feel the entire emotional heartbeat of the Wainwright family.',
  },
  {
    id: 'wiki-23',
    slug: 'canon-pell',
    name: 'Canon Pell',
    aliases: ['Canon Harod Pell'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Canon Harod Pell, pale-eyed, dry-voiced senior cleric and temple archivist of Veladhur whose papery whisper sounds like wasp-wings rustling in an attic. Openly wearing the seven gold links of Torag\'s High-Seat arch over his white collar, Pell secretly wears beneath his robes the thin black iron cord of a clandestine six-generation lodge meeting in subterranean cellars beneath the capital. Using brass listening-cones, dividers, and shallow mercury dishes, he tracks deep geological counterweight shifts under Crown Cut and pressures Councilman Stonehand to seat ancient tapping-hooks into the mountain\'s balance-gates before equinox.',
    authorCommentary:
      'Pell bridges grounded political corruption and deep First-Age mystery. While Bailiff Hurn cheats wagons for silver coins and Stonehand panics over bank loans, Pell operates on cold generational patience—treating the living mountain beneath thousands of working families as an engine waiting to be harnessed.',
  },
  {
    id: 'wiki-24',
    slug: 'vorn',
    name: 'Vorn',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Scar-jawed human outlaw swordsman stationed on daytime guard duty alongside Hannibal and Kessa Varn inside Rehan\'s smoky upper log watch-cabin at Crown Cut. Passing a wet morning arguing over a dented jug of watered cider by the barred front door while Milicent Wainwright sits bound to the center spruce roof-post, Vorn lunges across the overturned table with a two-handed arming sword aimed straight at Grok\'s throat when the rescue party rams the cabin hinges—only to meet the iron tip of Brom Ironhand\'s blackthorn cane.',
    authorCommentary:
      'Vorn\'s brief clash in the cabin illustrates one of my core combat rules for this series: violence is fast, messy, and governed by weight distribution rather than choreographed sword-dancing. When Vorn leans too far past his heels to finish an off-balance Grok, an observant seventy-four-year-old mason doesn\'t need youth or two eyes—just one crisp strike to the load-bearing knee.',
  },
  {
    id: 'wiki-25',
    slug: 'mountain-iron-ridge',
    name: 'Mountain',
    aliases: ['Iron Ridge'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'The towering Iron Ridge massif north of Veladhur—a rain-lashed spine of sheer black slate cliffs, misty pine ravines, abandoned dwarven open-cut quarries, and honeycombed subterranean drifts. Far from dead rock, the mountain shudders every two seconds with a faint, rhythmic thump-thump rising forty fathoms up through bedrock into iron cane-tips and kneeling shins, while buried First-Age counterweights shift beneath forgotten shafts whenever High Council stone-acid eats at ancient seals.',
    authorCommentary:
      'Working folk on the Iron Ridge talk about the mountain the way sailors talk about the sea—as a living, unforgiving presence with its own memory. As Brom says, a company clerk can shave three silvers buying wet timber props on paper, yet the mountain never reads forged ledgers; it always settles bad engineering in bone.',
  },
  {
    id: 'wiki-26',
    slug: 'pipwick',
    name: 'Pipwick',
    aliases: ['Pip-bit'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Very small Dry Hummock halfling scale-clerk trapped in servitude down in Rehan\'s soot-blackened Crown Cut staging pit, squinting through round wire-rimmed spectacles with a cracked right lens. Four winters before Book One, after Rehan bought his debt-paper to keep the quarry books, Pipwick lasted just three nights before catching the boss shaving two ounces of meal off every miner\'s daily ration-weight and refusing to write the false number—earning a boot-heel on his glasses, two broken ribs, and the cruel camp nickname "Pip-bit."',
    authorCommentary:
      'Pipwick proves that courage doesn\'t require seven-foot shoulders or a warhammer. Even terrified beneath mule-tack when steel and black powder fill the cavern, he quietly kicks a clean turnip-end past burning quicklime to feed starving creatures behind a drain-grate and refuses to shout a warning for murderers—protecting honest measure in the smallest ways left to him.',
  },
  {
    id: 'wiki-27',
    slug: 'dragonborn',
    name: 'Dragonborn',
    aliases: ['Northern Foundry Clans'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Tall, metallic-scaled foundry-folk native to the volcanic northern industrial ridges of Tormor around the titan-forges of Thunder\'s Anvil. Built like walking furnaces with dull copper, bronze, or iron-colored scales and lungs adapted to sulfurous deep-quench flues, entire Dragonborn clans have been targeted over recent decades by northern banking syndicates and High Council extraction quotas—trapping families under insurmountable coal-liens where warriors are leased out south to clear winter heat and rations for their hatchlings.',
    authorCommentary:
      'Rather than linking this people to generic outside gaming lore, I wanted Tormor\'s scaled clans grounded completely in working-class industrial history. In our world\'s nineteenth-century coal and iron towns, workers with the rarest physical stamina for lethal furnace heat were often bound hardest by company script—and that exact economic trap shapes northern foundry lore across this saga.',
  },
  {
    id: 'wiki-28',
    slug: 'niles',
    name: 'Niles',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Young independent mule-skinner nursing a purple-black, split left thumb at the plank bar of The Broken Axle after a wet iron tail-board chain slipped on the upper canyon road. Knowing that an injured hand unable to hold a brake-rope by noon triggers a gate-clerk fine—and that asking the High Council surgeon at the toll-gate for stitches means signing over his lead mule for the thread—he braces for cheap vinegar until Grimslam grounds nine-tenths of the crush into Barney\'s bedrock-bolted stove-leg without charging a single copper.',
    authorCommentary:
      'Niles appears for only a few pages in Chapter Four, yet he does vital heavy lifting for the worldbuilding. Watching Grimslam mend a stranger\'s pinched thumb—and quietly flex his own stiffened knuckle behind his belt where the boy won\'t feel guilty—shows readers every rule of Kazgar\'s conduit magic and road solidarity before the main plot even hits the door.',
  },
  {
    id: 'wiki-29',
    slug: 'tommy',
    name: 'Tommy',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Gap-toothed twelve-year-old street boy from Isadora\'s past in the freezing tallow-vat alleys of Mudskip five winters before Book One. Wearing an oversized, faded brick-red coachman\'s wool vest with a secret triangular pocket stitched inside the bottom hem, Tommy taught sixteen-year-old Izzy how to bend leaf-spring wire lockpicks behind a cooper\'s rain-barrel and always offered her the bigger half of a sticky lump of brown boiled sugar—before dying alone in a frozen swamp ditch on a morning she ran and couldn\'t pull him clear.',
    authorCommentary:
      'Backstory hits ten times harder when it attaches to a concrete sensory trigger instead of a long speech. Because Tommy wore that faded brick-red vest, the instant Isadora spots two inches of Milicent\'s torn crimson wool scarf snagged on a mountain blackberry thorn—and sees eleven-year-old gap-toothed Eli shivering beside her—the hardened street thief loses every excuse to walk away.',
  },
  {
    id: 'wiki-30',
    slug: 'mudskip',
    name: 'Mudskip',
    aliases: ['Low Gut Swamp-Slums'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'The freezing, reed-choked peat-bog slums and rotting wharf-tenements pooling at the lowest drainage edge of Veladhur\'s Low Gut, where city runoff meets the Fading Swamp. Home to quarry widows, unbonded dockhands, and street orphans hauling peat-coal across narrow plank-roads, Mudskip is patrolled before dawn by debt-catchers\' wagons and extorted by reed-road toll-shacks, turning every dry attic, spare leather bootlace, and clean travel-pass into the difference between survival and a frozen ditch.',
    authorCommentary:
      'Every habit Isadora brings onto the Iron Ridge—wrapping her boots in wool, hoarding spare laces because Tommy once limped three streets on a split sole, and dreaming of an Ashgate stamp to wipe her name off watch-house slates—comes straight out of Mudskip\'s mud. A character\'s hometown should leave permanent fingerprints on how they look at a room.',
  },
  {
    id: 'wiki-31',
    slug: 'squint-finch',
    name: 'Squint Finch',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Rat-faced highway scout for Rehan\'s Crown Cut syndicate whom Isadora shadows up from Coalglass and leaves neatly hog-tied with harness-leather and a wad of oily wool between his teeth in the dim hayloft of The Broken Axle livery barn. Aside from three clipped coppers, sour tallow-sausage, and a tin signal-whistle she tosses into the manure pile below, Squint carries a plum-sized disk of dull black First-Age iron—embossed with five chain-links whose center link bends backward into a sharp hook—stitched secretly inside his left boot-tongue.',
    authorCommentary:
      'Squint kicks off the deeper ten-book mystery in the middle of a gritty tavern setup. You know an artifact is bad news when a hardened highway cutthroat is more terrified of the iron charm hidden in his own boot than of the two dark-steel daggers held under his nose—planting the first clue that Crown Cut isn\'t an ordinary bandit camp.',
  },
  {
    id: 'wiki-32',
    slug: 'veyra-ashleaf',
    name: 'Veyra Ashleaf',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Cold-eyed elven assassin standing in the shadow of the main timber roof-prop among Rehan\'s four elite lieutenants down in the Crown Cut staging pit. Wearing supple silk-and-leather armor and wielding twin curved blades oiled matte-black so they never catch torchlight, Veyra fights without wasted motion, battle-cries, or emotion—even murmuring a clinical three-inch windage correction while ripping her own pinned cuff and skin free of an iron war-arrow barb mid-lunge to strike at an exposed flank.',
    authorCommentary:
      'Traditional high fantasy usually puts elves in sunlit silver forests dispensing ancient wisdom, so dropping a ruthless, mercenary elven blade-for-hire into a coal-stained dwarven quarry pit immediately signals that nobody in Tormor sits outside the cash nexus. Veyra\'s eerie calm under fire makes every second of the pit ambush razor-thin.',
  },
  {
    id: 'wiki-33',
    slug: 'recurve-bow',
    name: 'Recurve Bow',
    aliases: ['Starview Composite Recurve'],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Short-limbed, forward-curving composite bows built in the Starview highlands from seasoned Red Spruce, horn belly-plates, and sinew backing, alongside stout hunting recurves kept in ridge watch-cabins. Designed to pack heavy draw-weight into a compact frame that won\'t snag on mule-harness, low mine timbers, or wagon brake-posts, these bows drive heavy ash shafts tipped with blackened iron war-barbs clean through leather and oak—provided the archer keeps spare waxed linen strings dry inside a hidden boot-compartment.',
    authorCommentary:
      'In our story, archery isn\'t effortless movie-magic; damp mountain fog ruins strings, cold fingers shake, and hitting a target twenty paces through coal-smoke takes a timber-hauler\'s slow, disciplined breath.',
  },
  {
    id: 'wiki-34',
    slug: 'king-thrain-aldren-goldvain',
    name: 'King Thrain Aldren Goldvain',
    aliases: ['The Living Keystone'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Aging dwarven sovereign of the High Seat of Veladhur—known in royal orthodoxy as "The Living Keystone"—and estranged father of Grimslam Goldvain. Crowned Aldren in ancient High-Seat tradition, he wears slate ledger-rings across his knuckles and nineteen square plates of beaten leaf-gold braided into his iron-gray beard, one for every defaulted mine-shaft seized by royal lien. Four winters before Book One, enraged that his fourth son knelt in kitchen grease to heal a scalded servant girl, Thrain personally heated a five-link slave iron in the palace smithy and branded Grimslam\'s face before casting him out.',
    authorCommentary:
      'Although King Thrain never steps physically onto the Iron Ridge in Book One, his shadow sits in every link of stripped star-iron mail on Grimslam\'s shoulders. Writing a father whose cruelty comes from calm, unshakeable religious certainty—viewing working-class compassion as architectural treason—gives Grimslam\'s exile real tragic weight.',
  },
  {
    id: 'wiki-35',
    slug: 'hask',
    name: 'Hask',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Thick-necked, burly orc gate-sentry in rawhide armor holding the left side of the lashed pine-log barrier known as the Lazy Door at the outer throat of Crown Cut quarry. Propping a notched, curved iron sword in the gray mud beside his log lean-to while cold mist clings to the gorge, Hask works eight-copper guard shifts alongside human spearman Warrick to keep uninvited eyes away from Rehan\'s upper watch-cabin and the sunken sorting-sheds below.',
    authorCommentary:
      'Even minor perimeter sentries deserve concrete physical habits rather than acting like faceless video-game targets waiting to get knocked out. Giving Hask creaking rawhide, cold feet in quarry slurry, and a predictable blind angle when his partner paces twenty steps away lets the rescue crew solve the outer gate like careful working tacticians rather than invincible superheroes.',
  },
  {
    id: 'wiki-36',
    slug: 'warrick',
    name: 'Warrick',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Ragged, shivering human spearman pacing a strict twenty-step beat beside an overturned ore-cart outside Crown Cut\'s Lazy Door gate, turning left like an ox on a mill-wheel while a tin signal-whistle hangs inside his greased buff coat. One sharp blast on that whistle would bring three dozen syndicate killers boiling up out of the pit; yet as captured outlaw Hannibal later lets slip, Warrick isn\'t a career throat-cutter—he has a young son down in Veladhur\'s Weaver\'s Alley and took Rehan\'s guard-silver strictly to pay off crushing court-liens.',
    authorCommentary:
      'Dropping that single detail about Warrick\'s little boy after the gate takedown is deliberate storytelling restraint. Notice too that Isadora disables his calf and cuts his whistle-cord rather than slitting his throat in the mud—quietly distinguishing coerced debtors on the perimeter from irredeemable child-killers like Hannibal inside.',
  },
  {
    id: 'wiki-37',
    slug: 'buff-coat',
    name: 'Buff Coat',
    aliases: ['Tallow-Greased Leather Coat'],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Heavy, collar-high working coats cut from thick ox-hide or steer-leather and rubbed dark with tallow grease against mountain rain, worn across the Iron Ridge by road-scouts, independent teamsters, and syndicate gate-guards alike. Stiff enough to turn blackberry thorns, flying shale splinters, and glancing dagger-cuts without the rust, noise, or freezing chill of full steel plate in wet fog, a seasoned buff coat hides inner seam-pockets for signal-whistles, clipped coppers, and dry tinder.',
    authorCommentary:
      'Historical seventeenth-century buff leather was blue-collar armor—stiff, smoky, grease-stained, and lived-in—and smelling wet wool, pig-tallow, and cold iron on every page makes a fantasy mountain feel like a real workplace.',
  },
  {
    id: 'wiki-38',
    slug: 'lira-stonehand',
    name: 'Lira Stonehand',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Councilman Orin Stonehand\'s frail, bedridden young daughter, tucked beneath feather quilts beside a steady coal-brazier on the third terrace of Veladhur\'s upper district while chronic lung-rot rasps like dry leaves in her chest. Kept alive only by costly vials of pale blue elven Starview draughts administered every fourth dawn by Doctor Vane, Lira possesses an uncanny stillness—catching the deep, distant thump of Crown Cut\'s shifting bedrock counterweights through three floors of dressed granite like someone knocking on a cellar door.',
    authorCommentary:
      'Lira\'s brief scene transforms Orin Stonehand from a flat greedy politician into a terrifying human contradiction. Watching him gently tuck a quilt under his coughing child\'s chin minutes after ordering no living witnesses left on the Iron Ridge forces readers to confront how easily private love can rationalize public atrocity.',
  },
  {
    id: 'wiki-39',
    slug: 'garrett',
    name: 'Garrett',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Violent, heavy-handed boarder from Isadora\'s childhood in Veladhur\'s Tallow Tenements after gray stone-cough killed her quarryman father and company clerks seized their cottage for burial lime and a broken pickaxe. The memory of Garrett\'s heavy iron-toed boots climbing the tenement stairs while her defeated mother drank blue gin at the kitchen table drove fourteen-year-old Izzy out the bedroom window into Mudskip—leaving her permanently wired to count exits and flinch whenever an older man\'s hands reach toward her in a closed room.',
    authorCommentary:
      'You never need a graphic flashback chapter to make a reader understand survival trauma; two sentences about iron-toed boots on tenement stairs say everything. It also sets up one of Grimslam\'s quietest moments of grace when he sees Izzy stiffen, immediately lowers both hands palms-up where she can see every finger, and asks permission before healing her ribs.',
  },
  {
    id: 'wiki-40',
    slug: 'old-durn',
    name: 'Old Durn',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Weather-beaten veteran prisoner from Bunk Three of the High Council\'s Third Unbonded Sump-Camp who befriended a scarred young half-orc numbered "Prisoner One-Fourteen" years before Book One. Before gray granite-paste filled Durn\'s lungs in the wet drifts, the old miner taught Grok how to scratch true tallies of timber-loads, rations, and silver onto hidden scraps of bone and slate—"A boss\'s wet sponge can wipe a chalkboard clean in two seconds, lad; put the real number where the sponge can\'t reach."',
    authorCommentary:
      'Old Durn never appears alive onstage, yet his voice guides Grok\'s hands throughout the entire story. In working-class history, veteran hands passing down practical literacy and shop-floor math to younger workers was how solidarity survived brutal camps—making Grok\'s folded grease-paper wage slip a sacred heirloom of Durn\'s teaching.',
  },
  {
    id: 'wiki-41',
    slug: 'stone-sill',
    name: 'Stone Sill',
    aliases: ['Bedrock Grounding Anchor'],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Heavy, square-cut basalt threshold blocks and hearth-ledges mortared directly into raw mountain bedrock inside old dwarven mine buildings such as Crown Cut\'s forty-year-old foreman\'s office. Unlike wooden floorboards or loose rubble, a true load-bearing stone sill forms an unbroken physical circuit down into the deep fault-lines of the Iron Ridge—giving a trained Kazgarite Conduit-healer like Grimslam Goldvain a direct grounding anchor when slamming his mason\'s hammer down to vent overwhelming subterranean shockwaves.',
    authorCommentary:
      'Architecture in Tormor is never background wallpaper. In both real masonry and Kazgarite conduit physics, load has to travel cleanly down into solid footing—turning an ordinary doorway sill into a literal lightning-rod over the abyss.',
  },
  {
    id: 'wiki-42',
    slug: 'the-hill',
    name: 'Hill',
    aliases: ['The Hill', 'Up the Hill'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Blunt Iron Ridge working vernacular carrying a double edge depending on which way a teamster\'s thumb points. Out on the muddy northern turnpike around The Broken Axle, "up the hill" means the treacherous switchback haul-grade climbing through fog and collapsed shafts into Rehan\'s Crown Cut stronghold; down in Veladhur\'s tenements, "the Hill" means the dry, marble-paved upper terraces where High Council magistrates and banking factors sign debt-liens far above the coal-smoke.',
    authorCommentary:
      'Working crews in kitchens, mines, and freight yards always compress big, dangerous places into stripped-down one-syllable shorthand. Whether it\'s an eighty-foot shale drop on the Iron Ridge or a rich man\'s mansion in the capital, uphill always means gravity is working against the person pulling the load—and climbing up anyway is how our crew pushes back.',
  },
  {
    id: 'wiki-43',
    slug: 'city-watch',
    name: 'City Watch',
    aliases: ['Veladhur Municipal Guard'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Veladhur\'s municipal guard force, recognizable by watch-house slates, iron-shod clubs, and brass-stamped gate passes across the capital\'s lower wards. Relentlessly efficient whenever landlords, tax-clerks, or syndicate factors need tenement doors kicked in, debtors netted on Mudskip boardwalks, or runaway teenagers hunted down at harbor gates, the City Watch conspicuously refuses to march an hour up the muddy Iron Ridge switchbacks to confront Rehan\'s forty armed cutthroats at Crown Cut quarry.',
    authorCommentary:
      'That stark double standard at the tavern porch—"The City Watch won\'t climb that grade, and the High Council doesn\'t look"—sets the whole Vigilante-by-Necessity engine of Book One in motion. When official law exists solely to protect property and debt-paper rather than working families\' children, ordinary neighbors have to become the line themselves.',
  },
  {
    id: 'wiki-44',
    slug: 'mudge',
    name: 'Mudge',
    aliases: ['Factor Mudge'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Corrupt High Council supply factor (Factor Mudge) from the Third Unbonded Sump-Camp, preserved in ridge infamy through Grok\'s camp memories. Tasked with issuing daily flour rations to starving unbonded drift-miners hauling waterlogged spruce in freezing slush, Mudge secretly cut the camp\'s wheat flour with ground white limestone dust to pocket the silver margin—until Duergar Master Baker Thora Slate caught the chalky grit in her dough-trough and shattered her heavy oak rolling-pin across Mudge\'s kneecap.',
    authorCommentary:
      'Mudge is a one-sentence flashback villain inspired directly by real nineteenth-century industrial food adulteration, where crooked contractors literally mixed plaster and chalk into workers\' bread. Planting Mudge\'s busted kneecap in Chapter Three establishes why honest weight and clean flour are life-and-death moral laws across this universe.',
  },
  {
    id: 'wiki-45',
    slug: 'deep-shafts',
    name: 'Deep Shafts',
    aliases: ['Lower Drifts'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Vertical air-flues, inclined hoist-cuts, and abyssal lower drifts sunk thirty to fifty fathoms beneath the open granite benches of the Iron Ridge. Below the commercial iron seams worked by charters like Ironhand & Sons lie older, unmapped First-Age basalt chambers, massive stone balance-gates, and flooded drainage cuts that High Council magistrates officially deny were ever dug—places where blackdamp gas, rotten mineral crusts, and subterranean tremors punish a single careless step.',
    authorCommentary:
      'Descending from rainy mountain pine-forest down an eighty-foot bat-choked ventilation chimney into the deep shafts shifts Book One from a frontier road-western into claustrophobic dungeon-crawl survival. Inspired by classic tabletop delving married to real hard-rock mining hazards, every fathom downward strips away civilization\'s lies until only raw stone remains.',
  },
  {
    id: 'wiki-46',
    slug: 'ansel',
    name: 'Ansel',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Young dwarven drift-miner who worked side-by-side with twenty-three-year-old Brom Ironhand down in Shaft Three thirty-five winters before Book One. When three wagon-loads of cheap, sap-wet green swamp-larch ceiling props buckled beneath a hidden water-pocket, Brom threw his shoulder into Ansel to shove the younger miner clear of the falling granite—taking the full ton of shale across his own left eye and knee, and keeping Ansel\'s bent iron pit-nail wired beneath the horn handle of his blackthorn cane ever since.',
    authorCommentary:
      'Readers first meet Brom on the tavern porch acting like a crusty, unsentimental cynic who claims he\'s done caring about fools. Showing his thumb unconsciously rubbing Ansel\'s bent pit-nail thirty seconds before Elisander\'s wagon crashes into the mud quietly tells the truth: Brom already gave an eye and a knee to save a kid once, and he\'ll walk straight back into the dark to do it again.',
  },
  {
    id: 'wiki-47',
    slug: 'rain',
    name: 'Rain',
    aliases: ['October Mountain Rain'],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Cold, driving October mountain rain sweeping off the Starview divide across the Iron Ridge switchbacks—opening Chapter One by turning High Divide Turnout into ankle-deep gray axle-grease. Far more than weather, autumn rain glazes sixty-foot shale drop-offs in slick slime, forces wagon drivers to ride oak brake-shoes until friction cooks wet wood into smoking charcoal, rots leather cabin shutter-straps, and threatens to ruin un-waxed bowstrings and open black mining-powder kegs.',
    authorCommentary:
      'Rain is literally word one of the novel. In pre-industrial mountain hauling, water changes the math of every rope, wheel-tire, and foothold—acting as an invisible fifth antagonist pushing our crew from start to finish.',
  },
  {
    id: 'wiki-48',
    slug: 'foremans-office',
    name: 'Foreman',
    aliases: ["Foreman's Office"],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'The thick-walled stone foreman\'s office anchored against the rear granite cliff of the lower Crown Cut staging pit—built forty winters earlier as Chief Master Mason Thorek Ironhand\'s command room and later claimed by outlaw boss Rehan for his triple-locked iron strongbox. Facing each other across its soot-stained pine floorboards sit two rival wall-shrines: a square-cut polished granite arch of Torag over a coin-bowl on the right, and five rough iron chain-links of Kazgar chiseled into raw basalt above a blackened tallow-cup on the left.',
    authorCommentary:
      'Every detail of this stone office was built as an architectural pressure-cooker for Book One\'s finale. Putting "the boss\'s thumb and the worker\'s back" on opposite walls of the exact room where Brom\'s father once signed fatal quotas lets forty winters of history collide in one unforgettable reckoning.',
  },
  {
    id: 'wiki-49',
    slug: 'doctor-vane',
    name: 'Doctor Vane',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Soft-spoken northern physician retained privately inside Councilman Orin Stonehand\'s upper-terrace residence in Veladhur. Carrying a velvet-lined silver instrument case stocked with slim vials of pale blue Starview elven glass medicine, Doctor Vane monitors the bottom lobes of young Lira Stonehand\'s feverish lungs—reporting calmly that only uninterrupted coal-heat and a fresh imported draught every fourth dawn until spring thaw will keep chronic lung-rot from taking her windpipe.',
    authorCommentary:
      'Doctor Vane isn\'t evil; he is polite, competent, and astronomically expensive, which makes the contrast with the Iron Ridge even sharper. Ten chapters earlier, young mule-skinner Niles couldn\'t even afford stitches for a split thumb without losing his mule, while upstairs in Veladhur, silver buys miracle elven alchemy—driving Stonehand\'s ruthless desperation down below.',
  },
  {
    id: 'wiki-50',
    slug: 'gareth-thorne',
    name: 'Gareth',
    aliases: ['Thorne', 'Gareth "Wheel" Thorne'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Broad-chested veteran Starview Basin teamster (Gareth "Wheel" Thorne) driving the heavy second timber-rig directly behind convoy master Danek Wainwright in the forty-wagon autumn line at High Divide Turnout. Seasoned in leather coat and iron-shod boots, Gareth leads the low, ominous rumble of solidarity down the mud-slick teamster ranks that makes Bailiff Hurn\'s two hired pike-guards shift nervously on their planks when Hurn tries to extort a crooked surcharge, later guiding the main timber train around the south loop with Danek.',
    authorCommentary:
      'Even in Chapter One, I wanted Danek\'s convoy to feel like a real, lived-in brotherhood of skilled working drivers rather than faceless extras. Planting steady hands like "Wheel" Thorne right behind Danek on page two builds subtle, organic continuity that pays off across the wider ten-book road ahead.',
  },
  {
    id: 'wiki-51',
    slug: 'starview-timber-hauler',
    name: 'Starview Timber-Hauler',
    aliases: ['Law of the Haul'],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Both the independent highland freight-drivers of the Starview Basin and the massive, iron-tired oak logging and ore wagons they pilot across the lethal switchbacks of the Iron Ridge. Built with heavy hickory brake-levers, replaceable oak friction-shoes, double-chained trace-trees for stubborn mule-teams, and hidden false-boot compartments beneath the high driver\'s box, Starview haulers live by the unwritten Law of the Haul: keep true weight, tend your animals first, and never leave a neighbor\'s broken axle in the ditch.',
    authorCommentary:
      'Freight-haulers are the bloodstream of pre-industrial worlds, yet fantasy rarely shows how hard it actually is to move four tons of wet timber down a slick mountain grade without killing your team. Grounding the Wainwrights in real rigging, brake-smoke, and road-craft makes their family toughness completely earned.',
  },
  {
    id: 'wiki-52',
    slug: 'lyle-yarrow',
    name: 'Lyle Yarrow',
    aliases: [],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Renowned master glass-blower of Veladhur whose distinctive guild maker\'s mark—a tiny bent willow-leaf—appears stamped into the cracked blue glass shoulder of a triple-thick chemical jug tucked inside a rotted crate on the old Shaft Three terrace, right alongside Councilman Orin Stonehand\'s purple wax seal. Though Yarrow never steps onto the mountain himself, finding his fine artisan glasswork holding corrosive Council stone-acid proves that Stonehand has quietly pressed high-city workshops into arming outlaw sappers.',
    authorCommentary:
      'Worldbuilding feels widest when minor tradespeople leave fingerprints on physical props. Stamping Lyle Yarrow\'s bent willow-leaf onto a broken acid bottle lets Grimslam and Brom deduce high-city complicity like working detectives—and plants a quiet seed about what happens to proud craftsmen when powerful syndicates squeeze them.',
  },
  {
    id: 'wiki-53',
    slug: 'cinder',
    name: 'Cinder',
    aliases: ['Peg & Cinder'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Sure-footed, iron-shod Starview draft-mule harnessed alongside trace-partner Peg on the Wainwright family\'s fortieth ore-cart during the fog-choked descent down the Iron Ridge killer grade. Knowing the mountain switchbacks almost blind, Cinder and Peg rear sparks off wet rock when Rehan\'s ambush chain snaps taut across the culvert, haul wounded eleven-year-old Elisander down the screaming grade until the axle breaks outside The Broken Axle, and finally calm from blind terror under seven-foot Grok\'s gentle, shovel-sized hand.',
    authorCommentary:
      'Anybody who works around real draft animals knows mules aren\'t mindless props—they smell ambush coal-smoke in the trees before humans do and carry a family\'s survival on their shoulders. Naming Peg and Cinder—and watching how villains jerk their bridles while Grok quiets their trembling—tells you everything about a character\'s soul.',
  },
  {
    id: 'wiki-54',
    slug: 'god-torag-vs-kazgar',
    name: 'God',
    aliases: ['God of the Arch vs. Beggar\'s God'],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Along the Iron Ridge and inside Veladhur\'s tenements, the word "god" never points to a peaceful consensus—it marks the sharpest moral fault-line in Tormor. Up on the marble terraces, priests preach a God of the Arch (Torag) who sits on golden cushions and sanctifies foreclosure ledgers; down in the mud, grease, and collapsing drifts, scarred healers and exhausted miners answer to "the Beggar\'s God" (Kazgar), who asks only whether a neighbor will step beneath a cracking beam when no clerk is watching.',
    authorCommentary:
      'My degree in theology taught me long ago that what a society claims God cares about—polished thrones versus bruised people in the ditch—always reveals how that society treats its poor. Framing that theological tug-of-war gives The Unbroken Mark its moral spine.',
  },
  {
    id: 'wiki-55',
    slug: 'weavers-alley',
    name: 'Weaver',
    aliases: ["Weaver's Alley"],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Short for Weaver\'s Alley, a narrow, damp tenement lane down in Veladhur\'s working-class lower districts where loom-hands, day-laborers, and indebted families scrape together rent copper by copper under the constant shadow of municipal court-liens. Bound in hearth-ash inside the upper watch-cabin, captured raider Hannibal shouts out Weaver\'s Alley in panic—revealing that gate-sentry Warrick has a young boy living there and only took Rehan\'s eight-copper outlaw watch-pay to keep court bailiffs from seizing everything.',
    authorCommentary:
      'Weaver\'s Alley spotlights how Veladhur\'s Invisible Debt Machine operates offscreen. An outlaw camp on a mountain doesn\'t staff itself out of thin air; predatory city courts down in lanes like Weaver\'s Alley manufacture desperate recruits every winter.',
  },
  {
    id: 'wiki-56',
    slug: 'master-baker-thora-slate',
    name: 'Master Baker Thora Slate',
    aliases: ['Mistress Slate'],
    category: 'Characters',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Fierce, uncompromising Duergar master baker remembered with deep respect by Grok from his hardest winter as Prisoner One-Fourteen in the High Council\'s Third Unbonded Sump-Camp. When corrupt camp Factor Mudge secretly diluted the starving miners\' flour rations with ground white limestone dust to skim silver off the supply ledger, Mistress Slate refused to bake stone into working men\'s bread—marching out of her bakehouse to shatter her heavy oak rolling-pin square across Mudge\'s kneecap in front of the crew.',
    authorCommentary:
      'Thora Slate only appears as a one-sentence memory in Book One, yet readers instantly remember a Duergar baker who breaks a rolling-pin over a crooked boss\'s knee! Planting fierce, principled tradespeople in early memories makes the world feel ten miles wider than the current page—and hints at the kind of allies honest weight attracts.',
  },
  {
    id: 'wiki-57',
    slug: 'the-broken-axle',
    name: 'The Broken Axle',
    aliases: [],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Roadside teamster tavern and livery stable standing in the misty canyon flat at the bottom of the Iron Ridge killer grade, owned and tended by one-armed tapster Barnaby "Barney" Coe. Smelling of boiled chicory root, wet wool, split mountain ironwood, and old pipe-ash around an unlit cast-iron stove bolted straight through hearth-slate into bedrock, its covered cedar porch serves as the last neutral resting-post between Veladhur\'s toll-clerks below and Rehan\'s outlaw quarry territory up the switchbacks.',
    authorCommentary:
      'Every great tabletop campaign starts in a tavern, so I wanted The Broken Axle to subvert the cozy fantasy inn trope right away. Nobody inside is singing heroic ballads over foamy Dragon-Ale; tired working drivers are drinking cheap chicory and hiding behind their collars in fear—forcing four bruised outcasts to step off that dry porch into the mud.',
  },
  {
    id: 'wiki-58',
    slug: 'crown-cut',
    name: 'Crown Cut',
    aliases: ['Crown Cut Quarry'],
    category: 'Locations & Factions',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Jagged, bowl-shaped open-pit granite and iron quarry torn out of the upper flank of the Iron Ridge—worked forty winters earlier by free-contract dwarven guilds under Ironhand & Sons until the catastrophic Shaft Three collapse, and now fortified by outlaw boss Rehan ("The Butcher of the Sump") and forty syndicate cutthroats. Guarded uphill by the Lazy Door log gate and upper watch-cabin, its stepped rock benches, rusted winch-drums, and eighty-foot air-shafts drop into a cavernous underground staging pit above ancient seals.',
    authorCommentary:
      'Turning an abandoned industrial quarry into the central dungeon of Book One let me blend real mining history with tense vertical heist mechanics. Every rusted cable-spool, rotten lime-mortar step, and forgotten ventilation flue becomes a tactical puzzle where trade knowledge beats brute numbers.',
  },
  {
    id: 'wiki-59',
    slug: 'heart-of-the-mountain',
    name: 'Heart of the Mountain',
    aliases: ['First-Age World Engine'],
    category: 'Terms & Craft',
    series: 'The Unbroken Mark',
    bookTag: 'Book 1: Unbroken, Uncrowned',
    spoilerFreeCanon:
      'Ancient, cathedral-sized cut crystal suspended forty fathoms beneath the Iron Ridge and Veladhur over a churning sea of orange-white magma by four colossal chains of dull gray First-Age star-iron. Every two seconds, its steady, resonant double-beat (thump-thump... thump-thump) vibrates up through living bedrock into the boots of teamsters, masons, and Conduit-healers—holding the geological crust of the basin in balance while secret high-city lodges and desperate councilmen scheme to breach its outer counterweight seals for power.',
    authorCommentary:
      'Throughout Book One, readers feel that mysterious two-second pulse through mud, blackthorn canes, and bedroom pillows long before anyone sees what lies beneath the mountain. Keeping its First-Age nature grounded in tactile stone, iron chains, and shared weight turns the planet\'s literal foundation into a promise worth defending.',
  },
  // =========================================================================
  // THE PORT EYLISIA TRILOGY — MARITIME TECHNO-THRILLER CANON
  // =========================================================================
  {
    id: 'wiki-pe-01',
    slug: 'port-eylisia-floating-city',
    name: 'Port Eylisia',
    aliases: ['The Floating Ring', 'The Five-Mile Floating City'],
    category: 'Locations & Factions',
    property: 'port-eylisia',
    series: 'The Port Eylisia Trilogy',
    bookTag: 'Books 1–3: Port Eylisia Trilogy',
    spoilerFreeCanon:
      'An audacious five-mile-scale, eight-wing floating luxury casino, medical, and wellness mega-resort moored in international waters 201 miles offshore. Ringed by exterior deep-water cruise piers and enclosing a calm central Caribbean sand lagoon beneath sweeping skywalks, Port Eylisia operates beyond any single nation\'s jurisdiction—turning frictionless ocean hospitality into an inescapable pressure vessel when crisis strikes.',
    authorCommentary:
      'Port Eylisia grew out of a simple engineering question: what happens if you build a floating metropolis outside national borders and something breaks in the dark? When 45,000 people have nowhere to walk, every bulkhead, backup generator, and maritime treaty becomes a matter of life and death.',
  },
  {
    id: 'wiki-pe-02',
    slug: 'cole-mercer',
    name: 'Cole Mercer',
    aliases: [],
    category: 'Characters',
    property: 'port-eylisia',
    series: 'The Port Eylisia Trilogy',
    bookTag: 'Book 1: First Class Treatment',
    spoilerFreeCanon:
      'Seasoned maritime security specialist aboard Port Eylisia when a silent operational lockdown seals 45,000 passengers and crew inside the floating ring. Trained to read deck manifests, ballast gauges, and human panic beneath polished VIP hospitality, Cole pushes past corporate talking points to uncover what lies under the resort\'s champagne promenade—and who is willing to sacrifice the platform to bury the evidence.',
    authorCommentary:
      'In a techno-thriller set on a luxury mega-resort, the hero shouldn\'t be a glossy secret agent—he should be the veteran security hand who knows where the service corridors, fire doors, and manual overrides actually live when the automated screens go black.',
  },
  {
    id: 'wiki-pe-03',
    slug: 'callum-reid',
    name: 'Callum Reid',
    aliases: [],
    category: 'Characters',
    property: 'port-eylisia',
    series: 'The Port Eylisia Trilogy',
    bookTag: 'Book 2: Complimentary Upgrade',
    spoilerFreeCanon:
      'Relentless maritime strategist and architect of the unprecedented multi-line cruise consortium formed in the aftermath of Book One to rebuild and reopen Port Eylisia. Forced to broker uneasy truces between fierce corporate rivals, Callum faces the ultimate operational test when seismic tremors fracture the dormant seamount below and corrosive biofilms begin eating through the platform\'s tension-leg anchors.',
    authorCommentary:
      'Book Two shifts from sealed-room mystery to large-scale crisis logistics. Callum shows how hard it is to keep rival executives, captains, and marine engineers rowing in the same direction when the seafloor itself starts moving.',
  },
  {
    id: 'wiki-pe-04',
    slug: 'the-eight-wings-and-central-lagoon',
    name: 'The Eight Wings & Central Lagoon',
    aliases: ['Grand Atrium', 'Exterior Cruise Piers'],
    category: 'Locations & Factions',
    property: 'port-eylisia',
    series: 'The Port Eylisia Trilogy',
    bookTag: 'Books 1–3: Port Eylisia Trilogy',
    spoilerFreeCanon:
      'Port Eylisia\'s octagonal architecture links eight specialized superstructure wings—housing luxury casinos, private medical suites, wellness sanctuaries, residential promenades, and engineering hubs—around a sheltered central sand lagoon. Beneath the geodesic glass dome of the Grand Atrium, curved Art Deco staircases connect public decks to the deep ballast corridors and exterior piers where mega-liners dock.',
    authorCommentary:
      'The contrast between sunlit palm promenades up top and humming steel ballast tunnels fifty feet below drives the visual DNA of the entire trilogy—and inspired the architectural plates in Voyages of Port Eylisia.',
  },
  {
    id: 'wiki-pe-05',
    slug: 'tension-leg-anchors-and-seamount',
    name: 'Tension-Leg Anchors & Dormant Seamount',
    aliases: ['Deep Mooring Tendons', 'Mineral Biofilms'],
    category: 'Terms & Craft',
    property: 'port-eylisia',
    series: 'The Port Eylisia Trilogy',
    bookTag: 'Book 2: Complimentary Upgrade',
    spoilerFreeCanon:
      'Colossal high-tensile steel tendons anchoring Port Eylisia\'s buoyant hull to a submerged volcanic seamount thousands of feet below the waterline. Designed to cancel ocean swell and keep the eight wings rock-steady, the tendons become a ticking structural hazard when a distant subsea quake cracks the seamount and vents mineral-rich thermal plumes that fuel rapid corrosive biofilm growth.',
    authorCommentary:
      'Every major escalation in Port Eylisia is grounded in real offshore ocean engineering. Tension-leg platforms are marvels of physics—until the geology underneath decides to wake up.',
  },
  {
    id: 'wiki-pe-06',
    slug: 'law-of-salvage-and-sovereign-class',
    name: 'Law of Salvage & Emerging Volcanic Land',
    aliases: ['Sovereign Class Charter', 'International NGO Salvage'],
    category: 'Terms & Craft',
    property: 'port-eylisia',
    series: 'The Port Eylisia Trilogy',
    bookTag: 'Book 3: Sovereign Class',
    spoilerFreeCanon:
      'Under international maritime law, an abandoned artificial structure drifting on the high seas cannot claim sovereign territory—yet an international humanitarian NGO claims Port Eylisia under the Law of Salvage, converting its casino wings into clinics, labs, and egalitarian housing. Everything changes when cooled volcanic rock breaches the ocean surface beside the ring, creating genuine natural land and igniting a global diplomatic standoff.',
    authorCommentary:
      'International maritime law draws a razor-sharp line between artificial platforms and natural islands. Turning a luxury floating resort into a contested humanitarian nation over a brand-new volcanic peak gives Book Three its geopolitical punch.',
  },
  // =========================================================================
  // THE GILDED LEDGER TRILOGY — GASLAMP INDUSTRIAL LITRPG CANON
  // =========================================================================
  {
    id: 'wiki-gl-01',
    slug: 'minu-grund',
    name: 'Minu-Grund',
    aliases: ['The Vertical Mesa-Metropolis'],
    category: 'Locations & Factions',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 1–3: The Gilded Ledger',
    spoilerFreeCanon:
      'A towering, vertically stratified gaslamp industrial city carved into sheer basalt cliffs and home to humans, Dragonborn, Dwarves, Gnomes, Halflings, and Tieflings. From the soot-choked Lower Ditch and brass steam aqueducts at the canyon floor up through the Mid-Ring trade terraces to the marble High Assembly on the mesa rim, every rung of elevation reflects who holds credit—and who carries debt.',
    authorCommentary:
      'Minu-Grund is built on honest physics and vertical class geography. Clean air and marble deeds sit on the mesa rim while steam runoff, foundry smoke, and compound penalties pour down into the Lower Ditch.',
  },
  {
    id: 'wiki-gl-02',
    slug: 'zevira-caelum',
    name: 'Zevira Caelum',
    aliases: ['Seamstress of the Lower Ditch', 'Grand Cadastral Sovereign'],
    category: 'Characters',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 1–3: The Gilded Ledger',
    spoilerFreeCanon:
      'Brilliant Lower Ditch seamstress and founder of Caelum Enterprises. Four winters after her surveyor father Julian vanished in the Sump Sabotage, House Vance serves Zevira with a fraudulent foreclosure warrant for 52,418.82 Gold Sovereign Marks. Binding herself to her father\'s iron-clasped volcanic-glass ledger, she awakens a Pre-Collapse cadastral auditing System and turns a glowing star-iron needle into both craft tool and legal crowbar.',
    authorCommentary:
      'Zevira never receives a free magic windfall. She treats an ancient auditing System the way a sharp tailor treats a bolt of star-iron silk—measuring every seam, auditing every rigged penalty, and refusing to be erased.',
  },
  {
    id: 'wiki-gl-03',
    slug: 'landon-iron-clad',
    name: 'Landon Iron-Clad',
    aliases: [],
    category: 'Characters',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 1–3: The Gilded Ledger',
    spoilerFreeCanon:
      'Scarred, steel-plated undercity protector and working-class crew captain in the Lower Ditch. Fiercely loyal to the multi-race laborers who keep Minu-Grund\'s aqueducts and furnaces running, Landon meets bailiff muscle with steady steel and plain-spoken solidarity—standing beside Zevira from the flooded viaducts of the Siphon War to the marble floor of the High Assembly.',
    authorCommentary:
      'Landon represents hands-on solidarity on the ground floor. He doesn\'t speak in velvet legal clauses—he stands in waist-deep storm runoff so the crew pumps stay running.',
  },
  {
    id: 'wiki-gl-04',
    slug: 'lord-nolan-vance',
    name: 'Lord Nolan Vance',
    aliases: ['Nolan Vance'],
    category: 'Characters',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 1–3: The Gilded Ledger',
    spoilerFreeCanon:
      'Sharp-minded scion of aristocratic House Vance, trained in High Assembly contract law, Pre-Collapse architectural blueprints, and velvet courtroom maneuver. Drawn into Zevira\'s orbit across a razor-edged rivalry and partnership, Nolan risks his house crest and standing to stand beside the furnaces when Minu-Grund\'s ruling creditors tighten the screws.',
    authorCommentary:
      'Nolan gives readers a window inside the High Assembly\'s ledgers. Watching an aristocrat learn what his family\'s signatures actually cost down in the soot makes his choices across all three books genuinely earned.',
  },
  {
    id: 'wiki-gl-05',
    slug: 'grunna-the-brass-and-rian-the-lark',
    name: 'Grunna the Brass & Rian the Lark',
    aliases: ['Caelum Enterprises Crew'],
    category: 'Characters',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 1–3: The Gilded Ledger',
    spoilerFreeCanon:
      'Key undercity allies in Zevira\'s multi-race coalition. Grunna the Brass is a powerhouse Dragonborn foundry smith who masters Minu-Grund\'s deep geothermal turbines and ancient bronze water siphons; Rian the Lark is a nimble aerial courier who threads the canyon updrafts between basalt terraces to deliver audited deeds and warning flares before bailiff cordons can close.',
    authorCommentary:
      'Caelum Enterprises only works because no one climbs Minu-Grund alone. Grunna\'s foundry heat and Rian\'s sky-routes turn a single seamstress\'s audit into a citywide movement.',
  },
  {
    id: 'wiki-gl-06',
    slug: 'cadastral-auditing-system',
    name: 'The Cadastral Auditing System',
    aliases: ['Volcanic-Glass Ledger', 'Level 7 Mortal Zenith'],
    category: 'Terms & Craft',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 1–3: The Gilded Ledger',
    spoilerFreeCanon:
      'An ancient Pre-Collapse thermodynamic and economic auditing System bound to an iron-clasped volcanic-glass ledger. Tracking every Silver Mark, Gold Sovereign Mark, and kilojoule of structural load to the hundredth, it enforces hard-physics progression across a strict Level 1 to Level 7 mortal ceiling—zero free mana handouts, zero overpowered shortcuts.',
    authorCommentary:
      'In hard-cost LitRPG, numbers should mean real weight and real energy. Every spark Zevira weaves through star-iron thread has to balance on the ledger column.',
  },
  {
    id: 'wiki-gl-07',
    slug: 'star-iron-thread-and-bone-needle',
    name: 'Star-Iron Thread & Bone Needle',
    aliases: ['Cadastral Threadcraft'],
    category: 'Terms & Craft',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 1–3: The Gilded Ledger',
    spoilerFreeCanon:
      'Zevira\'s signature trade tools: a luminous bone needle paired with conductive star-iron wire spun fine enough to reinforce silk gowns or bind bursting bronze pressure conduits. Guided by the auditing System, star-iron thread channels thermal and kinetic vectors—turning a humble tailor\'s craft into industrial-grade structural engineering.',
    authorCommentary:
      'Turning sewing tools into high-voltage engineering instruments anchors the series creed: "Lords wear the velvet. We hold the seams."',
  },
  {
    id: 'wiki-gl-08',
    slug: 'first-keystone-consortium-and-cinder-seam',
    name: 'First Keystone Consortium & The Cinder Seam',
    aliases: ['High Assembly Creditors', 'Bronze Siphon Viaduct'],
    category: 'Locations & Factions',
    property: 'gilded-ledger',
    series: 'The Gilded Ledger',
    bookTag: 'Books 2–3: The Siphon War & The Sovereign Ledger',
    spoilerFreeCanon:
      'The First Keystone Consortium is the cartel of High-Terrace banking houses and guild creditors that governs Minu-Grund\'s debt markets and locks the foundry gates when Caelum Enterprises claims audited title to the Cinder Seam—the richest geothermal mineral vein beneath the mesa, powered by ancient bronze water siphons and deep mountain conduits.',
    authorCommentary:
      'The Cinder Seam ties The Gilded Ledger directly into the wider thermodynamic worldbuilding of Unbroken Press—where deep stone pressure and honest accounting decide whether a city stands or shears apart.',
  },
  // =========================================================================
  // THE CLANKER SERIES (HEY CLANKER!) — WORKSHOP & STEM LITERACY WIKI
  // =========================================================================
  {
    id: 'wiki-cl-01',
    slug: 'clanker-the-tin-robot',
    name: 'Clanker',
    aliases: ['The Friendly Riveted Tin Robot'],
    category: 'Characters',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Books 1–4 & Official Coloring Companion',
    spoilerFreeCanon:
      'A friendly, riveted tin workshop robot with exposed brass chest gears, glowing yellow eyes, and a curious streak—armed with a magnifying glass and wrench at the sunlit workbench. Named with affectionate humor after the playful nickname teens toss at AI, Clanker represents artificial intelligence stripped of sci-fi hype: a helpful, odds-guessing math machine that still needs human eyes, honest questions, and steady hands.',
    authorCommentary:
      'Across all four books by CJ GREEN & GEMINI, putting a friendly tin robot right on the workbench takes the fear and mystery out of AI. A tool isn\'t a supervillain—it\'s a machine you pop the hood on and learn to guide.',
  },
  {
    id: 'wiki-cl-02',
    slug: 'mr-and-mrs-green',
    name: 'Mr. Green & Mrs. Green',
    aliases: ['CJ GREEN & Sandra Green'],
    category: 'Characters',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Books 1–4 & Official Coloring Companion',
    spoilerFreeCanon:
      'The real-life husband-and-wife educators, makers, and Unbroken Press founders anchoring the Clanker Workshop. Mr. Green brings 25 years of commercial kitchen and repair grit alongside hands-on science demonstrations; Mrs. Green brings clear mathematical precision, wooden drafting triangles, and calm pattern-spotting across every workshop build and family road-trip story.',
    authorCommentary:
      'Blending kitchen-line common sense with science and math clarity is the heartbeat of The Clanker Series. Real learning happens when adults stay curious right alongside kids.',
  },
  {
    id: 'wiki-cl-03',
    slug: 'maya-and-leo',
    name: 'Maya & Leo',
    aliases: ['The Workshop Makers'],
    category: 'Characters',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Hey Clanker! Official Coloring Companion',
    spoilerFreeCanon:
      'Two curious young makers who join Clanker, Mr. Green, and Mrs. Green at the sunlit STEM workbench. Maya wears her green hoodie and safety goggles pushed up on her forehead ready to test hypotheses; Leo sketches blueprints and tracks data in his open notebook in his red hoodie—modeling hands-on curiosity, observation, and teamwork across 60 workshop adventures.',
    authorCommentary:
      'Maya and Leo show young readers that science and AI literacy aren\'t spectator sports. Grab a notebook, put on your goggles, and test the claim yourself.',
  },
  {
    id: 'wiki-cl-04',
    slug: 'the-costumed-rubber-ducks',
    name: 'The Costumed Rubber Ducks',
    aliases: ['Pirate Duck, Wizard Duck & Astronaut Duck', 'Workshop Duck Squadron'],
    category: 'Characters',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Books 1–4 & Official Coloring Companion',
    spoilerFreeCanon:
      'A cheerful squadron of twenty costumed yellow rubber ducks—led on the workbench by Pirate Duck, Wizard Duck, and Astronaut Duck—who supervise experiments, parachute beside doubling staircases, and remind makers of classic "rubber-duck debugging": explaining a tricky problem out loud step-by-step until the logic clicks.',
    authorCommentary:
      'Software engineers have used rubber ducks for decades to spot bugs by talking problems through out loud. Adding costumed ducks to the workshop makes critical thinking playful for ages 4 to 99.',
  },
  {
    id: 'wiki-cl-05',
    slug: 'the-strawberry-test',
    name: 'The Strawberry Test',
    aliases: ['Token Blind-Spot Check'],
    category: 'Terms & Craft',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: "Book 1: Don't Blame the Clanker",
    spoilerFreeCanon:
      'A famous hands-on literacy check from Book One: asking an AI to count the letter "R" in the word "strawberry." Because large language models process text in statistical token chunks rather than reading letter-by-letter like a human eye, they can stumble on simple spelling counts—proving why every user must verify outputs instead of blindly trusting a confident screen.',
    authorCommentary:
      'You don\'t need a computer science degree to understand how AI works under the hood. One bowl of strawberries on the workbench teaches kids and adults more about token prediction than a hundred pages of jargon.',
  },
  {
    id: 'wiki-cl-06',
    slug: 'mistake-stickers',
    name: 'Matching Mistake Stickers',
    aliases: ['The Silica-Gel Warning Label'],
    category: 'Terms & Craft',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Books 1–4: The Clanker Series',
    spoilerFreeCanon:
      'Inspired by the permanent disclaimer at the bottom of AI chat windows ("Gemini is an AI and can make mistakes"), CJ GREEN tapes a matching honest label across his own forehead: "CJ GREEN is a human and can make mistakes." Putting both stickers face-up on the table establishes intellectual humility as the starting rule of every Socratic dialogue in the series.',
    authorCommentary:
      'Good science—and good citizenship—starts by admitting neither the human nor the machine is infallible. That\'s why we double-check the math, test the evidence, and welcome honest corrections.',
  },
  {
    id: 'wiki-cl-07',
    slug: 'the-four-pillar-playbook',
    name: 'The Four-Pillar Playbook & Honest Scoreboard',
    aliases: ['Kitchen-Table Napkin Method', 'Enough & The Acorn Riddle'],
    category: 'Terms & Craft',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Books 2–4: Hey Clanker!, Acorns & Scoreboard',
    spoilerFreeCanon:
      'Practical critical-thinking frameworks running across Books Two, Three, and Four: separating real material chemistry from viral hype (Book 2), asking how many winter acorns one squirrel truly needs before hoarding breaks the forest (Book 3), and keeping an honest scoreboard grounded in measurable reality, craft, and shared community trust (Book 4).',
    authorCommentary:
      'Every book in The Clanker Series ends with tools you can actually use at the kitchen table: check the materials, check the incentives, measure what matters, and never let an algorithm do your thinking for you.',
  },
  {
    id: 'wiki-cl-08',
    slug: 'kintsugi-resilience-and-real-tools',
    name: 'Kintsugi Resilience & Real Tools',
    aliases: ['The Three Workshop Creeds'],
    category: 'Terms & Craft',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Books 1–4 & Official Coloring Companion',
    spoilerFreeCanon:
      'The unifying philosophy of the Clanker Workshop and Unbroken Press LLC: inspired by the Japanese art of Kintsugi (repairing broken pottery with gold lacquer), "Unbroken" does not mean never cracked—it means repaired stronger, honest about its seams, and guided by real tools in honest hands.',
    authorCommentary:
      'Our Three Workshop Creeds sum up the whole series in three lines: Don\'t blame the tool—guide it with honest hands; Unbroken means repaired with gold; and real tools with edges beat the algorithm every time.',
  },
  // =========================================================================
  // UNBROKEN PRESS UNIVERSE — READING ORDER, STONE ZERO & STAR-IRON SPAN
  // =========================================================================
  {
    id: 'wiki-um-stone-zero',
    slug: 'stone-zero',
    name: 'Stone Zero & The Foundation Stones',
    aliases: ['First-Age Foundation Lore', 'The Deep Anchor'],
    category: 'Locations & Factions',
    property: 'unbroken-mark',
    series: 'The Unbroken Mark & Foundation Stones',
    bookTag: 'Foundation Stones · Series Arc',
    spoilerFreeCanon:
      'The oldest load-bearing survey markers and deep-earth anchor pillars laid down by First-Age builders across Veladhur and the Iron Ridge. Stone Zero represents the original plumb-line from which honest arches, drainage drifts, and mountain foundations were measured—long before merchant houses began shaving timber grades and fudging tally-boards.',
    authorCommentary:
      'Every world I build starts with civil engineering and honest weight. The Foundation Stones give readers a spoiler-free lens into how the ancient stonework beneath the Iron Ridge connects the prequel chronicles to the wider 10-book roadmap.',
  },
  {
    id: 'wiki-um-star-iron-span',
    slug: 'the-star-iron-span',
    name: 'The Star-Iron Span',
    aliases: ['High-Load Span', 'Cold-Iron Bridgecraft'],
    category: 'Terms & Craft',
    property: 'unbroken-mark',
    series: 'The Unbroken Mark & Foundation Stones',
    bookTag: 'The Unbroken Mark · Worldbuilding',
    spoilerFreeCanon:
      'A masterwork structural principle uniting forged star-iron tension ties with compression-locked mountain granite. Unlike ornamental palace metal, star-iron is tempered to carry shock, ground thermal stress, and bridge wide chasms without shearing when the mountain shifts.',
    authorCommentary:
      'Star-iron isn\'t invincible movie metal—it obeys real stress, heat transfer, and fatigue limits. Knowing what holds under load and what snaps is the difference between a living arch and a collapse.',
  },
  {
    id: 'wiki-um-reading-order',
    slug: 'unbroken-press-reading-order',
    name: 'Official Unbroken Press Reading Order',
    aliases: ['10-Book Roadmap', 'Where to Start'],
    category: 'Terms & Craft',
    property: 'unbroken-mark',
    series: 'The Unbroken Mark & Foundation Stones',
    bookTag: 'Spoiler-Free Reading Guide',
    spoilerFreeCanon:
      'New readers can step straight into The Unbroken Mark with Book 1: Unbroken, Uncrowned (followed by Book 2: Chainbreak, Book 3: The Honest Mark, and Book 4: Cold Iron Road), or sample the world free with standalone prequels The Spill at the High Seam and The Law of the Haul. The Port Eylisia Trilogy (maritime techno-thriller) and The Gilded Ledger Trilogy (gaslamp industrial LitRPG) are completely standalone entry points that can be read in any order.',
    authorCommentary:
      'No homework required! Pick the shelf that calls to you—working-class dark fantasy on the Iron Ridge, a five-mile floating mega-resort at sea, or gaslamp ledger-craft in Minu-Grund—and jump right in.',
  },
  // =========================================================================
  // HEY CLANKER! AI & TECH WIKI — ADDITIONAL CONCEPTS & COMPANIONS
  // =========================================================================
  {
    id: 'wiki-cl-09',
    slug: 'the-martingale-cliff',
    name: 'The Martingale Cliff',
    aliases: ['Doubling-Down Trap', 'Exponential Ruin'],
    category: 'Terms & Craft',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Hey Clanker! · Probability & Risk',
    spoilerFreeCanon:
      'A classic probability trap explored in The Clanker Series: doubling your wager after every loss looks foolproof on paper until a short losing streak hits the table limit or empties your wallet. Exponential doubling climbs faster than human intuition expects—whether at a casino table, in runaway algorithmic feedback loops, or in unchecked financial leverage.',
    authorCommentary:
      'One of my favorite whiteboard demonstrations! People underestimate powers of two until they watch a simple staircase turn into a vertical cliff in ten steps. Once you see the Martingale Cliff, you spot rigged incentives everywhere.',
  },
  {
    id: 'wiki-cl-10',
    slug: 'prompt-engineering-25-questions',
    name: 'Prompt Engineering & The 25 Questions',
    aliases: ['Hey Clanker Companion 02', '25 Questions That Make AI Actually Useful'],
    category: 'Terms & Craft',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Companion 02 · Practical AI Literacy',
    spoilerFreeCanon:
      'Practical prompt engineering stripped of buzzwords: instead of treating an AI like a magic oracle, treat it like a fast, literal apprentice. Companion 02 lays out 25 field-tested questions—asking for assumptions, edge cases, counterarguments, plain-English bill audits, and step-by-step verification—so humans stay firmly in the driver\'s seat.',
    authorCommentary:
      'Good prompting is really just good questioning—the same Socratic habit teachers use in a science lab. Give clear context, ask the machine to show its work, and verify every claim against reality.',
  },
  {
    id: 'wiki-cl-11',
    slug: 'clanker-companions-and-episodes',
    name: 'Hey Clanker! Companion Guides & Whiteboard Episodes',
    aliases: ['The Clanker Decoder', 'The Squirrel\'s Guide', 'Whiteboard Podcast'],
    category: 'Locations & Factions',
    property: 'clanker-series',
    series: 'The Clanker Series',
    bookTag: 'Companions 01–03 & Audio/Video Episodes',
    spoilerFreeCanon:
      'The companion ecosystem extending Books 1–4 of The Clanker Series into everyday kitchens, workshops, and classrooms: Companion 01 (The Clanker Decoder), Companion 02 (25 Questions That Make AI Actually Useful), Companion 03 (The Squirrel\'s Guide to Enough), the 60-page Official Science Coloring Companion, and bite-sized whiteboard podcast episodes unpacking AI literacy with zero hype.',
    authorCommentary:
      'Not everyone has time to read a 300-page tech manual after work. Short companion guides and whiteboard episodes let families, teachers, and small-business owners test one real concept in five minutes flat.',
  },
  // =========================================================================
  // UNBROKEN LEARNING — NONFICTION & CLASSROOM WIKI
  // =========================================================================
  {
    id: 'wiki-ul-01',
    slug: 'unbroken-learning-pedagogy',
    name: 'Unbroken Learning Pedagogy',
    aliases: ['Classroom-Tested Craft', 'UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN'],
    category: 'Terms & Craft',
    property: 'unbroken-learning',
    series: 'Unbroken Learning',
    bookTag: 'Core Educational Philosophy',
    spoilerFreeCanon:
      'Built by practicing educators CJ GREEN & SANDRA GREEN, Unbroken Learning designs 100% secular, standards-aligned print workbooks and classroom toolkits that strip away bloated busywork. Every resource prioritizes clean visual hierarchy, immediate student usability, and zero-prep structure for public classrooms, microschools, and ESA homeschool families across all 50 states and territories.',
    authorCommentary:
      'We build the exact tools we wish existed on a Tuesday morning when twenty-eight students walk through the door—clear directions, honest rigor, and zero wasted ink.',
  },
  {
    id: 'wiki-ul-02',
    slug: 'cer-science-inquiry',
    name: 'CER Science Inquiry (Claim–Evidence–Reasoning)',
    aliases: ['Phenomenon-Based Inquiry', '2-in-1 Science Flip-Books'],
    category: 'Terms & Craft',
    property: 'unbroken-learning',
    series: 'Unbroken Learning',
    bookTag: 'Grades 6–8 State Science Series (336 Books)',
    spoilerFreeCanon:
      'The three-part scientific argumentation backbone woven through every Unbroken Learning 2-in-1 Science Flip-Book: students make a testable Claim, anchor it with observable Evidence from real data or phenomena, and connect the two with scientific Reasoning. Pairing structured CER frames with graphic organizers turns intimidating state science standards into repeatable student habits.',
    authorCommentary:
      'Once a student learns how to back up a claim with real evidence and explain the science linking them, they aren\'t just memorizing vocabulary for a test—they are thinking like a scientist.',
  },
  {
    id: 'wiki-ul-03',
    slug: 'four-language-ell-scaffolding',
    name: '4-Language ELL Scaffolding',
    aliases: ['Multilingual Science Glossary', 'EN · ES · DE · FR Support'],
    category: 'Terms & Craft',
    property: 'unbroken-learning',
    series: 'Unbroken Learning',
    bookTag: 'Inclusive Classroom Design',
    spoilerFreeCanon:
      'Unbroken Learning pairs high-clarity visual diagrams, cognate anchors, and a built-in 4-language science glossary so multilingual learners and English Language Learners (ELLs) can access grade-level rigor without language barriers hiding their scientific understanding. Reproducible bilingual English/Spanish family forms also bridge home-to-school communication.',
    authorCommentary:
      'A student who understands energy transfer or cell systems in their home language already has the science—they just need a fair bridge to the English academic terms.',
  },
  {
    id: 'wiki-ul-04',
    slug: '180-day-math-fluency-philosophy',
    name: '180-Day Math Fluency Stress-Free Philosophy',
    aliases: ['Beat My Personal Best', 'Zero-Stress Daily Fluency'],
    category: 'Terms & Craft',
    property: 'unbroken-learning',
    series: 'Unbroken Learning',
    bookTag: '180 Days of Daily Math Fluency (Books 1–6)',
    spoilerFreeCanon:
      'Math anxiety grows when speed drills pit children against a ticking clock before concepts feel safe. The 180 Days of Daily Math Fluency series (spanning Pre-K/K Tracing through Fractions/Decimals/Percents and Large-Print Adult Brain-Fitness) uses 30 focused problems a day, worked visual strategy guides before each unit, optional "Beat My Personal Best" tracking, coloring progress grids, and 7 cut-and-color fridge certificates.',
    authorCommentary:
      'Five calm minutes a day beats a stressful Friday drill every single time. When students compete only against yesterday\'s personal best, confidence compounds all 180 days.',
  },
  {
    id: 'wiki-ul-05',
    slug: 'iep-504-caregiver-advocacy',
    name: 'IEP & 504 Caregiver Advocacy',
    aliases: ['The Complete IEP & 504 Support Workbook', 'Oxygen Mask Self-Care'],
    category: 'Locations & Factions',
    property: 'unbroken-learning',
    series: 'Unbroken Learning',
    bookTag: 'ISBN 979-8-94602-420-4 · 240 Pages',
    spoilerFreeCanon:
      'Practical, zero-fluff neurodivergent support for parents, caregivers, and educators navigating IEP and 504 plans. Combines a 5-Second Crisis-to-Solution Visual Flowchart, a 12-Behavior Pre-Referral Matrix, 16 expressive comic-style cue cards, a Visual Schedule Flip-Book, Executive Function planners, word-for-word IEP/504 meeting prep scripts, and Oxygen Mask caregiver reset protocols.',
    authorCommentary:
      'Parents shouldn\'t need a law degree just to advocate calmly for their child, and burned-out caregivers need realistic reset tools right beside the meeting checklists.',
  },
  {
    id: 'wiki-ul-06',
    slug: 'pbis-and-family-keepsake-learning',
    name: 'Turnkey K–8 PBIS & Family Keepsake Learning',
    aliases: ['Small-School PBIS Playbooks', 'Grandparent, Aunt & Uncle Keepsake Series'],
    category: 'Locations & Factions',
    property: 'unbroken-learning',
    series: 'Unbroken Learning',
    bookTag: 'PBIS Vols. I–III & 9 Keepsake Gift Editions',
    spoilerFreeCanon:
      'Positive school culture and family mentorship work best when expectations are concrete and warm. Our 3-volume Turnkey Small-School PBIS Playbooks give K–8 campuses ready-to-photocopy Tier 1 & Tier 2 matrices and bilingual family forms, while our 9-book Family Keepsake Gift Series (Grandma & Grandpa, Favorite Aunt, and Favorite Uncle editions) pairs Classic Cursive, Old-School Real-World Life Skills, and 50 States Heritage with intergenerational interview pages.',
    authorCommentary:
      'Learning sticks deepest when a child feels connected—to a fair, predictable classroom and to the grandparents, aunts, and uncles who cheer them on.',
  },
];
