import { UNBROKEN_GAMES } from './gamesData';
import { PREQUEL_VAULT_DATA, SERIES_READER_MAGNETS } from './prequelVaultData';

export type ViewId =
  | 'home'
  | 'fiction'
  | 'gilded-ledger'
  | 'port-eylisia'
  | 'nonfiction'
  | 'clanker-coloring'
  | 'games'
  | 'learning'
  | 'esa'
  | 'vault'
  | 'wiki'
  | 'chamber-heart'
  | 'chamber-hand'
  | 'chamber-brain'
  | 'author'
  | 'narrator-ec-hart'
  | 'spotlight-scott-ellis'
  | 'spotlight-caleb-wachter'
  | 'about'
  | 'ducks'
  | 'duck-pond';

export interface IsbnEntry {
  label: string;
  value: string;
}

export interface FormatLink {
  label: string;
  url: string;
  asin?: string;
  isbn?: string;
}

export interface OmnibusSampleTab {
  id: string;
  tabLabel: string;
  bookTitle: string;
  chapterHeading: string;
  paragraphs: string[];
}

export interface AudioSample {
  url: string;
  title: string;
  chapterLabel?: string;
  durationHint?: string;
  note?: string;
  isbn?: string;
}

export interface ImprintGateway {
  id: string;
  view: ViewId;
  index: string;
  imprintName: string;
  title: string;
  description: string;
  metaLine: string;
  accentClass: string;
}

export interface FictionTitle {
  id: string;
  title: string;
  subtitle?: string;
  series: 'unbroken-mark' | 'translations' | 'sister-sagas' | 'port-eylisia';
  seriesLabel: string;
  bookNumber: string;
  status: string;
  releaseDate: string;
  formats: string[];
  narrator?: string;
  isbn?: string;
  isbns?: IsbnEntry[];
  asin?: string;
  amazonUrl?: string;
  audibleUrl?: string;
  directPrintUrl?: string;
  directPrintLabel?: string;
  ingramNote: string;
  imageUrl?: string;
  coverWebpUrl?: string;
  coverAlt?: string;
  isFinishedCover?: boolean;
  directPreOrder?: {
    paperbackPrice: number;
    hardbackPrice: number;
    paperbackCheckoutUrl?: string;
    hardbackCheckoutUrl?: string;
    includedVolumes: string[];
  };
  coverStyle: 'forge' | 'iron' | 'ember' | 'frost' | 'omnibus' | 'spanish' | 'hindi' | 'velvet' | 'maritime' | 'strain';
  tagline: string;
  synopsis: string;
  worldEngineNote: string;
  compilationDisclosure?: string;
  excerptTitle?: string;
  excerpt: string[];
  omnibusTabs?: OmnibusSampleTab[];
  audioSample?: AudioSample;
}

export interface RoadmapBook {
  number: number;
  title: string;
  releaseWindow: string;
  status: 'Available Now' | 'Pre-Order — Dec 24, 2026' | 'Pre-Order Live' | 'Scheduled';
  focus: string;
  isbns?: string;
  bookId?: string;
}

export interface NonFictionTitle {
  id: string;
  bookNumber: string;
  title: string;
  subtitle: string;
  author: string;
  status: string;
  isbn?: string;
  isbns?: IsbnEntry[];
  asin?: string;
  amazonUrl: string;
  universalUrl?: string;
  audiobookUrl?: string;
  audiobookLabel?: string;
  formatLinks?: FormatLink[];
  formats: string[];
  imageUrl?: string;
  isFinishedCover?: boolean;
  accolade?: string;
  epigraph?: string;
  accent: 'yellow' | 'cyan' | 'amber';
  synopsis: string;
  keyTakeaways: string[];
  excerptTitle: string;
  excerpt: string[];
  audioSample?: AudioSample;
}

export interface ComicPagePlate {
  pageNumber: number;
  title: string;
  sceneLabel: string;
  caption: string;
  whereItHappens?: string;
  dialogue: { speaker: string; line: string }[];
  paletteGuide?: string[];
  paletteColorNames?: string[];
  artMotif: 'arch-breach' | 'anvil-oath' | 'grok-chop' | 'clanker-lab';
  pageImageUrl?: string;
}

export interface ComicTitle {
  id: string;
  category: 'comic' | 'companion';
  language?: 'en' | 'es' | 'de' | 'fr';
  linkedFictionId?: string;
  issueLabel: string;
  title: string;
  subtitle: string;
  creators: string;
  status: string;
  isbn?: string;
  asin?: string;
  amazonUrl?: string;
  price?: number;
  formatSpec: string;
  imageUrl?: string;
  isFinishedCover?: boolean;
  samplePdfUrl?: string;
  directPrintUrl?: string;
  directPrintLabel?: string;
  showcaseView?: ViewId;
  accent: 'ember' | 'crimson' | 'cyan' | 'gold';
  synopsis: string;
  creedsTitle?: string;
  creeds?: string[];
  previewPages: ComicPagePlate[];
}

export interface GameTitle {
  id: string;
  title: string;
  subheadline?: string;
  studio: string;
  url: string;
  genre: string;
  mechanics: string[];
  audience: string;
  description: string;
  highlights: string[];
  trackedTerms?: string[];
  imageUrl?: string;
  bannerUrl?: string;
  accent: 'emerald' | 'amber' | 'sky';
}

export interface CerExemplar {
  heading: string;
  standard: string;
  includeFiveStepFormula?: boolean;
  prompt: string;
  claim: string;
  evidence: string;
  reasoning: string;
  unansweredQuestion: string;
}

export interface WorkbookTitle {
  id: string;
  editionType: 'student' | 'teacher';
  grade: '6th Grade' | '7th Grade' | '8th Grade' | 'Grades 6–8';
  subject: 'Science' | 'Mathematics';
  title: string;
  subtitle: string;
  authors: string;
  trimSize: string;
  pageCount: string;
  isbn?: string;
  isbns?: IsbnEntry[];
  asin?: string;
  price: number;
  amazonUrl?: string;
  alignment: string;
  status?: string;
  description: string;
  imageUrl?: string;
  isFinishedCover?: boolean;
  sideASummary?: string;
  sideBSummary?: string;
  highlights?: string[];
  cerExemplar?: CerExemplar;
}

export const FIVE_STEP_CER_FORMULA = [
  { step: '1. PROMPT', detail: "Copy today's investigative science question or lab phenomenon." },
  { step: '2. CLAIM', detail: 'Direct 1-sentence answer stating WHAT happens—strictly NO "because" yet!' },
  { step: '3. EVIDENCE', detail: 'Quantitative data (exact numbers + metric SI units) and qualitative observations.' },
  { step: '4. REASONING', detail: 'The scientific law, formula, or particle/system rule explaining WHY the evidence proves the claim.' },
  { step: '5. UNANSWERED QUESTION', detail: 'One testable extension question you still wonder about.' },
];

export const PREQUEL_CHRONICLES = [
  { title: 'The Spill at the High Seam', focus: "Grimslam's origin story" },
  { title: 'The Law of the Haul', focus: 'Danek, Milicent & Eli at the Starview millpond' },
  { title: 'Shaft Three', focus: "Brom Ironhand's origin story" },
  { title: 'The Red Vest in the Peat', focus: "Izzy's origin story" },
  { title: 'The Quiet Arithmetic of Stone', focus: "Grok's origin story" },
  { title: 'Three Aces in the Glass Spine', focus: 'Book 4 prequel chronicle' },
];

export const STUDIO_INFO = {
  companyName: 'Unbroken Press LLC',
  imprintName: 'Unbroken Press',
  domain: 'unbrokenpress.com',
  readerMagnetUrl: 'https://unbrokenpress.com/spill',
  readerMagnetDisplay: 'unbrokenpress.com/spill',
  location: 'Phoenix, Arizona',
  email: 'cjgreen@unbrokenpress.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61594567000446',
  facebookHandle: 'Unbroken Press',
  instagramUrl: 'https://www.instagram.com/cameron.green.716195/',
  instagramHandle: '@cameron.green.716195',
  youtubeUrl: 'https://www.youtube.com/@MrLifeofHappy',
  youtubeHandle: '@MrLifeofHappy',
  pinterestUrl: 'https://www.pinterest.com/unbrokenpress/',
  pinterestHandle: '@unbrokenpress',
  tiktokUrl: 'https://www.tiktok.com/@guiltyguru',
  tiktokHandle: '@guiltyguru',
  bowkerPrefix: '979-8-953160',
  heroHeadline: 'Stories That Hold the Ceiling. Tools That Sharpen the Mind.',
  creed: '«Lords build thrones. We hold the ceiling. No living being is rubble for another.»',
  creedEs: '«Los amos tallan tronos. Nosotros sostenemos el techo. Ningún ser vivo es escombro de otro.»',
  kintsugiPhilosophy:
    'Named after the Japanese art of Kintsugi—mending broken pottery with gold lacquer—"Unbroken" does not mean never broken; it means repaired.',
  heroImage: '/assets/aistudio/unbroken_press_outro_image_f9b7f971.jpg',
  learningHeroImage: '/src/assets/images/learning_classroom_desk_1795834652840.jpg',
};

export const IMPRINT_GATEWAYS: ImprintGateway[] = [
  {
    id: 'gw-fiction',
    view: 'fiction',
    index: '01',
    imprintName: 'Unbroken Press Flagship',
    title: 'Epic Fiction & Thrillers',
    description:
      'Contemporary maritime techno-thrillers (The Port Eylisia Trilogy) and working-class dark fantasy where magic obeys thermodynamics—led by The Unbroken Mark, The Gilded Ledger, and La Marca Firme.',
    metaLine: 'The Port Eylisia Trilogy · The Unbroken Mark · The Gilded Ledger',
    accentClass: 'text-amber-400',
  },
  {
    id: 'gw-nonfiction',
    view: 'nonfiction',
    index: '02',
    imprintName: 'The Clanker Series',
    title: 'Pop-Science & Cultural Non-Fiction',
    description:
      'Unvarnished Socratic cross-examinations from a Phoenix science bench—pairing 25 years of restaurant kitchens with Google’s Gemini AI.',
    metaLine: '4-Book Series · New Release Nov 2026 · Whiteboard Videos',
    accentClass: 'text-yellow-300',
  },
  {
    id: 'gw-learning',
    view: 'learning',
    index: '03',
    imprintName: 'Unbroken Learning',
    title: 'K–12 Science Flip-Books & POs',
    description:
      'Reversible 2-in-1 Arizona Science & Math flip-books with 192-page Master Teacher’s Guides—funded via School POs (15–25% off), AZ ESA / ClassWallet, or DonorsChoose.',
    metaLine:
      'School POs (15–25% off) · AZ ESA / ClassWallet · DonorsChoose Eligible (Amazon Business)',
    accentClass: 'text-sky-400',
  },
  {
    id: 'gw-games',
    view: 'games',
    index: '04',
    imprintName: 'Unbroken Interactive',
    title: 'Browser Video Games',
    description:
      'Zero-install asymmetric dark-fantasy strategy and high-energy classroom science arcade labs built for desktop, tablet, and school Chromebooks.',
    metaLine: 'The Living Arch™ · Evo Crush · Brain Blaster',
    accentClass: 'text-emerald-400',
  },
  {
    id: 'gw-vault',
    view: 'vault',
    index: '05',
    imprintName: 'Free Vault & Friends',
    title: 'Free Prequels & Indie Guild Hall',
    description:
      'Claim free canon novellas, unlock reader bonus packs, and browse live cross-promotions from fellow independent fantasy and sci-fi authors.',
    metaLine: 'Free Reader Magnets · Live BookFunnel Showcases',
    accentClass: 'text-amber-300',
  },
  {
    id: 'gw-about',
    view: 'about',
    index: '06',
    imprintName: 'About & Wholesale',
    title: 'Founders, Trade Orders & Media Kit',
    description:
      'Meet CJ & Sandra Green, explore our Kintsugi press philosophy, and access Bowker ISBN prefixes and IngramSpark wholesale details.',
    metaLine: 'Phoenix, AZ · Bowker ISBN 979-8-953160 · IngramSpark Trade',
    accentClass: 'text-zinc-300',
  },
];

export const FEATURED_SPOTLIGHTS = [
  {
    id: 'spot-cold-iron',
    label: 'Pre-Order — Dec 24, 2026',
    title: 'Cold Iron Road (Book 4)',
    imprint: 'The Unbroken Mark',
    description:
      'The second ancient World Engine—The Hand at Thunder’s Anvil—has slipped its leash in the frozen north. Chief Marshal Milicent, Grimslam, Grok, and Izzy cross the razor-sharp Sun-Shorn Waste and Glass Spine.',
    ctaLabel: 'Read Chapter 1 Sneak Peek',
    targetView: 'fiction' as ViewId,
    targetItemId: 'um-book-4',
    imageUrl: '/src/assets/images/cover_cold_iron_road_official.jpg',
    externalUrl: 'https://www.amazon.com/dp/B0HL6R9PN6',
  },
  {
    id: 'spot-acorns',
    label: 'New Release — Nov 2026 · Book 3',
    title: 'Hey Clanker, How Many Acorns Does One Squirrel Need?',
    imprint: 'The Clanker Series',
    description:
      'Pharaohs, billionaire bunkers, restaurant kitchens, and what an AI reveals about greed, fear, and enough.',
    ctaLabel: 'Read Verbatim Excerpt',
    targetView: 'nonfiction' as ViewId,
    targetItemId: 'clanker-3',
    imageUrl: '/src/assets/images/cover_clanker_acorns_official.jpg',
    externalUrl: 'https://www.amazon.com/dp/B0HSKPXZR6',
  },
  {
    id: 'spot-flipbook',
    label: 'POs & AZ ESA Accepted · 8.5" × 11" AzSCI Edition',
    title: '8th Grade Science Two-in-One Flip-Book',
    imprint: 'Unbroken Learning',
    description:
      '50 CER sheets, 24 back-to-back root-word flashcards, and all 38 AzSCI standards on Side A. Flip upside-down for 130 daily logs, 12 reference guides, and Echo the Lab-Coat Bat Flip-Toons.',
    ctaLabel: 'Explore Flip-Book & POs',
    targetView: 'learning' as ViewId,
    targetItemId: 'ul-sci-8',
    imageUrl: '/src/assets/images/cover_8th_grade_science_flipbook.jpg',
    externalUrl: 'https://www.amazon.com/dp/B0HSL3JLVB',
  },
];

// Verbatim Chapter One Excerpts shared between standalone novels & Omnibus One (The Living Arch)
const EXCERPT_BOOK_1: string[] = [
  'PART ONE: HOLDING THE CEILING',
  '“Lords build thrones. We hold the ceiling.”',
  'Rain turned the mud at High Divide Turnout into gray axle-grease, and forty mule-teams were steaming in it while Bailiff Malakar Hurn tapped his brass scale-weight against Danek Wainwright’s lead wagon wheel.',
  '“Three hundred pounds over the autumn road-limit, Wainwright,” Hurn said. He didn\'t even bother stepping down off his dry cedar counting-platform into the mire. His yellow High Council surcoat was buttoned tight to his chin against the mountain mist, and two hired pike-guards in greased iron helmets stood behind his elbow with their thumbs hooked in their belts. “Pay the four-silver road-wear surcharge on the spot, or leave the fortieth cart sitting in the ditch until the next ore-inspector comes up from Veladhur on Tuesday.”',
  'Eleven-year-old Elisander Wainwright, sitting high on the wet pine box of the fortieth wagon at the tail of the line, stuck his tongue out the gap in his front teeth and squinted through the drizzle at the bailiff’s brass scale.',
  '“His thumb’s on the chain, Milli,” Eli whispered out of the side of his mouth.',
  'Beside him on the footboard, his nineteen-year-old sister Milicent didn\'t take her gray eyes off the two pike-guards. Her light forty-pound ash hunting bow lay unstrung beside the brake-post, within six inches of her left boot.',
  '“Not his thumb,” Milicent murmured back, her voice pitched low under the jingle of wet iron trace-chains and the blowing of eighty mules. “Look at the bottom of his two-pound counterweight. The bastard drilled the lead core out and plugged the hole with tallow and coal-dust. He’s weighing our iron ore against hollow brass.”',
  'Up at the head of the column, their father left the heavy hickory spoke-club hanging untouched beside his lantern hook.',
  'At forty-six winters old, Danek Wainwright stood two inches over six feet in his mud-caked teamster boots, with shoulders built like a seasoned oak crossbeam and a thick, rain-darkened beard streaked with iron gray at the corners. Thirty-nine of the wagons lined up behind him along the narrow ridge shelf were stacked high with peeled red-spruce mine props bound for the southern timber yards at Red Spruce Crossing. Only the fortieth rig at the rear—the short, double-braced ore-cart driven by Milicent and Eli—carried raw red-black iron ore and split spruce shoring-wedges bound for the lower turnpike gate above The Broken Axle.',
  'Danek stepped calmly through the ankle-deep slurry, reached into the tool-apron strapped across his leather vest, and pulled out a square ten-pound block of dull gray star-iron stamped forty winters ago by the royal foundry in Veladhur. Every independent teamster on the Iron Ridge knew that block. Its weight never lied, and rust never touched it.',
  'Without a word, Danek set the royal check-weight squarely onto the pan of Hurn’s hanging brass scale.',
  'The iron chains groaned. The pointer needle on Hurn’s dial swung right past the ten-pound mark, all the way to eleven and a half, and clanked hard against the brass pin.',
  'Down the mud-slick line of wagons, a dozen leather-coated teamsters—men like broad-chested Gareth “Wheel” Thorne on the second rig—let out a low, ugly rumble that made the two pike-guards shift their boots on the wet planks.',
  'Bailiff Hurn’s thin mouth pinched white at the corners. He reached out fast to snatch the check-weight off the pan, but Danek’s scarred right hand was already resting on the scale-beam.',
  '“Cold damp must’ve rusted your spring, Bailiff,” Danek said, his deep voice carrying easily over the rain without rising an inch. “Or maybe a mouse ate three ounces of brass out of your counterweight on the ride up from the city. Either way, my forty wagons are two hundred pounds under the legal axle-cap, and my toll-receipt is stamped paid through Sunday.”',
  'Hurn’s small, dark eyes flicked past Danek’s shoulder and fixed straight down the misty line on the fortieth wagon, where Milicent and Eli sat on the high box.',
  '“You’ve got a loud mouth for an unbonded hauler, Wainwright,” Hurn said softly, pulling a single silver crown-piece from his velvet waist-pouch and tossing it onto the wet plank at Danek’s boots. “Councilman Orin Stonehand’s factors are still offering forty crowns upfront if you sign over the survey chart for that old First-Age drainage cut under the south toll-gate. Hand the oilskin over, and your daughter and that gap-toothed boy don\'t have to haul wet shale down the killer grade in the fog.”',
  'In the mud beside Danek’s boot, the silver coin landed with a dull, flat thud instead of a bell-ring. Where the die-stamp had struck the metal too hard at the mint, a hairline crack showed gray lead bleeding through the thin silver wash.',
  'Danek left the lead-cored coin lying in the mud and used the iron toe of his boot to flick it back under the counting-platform, where Hurn’s clerk would have to kneel in the mire to fish it out.',
  '“Tell Councilman Stonehand that the roads under this mountain were laid down before his family learned how to count,” Danek said evenly. “They aren\'t for sale. Not for clean silver, and sure as hells not for lead.”',
];

const EXCERPT_BOOK_2: string[] = [
  'The old road tunnel behind the hearth had promised them a way out.',
  'Thirty paces in, it broke its promise.',
  'The passage narrowed into a throat of fallen stone and dead air, the blackdamp lying low and mean against the floor. Brom tested it with a candle stub and watched the flame gutter blue, then vanish. He crouched despite the locking pain in his bad knee, felt the draft with the back of his hand, and found the old flue-damper jammed half shut where the blast had shifted the masonry. “Draft’s reversed,” he rasped. “Get the hearth pulling hot enough, and she may drink the poison out by tomorrow. Maybe. But not while we’re crawling on our bellies under it.”',
  'No one argued after that. Not even Grimslam. Not with Elisander already washed and laid out on the desk behind them, not with Milicent’s fingers locked around Orin Stonehand’s contract, and not with the mountain breathing poison where it should have offered mercy.',
  'So Grimslam led them back across the threshold of the foreman’s office on raw momentum. If the poisoned old road tunnel would not take them out, the shattered cavern had to give them another exit before loose stone, blood loss, or Rehan’s missing ridge signal brought the Council down on them. The office had felt like shelter while they stood in it—timber upright, hearth glowing dull red, well-water sloshing in its cracked barrel. The instant they stepped onto the staging floor, the lie fell away.',
  'The blast had torn men apart and driven them into the stone.',
  'Sulfur and stone-acid hung in the air like burnt tallow, thick enough to coat the tongue with copper. Every yard of the cavern floor had been rearranged into a tangle of split braces and smashed wagons, with bodies crushed into the gaps.',
  'Grok walked three paces into the rubble, staggered, and caught himself against an overturned ore cart. A dark, rhythmic wetness began seeping down his calf, blooming through the fresh curtain-strip Grimslam had bound across his leg. The half-orc sucked air through his single broken tusk with a sharp, wet whistle, his immense shoulders bowing under a weight heavier than rock.',
  'Behind him, Brom took a bad step. His blackthorn cane skidded on slick shale, and the old dwarf went to his good knee with a dry, rattling gasp that ended in a coughing fit so violent his pigskin eye-patch trembled.',
  '“Granite’s... got teeth today,” Brom wheezed, unable to find purchase with his cane.',
  'Milicent was not looking at the bodies. She kept one hand closed around the contract and the other around the drilled skipping-stone tied to her wrist, her knuckles bloodless, her face gone still in a way that frightened Grimslam more than sobbing would have. Every torn coat in the dirt, every limp boot jutting from beneath a beam, tried to become Elisander, but she would not give the cavern the sound of her breaking twice. The stone at her wrist clicked once against her palm—tap—and she kept walking.',
  'Before Grimslam could order them back behind the heavy cedar door, a wet, scraping sound cut through the settling dust.',
  'From beneath the crumpled wreckage of the heavy supply wagon, a pile of shattered cedar boards buckled. An arm, clad in soot-blackened plate, clawed at the gravel. Then came a sound: small, reedy, and pathetic, a sound no man should ever hear from a creature who had owned a mountain.',
  '“Help...” the voice dragged across the grit, rattling in fluid. “Please...”',
  'Brom froze on his knee. Izzy’s daggers were in her hands before the second syllable died, the steel shivering in the dim light. They knew the voice before the dust cleared.',
];

const EXCERPT_BOOK_3: string[] = [
  'The lead wagon reeked of cedar pitch, forge oil, wet canvas, and mule sweat. Under the cover, cold iron knocked against straw. There was no grain aboard.',
  'Milicent knew every kind of freight by scent. Fresh-cut spruce bled sharp resin. Green oak carried the sourness of rain-soaked bark. Grain warmed under canvas and drew mice before the second mile.',
  'This load smelled like the hard work of the Iron Ridge. Packed into the straw were heavy iron farm tools, sharp scythe blades greased so they wouldn\'t rust, wood-axes, and steel plow-points. Underneath the tools lay stacks of sweet-smelling cedar boards, sealed clay jars and wooden kegs of clean white salt boiled from the deep salt-wells in Shaft Nine, and small locked wooden boxes holding bars of copper, tin, and rough gemstones dug from the deep tunnels.',
  'All of it was mountain work meant to be traded in the valley so winter food could come back home.',
  'Milicent rode on the high front seat with her bow across her knees, her thumb resting on the slick horn tip. Six miles north of Red Spruce Crossing, the road sloped down from the Iron Ridge into fields of tall rye grass bent flat by a wet morning wind.',
  'Eight heavy wagons rolled in the front group, with thirty-two more following close behind under tight canvas covers—forty wagons in all, their iron-rimmed wheels kicking up a pale cloud of road dust.',
  'Forty loaded wagons looked like a lot of wealth, until you counted how many hungry mouths were waiting back home inside the mountain.',
  'Chainbreak had fed every family who had rallied to the liberated stronghold from the ridge camps and still held seed, guarded bins, and ration grain. Five hundred and eighteen souls lived beneath the Ridge. More arrived each week.',
  'This run would put winter beyond the Council’s reach. The wagons carried iron, cedar, deep-work stone, and mountain salt. Oakhaven would send back food for the reserve.',
  'No Council clerk had counted the cargo. No factor had priced it. Yellow coats waited at the creek anyway.',
  '“They’re watching the culvert, Milli,” Danek rumbled from the lead saddle.',
  'His broad shoulders blocked the glare as he pointed with the butt of his whip toward the low basalt arch of Red Spruce Bridge spanning Boundary Creek. Three mounted figures stood on the far verge in guild yellow, their horses polished, their posture too stiff for ordinary road wardens.',
  '“Council factors,” he said.',
  'Milicent kept the bow strung. She rolled one shoulder and set her thumb to the waxed string of the ninety-five-pound recurve across her knees. Below, the yellow coats waited at the bridge.',
  'Elisander’s Champion Stone knocked once against her wrist. She closed her fingers over it, let go, and watched the bridge.',
  'She touched the river-smoothed slate, then lifted her gaze to the yellow coats. “Let them watch. Free hands loaded these wagons. Free hands will bring them home.”',
];

export const FICTION_CATALOG: FictionTitle[] = [
  {
    id: 'pe-book-1',
    title: 'First Class Treatment',
    subtitle: 'A Port Eylisia Techno-Thriller · Book 1 of The Port Eylisia Trilogy',
    series: 'port-eylisia',
    seriesLabel: 'The Port Eylisia Trilogy',
    bookNumber: 'Book 1',
    status: 'Out Now (Kindle, Paperback, Hardback)',
    releaseDate: 'Out Now',
    formats: ['Kindle', 'Paperback', 'Hardback'],
    isbn: '979-8-953160-66-7',
    asin: 'B0HY64RJZW',
    isbns: [
      { label: 'Paperback ASIN', value: 'B0HY64RJZW' },
      { label: 'Hardcover ASIN', value: 'B0HY5HD9LN' },
      { label: 'Paperback ISBN-13', value: '979-8-953160-66-7' },
      { label: 'Hardback ISBN-13', value: '979-8-953160-67-4' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HY64RJZW',
    ingramNote:
      'Contemporary Techno-Thriller by CJ GREEN · Book 1 of The Port Eylisia Trilogy · Unbroken Press LLC · Out Now across Kindle, Paperback, and Hardback',
    imageUrl: '/assets/covers/port-eylisia-01-first-class-treatment.jpg',
    coverAlt:
      'First Class Treatment (A Port Eylisia Techno-Thriller, Book 1) cover by CJ GREEN — 8-wing floating luxury casino, medical and wellness mega-resort with exterior cruise piers, central Caribbean sand lagoon, and approaching storm clouds',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline:
      '45,000 passengers and crew sealed inside an 8-wing floating luxury mega-resort with no safe exit.',
    synopsis:
      "When a luxury mega-cruise docks at Port Eylisia—an 8-wing floating luxury casino, medical, and wellness mega-resort with exterior cruise piers and a central Caribbean sand lagoon—a silent crisis seals 45,000 passengers and crew aboard with no safe exit. Beneath the champagne decks and frictionless tech, security specialist Cole Mercer uncovers what the ocean really holds—and why someone is willing to sacrifice the ship to bury the truth.",
    worldEngineNote:
      'The Port Eylisia Trilogy (Book 1 of 3) by CJ GREEN — Contemporary Maritime Techno-Thriller published by Unbroken Press LLC.',
    excerptTitle: 'About Book 1 · First Class Treatment',
    excerpt: [
      "When a luxury mega-cruise docks at Port Eylisia—an 8-wing floating luxury casino, medical, and wellness mega-resort with exterior cruise piers and a central Caribbean sand lagoon—a silent crisis seals 45,000 passengers and crew aboard with no safe exit.",
      'Beneath the champagne decks and frictionless tech, security specialist Cole Mercer uncovers what the ocean really holds—and why someone is willing to sacrifice the ship to bury the truth.',
    ],
  },
  {
    id: 'pe-book-2',
    title: 'Complimentary Upgrade',
    subtitle: 'A Port Eylisia Techno-Thriller · Book 2 of The Port Eylisia Trilogy',
    series: 'port-eylisia',
    seriesLabel: 'The Port Eylisia Trilogy',
    bookNumber: 'Book 2',
    status: 'Coming Soon',
    releaseDate: 'Coming Soon',
    formats: ['Paperback', 'Hardback'],
    isbn: '979-8-953160-68-1',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-68-1' },
      { label: 'Hardback ISBN-13', value: '979-8-953160-69-8' },
    ],
    ingramNote:
      'Contemporary Techno-Thriller by CJ GREEN · Book 2 of The Port Eylisia Trilogy · Unbroken Press LLC · Coming Soon',
    imageUrl: '/assets/covers/port-eylisia-02-complimentary-upgrade.jpg',
    coverAlt:
      'Complimentary Upgrade (A Port Eylisia Techno-Thriller, Book 2) cover by CJ GREEN — sunset aerial view of the 8-wing floating luxury mega-resort, exterior cruise piers, and central Caribbean lagoon',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline:
      'A seamount fractures beneath the rebuilt 8-wing floating mega-resort, forcing rival cruise lines into an all-out evacuation.',
    synopsis:
      'In the aftermath of Book 1, Callum Reid brings rival cruise lines together into an unprecedented joint consortium to rebuild Port Eylisia—an 8-wing floating luxury casino, medical, and wellness mega-resort ringed by exterior cruise piers and a central Caribbean sand lagoon. Then a distant earthquake fractures the dormant seamount below and corrosive mineral biofilms eat through the tension-leg anchors, forcing former corporate rivals to unite in an all-out maritime evacuation before the resort breaks free.',
    worldEngineNote:
      'The Port Eylisia Trilogy (Book 2 of 3) by CJ GREEN — Contemporary Maritime Techno-Thriller published by Unbroken Press LLC.',
    excerptTitle: 'About Book 2 · Complimentary Upgrade',
    excerpt: [
      'In the aftermath of Book 1, Callum Reid brings rival cruise lines together into an unprecedented joint consortium to rebuild Port Eylisia into a shared floating mega-resort of exterior cruise piers and live-aboard residences.',
      'Then a distant earthquake fractures the dormant seamount below and corrosive mineral biofilms eat through the tension-leg anchors, forcing former corporate rivals to unite in an all-out maritime evacuation before the resort breaks free.',
    ],
  },
  {
    id: 'pe-book-3',
    title: 'Sovereign Class',
    subtitle: 'A Port Eylisia Techno-Thriller · Book 3 of The Port Eylisia Trilogy',
    series: 'port-eylisia',
    seriesLabel: 'The Port Eylisia Trilogy',
    bookNumber: 'Book 3',
    status: 'Coming Soon',
    releaseDate: 'Coming Soon',
    formats: ['Paperback', 'Hardback'],
    isbn: '979-8-953160-70-4',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-70-4' },
      { label: 'Hardback ISBN-13', value: '979-8-953160-71-1' },
    ],
    ingramNote:
      'Contemporary Techno-Thriller by CJ GREEN · Book 3 of The Port Eylisia Trilogy · Unbroken Press LLC · Coming Soon',
    imageUrl: '/assets/covers/port-eylisia-03-sovereign-class.jpg',
    coverAlt:
      'Sovereign Class (A Port Eylisia Techno-Thriller, Book 3) cover by CJ GREEN — starlit 8-wing floating luxury mega-resort illuminated beside a newly risen volcanic mountain island',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline:
      'Cooled volcanic rock breaches the ocean surface—and the world’s powers collide over a brand-new sovereign nation.',
    synopsis:
      "After the floating mega-resort drifts clear, an international NGO claims Port Eylisia under the maritime Law of Salvage, transforming its 8 luxury casino and resort wings into clinics, research labs, and egalitarian housing around its central Caribbean lagoon. When cooled volcanic rock breaches the ocean surface, turning an artificial platform into real natural land, the world's powers collide over a brand-new sovereign nation.",
    worldEngineNote:
      'The Port Eylisia Trilogy (Book 3 of 3) by CJ GREEN — Contemporary Maritime Techno-Thriller published by Unbroken Press LLC.',
    excerptTitle: 'About Book 3 · Sovereign Class',
    excerpt: [
      'After the floating ring drifts clear, an international NGO claims Port Eylisia under the maritime Law of Salvage, transforming luxury towers into clinics, research labs, and egalitarian housing.',
      "When cooled volcanic rock breaches the ocean surface, turning an artificial platform into real natural land, the world's powers collide over a brand-new sovereign nation.",
    ],
  },
  {
    id: 'um-book-1',
    title: 'Unbroken, Uncrowned',
    subtitle: 'Book One of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 1',
    status: 'Available Now',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover', 'Unabridged Audiobook'],
    narrator: 'EC Hart',
    isbn: '979-8-953160-02-5',
    asin: 'B0HKGK33L7',
    isbns: [
      { label: 'Kindle+ ASIN', value: 'B0HKGK33L7' },
      { label: 'Print Paperback ASIN', value: 'B0HKGK33JF' },
      { label: 'Hardcover ASIN', value: 'B0HKQVGKRL' },
      { label: 'Paperback ISBN-13', value: '979-8-953160-02-5' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-03-2' },
      { label: 'Audiobook ISBN-13 (EC Hart)', value: '979-8-953160-20-9' },
      { label: 'Audible ASIN (EC Hart)', value: 'B0HT4HZW13' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HKGK33L7',
    audibleUrl: 'https://www.audible.com/pd/Unbroken-Uncrowned-Book-One-of-THE-UNBROKEN-MARK-Audiobook/B0HT4HZW13',
    ingramNote: 'Official Bowker ISBNs · Global bookstore & library wholesale via Ingram Content Group',
    imageUrl: '/src/assets/images/cover_unbroken_uncrowned.jpg',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '“Lords build thrones. We hold the ceiling. No living being is rubble for another.”',
    synopsis:
      'On the rain-slicked mountain grades of the Iron Ridge, rich councilmen and banking syndicates rule through rigged scales, lead-cored silver, and inherited debt-slavery. When eleven-year-old teamster boy Elisander ("Eli") Wainwright rides out of the fog with a bandit spear through his shoulder begging for hands to save his kidnapped sister Milicent from the Crown Cut quarry pit, everyone on the dry tavern porch looks away—except four bruised outcasts: disgraced prince and conduit-healer Grimslam Goldvain, seven-foot half-orc hauler Grok, one-eyed dwarven master mason Brom Ironhand, and Mudskip street-thief Isadora ("Izzy").',
    worldEngineNote:
      'Thermodynamic Constraint: Every kinetic deflection in the Living Arch dumps equal waste heat into the nearest iron anchor or living bone. No spell escapes conservation of energy.',
    excerptTitle: 'Chapter One: The Law of the Haul',
    excerpt: EXCERPT_BOOK_1,
    audioSample: {
      url: '/assets/aistudio/Chapter_Seventeen_For_Tommy_c4f1778b.mp3',
      title: 'Chapter 17: For Tommy',
      chapterLabel: 'Full Unabridged Chapter Preview',
      durationHint: '13:07',
      note: 'At the watch cabin above the quarry pit, Milicent, Eli, Grimslam, Izzy, Brom, and Grok draw the line that binds the Founding Crew.',
      isbn: '979-8-953160-20-9',
    },
  },
  {
    id: 'um-book-2',
    title: 'Chainbreak',
    subtitle: 'Book Two of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 2',
    status: 'Available Now',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover', 'Unabridged Audiobook (6h 25m)'],
    narrator: 'EC Hart',
    isbn: '979-8-953160-08-7',
    asin: 'B0HK31VLHQ',
    isbns: [
      { label: 'Kindle+ ASIN', value: 'B0HK31VLHQ' },
      { label: 'Paperback ASIN', value: 'B0HKT2YL42' },
      { label: 'Hardcover ASIN', value: 'B0HKRKLXQ7' },
      { label: 'Paperback ISBN-13', value: '979-8-953160-08-7' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-01-8' },
      { label: 'Audiobook ISBN-13 (EC Hart)', value: '979-8-953160-21-6' },
      { label: 'Audible ASIN (EC Hart)', value: 'B0HYL54M27' },
      { label: 'Audiobook Runtime (Unabridged)', value: '6h 25m' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HK31VLHQ',
    audibleUrl: 'https://www.audible.com/pd/B0HYL54M27',
    directPrintUrl: 'https://shop.ingramspark.com/b/084?params=iQkjNJgHiC9cmVuHHMUhxyvyqKc390lIYxhC0QYaUq3',
    directPrintLabel: "Order Collector's Hardcover Direct",
    ingramNote: 'Official Bowker ISBNs · Direct Collector’s Hardcover & global wholesale via IngramSpark',
    imageUrl: '/src/assets/images/cover_chainbreak.jpg',
    isFinishedCover: true,
    coverStyle: 'iron',
    tagline: '“No living being is rubble for another.”',
    synopsis:
      'Trapped beneath a shattered mountain after the Crown Cut quarry blast with a dying enemy, a terrified halfling tally-clerk named Pipwick, a rescued gargoyle-bat named Chop, and starving deep-dwellers in the sumps below, the bruised survivors carve a new name above the door: CHAINBREAK. As Councilman Orin Stonehand drives alchemical stone-acid toward the bedrock conduits, four outcasts must wade into drowned Shaft Seven and lock hands over a sea of magma to become the living Fourth Chain of the Heart of the Mountain.',
    worldEngineNote:
      'Tension Law: Breaking a live binding chain releases stored elastic potential instantaneously; four outcasts must become the living Fourth Chain over the Heart of the Mountain.',
    excerptTitle: 'CHAPTER ONE: The Anatomy of a Collapse',
    excerpt: EXCERPT_BOOK_2,
  },
  {
    id: 'um-book-3',
    title: 'The Honest Mark',
    subtitle: 'Book Three of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 3',
    status: 'Available Now',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover', 'Unabridged Audiobook'],
    narrator: 'EC Hart',
    isbn: '979-8-953160-05-6',
    asin: 'B0HL3XT8D2',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-05-6' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-06-3' },
      { label: 'Kindle+ ASIN', value: 'B0HL3XT8D2' },
      { label: 'Paperback ASIN', value: 'B0HM25LYR7' },
      { label: 'Hardcover ASIN', value: 'B0HM265H3N' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HL3XT8D2',
    ingramNote: 'Official Bowker ISBNs · Global bookstore & library wholesale via Ingram Content Group',
    imageUrl: '/src/assets/images/cover_the_honest_mark.jpg',
    isFinishedCover: true,
    coverStyle: 'ember',
    tagline: '“The scale is level. The siege begins. No wagon rolls alone.”',
    synopsis:
      "Forty wagons of ridge-forged steel, sweet cedar, and Shaft Nine salt roll down from Chainbreak into the Starview Basin—not to tax the farmers, but to trade honest iron for winter wheat and expose the High Council's lead-cored counterfeit silver. Beneath the granite vaults, six hundred free souls ratify the Charter of Fifty Percent, burn the debt ledgers, and strike the Honest Mark: pure river silver locked inside a star-iron collar that never lies. When Councilman Orin Stonehand marches nearly a thousand soldiers and siege engines onto the snowy slopes, human builders and the deep-dwelling Klak-Vorr stand shoulder to shoulder across four gates to hold the mountain.",
    worldEngineNote:
      'Assay Protocol: Pure river silver locked inside a star-iron collar never lies—exposing the High Council’s lead-cored counterfeit currency across the Starview Basin.',
    excerptTitle: 'CHAPTER ONE: The Weight of Honest Freight',
    excerpt: EXCERPT_BOOK_3,
  },
  {
    id: 'um-omnibus-1',
    title: 'The Living Arch',
    subtitle: 'Books One–Three of The Unbroken Mark (Complete Unabridged Omnibus)',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Omnibus Vol. 1 · Books 1–3',
    status: 'Available Now',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Wide Print Paperback', 'Hardcover', 'Unabridged Audiobook'],
    isbn: '979-8-953160-41-4',
    asin: 'B0HQWKXH84',
    isbns: [
      { label: 'Digital / eBook ISBN-13', value: '979-8-953160-40-7' },
      { label: 'Paperback ISBN-13', value: '979-8-953160-41-4' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-42-1' },
      { label: 'Audiobook ISBN-13', value: '979-8-953160-43-8' },
      { label: 'Amazon ASIN', value: 'B0HQWKXH84' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HQWKXH84',
    ingramNote: 'Complete unabridged 3-book epic fantasy omnibus via Amazon & Ingram Content Group',
    imageUrl: '/src/assets/images/cover_living_arch_omnibus.jpg',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: 'Three complete novels. One unyielding foundation.',
    synopsis:
      "Collects Books One, Two, and Three of The Unbroken Mark (Unbroken, Uncrowned; Chainbreak; and The Honest Mark) unabridged in a single volume, complete with unified world appendices, archival notes (The Miner's Song, The Seeker's Seam, and The Charter of Fifty Percent), and an exclusive sneak peek of Book Four (Cold Iron Road).",
    compilationDisclosure:
      "Official Compilation Disclosure: The Living Arch collects Books One, Two, and Three of The Unbroken Mark (Unbroken, Uncrowned; Chainbreak; and The Honest Mark) unabridged in a single collector's volume, together with unified world appendices, archival notes (The Miner's Song, The Seeker's Seam, and The Charter of Fifty Percent), and an exclusive sneak peek of Book Four (Cold Iron Road). Use the tabs below to sample the opening chapter of each included novel.",
    worldEngineNote:
      "Includes unified world appendices, The Miner's Song, The Seeker's Seam, The Charter of Fifty Percent, and a Book Four sneak peek.",
    excerptTitle: 'Book 1 Opening — Chapter One: The Law of the Haul',
    excerpt: EXCERPT_BOOK_1,
    audioSample: {
      url: '/assets/aistudio/Chapter_Seventeen_For_Tommy_c4f1778b.mp3',
      title: 'Book 1 · Chapter 17: For Tommy',
      chapterLabel: 'Unabridged Audiobook Preview (From Book One)',
      durationHint: '13:07',
      note: 'Sample the unabridged narration of Unbroken, Uncrowned—collected in full inside The Living Arch Omnibus.',
      isbn: '979-8-953160-20-9',
    },
    omnibusTabs: [
      {
        id: 'omni-b1',
        tabLabel: 'Book 1: Unbroken, Uncrowned',
        bookTitle: 'Unbroken, Uncrowned (Book One)',
        chapterHeading: 'Chapter One: The Law of the Haul',
        paragraphs: EXCERPT_BOOK_1,
      },
      {
        id: 'omni-b2',
        tabLabel: 'Book 2: Chainbreak',
        bookTitle: 'Chainbreak (Book Two)',
        chapterHeading: 'CHAPTER ONE: The Anatomy of a Collapse',
        paragraphs: EXCERPT_BOOK_2,
      },
      {
        id: 'omni-b3',
        tabLabel: 'Book 3: The Honest Mark',
        bookTitle: 'The Honest Mark (Book Three)',
        chapterHeading: 'CHAPTER ONE: The Weight of Honest Freight',
        paragraphs: EXCERPT_BOOK_3,
      },
    ],
  },
  {
    id: 'um-book-4',
    title: 'Cold Iron Road',
    subtitle: 'Book Four of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 4',
    status: 'Available Now · Kindle+, Paperback & Hardcover',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    isbn: '979-8-953160-00-1',
    asin: 'B0HL6R9PN6',
    isbns: [
      { label: 'Hardcover ISBN-13', value: '979-8-953160-00-1' },
      { label: 'Kindle+ ASIN', value: 'B0HL6R9PN6' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HL6R9PN6',
    ingramNote: 'Available now in Kindle, Kindle+, Paperback & Hardcover via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_cold_iron_road_official.jpg',
    isFinishedCover: true,
    coverStyle: 'frost',
    tagline: 'Heat is mercy. Cold iron keeps the score.',
    synopsis:
      "With the grain routes secured and the Honest Mark minted, a frantic vibration shakes the star-iron bedrock: the second ancient World Engine—The Hand at Thunder's Anvil—has slipped its leash in the frozen north, where enslaved Dragonborn smiths are being worked to death. Chief Marshal Milicent Wainwright, Grimslam, Grok, and Izzy lead a split-load convoy across the razor-sharp volcanic dunes of the Sun-Shorn Waste and the Glass Spine, recruiting gnome sapper Varek Ash-Gutter, veteran bodyguard Maricruz, sky-runner Wrenna Quor on giant peryton Skath, and Matriarch Xenia Ruga's Cinder-Kumpania.",
    worldEngineNote:
      'Thermal Gradient: Across the Sun-Shorn Waste and Glass Spine, water lies frozen fifty feet below alkali flats while the runaway Hand at Thunder’s Anvil hammers the northern sky.',
    excerptTitle: 'COLD IRON ROAD — Chapter One Opening Preview',
    excerpt: [
      'The wind across the Sun-Shorn Waste honed itself against the basalt ridges.',
      'It came down from the jagged peaks of the Glass Spine like an iron razor, stripping the moisture from the nostrils and leaving the taste of dry pumice and powdered copper on the tongue. Three leagues north of the timberline, the red spruces had surrendered to barren flats of gray alkali and frozen scree. No streams flowed here; the only water was locked in subterranean ice-veins fifty feet below the crust, and every wheel-turn north carried the Free Ridge convoy closer to the storm-lit anvil hammering the sky apart.',
    ],
  },
  {
    id: 'um-book-5',
    title: "Thunder's Anvil",
    subtitle: 'Book Five of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 5',
    status: 'Pre-Order Live on Amazon',
    releaseDate: 'Pre-Order Live',
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    isbn: '979-8-953160-09-4',
    asin: 'B0HMPS1WHZ',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-09-4' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-10-0' },
      { label: 'Amazon ASIN', value: 'B0HMPS1WHZ' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HMPS1WHZ',
    ingramNote: 'Pre-order open on Amazon & Ingram via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_thunders_anvil.jpg',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'No neck was forged for a collar.',
    synopsis:
      'In the volcanic forge of Thunder’s Anvil, enslaved Dragonborn smiths revolt to shatter the control collars of the titan World Engine—The Hand. Four hundred leagues to the south, Brom Ironhand and Kessa Varn hold the barricades of the Lazy Door against an escalating High Council siege.',
    worldEngineNote:
      'Volcanic Grounding: Storm-fed sky anvils channel immense electrical potential—breaking a live collar requires grounding the discharge straight through basalt and forged steel.',
    excerptTitle: 'Production Preview · Book Five of The Unbroken Mark',
    excerpt: [
      "Book Five of The Unbroken Mark continues the Act II slate (Paperback ISBN 979-8-953160-09-4 · Hardcover ISBN 979-8-953160-10-0).",
      "Following the Free Ridge convoy's harrowing crossing of the Sun-Shorn Waste in Cold Iron Road, the brotherhood confronts the High Council's northern war-forges head-on as enslaved Dragonborn smiths strike to break the control collars binding The Hand.",
      "Pre-order today on Amazon or join the Unbroken Reader Circle at unbrokenpress.com/spill for early chapter previews and the free prequel chronicles.",
    ],
  },
  {
    id: 'um-book-6',
    title: 'The Star-Iron Cable',
    subtitle: 'Book Six of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 6',
    status: 'Pre-Order Live on Amazon',
    releaseDate: 'Pre-Order Live',
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    isbn: '979-8-953160-11-7',
    asin: 'B0HMPX9JQ6',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-11-7' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-12-4' },
      { label: 'Amazon ASIN', value: 'B0HMPX9JQ6' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HMPX9JQ6',
    ingramNote: 'Pre-order open on Amazon & Ingram via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_star_iron_cable.jpg',
    isFinishedCover: true,
    coverStyle: 'frost',
    tagline: 'The weight shared bridges the abyss.',
    synopsis:
      'High above the cloud-choked alpine chasm, the Archwrights must haul, winch, and anchor a living star-iron suspension cable across an impossible span before winter storms and imperial sappers sever the lifeline linking the Heart and Hand World Engines.',
    worldEngineNote:
      'Catenary Tension: A mile-long braided star-iron cable carries immense horizontal pull at the winch drums—every crew member on the haul rope shares the load or the whole ridge drops.',
    excerptTitle: 'Production Preview · Book Six of The Unbroken Mark',
    excerpt: [
      'Book Six of The Unbroken Mark completes Act II (Paperback ISBN 979-8-953160-11-7 · Hardcover ISBN 979-8-953160-12-4).',
      'High above a sheer alpine abyss, dwarves, half-orcs, and human haulers push their bodies to the thermodynamic limit to forge and anchor a braided star-iron span uniting two awakened World Engines.',
      'Pre-order now on Amazon or join the Reader Circle at unbrokenpress.com/spill for launch alerts and the free Founding Crew prequel novellas.',
    ],
  },
  {
    id: 'um-book-7',
    title: 'The Sunken Needle',
    subtitle: 'Book Seven of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 7',
    status: 'Pre-Order Live on Amazon',
    releaseDate: 'Pre-Order Live',
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    isbn: '979-8-953160-18-6',
    asin: 'B0HNN3D417',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-18-6' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-19-3' },
      { label: 'Amazon ASIN', value: 'B0HNN3D417' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HNN3D417',
    ingramNote: 'Pre-order open on Amazon & Ingram via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_the_sunken_needle.jpg',
    isFinishedCover: true,
    coverStyle: 'iron',
    tagline: 'Memory runs deeper than stone.',
    synopsis:
      'Deep inside the drowned western cypress marshes rises a black obsidian spire bound in ancient chains and crackling blue discharge. Pushing through halfling bog-marches and buried First-Age bunkers, the crew uncovers the third World Engine—and the chained silver dragon steward Silyra fighting to keep its memory alive.',
    worldEngineNote:
      'Submerged Conduction: Brackish marsh water turns a half-sunk obelisk into a live grounding rod—every broken shackle discharges through the basin until the circuit clears.',
    excerptTitle: 'Production Preview · Book Seven of The Unbroken Mark',
    excerpt: [
      'Book Seven of The Unbroken Mark opens Act III (Paperback ISBN 979-8-953160-18-6 · Hardcover ISBN 979-8-953160-19-3).',
      'Answering a desperate resonance pulsing westward along the star-iron bedrock, the Free Crews pole into the drowned cypress marshes to locate the third World Engine and uncover what a predatory cabal buried beneath the mud.',
      'Pre-order now on Amazon or visit unbrokenpress.com/spill for free prequel stories from the Chainbreak Archive.',
    ],
  },
  {
    id: 'um-book-8',
    title: 'The Drowned Vault',
    subtitle: 'Book Eight of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 8',
    status: 'Pre-Order Live on Amazon',
    releaseDate: 'Pre-Order Live',
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    isbn: '979-8-953160-13-1',
    asin: 'B0HM1N15P1',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-13-1' },
      { label: 'Amazon ASIN', value: 'B0HM1N15P1' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HM1N15P1',
    ingramNote: 'Pre-order open on Amazon & Ingram via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_the_drowned_vault.jpg',
    isFinishedCover: true,
    coverStyle: 'frost',
    tagline: 'No chain holds against the rising tide.',
    synopsis:
      'Deep beneath the flooded basin lies the sovereign vault where old empires hid their oldest ledgers—and chained an ancient silver dragon to a memory-siphon. As hydrostatic pressure surges through fractured masonry, the crew launches an underwater assault to crack the vault seal and break the final collar.',
    worldEngineNote:
      'Hydrostatic Head: Every ten meters of salt water adds one full atmosphere of inward crushing load—once a vault lock gives way, only equalized pressure keeps the arch from imploding.',
    excerptTitle: 'Production Preview · Book Eight of The Unbroken Mark',
    excerpt: [
      'Book Eight of The Unbroken Mark continues Act III (Paperback ISBN 979-8-953160-13-1).',
      'Inside flooded First-Age catacombs, the brotherhood mounts a high-stakes assault to dismantle the cabal’s memory-siphon and shatter the dragon’s chains before the vault floods for good.',
      'Pre-order now on Amazon or join the Unbroken Reader Circle at unbrokenpress.com/spill.',
    ],
  },
  {
    id: 'um-book-9',
    title: 'The Three Anchors',
    subtitle: 'Book Nine of The Unbroken Mark',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 9',
    status: 'Pre-Order Live on Amazon',
    releaseDate: 'Pre-Order Live',
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    asin: 'B0HM23D11B',
    isbns: [{ label: 'Amazon ASIN', value: 'B0HM23D11B' }],
    amazonUrl: 'https://www.amazon.com/dp/B0HM23D11B',
    ingramNote: 'Pre-order open on Amazon & Ingram via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_the_three_anchors.jpg',
    isFinishedCover: true,
    coverStyle: 'ember',
    tagline: 'When the three anchors hold, no lord can move the earth.',
    synopsis:
      'Across the scorched red-rock canyons, imperial war-walkers march to crush the free wards once and for all. With torch, wrench, tiefling arc-welders, soaring silver wings, and a continental workers’ uprising, the Archwrights race to string the final star-iron cable and unite Heart, Hand, and Brain.',
    worldEngineNote:
      'Triangulated Grounding: Three rigid bedrock anchors lock translational and rotational shear simultaneously—once all three pins seat, no external torque can capsize the arch.',
    excerptTitle: 'Production Preview · Book Nine of The Unbroken Mark',
    excerpt: [
      'Book Nine of The Unbroken Mark completes the Act III ascent toward the grand finale.',
      'As imperial warlords field ancient mechanical war-walkers across the burning badlands, free crews across the continent fight to seat the three bedrock anchors and unite the World Engines.',
      'Pre-order now on Amazon or join the Unbroken Reader Circle at unbrokenpress.com/spill.',
    ],
  },
  {
    id: 'um-book-10',
    title: 'The Living Hearth',
    subtitle: 'Book Ten of The Unbroken Mark (Series Grand Finale)',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Book 10',
    status: 'Pre-Order Live on Amazon',
    releaseDate: 'Pre-Order Live',
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    asin: 'B0HNN3BM25',
    isbns: [{ label: 'Amazon ASIN', value: 'B0HNN3BM25' }],
    amazonUrl: 'https://www.amazon.com/dp/B0HNN3BM25',
    ingramNote: 'Series Grand Finale · Pre-order open on Amazon via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_the_living_hearth.jpg',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '“Lords build thrones. We hold the ceiling. No living being is rubble for another.”',
    synopsis:
      'The sweeping ten-book culmination of The Unbroken Mark. With the three anchors seated and the imperial debt-ledgers broken, the vaulted halls beneath the mountain open to sunrise—as dwarves, half-orcs, humans, and free working crews build a lasting compact where the ceiling shelters every table equally.',
    worldEngineNote:
      'Equilibrium: A true keystone arch requires no external chains once every block bears its fair share—waste heat warms the hearth instead of burning the hands that built it.',
    excerptTitle: 'Series Finale Preview · Book Ten of The Unbroken Mark',
    excerpt: [
      'Book Ten — The Living Hearth brings the 10-book chronicle of The Unbroken Mark to its sweeping grand finale.',
      'Every thread forged across Chainbreak, the Starview Basin, Thunder’s Anvil, and the drowned western vaults converges as the three World Engines settle into lasting equilibrium.',
      'Pre-order now on Amazon or join unbrokenpress.com/spill to follow the complete series.',
    ],
  },
  {
    id: 'um-omnibus-2',
    title: 'The Star-Iron Span',
    subtitle: 'The Unbroken Mark: Second Omnibus (Books Four, Five, and Six)',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Omnibus Vol. 2 · Books 4–6',
    status: 'Direct Pre-Order Open · Upcoming',
    releaseDate: 'Upcoming Collector Edition',
    formats: ['Paperback ($19.99)', 'Hardcover ($33.33)'],
    ingramNote: 'Upcoming Act II collector omnibus — direct pre-orders available now via Unbroken Press LLC',
    imageUrl: '/src/assets/images/cover_the_star_iron_span.jpg',
    isFinishedCover: true,
    directPreOrder: {
      paperbackPrice: 19.99,
      hardbackPrice: 33.33,
      paperbackCheckoutUrl: undefined,
      hardbackCheckoutUrl: undefined,
      includedVolumes: [
        'Book Four: Cold Iron Road',
        "Book Five: Thunder's Anvil",
        'Book Six: The Star-Iron Cable',
      ],
    },
    coverStyle: 'omnibus',
    tagline: 'Holding one valley was survival. Spanning a fractured world will cost flesh, iron, and bone.',
    synopsis:
      'In Act I of The Unbroken Mark, a scarred dwarven rescue crew, unbonded half-orcs, and defiant human haulers broke the empire’s debt chains and turned a death-trap mine into a free haven. Now, in THE STAR-IRON SPAN—the Second Omnibus collecting Books Four, Five, and Six in one relentless volume—the high lords answer that rebellion with winter blockades, industrial siege engines, and total war.',
    worldEngineNote:
      'Magic obeys the brutal First Law of Thermodynamics: every ounce of heat or force you channel rips the exact same caloric debt straight out of your own muscle, fat, and bone.',
    excerptTitle: 'Act II Omnibus Contents & Cold Iron Road Opening',
    excerpt: [
      'Includes three complete Act II novels unabridged: Book Four (Cold Iron Road), Book Five (Thunder’s Anvil), and Book Six (The Star-Iron Cable).',
      'The wind across the Sun-Shorn Waste honed itself against the basalt ridges.',
      'It came down from the jagged peaks of the Glass Spine like an iron razor, stripping the moisture from the nostrils and leaving the taste of dry pumice and powdered copper on the tongue. Three leagues north of the timberline, the red spruces had surrendered to barren flats of gray alkali and frozen scree. No streams flowed here; the only water was locked in subterranean ice-veins fifty feet below the crust, and every wheel-turn north carried the Free Ridge convoy closer to the storm-lit anvil hammering the sky apart.',
    ],
  },
  {
    id: 'um-omnibus-3',
    title: 'The Sovereign Anchors',
    subtitle: 'The Unbroken Mark: Third Omnibus (Books Seven, Eight, and Nine)',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Omnibus Vol. 3 · Books 7–9',
    status: 'Direct Pre-Order Open · Upcoming',
    releaseDate: 'Upcoming Collector Edition',
    formats: ['Paperback ($19.99)', 'Hardcover ($33.33)'],
    ingramNote: 'Upcoming Act III collector omnibus completing the 3+3+3 progression into Book Ten, The Living Hearth',
    imageUrl: '/src/assets/images/cover_the_sovereign_anchors.jpg',
    isFinishedCover: true,
    directPreOrder: {
      paperbackPrice: 19.99,
      hardbackPrice: 33.33,
      paperbackCheckoutUrl: undefined,
      hardbackCheckoutUrl: undefined,
      includedVolumes: [
        'Book Seven: The Sunken Needle',
        'Book Eight: The Drowned Vault',
        'Book Nine: The Three Anchors',
      ],
    },
    coverStyle: 'omnibus',
    tagline: 'Two ancient engines are awake. Freeing the third will ignite a continent.',
    synopsis:
      'Completing the 3+3+3 trilogy-omnibus progression (The Living Arch → The Star-Iron Span → The Sovereign Anchors), this Act III collector volume collects Books Seven, Eight, and Nine of The Unbroken Mark—leading directly into the Book Ten Labor Day grand finale, The Living Hearth.',
    worldEngineNote:
      'Deep beneath the western swamps, a predatory cabal has chained an ancient silver dragon to a drowned obsidian spire—draining her mind and lifeblood to keep a continent on its knees.',
    excerptTitle: 'Act III Omnibus Breakdown (Books 7–9)',
    excerpt: [
      'BOOK SEVEN — THE SUNKEN NEEDLE: Pushing through halfling bog-marches and buried First-Age bunkers, the crew uncovers the secret of the third World Engine and the chained silver steward fighting to keep its memory alive.',
      'BOOK EIGHT — THE DROWNED VAULT: Deep inside flooded catacombs, the brotherhood launches a perilous underwater assault to dismantle a ruthless memory-siphon, pay the ultimate debt, and break a dragon’s chains.',
      'BOOK NINE — THE THREE ANCHORS: As imperial warlords field ancient mechanical war-walkers across the badlands, tiefling arc-welders, soaring silver wings, and a continental workers’ uprising battle to string the final star-iron cable and unite Heart, Hand, and Brain.',
    ],
  },
  {
    id: 'um-foundation-stones-1',
    title: 'Foundation Stones, Vol. 1: The Porch & The Bedrock',
    subtitle: 'The Unbroken Mark Prequel Omnibus — Volume One',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Prequel Omnibus Vol. 1',
    status: 'Coming Soon · Prequel Collector Edition',
    releaseDate: 'Coming Soon',
    formats: ['Kindle eBook', 'Trade Paperback', 'Deluxe Hardcover'],
    ingramNote: 'Official Prequel Omnibus Volume One of The Unbroken Mark by CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_foundation_stones_vol1.jpg',
    coverAlt:
      'Foundation Stones Vol. 1: The Porch & The Bedrock (The Unbroken Mark Prequel Omnibus) official cover by CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: 'Before the arch rises, every stone must be tested on the porch and anchored to bedrock.',
    synopsis:
      'The first official Prequel Chronicle Omnibus of The Unbroken Mark by CJ GREEN. Collecting the founding origin novellas of Grimslam Goldvain, Brom Ironhand, Grok, Izzy, Danek Wainwright, and the early builders of Iron Ridge—tracing the scars, vows, and honest craft that laid the bedrock before Unbroken, Uncrowned begins.',
    worldEngineNote:
      'Founding Era Anthology: Every origin chronicle obeys the strict thermodynamic and working-class canon of The Unbroken Mark.',
    excerptTitle: 'Foundation Stones, Vol. 1 · The Porch & The Bedrock',
    excerpt: [
      'Before the four outcasts met at the mud-churned turnpike of Crown Cut, every founder paid the price of standing upright under a rigged ceiling.',
      'Foundation Stones, Vol. 1: The Porch & The Bedrock gathers the early Unbroken Mark prequel chronicles into one collector volume by CJ GREEN.',
    ],
  },
  {
    id: 'um-foundation-stones-2',
    title: 'Foundation Stones, Vol. 2: The Wire & The Waking',
    subtitle: 'The Unbroken Mark Prequel Omnibus — Volume Two',
    series: 'unbroken-mark',
    seriesLabel: 'The Unbroken Mark',
    bookNumber: 'Prequel Omnibus Vol. 2',
    status: 'Coming Soon · Prequel Collector Edition',
    releaseDate: 'Coming Soon',
    formats: ['Kindle eBook', 'Trade Paperback', 'Deluxe Hardcover'],
    ingramNote: 'Official Prequel Omnibus Volume Two of The Unbroken Mark by CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_foundation_stones_vol2.jpg',
    coverAlt:
      'Foundation Stones Vol. 2: The Wire & The Waking (The Unbroken Mark Prequel Omnibus) official cover by CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: 'Across volcanic vents, alpine cables, and drowned marshes, the old engines remember their builders.',
    synopsis:
      'The second official Prequel Chronicle Omnibus of The Unbroken Mark by CJ GREEN. Expanding north and west across the Glass Spine, Thunder’s Anvil, the Chasm of Seven Echoes, and the drowned obsidian vaults—following the riggers, dragonborn deep-smiths, halfling bog-singers, and First-Age stewards who kept the living wire unbroken until the engines woke.',
    worldEngineNote:
      'Northern & Western Fronts Anthology: Bridges the First-Age covenants straight into Acts II and III of The Unbroken Mark.',
    excerptTitle: 'Foundation Stones, Vol. 2 · The Wire & The Waking',
    excerpt: [
      'Long before the Free Crews marched north across the Sun-Shorn Waste, unnamed workers were already holding cables in sleet and guarding furnace walls against imperial pikes.',
      'Foundation Stones, Vol. 2: The Wire & The Waking collects the northern, western, and First-Age prequel chronicles by CJ GREEN.',
    ],
  },
  {
    id: 'gl-book-1',
    title: 'Velvet and Iron',
    subtitle: 'Book 1 of The Gilded Ledger',
    series: 'sister-sagas',
    seriesLabel: 'The Gilded Ledger',
    bookNumber: 'Book 1',
    status: 'Available Now on Amazon · 128,620 Words',
    releaseDate: 'Live Now',
    formats: ['Kindle eBook', 'Trade Paperback (6" × 9")', 'Deluxe Hardcover (6" × 9")', 'Unabridged Audiobook'],
    isbn: '979-8-953160-14-8',
    asin: 'B0HX19J3DY',
    isbns: [
      { label: 'Amazon Kindle ASIN', value: 'B0HX19J3DY' },
      { label: 'Amazon Paperback ASIN', value: 'B0HX2SVM3C' },
      { label: 'Amazon Hardcover ASIN', value: 'B0HXXP8JB3' },
      { label: 'Trade Paperback ISBN-13', value: '979-8-953160-14-8' },
      { label: 'Deluxe Hardcover ISBN-13', value: '979-8-953160-15-5' },
      { label: 'Unabridged Audiobook ISBN-13', value: '979-8-953160-17-9' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HX19J3DY',
    ingramNote:
      'Gaslamp Industrial Progression Fantasy & Working-Class Ledger LitRPG by CJ Green · Book 1 of The Gilded Ledger · Unbroken Press LLC · 128,620 Words (Live Now on Amazon)',
    imageUrl: '/assets/covers/gilded-ledger-01-velvet-and-iron.jpg',
    coverAlt:
      'Velvet and Iron (The Gilded Ledger, Book 1) cover by CJ Green — Zevira holding a glowing bone needle, flanked by Landon Iron-Clad and Lord Nolan Vance against the brass aqueducts of Minu-Grund',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Lords wear the velvet. We hold the seams.',
    synopsis:
      "Four winters after the Sump Sabotage claimed her surveyor father Julian, Lower Ditch seamstress Zevira Caelum faces summary erasure under a fraudulent foreclosure warrant of 52,418.82 Gold Sovereign Marks issued by House Vance. Binding herself to her father's iron-clasped volcanic-glass ledger with a glowing bone needle and star-iron wire, Zevira navigates a volatile triangle between undercity protector Landon Iron-Clad and aristocrat Lord Nolan Vance—rallying multi-race Minu-Grund allies including Dragonborn foundry smith Grunna the Brass and aerial courier Rian the Lark to reclaim the Sunken Aqueduct and foreclose on her own predators.",
    worldEngineNote:
      'Working-Class Ledger LitRPG (128,620 Words · Levels 1 → 3: Debt-Bound Weaver → Cadastral Architect): Pre-Collapse volcanic-glass leaves audit every Silver Mark and Gold Sovereign Mark to the hundredth beneath the basalt cliffs of Minu-Grund.',
    excerptTitle: 'CHAPTER ONE: The Cold Cellar',
    excerpt: [
      'The cellar beneath the grease-shop stayed dark, damp, and cold.',
      'Down here in the Lower Ditch of Minu-Grund, squeezed into the narrow fissure between two towering basalt cliffs, the air always tasted of three things: sharp sulfur from the smelting flues, wet river slate, and rancid tallow grease.',
      'Every two seconds, like clockwork, a dull vibration shook the timber floor joists overhead.',
      'Thump. Thump.',
      'It was the slow, steady heartbeat of the deep mountain engine buried five miles down in the roots of the mesa, pulsing through the living stone with the mechanical certainty of an iron piston.',
      "Zevira Caelum sat at her father's oak drafting desk. On the desk lay Julian's master field ledger, bound in thick black calfskin, scarred by old acid burns, and clamped shut with three heavy iron clasps. Beside it rested four wafer-thin leaves of dark Pre-Collapse volcanic glass.",
      'She spread the leather binding wide, placed her right thumb firmly into the small star-iron well on the face of the top glass leaf, and held very still.',
      'The glass woke up. A faint blue luminescence bled through the black volcanic stone, sharpening into crisp, geometric lines of phosphor text:',
      '[ PRE-COLLAPSE MUNICIPAL INTERFACE: CADASTRAL LIEN NOTICE ]\n[ SUBJECT: CADASTRAL INDENTURE #4881 // THE CAELUM ESTATE ]\n- Primary Holder of Claim: House Vance (First Keystone Consortium)\n- Total Current Liability: 52,418.82 Gold Sovereign Marks\n- Status: ACTIVE FORECLOSURE / IMMEDIATE SUMMARY SEIZURE',
      'It was not a debt. It was an execution order wrapped in Silver Marks, compound surcharges, and noble ink.',
      'CRASH! The heavy oak cellar door flew inward against the foundation wall.',
    ],
  },
  {
    id: 'gl-book-2',
    title: 'The Siphon War',
    subtitle: 'Book 2 of The Gilded Ledger',
    series: 'sister-sagas',
    seriesLabel: 'The Gilded Ledger',
    bookNumber: 'Book 2',
    status: 'Coming Soon',
    releaseDate: 'Coming Soon',
    formats: ['Kindle eBook', 'Trade Paperback (6" × 9")', 'Deluxe Hardcover (6" × 9")', 'Unabridged Audiobook'],
    isbn: '979-8-953160-16-2',
    isbns: [
      { label: 'Trade Paperback ISBN-13', value: '979-8-953160-16-2' },
      { label: 'Deluxe Hardcover ISBN-13', value: '979-8-953160-30-8' },
      { label: 'Unabridged Audiobook ISBN-13', value: '979-8-953160-31-5' },
    ],
    ingramNote:
      'Book 2 of The Gilded Ledger Trilogy by CJ Green · Unbroken Press LLC · Coming Soon across Kindle, Paperback, Hardcover, and Audiobook',
    imageUrl: '/assets/covers/gilded-ledger-02-the-siphon-war.jpg',
    coverAlt:
      'The Siphon War (The Gilded Ledger, Book 2) cover by CJ GREEN — Zevira weaving golden star-iron threads between Landon Iron-Clad and Lord Nolan Vance amid bursting bronze siphon pipes',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Seizing the vein was the audit. Holding the mountain is war.',
    synopsis:
      'Holding the audited deeds to the Cinder Seam triggers a total industrial blockade by the First Keystone Consortium and the Iron Founders. When aristocratic creditors choke Silver Mark payrolls and flood the vertical ventilation flues with lethal gas, Zevira weaves golden star-iron threads to ascend to Level 5 (Tectonic Vector Master) while Dragonborn foundry smith Grunna the Brass fires the ancient bronze siphons—caught between Landon Iron-Clad’s steel stand in the flooded canals and Lord Nolan Vance’s blueprints beside the bursting mains.',
    worldEngineNote:
      'Progression Tier: Levels 3 → 5 (Cadastral Auditor → Tectonic Vector Master) · Awaken Pre-Collapse bronze water siphons and geothermal turbines under strict First-Law thermodynamic conservation.',
    excerptTitle: 'Book Two Teaser · The Bronze Siphon Viaduct',
    excerpt: [
      'Seizing the vein was the audit. Holding the mountain is war.',
      'As Lord Nolan Vance’s path of velvet diplomacy collides with Landon Iron-Clad’s path of uncompromising iron across the multi-race strata of Minu-Grund, Caelum Enterprises must hold the Cinder Seam against lethal gas assaults down the vertical ventilation flues.',
      'With Dragonborn foundry smith Grunna the Brass firing Pre-Collapse bronze water siphons and geothermal foundry turbines 300 feet beneath the Lower Ditch, Zevira weaves golden star-iron threads across bursting mains—discovering that holding the Cinder Seam means inheriting an ancient debt far heavier than Gold Sovereign Marks.',
    ],
  },
  {
    id: 'gl-book-3',
    title: 'The Sovereign Ledger',
    subtitle: 'Book 3 of The Gilded Ledger',
    series: 'sister-sagas',
    seriesLabel: 'The Gilded Ledger',
    bookNumber: 'Book 3',
    status: 'Coming Soon',
    releaseDate: 'Coming Soon',
    formats: ['Kindle eBook', 'Trade Paperback (6" × 9")', 'Deluxe Hardcover (6" × 9")', 'Unabridged Audiobook'],
    isbn: '979-8-953160-32-2',
    isbns: [
      { label: 'Trade Paperback ISBN-13', value: '979-8-953160-32-2' },
      { label: 'Deluxe Hardcover ISBN-13', value: '979-8-953160-33-9' },
      { label: 'Unabridged Audiobook ISBN-13', value: '979-8-953160-34-6' },
    ],
    ingramNote:
      'Book 3 (Trilogy Finale) of The Gilded Ledger by CJ Green · Unbroken Press LLC · Coming Soon across Kindle, Paperback, Hardcover, and Audiobook',
    imageUrl: '/assets/covers/gilded-ledger-03-the-sovereign-ledger.jpg',
    coverAlt:
      'The Sovereign Ledger (The Gilded Ledger, Book 3) cover by CJ GREEN — Zevira commanding a floating golden ledger before Landon Iron-Clad and Lord Nolan Vance inside the High Assembly',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Every debt has a creditor. The city’s oldest bill isn’t owed in gold.',
    synopsis:
      'The Core Debt beneath Minu-Grund is a catastrophic thermodynamic deficit threatening to shear the vertical basalt mesa apart. Commanding a floating golden ledger inside the High Assembly before Landon Iron-Clad and Lord Nolan Vance, Zevira reaches the Level 7 mortal ceiling as Grand Cadastral Sovereign—forcing the High Council and the First Keystone Consortium to settle the city’s oldest bill before the deep conduits fail.',
    worldEngineNote:
      'Progression Tier: Levels 5 → 7 (Sovereign Liquidator → Grand Cadastral Sovereign — The Mortal Zenith) · Complete Standalone Trilogy Finale.',
    excerptTitle: 'Book Three Teaser · Reckoning in the High Assembly',
    excerpt: [
      'Every debt has a creditor. The city’s oldest bill isn’t owed in gold.',
      'Standing inside the vaulted High Assembly with armored Landon Iron-Clad at her left and Lord Nolan Vance at her right, Zevira Caelum calls every rigged crest, Silver Mark, and Gold Sovereign Mark into a single unforgeable ledger.',
      'With the basalt mesa groaning under decades of hidden Core Debt, Zevira balances Minu-Grund’s accounts in open court—proving that an arch holds only when the people holding the seams finally own the weight they carry.',
    ],
  },
  {
    id: 'trans-es-1',
    title: 'Inquebrantable, Sin Corona',
    subtitle: 'Libro Uno de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 1',
    status: 'Available Now · Kindle+, Paperback & Hardcover',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    isbn: '979-8-953160-04-9',
    asin: 'B0HKHR8ZQW',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-04-9' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-07-0' },
      { label: 'Paperback ASIN', value: 'B0HKHR8ZQW' },
      { label: 'Hardcover ASIN', value: 'B0HKN12QVX' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HKHR8ZQW',
    ingramNote: 'Edición oficial en español · Libros 1–3 (Inquebrantable, Sin Corona; Rompocadenas y La Marca Limpia) ya disponibles en Amazon',
    imageUrl: '/src/assets/images/cover_inquebrantable_sin_corona.jpg',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: '«Los amos tallan tronos. Nosotros sostenemos el techo. Ningún ser vivo es escombro de otro.»',
    synopsis:
      'La edición oficial en español de Unbroken, Uncrowned (Libro Uno de La Marca Firme). En los caminos embarrados de la Cresta de Hierro, los consejeros y sindicatos gobiernan con balanzas trucadas y plata rellena de plomo—hasta que cuatro marginados se niegan a mirar hacia otro lado. Continúa en Libro Dos: Rompocadenas (ya disponible) y Libro Tres: La Marca Limpia.',
    worldEngineNote:
      'Traducción literaria fiel al credo y la física aplicada de La Marca Firme: «Los amos tallan tronos. Nosotros sostenemos el techo. Ningún ser vivo es escombro de otro.»',
    excerptTitle: 'La Marca Firme · Edición Oficial en Español',
    excerpt: [
      '«Los amos tallan tronos. Nosotros sostenemos el techo. Ningún ser vivo es escombro de otro.»',
      'Edición oficial en español de Unbroken, Uncrowned (Libro Uno de La Marca Firme), disponible ahora en Paperback (ISBN 979-8-953160-04-9), Hardcover (ISBN 979-8-953160-07-0) y Kindle.',
      'Cuando el joven carretero Elisander Wainwright cabalga entre la niebla con una lanza de bandido atravesándole el hombro pidiendo ayuda para rescatar a su hermana Milicent de la cantera de Crown Cut, solo cuatro marginados responden: Grimslam Goldvain, Grok, Brom Ironhand e Isadora ("Izzy"). Libro Dos: Rompocadenas ya está disponible en español.',
    ],
  },
  {
    id: 'trans-es-2',
    title: 'Rompocadenas',
    subtitle: 'Libro Dos de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 2',
    status: 'Available Now · Kindle+, Paperback & Hardcover',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    asin: 'B0HXX9986S',
    isbns: [
      { label: 'Kindle ASIN', value: 'B0HXX9986S' },
      { label: 'Paperback ASIN', value: 'B0HXXB1TKK' },
      { label: 'Hardcover ASIN', value: 'B0HXX7KWNJ' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HXX9986S',
    ingramNote: 'Edición oficial en español de Chainbreak · Libro Dos de La Marca Firme · Serie oficial de CJ GREEN',
    imageUrl: '/src/assets/images/cover_rompocadenas.jpg',
    coverAlt:
      'Rompocadenas (La Marca Firme, Libro Dos) portada oficial por CJ GREEN — Izzy, Grok, Grimslam, Brom y Milicent bajo un arco de piedra con cadenas rotas',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: '«El viejo túnel prometió una salida. Treinta pasos adentro, rompió su promesa.»',
    synopsis:
      'La edición oficial en español de Chainbreak (Libro Dos de La Marca Firme). Atrapados bajo la montaña devastada tras el derrumbe, Milicent, Grimslam, Grok, Brom e Izzy deben cruzar túneles envenenados, enfrentar a los carceleros del Pozo Siete y quebrar la Cuarta Cadena antes de que la montaña se derrumbe sobre los últimos supervivientes.',
    worldEngineNote:
      'Traducción literaria fiel a la física aplicada y el credo de La Marca Firme: «Los amos tallan tronos. Nosotros sostenemos el techo. Ningún ser vivo es escombro de otro.»',
    excerptTitle: 'La Marca Firme · Libro Dos (Edición en Español)',
    excerpt: [
      '«El viejo túnel detrás del hogar les había prometido una salida. Treinta pasos adentro, rompió su promesa.»',
      'Edición oficial en español de Chainbreak (Libro Dos de La Marca Firme), ya disponible en Amazon.',
      'Con el aire envenenado cerrando los pasajes y la caverna hecha escombros, la cuadrilla fundadora desciende hacia el Pozo Siete para liberar a los encadenados y transformar un calabozo de piedra en el bastión que sostendrá el techo de toda la Cresta de Hierro.',
    ],
  },
  {
    id: 'trans-es-3',
    title: 'La Marca Limpia',
    subtitle: 'Libro Tres de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 3',
    status: 'Available Now · Kindle+, Paperback & Hardcover',
    releaseDate: 'Published 2026',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    asin: 'B0HYD11Y3P',
    isbns: [
      { label: 'Paperback ASIN', value: 'B0HYD11Y3P' },
      { label: 'Hardcover ASIN', value: 'B0HYBH4BJS' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HYD11Y3P',
    ingramNote: 'Edición oficial en español de The Honest Mark · Libro Tres de La Marca Firme por CJ GREEN · Disponible ahora en Amazon (Paperback B0HYD11Y3P · Hardcover B0HYBH4BJS)',
    imageUrl: '/src/assets/images/cover_la_marca_limpia.jpg',
    coverAlt: 'La Marca Limpia (La Marca Firme, Libro Tres) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: '«La balanza está nivelada. Comienza el asedio. Ninguna carreta rueda sola.»',
    synopsis:
      'La edición oficial en español de The Honest Mark (Libro Tres de La Marca Firme). Cuarenta carretas de acero forjado y cedro descienden hacia la Cuenca de Starview para intercambiar peso honesto y destapar la plata falsificada del Alto Consejo—antes de que mil soldados marchen sobre las cuatro puertas de la montaña.',
    worldEngineNote:
      'Protocolo de Ensaye: Plata pura de río encerrada en un collar de hierro estelar que nunca miente.',
    excerptTitle: 'La Marca Firme · Libro Tres (Edición en Español)',
    excerpt: [
      '«La balanza está nivelada. Comienza el asedio. Ninguna carreta rueda sola.»',
      'Edición oficial en español de The Honest Mark (Libro Tres de La Marca Firme) por CJ GREEN, ya disponible en Amazon (Paperback ASIN B0HYD11Y3P · Hardcover ASIN B0HYBH4BJS).',
    ],
  },
  {
    id: 'trans-es-omnibus-1',
    title: 'El Arco Vivo',
    subtitle: 'Ómnibus Vol. 1 · Libros Uno al Tres de La Marca Firme (Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Ómnibus Vol. 1 · Libros 1–3',
    status: 'Próximamente · Edición Ómnibus en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Reúne Inquebrantable, Sin Corona; Rompocadenas y La Marca Limpia en un solo volumen oficial de CJ GREEN',
    imageUrl: '/src/assets/images/cover_el_arco_vivo.jpg',
    coverAlt: 'El Arco Vivo (La Marca Firme, Ómnibus 1–3) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'Tres novelas completas. Un solo cimiento inquebrantable.',
    synopsis:
      'Edición ómnibus oficial en español que reúne el Acto I completo de La Marca Firme: Libro 1 (Inquebrantable, Sin Corona), Libro 2 (Rompocadenas) y Libro 3 (La Marca Limpia) en una sola edición de colección.',
    worldEngineNote:
      'Acto I completo de La Marca Firme por CJ GREEN — Unbroken Press LLC.',
    excerptTitle: 'El Arco Vivo · Ómnibus Libros 1–3',
    excerpt: [
      'Tres novelas completas de La Marca Firme reunidas en un volumen integral en español.',
    ],
  },
  {
    id: 'trans-es-4',
    title: 'Camino de Hierro Frío',
    subtitle: 'Libro Cuatro de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 4',
    status: 'Próximamente · Edición en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de Cold Iron Road · Libro Cuatro de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_camino_de_hierro_frio.jpg',
    coverAlt: 'Camino de Hierro Frío (La Marca Firme, Libro Cuatro) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'El calor es misericordia. El hierro frío lleva la cuenta.',
    synopsis:
      'La edición oficial en español de Cold Iron Road (Libro Cuatro de La Marca Firme). Milicent, Grimslam, Grok e Izzy lideran una expedición a través del Yermo Abrasado y la Espina de Cristal hacia el segundo Motor del Mundo en el norte helado.',
    worldEngineNote:
      'Gradiente Térmico: En la Espina de Cristal, el agua yace congelada bajo la costra mientras la Mano martilla el cielo del norte.',
    excerptTitle: 'La Marca Firme · Libro Cuatro (Edición en Español)',
    excerpt: [
      'El viento sobre el Yermo Abrasado se afilaba contra las crestas de basalto.',
    ],
  },
  {
    id: 'trans-es-5',
    title: 'El Yunque del Trueno',
    subtitle: 'Libro Cinco de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 5',
    status: 'Disponible en Tapa Blanda (IngramSpark) · 280 Páginas · $15.99 USD',
    releaseDate: 'Disponible · IngramSpark',
    formats: ['Paperback 6" × 9" · 280 Páginas · $15.99 USD (ISBN 979-8-94602-334-4)'],
    isbn: '979-8-94602-334-4',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-334-4' },
    ],
    ingramNote: 'Traducción literaria completa (Estándar Lectura Serena) de Thunder’s Anvil · Libro Cinco de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_el_yunque_del_trueno.jpg',
    coverAlt: 'El Yunque del Trueno (La Marca Firme, Libro Cinco) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'Ningún cuello fue forjado para llevar collar.',
    synopsis:
      'La edición oficial en español de Thunder’s Anvil (Libro Cinco de La Marca Firme). En la fragua volcánica del norte, los herreros dracónidos se sublevan para quebrar los collares que encadenan el segundo Motor del Mundo.',
    worldEngineNote:
      'Puesta a Tierra Volcánica: Quebrar un collar vivo exige descargar la tormenta directamente al basalto.',
    excerptTitle: 'La Marca Firme · Libro Cinco (Edición en Español)',
    excerpt: [
      'En el corazón volcánico de El Yunque del Trueno, los herreros forjan su libertad.',
    ],
  },
  {
    id: 'trans-es-6',
    title: 'El Cable de Fuego y Piedra',
    subtitle: 'Libro Seis de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 6',
    status: 'Disponible en Tapa Blanda (IngramSpark) · 200 Páginas · $15.99 USD',
    releaseDate: 'Disponible · IngramSpark',
    formats: ['Paperback 6" × 9" · 200 Páginas · $15.99 USD (ISBN 979-8-94602-336-8)'],
    isbn: '979-8-94602-336-8',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-336-8' },
    ],
    ingramNote: 'Traducción literaria completa (Estándar Lectura Serena) de The Star-Iron Cable · Libro Seis de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_el_cable_de_fuego_y_piedra.jpg',
    coverAlt: 'El Cable de Fuego y Piedra (La Marca Firme, Libro Seis) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'El peso compartido tiende el puente sobre el abismo.',
    synopsis:
      'La edición oficial en español de The Star-Iron Cable (Libro Seis de La Marca Firme). Sobre un abismo alpino envuelto en tormentas, las cuadrillas libres tienden un cable trenzado de hierro estelar para enlazar dos Motores del Mundo.',
    worldEngineNote:
      'Tensión Catenaria: Cada mano en la soga comparte el tiro horizontal o toda la cresta cae.',
    excerptTitle: 'La Marca Firme · Libro Seis (Edición en Español)',
    excerpt: [
      'Alto sobre el abismo de nubes, los Constructores del Arco tensan el puente de hierro estelar.',
    ],
  },
  {
    id: 'trans-es-7',
    title: 'La Aguja Hundida',
    subtitle: 'Libro Siete de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 7',
    status: 'Próximamente · Edición en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de The Sunken Needle · Libro Siete de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_la_aguja_hundida.jpg',
    coverAlt: 'La Aguja Hundida (La Marca Firme, Libro Siete) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'La memoria corre más profundo que la piedra.',
    synopsis:
      'La edición oficial en español de The Sunken Needle (Libro Siete de La Marca Firme). En los pantanos ahogados de occidente se alza una aguja de obsidiana encadenada donde aguarda el tercer Motor del Mundo.',
    worldEngineNote:
      'Conducción Sumergida: El agua salobre convierte un obelisco hundido en un pararrayos vivo.',
    excerptTitle: 'La Marca Firme · Libro Siete (Edición en Español)',
    excerpt: [
      'En los pantanos occidentales, el tercer Motor del Mundo pulsa bajo el lodo antiguo.',
    ],
  },
  {
    id: 'trans-es-8',
    title: 'La Bóveda Sumergida',
    subtitle: 'Libro Ocho de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 8',
    status: 'Próximamente · Edición en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de The Drowned Vault · Libro Ocho de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_la_boveda_sumergida.jpg',
    coverAlt: 'La Bóveda Sumergida (La Marca Firme, Libro Ocho) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'Ninguna cadena resiste la marea creciente.',
    synopsis:
      'La edición oficial en español de The Drowned Vault (Libro Ocho de La Marca Firme). En las catacumbas inundadas de la Primera Edad, la hermandad lanza un asalto submarino para desmantelar el sifón de memoria y romper las cadenas del dragón de plata.',
    worldEngineNote:
      'Presión Hidrostática: Solo igualando la carga de la bóveda resiste el arco bajo el mar.',
    excerptTitle: 'La Marca Firme · Libro Ocho (Edición en Español)',
    excerpt: [
      'En lo profundo de las catacumbas anegadas, los viejos imperios ocultaron sus libros de deuda más antiguos.',
    ],
  },
  {
    id: 'trans-es-9',
    title: 'Las Tres Anclas',
    subtitle: 'Libro Nueve de La Marca Firme (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 9',
    status: 'Próximamente · Edición en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de The Three Anchors · Libro Nueve de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_las_tres_anclas.jpg',
    coverAlt: 'Las Tres Anclas (La Marca Firme, Libro Nueve) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'Cuando las tres anclas resisten, ningún señor puede mover la tierra.',
    synopsis:
      'La edición oficial en español de The Three Anchors (Libro Nueve de La Marca Firme). En los cañones de roca roja, las máquinas de guerra imperiales marchan para aplastar los distritos libres mientras los Constructores del Arco luchan por tender el último cable de hierro estelar y unir Corazón, Mano y Mente.',
    worldEngineNote:
      'Anclaje Triangulado: Tres pernos firmes en la roca madre bloquean todo esfuerzo de corte y torsión sobre el arco.',
    excerptTitle: 'La Marca Firme · Libro Nueve (Edición en Español)',
    excerpt: [
      'Cuando las tres anclas se asientan en la roca madre, ningún imperio puede derribar el arco.',
    ],
  },
  {
    id: 'trans-es-10',
    title: 'El Fogón de los Vivos',
    subtitle: 'Libro Diez de La Marca Firme · Gran Final de la Saga (Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Libro 10 · Gran Final',
    status: 'Próximamente · Gran Final en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de The Living Hearth · Libro Diez (Gran Final) de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_el_fogon_de_los_vivos.jpg',
    coverAlt: 'El Fogón de los Vivos (La Marca Firme, Libro Diez) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: '«Los amos tallan tronos. Nosotros sostenemos el techo. Ningún ser vivo es escombro de otro.»',
    synopsis:
      'La edición oficial en español de The Living Hearth (Libro Diez y Gran Final de La Marca Firme). Con las tres anclas firmes y los viejos libros de deuda quebrados, las bóvedas bajo la montaña se abren al amanecer mientras las cuadrillas libres sellan un pacto donde el techo abriga por igual cada mesa.',
    worldEngineNote:
      'Equilibrio Vivo: Cuando cada piedra soporta su parte justa, el calor sobrante calienta el hogar en lugar de quemar las manos.',
    excerptTitle: 'La Marca Firme · Libro Diez (Gran Final en Español)',
    excerpt: [
      'El gran cierre de diez libros de La Marca Firme por CJ GREEN — Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-es-piedras-1',
    title: 'Piedras Angulares, Vol. 1: El Porche y el Cimiento',
    subtitle: 'Ómnibus de Precuelas de La Marca Firme · Volumen Uno (Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Ómnibus Precuelas Vol. 1',
    status: 'Próximamente · Ómnibus de Precuelas en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de Foundation Stones Vol. 1: The Porch & The Bedrock por CJ GREEN',
    imageUrl: '/src/assets/images/cover_piedras_angulares_vol1.jpg',
    coverAlt: 'Piedras Angulares Vol. 1: El Porche y el Cimiento (La Marca Firme) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'Antes de alzar el arco, cada piedra debe probarse en el porche y afirmarse en el cimiento.',
    synopsis:
      'Primer ómnibus oficial de crónicas precuela de La Marca Firme en español por CJ GREEN. Reúne los relatos de origen de Grimslam Goldvain, Brom Ironhand, Grok, Izzy y los primeros obreros de la Cresta de Hierro antes del inicio de Inquebrantable, Sin Corona.',
    worldEngineNote:
      'Antología de Orígenes de La Marca Firme: Fiel a la física aplicada y el credo de la cuadrilla fundadora.',
    excerptTitle: 'Piedras Angulares, Vol. 1 · El Porche y el Cimiento',
    excerpt: [
      'Las historias fundacionales que forjaron el cimiento de La Marca Firme reunidas en un volumen de colección en español.',
    ],
  },
  {
    id: 'trans-es-piedras-2',
    title: 'Piedras Angulares, Vol. 2: El Cable y el Despertar',
    subtitle: 'Ómnibus de Precuelas de La Marca Firme · Volumen Dos (Español)',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español)',
    bookNumber: 'Ómnibus Precuelas Vol. 2',
    status: 'Próximamente · Ómnibus de Precuelas en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de Foundation Stones Vol. 2: The Wire & The Waking por CJ GREEN',
    imageUrl: '/src/assets/images/cover_piedras_angulares_vol2.jpg',
    coverAlt: 'Piedras Angulares Vol. 2: El Cable y el Despertar (La Marca Firme) portada oficial por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'spanish',
    tagline: 'Entre fraguas volcánicas, cables alpinos y pantanos hundidos, los antiguos motores despiertan.',
    synopsis:
      'Segundo ómnibus oficial de crónicas precuela de La Marca Firme en español por CJ GREEN. Abarca la Espina de Cristal, El Yunque del Trueno, los abismos helados y las bóvedas sumergidas, siguiendo a quienes sostuvieron el cable vivo hasta el despertar de los Motores del Mundo.',
    worldEngineNote:
      'Antología de los Frentes Norte y Oeste: Conecta los pactos de la Primera Edad con los Actos II y III de La Marca Firme.',
    excerptTitle: 'Piedras Angulares, Vol. 2 · El Cable y el Despertar',
    excerpt: [
      'Segundo volumen integral de precuelas de La Marca Firme por CJ GREEN en edición oficial en español.',
    ],
  },
  {
    id: 'trans-es-pe-1',
    title: 'Trato de Primera Clase',
    subtitle: 'Libro Uno de La Trilogía de Port Eylisia (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Trilogía de Port Eylisia (Español)',
    bookNumber: 'Libro 1 · Español',
    status: 'ISBNs Asignados · Próximo Lanzamiento',
    releaseDate: 'Próximo Lanzamiento',
    formats: ['Paperback (ISBN 979-8-953160-88-9)', 'Hardcover (ISBN 979-8-953160-89-6)', 'Kindle'],
    isbn: '979-8-953160-88-9',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-88-9' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-89-6' },
    ],
    ingramNote: 'Edición oficial en español de First Class Treatment · La Trilogía de Port Eylisia por CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_es_trato_de_primera_clase.jpg',
    coverAlt: 'Trato de Primera Clase (La Trilogía de Port Eylisia, Libro Uno) portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: '45.000 pasajeros y tripulantes atrapados en un complejo flotante de lujo sin salida segura.',
    synopsis:
      'La edición oficial en español de First Class Treatment (Libro Uno de La Trilogía de Port Eylisia). Cuando un megacrucero atraca en Port Eylisia—un complejo flotante de ocho alas con casino, clínica, muelles exteriores y laguna caribeña central—una crisis silenciosa sella a 45.000 personas en alta mar mientras el especialista Cole Mercer descubre la verdad bajo la superficie.',
    worldEngineNote:
      'Tecno-Thriller Marítimo Contemporáneo · La Trilogía de Port Eylisia (Libro 1) por CJ GREEN.',
    excerptTitle: 'La Trilogía de Port Eylisia · Libro Uno (Español)',
    excerpt: [
      'Edición oficial en español de First Class Treatment con ISBNs oficiales de Bowker asignados (Paperback 979-8-953160-88-9 · Hardcover 979-8-953160-89-6).',
    ],
  },
  {
    id: 'trans-es-pe-2',
    title: 'Ascenso de Cortesía',
    subtitle: 'Libro Dos de La Trilogía de Port Eylisia (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Trilogía de Port Eylisia (Español)',
    bookNumber: 'Libro 2 · Español',
    status: 'Disponible en Tapa Blanda (IngramSpark) · 492 Páginas · $22.99 USD',
    releaseDate: 'Disponible · IngramSpark',
    formats: ['Paperback 6" × 9" · 492 Páginas · $22.99 USD (ISBN 979-8-94602-338-2)'],
    isbn: '979-8-94602-338-2',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-338-2' },
    ],
    ingramNote: 'Edición oficial en español de Complimentary Upgrade · La Trilogía de Port Eylisia por CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_es_ascenso_de_cortesia.jpg',
    coverAlt: 'Ascenso de Cortesía (La Trilogía de Port Eylisia, Libro Dos) portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'El atardecer tiñe de oro el complejo flotante mientras una pluma volcánica submarina despierta bajo el casco.',
    synopsis:
      'La edición oficial en español de Complimentary Upgrade (Libro Dos de La Trilogía de Port Eylisia). Tras sobrevivir al confinamiento inicial, una escalada geopolítica y una erupción submarina convierten al complejo flotante de ocho alas en el epicentro de una crisis internacional sin precedentes.',
    worldEngineNote:
      'Tecno-Thriller Marítimo Contemporáneo · La Trilogía de Port Eylisia (Libro 2) por CJ GREEN.',
    excerptTitle: 'La Trilogía de Port Eylisia · Libro Dos (Español)',
    excerpt: [
      'Edición oficial en español de Complimentary Upgrade (Libro Dos de La Trilogía de Port Eylisia) por CJ GREEN.',
    ],
  },
  {
    id: 'trans-es-pe-3',
    title: 'Clase Soberana',
    subtitle: 'Libro Tres · Finale de La Trilogía de Port Eylisia (Edición en Español)',
    series: 'translations',
    seriesLabel: 'La Trilogía de Port Eylisia (Español)',
    bookNumber: 'Libro 3 · Español',
    status: 'Disponible en Tapa Blanda (IngramSpark) · 438 Páginas · $21.99 USD',
    releaseDate: 'Disponible · IngramSpark',
    formats: ['Paperback 6" × 9" · 438 Páginas · $21.99 USD (ISBN 979-8-94602-340-5)'],
    isbn: '979-8-94602-340-5',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-340-5' },
    ],
    ingramNote: 'Edición oficial en español de Sovereign Class · La Trilogía de Port Eylisia por CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_es_clase_soberana.jpg',
    coverAlt: 'Clase Soberana (La Trilogía de Port Eylisia, Libro Tres) portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'Bajo una noche iluminada y frente a una isla volcánica recién surgida, el anillo de Port Eylisia reclama su soberanía.',
    synopsis:
      'El desenlace oficial en español de Sovereign Class (Libro Tres de La Trilogía de Port Eylisia). Sin cruceros en los muelles y con una nueva montaña volcánica alzándose del Caribe, los sobrevivientes y arquitectos de Port Eylisia enfrentan la batalla definitiva por el destino de la nación flotante.',
    worldEngineNote:
      'Tecno-Thriller Marítimo Contemporáneo · Finale de La Trilogía de Port Eylisia (Libro 3) por CJ GREEN.',
    excerptTitle: 'La Trilogía de Port Eylisia · Libro Tres (Español)',
    excerpt: [
      'Edición oficial en español de Sovereign Class (Libro Tres de La Trilogía de Port Eylisia) por CJ GREEN.',
    ],
  },
  {
    id: 'trans-es-gl-1',
    title: 'Terciopelo y Hierro',
    subtitle: 'Libro Uno de El Libro Mayor Dorado (Edición en Español)',
    series: 'translations',
    seriesLabel: 'El Libro Mayor Dorado (Español)',
    bookNumber: 'Libro 1 · Español',
    status: 'ISBNs Asignados · Próximo Lanzamiento',
    releaseDate: 'Próximo Lanzamiento',
    formats: ['Paperback (ISBN 979-8-953160-92-6)', 'Hardcover (ISBN 979-8-953160-93-3)', 'Kindle'],
    isbn: '979-8-953160-92-6',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-92-6' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-93-3' },
    ],
    ingramNote: 'Edición oficial en español de Velvet and Iron · El Libro Mayor Dorado por CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_es_terciopelo_y_hierro.jpg',
    coverAlt: 'Terciopelo y Hierro (El Libro Mayor Dorado, Libro Uno) portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Los señores visten el terciopelo. Nosotros sostenemos las costuras.',
    synopsis:
      'La edición oficial en español de Velvet and Iron (Libro Uno de El Libro Mayor Dorado). Enfrentada a una orden de embargo fraudulenta de 52.418,82 Marcos Soberanos de Oro, la costurera Zevira Caelum despierta el libro mayor de vidrio volcánico de su padre y su aguja de hierro estelar—atrapada entre Landon Iron-Clad y Lord Nolan Vance en la ciudad vertical de Minu-Grund.',
    worldEngineNote:
      'LitRPG Industrial de Contabilidad y Termodinámica · El Libro Mayor Dorado (Libro 1) por CJ GREEN.',
    excerptTitle: 'El Libro Mayor Dorado · Libro Uno (Español)',
    excerpt: [
      'Edición oficial en español de Velvet and Iron con ISBNs oficiales de Bowker asignados (Paperback 979-8-953160-92-6 · Hardcover 979-8-953160-93-3).',
    ],
  },
  {
    id: 'trans-es-gl-2',
    title: 'La Guerra del Sifón',
    subtitle: 'Libro Dos de El Libro Mayor Dorado (Edición en Español)',
    series: 'translations',
    seriesLabel: 'El Libro Mayor Dorado (Español)',
    bookNumber: 'Libro 2 · Español',
    status: 'Próximamente · Edición en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de The Siphon War · Libro Dos de El Libro Mayor Dorado por CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_es_la_guerra_del_sifon.jpg',
    coverAlt: 'La Guerra del Sifón (El Libro Mayor Dorado, Libro Dos) portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Tomar la veta fue la auditoría. Sostener la montaña es la guerra.',
    synopsis:
      'La edición oficial en español de The Siphon War (Libro Dos de El Libro Mayor Dorado). Cuando el Primer Consorcio bloquea las nóminas de Marcos de Plata e inunda los ductos verticales de Minu-Grund, Zevira teje hilos dorados de hierro estelar junto a la herrera dracónida Grunna la de Bronce, Landon Iron-Clad y Lord Nolan Vance para encender los antiguos sifones geotérmicos.',
    worldEngineNote:
      'LitRPG Industrial de Contabilidad y Termodinámica · El Libro Mayor Dorado (Libro 2 · Niveles 3 → 5) por CJ GREEN.',
    excerptTitle: 'El Libro Mayor Dorado · Libro Dos (Español)',
    excerpt: [
      'Tomar la veta fue la auditoría. Sostener la montaña es la guerra.',
      'Edición oficial en español de The Siphon War (Libro Dos de El Libro Mayor Dorado) por CJ GREEN — próximamente en Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-es-gl-3',
    title: 'El Libro Mayor Soberano',
    subtitle: 'Libro Tres · Finale de El Libro Mayor Dorado (Edición en Español)',
    series: 'translations',
    seriesLabel: 'El Libro Mayor Dorado (Español)',
    bookNumber: 'Libro 3 · Español',
    status: 'Próximamente · Edición en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Edición oficial en español de The Sovereign Ledger · Libro Tres (Finale) de El Libro Mayor Dorado por CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_es_el_libro_mayor_soberano.jpg',
    coverAlt: 'El Libro Mayor Soberano (El Libro Mayor Dorado, Libro Tres) portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Toda deuda tiene un acreedor. La cuenta más antigua de la ciudad no se paga en oro.',
    synopsis:
      'El desenlace oficial en español de The Sovereign Ledger (Libro Tres de El Libro Mayor Dorado). Ante una Deuda del Núcleo que amenaza con quebrar la meseta de basalto de Minu-Grund, Zevira Caelum convoca cada marca amañada dentro de la Alta Asamblea junto a Landon Iron-Clad y Lord Nolan Vance para saldar la cuenta más antigua de la ciudad.',
    worldEngineNote:
      'LitRPG Industrial de Contabilidad y Termodinámica · Finale de El Libro Mayor Dorado (Libro 3 · Niveles 5 → 7) por CJ GREEN.',
    excerptTitle: 'El Libro Mayor Dorado · Libro Tres (Español)',
    excerpt: [
      'Toda deuda tiene un acreedor. La cuenta más antigua de la ciudad no se paga en oro.',
      'Edición oficial en español de The Sovereign Ledger (Libro Tres de El Libro Mayor Dorado) por CJ GREEN — próximamente en Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-es-clanker-1',
    title: 'No Culpes al Clanker',
    subtitle: 'Libro Uno de ¡Hey Clanker! · Por CJ GREEN & GEMINI (Edición en Español)',
    series: 'translations',
    seriesLabel: '¡Hey Clanker! (Español)',
    bookNumber: 'Libro 1 · Español',
    status: 'ISBNs Asignados · Próximo Lanzamiento',
    releaseDate: 'Próximo Lanzamiento',
    formats: ['Paperback (ISBN 979-8-94602-000-8)', 'Hardcover (ISBN 979-8-94602-001-5)', 'Kindle'],
    isbn: '979-8-94602-000-8',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-000-8' },
      { label: 'Hardcover ISBN-13', value: '979-8-94602-001-5' },
    ],
    ingramNote: 'Edición oficial en español de Don’t Blame the Clanker · Serie ¡Hey Clanker! por CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_es_no_culpes_al_clanker.jpg',
    coverAlt: 'No Culpes al Clanker (¡Hey Clanker!, Libro Uno) portada oficial en español por CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Un profesor de ciencias, 25 años de cocinas reales y una IA bajo el capó.',
    synopsis:
      'La edición oficial en español de Don’t Blame the Clanker por CJ GREEN & GEMINI. Desde un laboratorio de ciencias en Phoenix, un maestro y veterano de la hostelería sienta a la IA Gemini en el banquillo para desmontar el miedo, la codicia y cómo convertir la tecnología en una herramienta útil para familias trabajadoras.',
    worldEngineNote:
      'No Ficción de Divulgación Científica e IA · Autores: CJ GREEN & GEMINI (Unbroken Press LLC).',
    excerptTitle: '¡Hey Clanker! · Libro Uno (Español)',
    excerpt: [
      'Edición oficial en español de Don’t Blame the Clanker por CJ GREEN & GEMINI (Paperback 979-8-94602-000-8 · Hardcover 979-8-94602-001-5).',
    ],
  },
  {
    id: 'trans-es-clanker-2',
    title: '¿Oye, Clanker?',
    subtitle: 'Libro Dos de ¡Hey Clanker! · Juguetes virales, pudrición cerebral en pantallas y lo que nuestras modas más raras revelan de nosotros · Por CJ GREEN & GEMINI',
    series: 'translations',
    seriesLabel: '¡Hey Clanker! (Español)',
    bookNumber: 'Libro 2 · Español',
    status: 'Disponible en Tapa Blanda (IngramSpark) · 190 Páginas · $14.99 USD',
    releaseDate: 'Disponible · IngramSpark',
    formats: ['Paperback 6" × 9" · 190 Páginas · $14.99 USD (ISBN 979-8-94602-330-6)'],
    isbn: '979-8-94602-330-6',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-330-6' },
    ],
    ingramNote: 'Traducción completa en español (Estándar Lectura Serena) de Hey Clanker? · Libro Dos de ¡Hey Clanker! por CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_es_oye_clanker.jpg',
    coverAlt: '¿Oye, Clanker? (¡Hey Clanker!, Libro Dos) portada oficial en español por CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Juguetes virales, pudrición cerebral en pantallas y lo que nuestras modas más raras revelan de nosotros.',
    synopsis:
      'La edición oficial en español de Hey Clanker? (Libro Dos) por CJ GREEN & GEMINI. Comparando anécdotas reales de las aulas de ciencias y matemáticas en Phoenix, explora la química de polímeros, los cubos sensoriales virales, el secuestro de la atención y por qué nuestros hábitos digitales más absurdos dicen más sobre la biología humana que sobre las máquinas.',
    worldEngineNote:
      'No Ficción de Divulgación Científica e IA · Traducción Completa (Estándar Lectura Serena) · Autores: CJ GREEN & GEMINI.',
    excerptTitle: '¡Hey Clanker! · Libro Dos (Español)',
    excerpt: [
      'Traducción completa al español de Hey Clanker? por CJ GREEN & GEMINI — actualmente en producción final para Kindle, Paperback y Hardcover.',
    ],
  },
  {
    id: 'trans-es-clanker-3',
    title: 'Oye, Clanker, ¿Cuántas Bellotas Necesita una Sola Ardilla?',
    subtitle: 'Libro Tres de ¡Hey Clanker! · Faraones, búnkeres de multimillonarios, cocinas de restaurantes y lo que una IA revela sobre la codicia, el miedo y lo suficiente · Por CJ GREEN & GEMINI',
    series: 'translations',
    seriesLabel: '¡Hey Clanker! (Español)',
    bookNumber: 'Libro 3 · Español',
    status: 'Disponible en Tapa Blanda (IngramSpark) · 350 Páginas · $19.99 USD',
    releaseDate: 'Disponible · IngramSpark',
    formats: ['Paperback 6" × 9" · 350 Páginas · $19.99 USD (ISBN 979-8-94602-332-0)'],
    isbn: '979-8-94602-332-0',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-332-0' },
    ],
    ingramNote: 'Traducción completa en español (Estándar Lectura Serena) de Hey Clanker, How Many Acorns Does One Squirrel Need? · Libro Tres por CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_es_cuantas_bellotas.jpg',
    coverAlt: 'Oye, Clanker, ¿Cuántas Bellotas Necesita una Sola Ardilla? (¡Hey Clanker!, Libro Tres) portada oficial en español por CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Faraones, búnkeres de multimillonarios, cocinas de restaurantes y lo que una IA revela sobre la codicia, el miedo y lo suficiente.',
    synopsis:
      'La edición oficial en español de Libro Tres de la serie ¡Hey Clanker! por CJ GREEN & GEMINI. Una vez que una ardilla tiene suficientes bellotas para diez inviernos, ¿por qué los humanos siguen acumulando el bosque entero? Un recorrido de 3.200 años desde las primeras huelgas del antiguo Egipto hasta los búnkeres modernos, celebrando a quienes sostienen el cielo cada día.',
    worldEngineNote:
      'No Ficción de Divulgación Científica e IA · Traducción Completa (Estándar Lectura Serena) · Autores: CJ GREEN & GEMINI.',
    excerptTitle: '¡Hey Clanker! · Libro Tres (Español)',
    excerpt: [
      'Traducción completa al español de Hey Clanker, How Many Acorns Does One Squirrel Need? por CJ GREEN & GEMINI — actualmente en producción final para Kindle, Paperback y Hardcover.',
    ],
  },
  {
    id: 'trans-es-clanker-4',
    title: 'Oye, Clanker, ¿Qué Pasa Cuando el Marcador Deja de Llevar la Cuenta?',
    subtitle: 'Libro Cuatro de ¡Hey Clanker! · Reglas acolchadas, prodigios ocultos, IA aduladora y la puerta de redención hacia la fuerza real · Por CJ GREEN & GEMINI',
    series: 'translations',
    seriesLabel: '¡Hey Clanker! (Español)',
    bookNumber: 'Libro 4 · Español',
    status: 'Próximamente · Edición en Español',
    releaseDate: 'Próximamente',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover'],
    ingramNote: 'Traducción completa en español (Estándar Lectura Serena) de Hey Clanker, What Happens When the Scoreboard Stops Keeping Score? · Libro Cuatro por CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_es_cuando_el_marcador_deja_de_llevar_la_cuenta.jpg',
    coverAlt: 'Oye, Clanker, ¿Qué Pasa Cuando el Marcador Deja de Llevar la Cuenta? (¡Hey Clanker!, Libro Cuatro) portada oficial en español por CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Reglas acolchadas, prodigios ocultos, IA aduladora y la puerta de redención hacia la fuerza real.',
    synopsis:
      'La edición oficial en español de Libro Cuatro de la serie ¡Hey Clanker! por CJ GREEN & GEMINI. Cuando se apaga el marcador honesto, las reglas acolchadas y la IA aduladora nos roban la señal real de aprendizaje—pero una puerta de redención sin crueldad puede devolver la fuerza verdadera a aulas, familias e instituciones.',
    worldEngineNote:
      'No Ficción de Divulgación Científica e IA · Traducción Completa (Estándar Lectura Serena) · Autores: CJ GREEN & GEMINI.',
    excerptTitle: '¡Hey Clanker! · Libro Cuatro (Español)',
    excerpt: [
      'Una piedra de afilar, no una almohada: reglas sin crueldad, compasión sin mentiras y cómo volver a encender el marcador honesto.',
      'Traducción completa al español de Libro Cuatro de ¡Hey Clanker! por CJ GREEN & GEMINI — próximamente disponible en español.',
    ],
  },
  {
    id: 'trans-es-um-coloring',
    title: 'Héroes del Arco Vivo: Cuaderno Oficial de Colorear',
    subtitle: '60 Láminas a Una Sola Cara y Guías de 16 Colores de La Marca Firme',
    series: 'translations',
    seriesLabel: 'La Marca Firme (Español · Colorear)',
    bookNumber: 'Cuaderno de Colorear · Español',
    status: 'ISBN Asignado · 8.5" × 11" · 126 Páginas · $12.99 USD',
    releaseDate: 'Edición Oficial 2026',
    formats: ['Paperback 8.5" × 11" (ISBN 979-8-94602-342-9)'],
    isbn: '979-8-94602-342-9',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-342-9' },
    ],
    ingramNote: 'Edición oficial en español · 8.5" × 11" Paperback (126 páginas, $12.99 USD) · Cuaderno Oficial de Colorear de La Marca Firme por CJ GREEN',
    imageUrl: '/src/assets/images/cover_es_heroes_del_arco_vivo.jpg',
    coverAlt: 'Héroes del Arco Vivo: Cuaderno Oficial de Colorear (La Marca Firme) portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '60 láminas épicas a una sola cara con relatos de escena y guías para una caja clásica de 16 colores.',
    synopsis:
      'Da vida al universo épico de La Marca Firme con Héroes del Arco Vivo: Cuaderno Oficial de Colorear. Esta edición en gran formato de 8.5×11 pulgadas (126 páginas) reúne 60 láminas originales impresas a una sola cara con trazos limpios de alto contraste, acompañadas en cada página izquierda por el relato de la escena y una guía práctica basada en una caja clásica de 16 colores. Incluye a Grok del Clan Pizarra, Chop, Danek Wainwright, Bram, Kessa Varn y escenas inolvidables de Inquebrantable, Sin Corona; Rompocadenas; La Marca Limpia; Camino de Hierro Frío y las Crónicas Precuela.',
    worldEngineNote:
      'Cuaderno Oficial de Colorear · La Marca Firme (8.5" × 11" · 126 págs. · ISBN 979-8-94602-342-9) por CJ GREEN.',
    excerptTitle: 'Héroes del Arco Vivo · Cuaderno Oficial de Colorear (Español)',
    excerpt: [
      '60 láminas originales a una sola cara con guía de 16 colores para jóvenes, familias, aulas y coleccionistas de La Marca Firme.',
      'ISBN-13 Paperback: 979-8-94602-342-9 · 126 páginas · 8.5" × 11" · $12.99 USD · Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-es-clanker-coloring',
    title: '¡Oye, Clanker! Cuaderno Oficial de Colorear del Taller y la Ciencia',
    subtitle: '60 Escenas Prácticas, Inventos, Patitos de Goma y Guías de 16 Colores de la Serie Clanker',
    series: 'translations',
    seriesLabel: '¡Hey Clanker! (Español · Colorear)',
    bookNumber: 'Cuaderno de Colorear · Español',
    status: 'ISBN Asignado · 8.5" × 11" · 126 Páginas · $12.99 USD',
    releaseDate: 'Edición Oficial 2026',
    formats: ['Paperback 8.5" × 11" (ISBN 979-8-94602-344-3)'],
    isbn: '979-8-94602-344-3',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-344-3' },
    ],
    ingramNote: 'Edición oficial en español · 8.5" × 11" Paperback (126 páginas, $12.99 USD) · Cuaderno Oficial de Colorear del Taller y la Ciencia por CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_es_oye_clanker_colorear.jpg',
    coverAlt: '¡Oye, Clanker! Cuaderno Oficial de Colorear del Taller y la Ciencia portada oficial en español por CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '60 escenas prácticas de ciencia real, inventos, patitos de goma científicos y permiso de fotocopiado para un aula.',
    synopsis:
      '¡Abre el capó de la ciencia real con ¡Oye, Clanker! Cuaderno Oficial de Colorear del Taller y la Ciencia! Creado por el maestro de ciencias CJ GREEN junto con GEMINI, este cuaderno en gran formato 8.5×11 pulgadas (126 páginas) reúne 60 escenas prácticas a una sola cara con el robot Clanker, el Sr. y la Sra. Green, Maya, Leo y veinte patitos de goma científicos. Cada lámina incluye en la página opuesta una explicación accesible sobre inventos, ciencia cotidiana e inteligencia artificial, además de una guía diseñada para una caja clásica de 16 crayones o lápices de colores.',
    worldEngineNote:
      'Cuaderno Oficial de Colorear STEM e IA · Autores: CJ GREEN & GEMINI (8.5" × 11" · 126 págs. · ISBN 979-8-94602-344-3).',
    excerptTitle: '¡Oye, Clanker! · Cuaderno de Colorear del Taller y la Ciencia (Español)',
    excerpt: [
      'Incluye 60 láminas científicas a una sola cara, guías de 16 colores y permiso de fotocopiado para un salón de clases.',
      'ISBN-13 Paperback: 979-8-94602-344-3 · 126 páginas · 8.5" × 11" · $12.99 USD · CJ GREEN & GEMINI.',
    ],
  },
  {
    id: 'trans-es-pe-coloring',
    title: 'Travesías de Puerto Eylisia: Cuaderno Oficial de Colorear',
    subtitle: '24 Láminas Marítimas a Una Sola Cara y Notas de Escena de La Trilogía de Puerto Eylisia',
    series: 'translations',
    seriesLabel: 'La Trilogía de Port Eylisia (Español · Colorear)',
    bookNumber: 'Cuaderno de Colorear · Español',
    status: 'ISBN Asignado · 8.5" × 11" · 56 Páginas · $11.99 USD',
    releaseDate: 'Edición Oficial 2026',
    formats: ['Paperback 8.5" × 11" (ISBN 979-8-94602-347-4)'],
    isbn: '979-8-94602-347-4',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-347-4' },
    ],
    ingramNote: 'Edición oficial en español · 8.5" × 11" Paperback (56 páginas, $11.99 USD) · Travesías de Puerto Eylisia: Cuaderno Oficial de Colorear por CJ GREEN',
    imageUrl: '/src/assets/images/cover_es_travesias_de_puerto_eylisia.jpg',
    coverAlt: 'Travesías de Puerto Eylisia: Cuaderno Oficial de Colorear portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: '24 láminas marítimas y arquitectónicas a una sola cara con notas de escena y rosa de los vientos protectora.',
    synopsis:
      'Recorre la ciudad flotante más ambiciosa del Atlántico en Travesías de Puerto Eylisia: Cuaderno Oficial de Colorear de CJ GREEN. Con 24 láminas marítimas y arquitectónicas impresas a una sola cara sobre toda La Trilogía de Puerto Eylisia (Trato de Primera Clase, Ascenso de Cortesía y Clase Soberana), esta edición en gran formato 8.5×11 pulgadas (56 páginas) incluye notas de escena enmarcadas y rosa de los vientos protectora en cada página izquierda. Perfecto para lápices de colores, delineadores y amantes de los tecno-thrillers marítimos.',
    worldEngineNote:
      'Cuaderno Oficial de Colorear · La Trilogía de Puerto Eylisia (8.5" × 11" · 56 págs. · ISBN 979-8-94602-347-4) por CJ GREEN.',
    excerptTitle: 'Travesías de Puerto Eylisia · Cuaderno Oficial de Colorear (Español)',
    excerpt: [
      '24 ilustraciones marítimas y de ingeniería naval a 300 DPI con notas de escena enmarcadas en cada página opuesta.',
      'ISBN-13 Paperback: 979-8-94602-347-4 · 56 páginas · 8.5" × 11" · $11.99 USD · Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-es-gl-coloring',
    title: 'Bóvedas del Libro Mayor Dorado: Cuaderno Oficial de Colorear',
    subtitle: '24 Láminas de Fantasía Gaslamp a Una Sola Cara y Notas Gremiales de El Libro Mayor Dorado',
    series: 'translations',
    seriesLabel: 'El Libro Mayor Dorado (Español · Colorear)',
    bookNumber: 'Cuaderno de Colorear · Español',
    status: 'ISBN Asignado · 8.5" × 11" · 56 Páginas · $11.99 USD',
    releaseDate: 'Edición Oficial 2026',
    formats: ['Paperback 8.5" × 11" (ISBN 979-8-94602-350-4)'],
    isbn: '979-8-94602-350-4',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-94602-350-4' },
    ],
    ingramNote: 'Edición oficial en español · 8.5" × 11" Paperback (56 páginas, $11.99 USD) · Bóvedas del Libro Mayor Dorado: Cuaderno Oficial de Colorear por CJ GREEN',
    imageUrl: '/src/assets/images/cover_es_bovedas_del_libro_mayor_dorado.jpg',
    coverAlt: 'Bóvedas del Libro Mayor Dorado: Cuaderno Oficial de Colorear portada oficial en español por CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: '24 láminas de fantasía gaslamp y steampunk a una sola cara con notas gremiales protectoras.',
    synopsis:
      'Ilumina los callejones a gas, las fundiciones de hierro estelar y las bóvedas mecánicas del universo de CJ GREEN en Bóvedas del Libro Mayor Dorado: Cuaderno Oficial de Colorear. Esta edición de colección en gran formato 8.5×11 pulgadas (56 páginas) reúne 24 láminas detalladas impresas a una sola cara de Terciopelo y Hierro, La Guerra del Sifón y El Libro Mayor Soberano, acompañadas en cada página izquierda por notas de escena con sello gremial protector. Ideal para lápices de colores y amantes de la fantasía steampunk y gaslamp.',
    worldEngineNote:
      'Cuaderno Oficial de Colorear · El Libro Mayor Dorado (8.5" × 11" · 56 págs. · ISBN 979-8-94602-350-4) por CJ GREEN.',
    excerptTitle: 'Bóvedas del Libro Mayor Dorado · Cuaderno Oficial de Colorear (Español)',
    excerpt: [
      '24 láminas detalladas de fantasía gaslamp y bóvedas de relojería impresas a una sola cara a 300 DPI.',
      'ISBN-13 Paperback: 979-8-94602-350-4 · 56 páginas · 8.5" × 11" · $11.99 USD · Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-de-1',
    title: 'Ungebrochen, Ungekrönt',
    subtitle: 'Buch Eins von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 1 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von Unbroken, Uncrowned · Buch Eins von Das Ungebrochene Mal von CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_ungebrochen_ungekroent.jpg',
    coverAlt: 'Ungebrochen, Ungekrönt (Das Ungebrochene Mal, Buch Eins) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '«Fürsten bauen Throne. Wir halten die Decke. Kein lebendes Wesen ist Schutt für ein anderes.»',
    synopsis:
      'Die offizielle deutsche Ausgabe von Unbroken, Uncrowned (Buch Eins von Das Ungebrochene Mal). Auf den regennassen Bergstraßen des Eisengrats herrschen korrupte Ratsherren mit gezinkten Waagen und bleigefülltem Silber—bis vier gezeichnete Außenseiter sich weigern wegzusehen und für eine entführte Fuhrmannstochter in den Steinbruch Crown Cut hinabsteigen.',
    worldEngineNote:
      'Thermodynamik-Gesetz von Das Ungebrochene Mal: Jede abgeleitete Kraft fordert ehrliche Abwärme in Eisen oder Knochen—kein Zauber entkommt dem Gesetz der Energieerhaltung.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Eins (Deutsche Ausgabe)',
    excerpt: [
      '«Fürsten bauen Throne. Wir halten die Decke. Kein lebendes Wesen ist Schutt für ein anderes.»',
      'Offizielle deutsche Ausgabe von Unbroken, Uncrowned (Buch Eins von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-2',
    title: 'Kettenbruch',
    subtitle: 'Buch Zwei von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 2 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von Chainbreak · Buch Zwei von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_kettenbruch.jpg',
    coverAlt: 'Kettenbruch (Das Ungebrochene Mal, Buch Zwei) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'iron',
    tagline: '«Der alte Stollen versprach einen Ausweg. Dreißig Schritte tief brach er sein Wort.»',
    synopsis:
      'Die offizielle deutsche Ausgabe von Chainbreak (Buch Zwei von Das Ungebrochene Mal). Eingeschlossen unter dem eingestürzten Berg müssen Milicent, Grimslam, Grok, Brom und Izzy durch vergiftete Stollen zu Schacht Sieben vordringen und die Vierte Kette sprengen, bevor das Gebirge über den Überlebenden zusammenbricht.',
    worldEngineNote:
      'Tragwerk-Gesetz: Ein Stollen hält nur, solange die Stempel ehrlich gesetzt und jede Last gemeinsam getragen wird.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Zwei (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von Chainbreak (Buch Zwei von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-3',
    title: 'Das Ehrliche Mal',
    subtitle: 'Buch Drei von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 3 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Honest Mark · Buch Drei von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_das_ehrliche_mal.jpg',
    coverAlt: 'Das Ehrliche Mal (Das Ungebrochene Mal, Buch Drei) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'ember',
    tagline: '«Die Waage steht gerade. Die Belagerung beginnt. Kein Wagen rollt allein.»',
    synopsis:
      'Die offizielle deutsche Ausgabe von The Honest Mark (Buch Drei von Das Ungebrochene Mal). Vierzig Fuhrwerke mit geschmiedetem Stahl und Zedernholz rollen ins Starview-Becken, um ehrliches Gewicht zu tauschen und das verfälschte Silber des Hohen Rates zu entlarven—bevor tausend Soldaten gegen die vier Bergtore marschieren.',
    worldEngineNote:
      'Eichprotokoll: Reines Flusssilber im Sterneneisen-Kragen lügt niemals auf der Waage.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Drei (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von The Honest Mark (Buch Drei von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-omnibus-1',
    title: 'Der Lebende Bogen (Sammelband 1: Bücher 1–3)',
    subtitle: 'Sammelband Eins von Das Ungebrochene Mal · Bücher 1–3 (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Sammelband 1 · Bücher 1–3 · Deutsch',
    status: 'Demnächst · Sammelband (Deutsch)',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Living Arch Omnibus (Bücher 1–3) von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_der_lebende_bogen.jpg',
    coverAlt: 'Der Lebende Bogen (Das Ungebrochene Mal, Sammelband 1: Bücher 1–3) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: 'Drei Romane. Eine ungeteilte Grundlage. Der komplette erste Bogen in einer Ausgabe.',
    synopsis:
      'Der erste offizielle Sammelband von Das Ungebrochene Mal auf Deutsch: vereint Ungebrochen, Ungekrönt (Buch 1), Kettenbruch (Buch 2) und Das Ehrliche Mal (Buch 3) in einem monumentalen Band—vom ersten Schwur am Eisengrat bis zur Belagerung der vier Bergtore.',
    worldEngineNote:
      'Kompletter Akt-I-Sammelband (Bücher 1–3) von Das Ungebrochene Mal von CJ GREEN.',
    excerptTitle: 'Der Lebende Bogen · Sammelband 1 (Bücher 1–3)',
    excerpt: [
      'Offizielle deutsche Sammelausgabe von Buch 1–3 (The Living Arch Omnibus) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-4',
    title: 'Kalteisenstraße',
    subtitle: 'Buch Vier von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 4 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von Cold Iron Road · Buch Vier von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_kalteisenstrasse.jpg',
    coverAlt: 'Kalteisenstraße (Das Ungebrochene Mal, Buch Vier) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'frost',
    tagline: 'Wärme ist Gnade. Kaltes Eisen führt Buch.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Cold Iron Road (Buch Vier von Das Ungebrochene Mal). Die zweite uralte Weltenmaschine im eisigen Norden hat ihre Fesseln gesprengt—Milicent, Grimslam, Grok und Izzy führen eine Expedition über die Sonnenverbrannte Öde und den Glasgrat ins Herz des Sturms.',
    worldEngineNote:
      'Thermischer Gradient: Unter den Basaltgraten der Kalteisenstraße ruht das Wasser fünfzig Fuß tief im Eis.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Vier (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von Cold Iron Road (Buch Vier von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-5',
    title: 'Amboss des Donners',
    subtitle: 'Buch Fünf von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 5 · Deutsch',
    status: 'Verfügbar als Taschenbuch (IngramSpark) · 274 Seiten · $15.99 USD',
    releaseDate: 'Verfügbar · IngramSpark',
    formats: ['Taschenbuch 6" × 9" · 274 Seiten · $15.99 USD (ISBN 979-8-94602-335-1)'],
    isbn: '979-8-94602-335-1',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-335-1' },
    ],
    ingramNote: 'Vollständige deutsche Übersetzung (Quiet Easy-Reader) von Thunder’s Anvil · Buch Fünf von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_amboss_des_donners.jpg',
    coverAlt: 'Amboss des Donners (Das Ungebrochene Mal, Buch Fünf) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Wo der Berg donnert, schmieden die Freien das erste echte Gegengewicht.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Thunder’s Anvil (Buch Fünf von Das Ungebrochene Mal). Im vulkanischen Kern des Donnerambosses erheben sich die Drachengeborenen Schmiede an den Barrikaden der Trägen Tür—während die freie Mannschaft beweist, dass Handwerk stärker ist als Ketten.',
    worldEngineNote:
      'Vulkanische Thermodynamik: Im Schatten des Donnerambosses zählt jeder Hammerschlag auf dem offenen Eisen.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Fünf (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von Thunder’s Anvil (Buch Fünf von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-6',
    title: 'Das Sterneneisen-Kabel',
    subtitle: 'Buch Sechs von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 6 · Deutsch',
    status: 'Verfügbar als Taschenbuch (IngramSpark) · 200 Seiten · $15.99 USD',
    releaseDate: 'Verfügbar · IngramSpark',
    formats: ['Taschenbuch 6" × 9" · 200 Seiten · $15.99 USD (ISBN 979-8-94602-337-5)'],
    isbn: '979-8-94602-337-5',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-337-5' },
    ],
    ingramNote: 'Vollständige deutsche Übersetzung (Quiet Easy-Reader) von The Star-Iron Cable · Buch Sechs von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_das_sterneneisen_kabel.jpg',
    coverAlt: 'Das Sterneneisen-Kabel (Das Ungebrochene Mal, Buch Sechs) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'ember',
    tagline: 'Über siebenhundert Fuß Abgrund trägt ein einziges geflochtenes Seil zwei Weltenmaschinen.',
    synopsis:
      'Die offizielle deutsche Ausgabe von The Star-Iron Cable (Buch Sechs von Das Ungebrochene Mal). Hoch über einer bodenlosen Schlucht spannen die Baumeister ein gewaltiges Sterneneisen-Tragseil zwischen zwei uralten Weltenmaschinen—unter feindlichem Beschuss und erbarmungsloser Physik.',
    worldEngineNote:
      'Hochspann-Verbindung: Das Sterneneisen-Kabel leitet thermische Lasten über den gesamten Kontinent ab.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Sechs (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von The Star-Iron Cable (Buch Sechs von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-7',
    title: 'Die Versunkene Nadel',
    subtitle: 'Buch Sieben von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 7 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Sunken Needle · Buch Sieben von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_die_versunkene_nadel.jpg',
    coverAlt: 'Die Versunkene Nadel (Das Ungebrochene Mal, Buch Sieben) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'frost',
    tagline: 'Im versunkenen Westmoor wartet eine Obsidian-Nadel auf den richtigen Erdungsanker.',
    synopsis:
      'Die offizielle deutsche Ausgabe von The Sunken Needle (Buch Sieben von Das Ungebrochene Mal). Tief in den überfluteten Westmarschen stoßen die Gefährten auf eine halb versunkene Obsidian-Spitze und die angekettete Silber-Hüterin Silyra—während der Boden unter ihnen nachgibt.',
    worldEngineNote:
      'Westliche Moor-Anomalie: Stehendes Brackwasser verbirgt die dritte tektonische Ankerkammer.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Sieben (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von The Sunken Needle (Buch Sieben von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-8',
    title: 'Das Ertrunkene Gewölbe',
    subtitle: 'Buch Acht von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 8 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Drowned Vault · Buch Acht von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_das_ertrunkene_gewoelbe.jpg',
    coverAlt: 'Das Ertrunkene Gewölbe (Das Ungebrochene Mal, Buch Acht) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'iron',
    tagline: 'Unter kaltem Tiefenwasser endet das gestohlene Gedächtnis des Ersten Zeitalters.',
    synopsis:
      'Die offizielle deutsche Ausgabe von The Drowned Vault (Buch Acht von Das Ungebrochene Mal). In den überfluteten Katakomben des Ersten Zeitalters müssen die Erbauer den Erinnerungs-Siphon des alten Drachen zerschlagen, bevor die gesamte Westküste im Abgrund versinkt.',
    worldEngineNote:
      'Tiefen-Katakomben: Druckfeste Basaltbögen bewahren die ältesten Baupläne der Welt.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Acht (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von The Drowned Vault (Buch Acht von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-9',
    title: 'Die Drei Anker',
    subtitle: 'Buch Neun von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 9 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Three Anchors · Buch Neun von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_die_drei_anker.jpg',
    coverAlt: 'Die Drei Anker (Das Ungebrochene Mal, Buch Neun) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Drei Grundpfeiler gegen die Kriegsläufer des Imperiums. Keiner darf weichen.',
    synopsis:
      'Die offizielle deutsche Ausgabe von The Three Anchors (Buch Neun von Das Ungebrochene Mal). Während imperiale Kriegsläufer auf das Herzland vorrücken, triangulieren die freien Mannschaften alle drei Grundfels-Anker gleichzeitig—ein einziger Rechenfehler reißt den Kontinent auseinander.',
    worldEngineNote:
      'Dreipunkt-Triangulation: Erst wenn alle drei Anker im Gleichgewicht stehen, schließt sich der Bogen.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Neun (Deutsche Ausgabe)',
    excerpt: [
      'Offizielle deutsche Ausgabe von The Three Anchors (Buch Neun von Das Ungebrochene Mal) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-10',
    title: 'Der Lebende Herd',
    subtitle: 'Buch Zehn · Das Große Finale von Das Ungebrochene Mal (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Buch 10 · Finale · Deutsch',
    status: 'Demnächst · Serienfinale (Deutsch)',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Living Hearth · Buch Zehn (Serienfinale) von Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_der_lebende_herd.jpg',
    coverAlt: 'Der Lebende Herd (Das Ungebrochene Mal, Buch Zehn — Finale) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'ember',
    tagline: 'Der Schlussstein setzt sich. Das Feuer brennt für alle. Kein Thron überlebt die Wahrheit.',
    synopsis:
      'Das epische Finale der zehnbändigen Saga Das Ungebrochene Mal auf Deutsch (The Living Hearth). Als sich der letzte Schlussstein senkt und der Lebende Herd für jedes Volk öffnet, fordern die Erbauer ihre Freiheit für alle kommenden Generationen ein.',
    worldEngineNote:
      'Großes Serienfinale (Buch 10 von 10) von Das Ungebrochene Mal von CJ GREEN.',
    excerptTitle: 'Das Ungebrochene Mal · Buch Zehn — Das Finale (Deutsch)',
    excerpt: [
      'Offizielle deutsche Ausgabe von The Living Hearth (Buch Zehn — Serienfinale) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-grundsteine-1',
    title: 'Grundsteine, Bd. 1: Die Veranda und der Fels',
    subtitle: 'Prequel-Sammelband von Das Ungebrochene Mal · Band Eins (Deutsch)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Prequel-Band 1 · Deutsch',
    status: 'Demnächst · Prequel-Sammelband (Deutsch)',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von Foundation Stones Vol. 1: The Porch & The Bedrock von CJ GREEN',
    imageUrl: '/src/assets/images/cover_grundsteine_bd1.jpg',
    coverAlt: 'Grundsteine Bd. 1: Die Veranda und der Fels (Das Ungebrochene Mal) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: 'Ehe sich der Bogen hebt, muss jeder Stein auf der Veranda geprüft und im Fels verankert sein.',
    synopsis:
      'Der erste offizielle Prequel-Sammelband von Das Ungebrochene Mal auf Deutsch von CJ GREEN. Versammelt die Ursprungs-Novellen von Grimslam Goldvain, Brom Ironhand, Grok, Izzy und den ersten Erbauern am Eisengrat—die Narben und Schwüre, die das Fundament vor Ungebrochen, Ungekrönt legten.',
    worldEngineNote:
      'Gründerzeit-Anthologie: Alle Vorgeschichten folgen streng der Thermodynamik und dem Kanon von Das Ungebrochene Mal.',
    excerptTitle: 'Grundsteine, Bd. 1 · Die Veranda und der Fels',
    excerpt: [
      'Offizielle deutsche Sammelausgabe der frühen Vorgeschichten zu Das Ungebrochene Mal von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-grundsteine-2',
    title: 'Grundsteine, Bd. 2: Der Draht und das Erwachen',
    subtitle: 'Prequel-Sammelband von Das Ungebrochene Mal · Band Zwei (Deutsch)',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch)',
    bookNumber: 'Prequel-Band 2 · Deutsch',
    status: 'Demnächst · Prequel-Sammelband (Deutsch)',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von Foundation Stones Vol. 2: The Wire & The Waking von CJ GREEN',
    imageUrl: '/src/assets/images/cover_grundsteine_bd2.jpg',
    coverAlt: 'Grundsteine Bd. 2: Der Draht und das Erwachen (Das Ungebrochene Mal) offizielles Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: 'Über Vulkanschloten, Hochseilen und versunkenen Sümpfen erinnern sich die alten Maschinen ihrer Erbauer.',
    synopsis:
      'Der zweite offizielle Prequel-Sammelband von Das Ungebrochene Mal auf Deutsch von CJ GREEN. Führt über den Glasgrat, den Donneramboss, die Sieben-Echo-Schlucht und die versunkenen Gewölbe zu den Seilziehern, Drachengeborenen Schmieden und Hütern des Ersten Zeitalters.',
    worldEngineNote:
      'Nord- und Westfront-Anthologie: Verbindet die Schwüre des Ersten Zeitalters direkt mit Akt II und III von Das Ungebrochene Mal.',
    excerptTitle: 'Grundsteine, Bd. 2 · Der Draht und das Erwachen',
    excerpt: [
      'Offizielle deutsche Sammelausgabe des zweiten Prequel-Zyklus von Das Ungebrochene Mal von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-pe-1',
    title: 'Erstklassige Behandlung',
    subtitle: 'Band Eins von Die Port-Eylisia-Trilogie (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Die Port-Eylisia-Trilogie (Deutsch)',
    bookNumber: 'Band 1 · Deutsch',
    status: 'ISBNs Zugewiesen · In Vorbereitung',
    releaseDate: 'In Vorbereitung',
    formats: ['Taschenbuch (ISBN 979-8-953160-90-2)', 'Gebunden (ISBN 979-8-953160-91-9)', 'Kindle'],
    isbn: '979-8-953160-90-2',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-953160-90-2' },
      { label: 'Gebundene Ausgabe ISBN-13', value: '979-8-953160-91-9' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe von First Class Treatment · Die Port-Eylisia-Trilogie von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_erstklassige_behandlung.jpg',
    coverAlt: 'Erstklassige Behandlung (Die Port-Eylisia-Trilogie, Band Eins) offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: '45.000 Passagiere und Besatzungsmitglieder gefangen in einem schwimmenden Luxus-Resort auf offener See.',
    synopsis:
      'Die offizielle deutsche Ausgabe von First Class Treatment (Band Eins der Port-Eylisia-Trilogie). Als ein Mega-Kreuzfahrtschiff an Port Eylisia anlegt—einem achtflügeligen schwimmenden Luxus-Casino-, Medizin- und Wellness-Resort mit zentraler Karibik-Lagune—schließt eine lautlose Krise 45.000 Menschen ein, während Sicherheitsexperte Cole Mercer der Wahrheit auf den Grund geht.',
    worldEngineNote:
      'Moderner Maritimer Techno-Thriller · Die Port-Eylisia-Trilogie (Band 1) von CJ GREEN.',
    excerptTitle: 'Die Port-Eylisia-Trilogie · Band Eins (Deutsch)',
    excerpt: [
      'Offizielle deutsche Ausgabe von First Class Treatment mit zugewiesenen Bowker-ISBNs (Taschenbuch 979-8-953160-90-2 · Gebunden 979-8-953160-91-9).',
    ],
  },
  {
    id: 'trans-de-pe-2',
    title: 'Kostenloses Upgrade',
    subtitle: 'Band Zwei von Die Port-Eylisia-Trilogie (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Die Port-Eylisia-Trilogie (Deutsch)',
    bookNumber: 'Band 2 · Deutsch',
    status: 'Verfügbar als Taschenbuch (IngramSpark) · 502 Seiten · $22.99 USD',
    releaseDate: 'Verfügbar · IngramSpark',
    formats: ['Taschenbuch 6" × 9" · 502 Seiten · $22.99 USD (ISBN 979-8-94602-339-9)'],
    isbn: '979-8-94602-339-9',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-339-9' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe von Complimentary Upgrade · Die Port-Eylisia-Trilogie von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_kostenloses_upgrade.jpg',
    coverAlt: 'Kostenloses Upgrade (Die Port-Eylisia-Trilogie, Band Zwei) offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'Während der Sonnenuntergang das schwimmende Resort vergoldet, bricht unter dem Meeresspiegel eine vulkanische Krise aus.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Complimentary Upgrade (Band Zwei der Port-Eylisia-Trilogie). Nach dem ersten Lockdown treiben eine unterseeische Vulkanwolke und globale Machtspiele das achtflügelige Luxus-Resort an den Rand des Zusammenbruchs.',
    worldEngineNote:
      'Moderner Maritimer Techno-Thriller · Die Port-Eylisia-Trilogie (Band 2) von CJ GREEN.',
    excerptTitle: 'Die Port-Eylisia-Trilogie · Band Zwei (Deutsch)',
    excerpt: [
      'Offizielle deutsche Ausgabe von Complimentary Upgrade (Band Zwei der Port-Eylisia-Trilogie) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-pe-3',
    title: 'Souveräne Klasse',
    subtitle: 'Band Drei · Finale von Die Port-Eylisia-Trilogie (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Die Port-Eylisia-Trilogie (Deutsch)',
    bookNumber: 'Band 3 · Deutsch',
    status: 'Verfügbar als Taschenbuch (IngramSpark) · 432 Seiten · $21.99 USD',
    releaseDate: 'Verfügbar · IngramSpark',
    formats: ['Taschenbuch 6" × 9" · 432 Seiten · $21.99 USD (ISBN 979-8-94602-341-2)'],
    isbn: '979-8-94602-341-2',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-341-2' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe von Sovereign Class · Die Port-Eylisia-Trilogie von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_souveraene_klasse.jpg',
    coverAlt: 'Souveräne Klasse (Die Port-Eylisia-Trilogie, Band Drei) offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'Ein hell erleuchteter Resort-Ring im Angesicht einer neu geborenen Vulkaninsel—und der Kampf um echte Souveränität.',
    synopsis:
      'Das große Finale der Port-Eylisia-Trilogie auf Deutsch (Sovereign Class). Ohne Kreuzfahrtschiffe an den Piers und im Schatten eines frisch aus dem Ozean erhobenen Vulkans müssen die Verteidiger von Port Eylisia entscheiden, wem die neue Welt auf See gehört.',
    worldEngineNote:
      'Moderner Maritimer Techno-Thriller · Finale der Port-Eylisia-Trilogie (Band 3) von CJ GREEN.',
    excerptTitle: 'Die Port-Eylisia-Trilogie · Band Drei (Deutsch)',
    excerpt: [
      'Offizielle deutsche Ausgabe von Sovereign Class (Band Drei der Port-Eylisia-Trilogie) von CJ GREEN.',
    ],
  },
  {
    id: 'trans-de-gl-1',
    title: 'Samt und Eisen',
    subtitle: 'Band Eins von Das Vergoldete Hauptbuch (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Vergoldete Hauptbuch (Deutsch)',
    bookNumber: 'Band 1 · Deutsch',
    status: 'ISBNs Zugewiesen · In Vorbereitung',
    releaseDate: 'In Vorbereitung',
    formats: ['Taschenbuch (ISBN 979-8-94602-002-2)', 'Gebunden (ISBN 979-8-94602-003-9)', 'Kindle'],
    isbn: '979-8-94602-002-2',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-002-2' },
      { label: 'Gebundene Ausgabe ISBN-13', value: '979-8-94602-003-9' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe von Velvet and Iron · Das Vergoldete Hauptbuch von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_samt_und_eisen.jpg',
    coverAlt: 'Samt und Eisen (Das Vergoldete Hauptbuch, Band Eins) offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Die Fürsten tragen den Samt. Wir halten die Nähte.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Velvet and Iron (Band Eins von Das Vergoldete Hauptbuch). Konfrontiert mit einem gefälschten Pfändungsbefehl über 52.418,82 Gold-Souverän-Mark erweckt Näherin Zevira Caelum das Vulkanglas-Hauptbuch ihres Vaters und ihre Sterneneisen-Nadel—zwischen Landon Iron-Clad und Lord Nolan Vance in der vertikalen Industriestadt Minu-Grund.',
    worldEngineNote:
      'Gaslamp-Industrie-LitRPG mit Thermodynamik-Gesetz · Das Vergoldete Hauptbuch (Band 1) von CJ GREEN.',
    excerptTitle: 'Das Vergoldete Hauptbuch · Band Eins (Deutsch)',
    excerpt: [
      'Offizielle deutsche Ausgabe von Velvet and Iron mit zugewiesenen Bowker-ISBNs (Taschenbuch 979-8-94602-002-2 · Gebunden 979-8-94602-003-9).',
    ],
  },
  {
    id: 'trans-de-gl-2',
    title: 'Der Siphonkrieg',
    subtitle: 'Band Zwei von Das Vergoldete Hauptbuch (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Vergoldete Hauptbuch (Deutsch)',
    bookNumber: 'Band 2 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Siphon War · Band Zwei von Das Vergoldete Hauptbuch von CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_de_der_siphonkrieg.jpg',
    coverAlt: 'Der Siphonkrieg (Das Vergoldete Hauptbuch, Band Zwei) offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Die Ader zu sichern war die Prüfung. Den Berg zu halten ist Krieg.',
    synopsis:
      'Die offizielle deutsche Ausgabe von The Siphon War (Band Zwei von Das Vergoldete Hauptbuch). Als das Erste Konsortium die Silbermark-Löhne blockiert und die Lüftungsschächte von Minu-Grund flutet, webt Zevira goldene Sterneneisen-Fäden zwischen Landon Iron-Clad und Lord Nolan Vance, während Drachengeborenen-Schmiedin Grunna die uralten Bronze-Siphons entfacht.',
    worldEngineNote:
      'Gaslamp-Industrie-LitRPG mit Thermodynamik-Gesetz · Das Vergoldete Hauptbuch (Band 2 · Stufen 3 → 5) von CJ GREEN.',
    excerptTitle: 'Das Vergoldete Hauptbuch · Band Zwei (Deutsch)',
    excerpt: [
      'Die Ader zu sichern war die Prüfung. Den Berg zu halten ist Krieg.',
      'Offizielle deutsche Ausgabe von The Siphon War (Band Zwei von Das Vergoldete Hauptbuch) von CJ GREEN — demnächst bei Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-de-gl-3',
    title: 'Das Souveräne Hauptbuch',
    subtitle: 'Band Drei · Finale von Das Vergoldete Hauptbuch (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Das Vergoldete Hauptbuch (Deutsch)',
    bookNumber: 'Band 3 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Offizielle deutsche Ausgabe von The Sovereign Ledger · Band Drei (Trilogie-Finale) von Das Vergoldete Hauptbuch von CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_de_das_souveraene_hauptbuch.jpg',
    coverAlt: 'Das Souveräne Hauptbuch (Das Vergoldete Hauptbuch, Band Drei) offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Jede Schuld hat einen Gläubiger. Die älteste Rechnung der Stadt wird nicht in Gold beglichen.',
    synopsis:
      'Das große Finale von Das Vergoldete Hauptbuch auf Deutsch (The Sovereign Ledger). Als die verborgene Kernschuld das Basaltplateau von Minu-Grund zu spalten droht, ruft Zevira Caelum vor der Hohen Versammlung an der Seite von Landon Iron-Clad und Lord Nolan Vance jedes gezinkte Siegel zur endgültigen Abrechnung auf.',
    worldEngineNote:
      'Gaslamp-Industrie-LitRPG mit Thermodynamik-Gesetz · Finale von Das Vergoldete Hauptbuch (Band 3 · Stufen 5 → 7) von CJ GREEN.',
    excerptTitle: 'Das Vergoldete Hauptbuch · Band Drei (Deutsch)',
    excerpt: [
      'Jede Schuld hat einen Gläubiger. Die älteste Rechnung der Stadt wird nicht in Gold beglichen.',
      'Offizielle deutsche Ausgabe von The Sovereign Ledger (Band Drei von Das Vergoldete Hauptbuch) von CJ GREEN — demnächst bei Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-de-clanker-1',
    title: 'Gib nicht dem Clanker die Schuld',
    subtitle: 'Band Eins von Hey Clanker! · Von CJ GREEN & GEMINI (Deutsche Ausgabe)',
    series: 'translations',
    seriesLabel: 'Hey Clanker! (Deutsch)',
    bookNumber: 'Band 1 · Deutsch',
    status: 'ISBNs Zugewiesen · In Vorbereitung',
    releaseDate: 'In Vorbereitung',
    formats: ['Taschenbuch (ISBN 979-8-953160-94-0)', 'Gebunden (ISBN 979-8-953160-95-7)', 'Kindle'],
    isbn: '979-8-953160-94-0',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-953160-94-0' },
      { label: 'Gebundene Ausgabe ISBN-13', value: '979-8-953160-95-7' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe von Don’t Blame the Clanker · Hey Clanker! von CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_de_gib_nicht_dem_clanker.jpg',
    coverAlt: 'Gib nicht dem Clanker die Schuld (Hey Clanker!, Band Eins) offizielles deutsches Cover von CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Was ein Naturwissenschaftslehrer, 25 Jahre Gastronomie und eine KI unter der Haube über uns verraten.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Don’t Blame the Clanker von CJ GREEN & GEMINI. Vom Naturwissenschaftspult in Phoenix aus stellt ein Lehrer und langjähriger Küchenchef Googles KI Gemini auf den Prüfstand—jenseits von Weltuntergangs-Hype und Konzern-Ausreden.',
    worldEngineNote:
      'Populärwissenschaftliches Sachbuch zu KI & Gesellschaft · Autoren: CJ GREEN & GEMINI (Unbroken Press LLC).',
    excerptTitle: 'Hey Clanker! · Band Eins (Deutsch)',
    excerpt: [
      'Offizielle deutsche Ausgabe von Don’t Blame the Clanker von CJ GREEN & GEMINI (Taschenbuch 979-8-953160-94-0 · Gebunden 979-8-953160-95-7).',
    ],
  },
  {
    id: 'trans-de-clanker-2',
    title: 'Hey Clanker?',
    subtitle: 'Band Zwei von Hey Clanker! · Virale Spielzeuge, Bildschirm-Hirnfäule und was unsere verrücktesten Trends über uns verraten · Von CJ GREEN & GEMINI',
    series: 'translations',
    seriesLabel: 'Hey Clanker! (Deutsch)',
    bookNumber: 'Band 2 · Deutsch',
    status: 'Verfügbar als Taschenbuch (IngramSpark) · 196 Seiten · $14.99 USD',
    releaseDate: 'Verfügbar · IngramSpark',
    formats: ['Taschenbuch 6" × 9" · 196 Seiten · $14.99 USD (ISBN 979-8-94602-331-3)'],
    isbn: '979-8-94602-331-3',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-331-3' },
    ],
    ingramNote: 'Vollständige deutsche Übersetzung (Quiet Easy-Reader) von Hey Clanker? · Band Zwei von Hey Clanker! von CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_de_hey_clanker.jpg',
    coverAlt: 'Hey Clanker? (Hey Clanker!, Band Zwei) offizielles deutsches Cover von CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Virale Spielzeuge, Bildschirm-Hirnfäule und was unsere verrücktesten Trends über uns verraten.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Hey Clanker? (Band Zwei) von CJ GREEN & GEMINI. Mit echten Beobachtungen aus naturwissenschaftlichen und mathematischen Klassenzimmern in Phoenix beleuchten die Autoren Polymerchemie, virale Quetschspielzeuge, Aufmerksamkeitsfallen und das, was unsere seltsamsten Trends über das menschliche Gehirn verraten.',
    worldEngineNote:
      'Populärwissenschaftliches Sachbuch zu KI & Gesellschaft · Vollständige Übersetzung (Quiet Easy-Reader) · Autoren: CJ GREEN & GEMINI.',
    excerptTitle: 'Hey Clanker! · Band Zwei (Deutsch)',
    excerpt: [
      'Vollständige deutsche Übersetzung von Hey Clanker? von CJ GREEN & GEMINI — aktuell in der finalen Buchproduktion für Kindle, Taschenbuch und Gebundene Ausgabe.',
    ],
  },
  {
    id: 'trans-de-clanker-3',
    title: 'Hey Clanker, wie viele Eicheln braucht ein einzelnes Eichhörnchen?',
    subtitle: 'Band Drei von Hey Clanker! · Pharaonen, Milliardärs-Bunker, Restaurantküchen und was eine KI über Gier, Angst und das Genug verrät · Von CJ GREEN & GEMINI',
    series: 'translations',
    seriesLabel: 'Hey Clanker! (Deutsch)',
    bookNumber: 'Band 3 · Deutsch',
    status: 'Verfügbar als Taschenbuch (IngramSpark) · 356 Seiten · $19.99 USD',
    releaseDate: 'Verfügbar · IngramSpark',
    formats: ['Taschenbuch 6" × 9" · 356 Seiten · $19.99 USD (ISBN 979-8-94602-333-7)'],
    isbn: '979-8-94602-333-7',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-333-7' },
    ],
    ingramNote: 'Vollständige deutsche Übersetzung (Quiet Easy-Reader) von Hey Clanker, How Many Acorns Does One Squirrel Need? · Band Drei von CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_de_wie_viele_eicheln.jpg',
    coverAlt: 'Hey Clanker, wie viele Eicheln braucht ein einzelnes Eichhörnchen? (Hey Clanker!, Band Drei) offizielles deutsches Cover von CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Pharaonen, Milliardärs-Bunker, Restaurantküchen und was eine KI über Gier, Angst und das Genug verrät.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Band Drei der Hey Clanker!-Reihe von CJ GREEN & GEMINI. Wenn ein Eichhörnchen genug Eicheln für zehn Winter gesammelt hat, warum geraten Menschen in Panik und horten den ganzen Wald? Eine 3.200-jährige Spurensuche von den ersten Streiks im alten Ägypten bis zu modernen Bunkern—und eine Hommage an alle, die den Alltag tragen.',
    worldEngineNote:
      'Populärwissenschaftliches Sachbuch zu KI & Gesellschaft · Vollständige Übersetzung (Quiet Easy-Reader) · Autoren: CJ GREEN & GEMINI.',
    excerptTitle: 'Hey Clanker! · Band Drei (Deutsch)',
    excerpt: [
      'Vollständige deutsche Übersetzung von Hey Clanker, How Many Acorns Does One Squirrel Need? von CJ GREEN & GEMINI — aktuell in der finalen Buchproduktion für Kindle, Taschenbuch und Gebundene Ausgabe.',
    ],
  },
  {
    id: 'trans-de-clanker-4',
    title: 'Hey Clanker, was passiert, wenn die Anzeigetafel nicht mehr zählt?',
    subtitle: 'Band Vier von Hey Clanker! · Weichgespülte Regeln, versteckte Talente, schmeichelnde KI und die Tür der Wiedergutmachung zurück zu echter Stärke · Von CJ GREEN & GEMINI',
    series: 'translations',
    seriesLabel: 'Hey Clanker! (Deutsch)',
    bookNumber: 'Band 4 · Deutsch',
    status: 'Demnächst · Deutsche Ausgabe',
    releaseDate: 'Demnächst',
    formats: ['Kindle / Kindle+', 'Taschenbuch', 'Gebundene Ausgabe'],
    ingramNote: 'Vollständige deutsche Übersetzung (Quiet Easy-Reader) von Hey Clanker, What Happens When the Scoreboard Stops Keeping Score? · Band Vier von CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_de_wenn_die_anzeigetafel_nicht_mehr_zaehlt.jpg',
    coverAlt: 'Hey Clanker, was passiert, wenn die Anzeigetafel nicht mehr zählt? (Hey Clanker!, Band Vier) offizielles deutsches Cover von CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'Weichgespülte Regeln, versteckte Talente, schmeichelnde KI und die Tür der Wiedergutmachung zurück zu echter Stärke.',
    synopsis:
      'Die offizielle deutsche Ausgabe von Band Vier der Hey Clanker!-Reihe von CJ GREEN & GEMINI. Wenn die ehrliche Anzeigetafel abgeschaltet wird, rauben weichgespülte Regeln und schmeichelnde KI uns das echte Fehlersignal—doch Regeln ohne Grausamkeit und eine klare Tür der Wiedergutmachung bringen echte Stärke zurück in Schulen, Familien und Institutionen.',
    worldEngineNote:
      'Populärwissenschaftliches Sachbuch zu KI & Gesellschaft · Vollständige Übersetzung (Quiet Easy-Reader) · Autoren: CJ GREEN & GEMINI.',
    excerptTitle: 'Hey Clanker! · Band Vier (Deutsch)',
    excerpt: [
      'Wetzstein, kein Kissen: Regeln ohne Grausamkeit, Gnade ohne Lügen und wie wir die ehrliche Anzeigetafel wieder einschalten.',
      'Vollständige deutsche Übersetzung von Band Vier von Hey Clanker! von CJ GREEN & GEMINI — demnächst auf Deutsch erhältlich.',
    ],
  },
  {
    id: 'trans-de-um-coloring',
    title: 'Helden des Lebenden Bogens: Das Offizielle Malbuch',
    subtitle: '60 Einseitige Ausmaltafeln & 16-Farben-Anleitungen zu Das Ungebrochene Mal',
    series: 'translations',
    seriesLabel: 'Das Ungebrochene Mal (Deutsch · Malbuch)',
    bookNumber: 'Offizielles Malbuch · Deutsch',
    status: 'ISBN Zugewiesen · 8,5" × 11" · 126 Seiten · $12.99 USD',
    releaseDate: 'Offizielle Ausgabe 2026',
    formats: ['Taschenbuch 8,5" × 11" (ISBN 979-8-94602-343-6)'],
    isbn: '979-8-94602-343-6',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-343-6' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe · 8,5" × 11" Taschenbuch (126 Seiten, $12.99 USD) · Das Offizielle Malbuch zu Das Ungebrochene Mal von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_helden_des_lebenden_bogens.jpg',
    coverAlt: 'Helden des Lebenden Bogens: Das Offizielle Malbuch (Das Ungebrochene Mal) offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '60 einseitig bedruckte Fantasy-Ausmaltafeln mit Szenen-Guides und praktischer 16-Farben-Anleitung.',
    synopsis:
      'Erwecke die epische Welt von Das Ungebrochene Mal mit Helden des Lebenden Bogens: Das Offizielle Malbuch zum Leben. Diese großformatige 8,5×11-Zoll-Ausgabe (126 Seiten) vereint 60 einseitig bedruckte Ausmaltafeln in klarer Schwarz-Weiß-Linienkunst mit erzählerischen Szenen-Guides und einer praktischen 16-Farben-Anleitung auf jeder gegenüberliegenden linken Seite. Mit Grok vom Clan Schiefer, dem kleinen Chop, Danek Wainwright, Bram, Kessa Varn und ikonischen Momenten aus Ungebrochen, Ungekrönt; Kettenbruch; Das Ehrliche Mal; Kalteisenstraße sowie den Prequel-Chroniken.',
    worldEngineNote:
      'Offizielles Malbuch · Das Ungebrochene Mal (8,5" × 11" · 126 Seiten · ISBN 979-8-94602-343-6) von CJ GREEN.',
    excerptTitle: 'Helden des Lebenden Bogens · Das Offizielle Malbuch (Deutsch)',
    excerpt: [
      '60 einseitige Ausmaltafeln in klarer Linienkunst mit 16-Farben-Anleitung für Fantasy-Fans, Familien und Jugendliche.',
      'ISBN-13 Taschenbuch: 979-8-94602-343-6 · 126 Seiten · 8,5" × 11" · $12.99 USD · Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-de-clanker-coloring',
    title: 'Hey Clanker! Das Offizielle Werkstatt- & Wissenschafts-Malbuch',
    subtitle: '60 Praxisszenen, Erfindungen, Gummienten & 16-Farben-Anleitungen aus der Clanker-Reihe',
    series: 'translations',
    seriesLabel: 'Hey Clanker! (Deutsch · Malbuch)',
    bookNumber: 'Offizielles Malbuch · Deutsch',
    status: 'ISBN Zugewiesen · 8,5" × 11" · 126 Seiten · $12.99 USD',
    releaseDate: 'Offizielle Ausgabe 2026',
    formats: ['Taschenbuch 8,5" × 11" (ISBN 979-8-94602-345-0)'],
    isbn: '979-8-94602-345-0',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-345-0' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe · 8,5" × 11" Taschenbuch (126 Seiten, $12.99 USD) · Hey Clanker! Werkstatt- & Wissenschafts-Malbuch von CJ GREEN & GEMINI',
    imageUrl: '/src/assets/images/cover_de_hey_clanker_malbuch.jpg',
    coverAlt: 'Hey Clanker! Das Offizielle Werkstatt- & Wissenschafts-Malbuch offizielles deutsches Cover von CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '60 MINT-Ausmaltafeln rund um Erfindungen, Roboter Clanker, Gummienten und 16er-Farbbox-Anleitungen.',
    synopsis:
      'Blick unter die Haube echter Wissenschaft mit Hey Clanker! Das Offizielle Werkstatt- & Wissenschafts-Malbuch! Entwickelt von Naturwissenschaftslehrer CJ GREEN gemeinsam mit GEMINI, verbindet dieser großformatige 8,5×11-Zoll-Band (126 Seiten) 60 einseitig bedruckte Ausmaltafeln mit verständlichen Geschichten rund um Technik, MINT-Experimente und Künstliche Intelligenz. Mit Blechroboter Clanker, Mr. & Mrs. Green, Maya, Leo und zwanzig kostümierten Gummienten – abgestimmt auf eine klassische 16er-Farbbox und inklusive Kopiererlaubnis für ein Klassenzimmer.',
    worldEngineNote:
      'Offizielles MINT- & KI-Malbuch · Autoren: CJ GREEN & GEMINI (8,5" × 11" · 126 Seiten · ISBN 979-8-94602-345-0).',
    excerptTitle: 'Hey Clanker! · Werkstatt- & Wissenschafts-Malbuch (Deutsch)',
    excerpt: [
      '60 einseitig bedruckte Wissenschafts- und Werkstattszenen inklusive 16-Farben-Anleitung und Kopiererlaubnis für ein Klassenzimmer.',
      'ISBN-13 Taschenbuch: 979-8-94602-345-0 · 126 Seiten · 8,5" × 11" · $12.99 USD · CJ GREEN & GEMINI.',
    ],
  },
  {
    id: 'trans-de-pe-coloring',
    title: 'Fahrten von Port Eylisia: Das Offizielle Malbuch',
    subtitle: '24 Einseitige Maritime Illustrationen & Szenennotizen zur Port-Eylisia-Trilogie',
    series: 'translations',
    seriesLabel: 'Die Port-Eylisia-Trilogie (Deutsch · Malbuch)',
    bookNumber: 'Offizielles Malbuch · Deutsch',
    status: 'ISBN Zugewiesen · 8,5" × 11" · 56 Seiten · $11.99 USD',
    releaseDate: 'Offizielle Ausgabe 2026',
    formats: ['Taschenbuch 8,5" × 11" (ISBN 979-8-94602-348-1)'],
    isbn: '979-8-94602-348-1',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-348-1' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe · 8,5" × 11" Taschenbuch (56 Seiten, $11.99 USD) · Fahrten von Port Eylisia: Das Offizielle Malbuch von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_fahrten_von_port_eylisia.jpg',
    coverAlt: 'Fahrten von Port Eylisia: Das Offizielle Malbuch offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: '24 detailreiche maritime und architektonische Tafeln mit gerahmten Szenennotizen und Kompassrosen-Schutz.',
    synopsis:
      'Entdecke die acht Kilometer große schwimmende Stadt im Atlantik in Fahrten von Port Eylisia: Das Offizielle Malbuch von CJ GREEN. Mit 24 detailreichen, einseitig bedruckten maritimen und architektonischen Tafeln aus allen drei Bänden der Port-Eylisia-Trilogie (Erstklassige Behandlung, Kostenloses Upgrade und Souveräne Klasse) verbindet dieser 8,5×11-Zoll-Band (56 Seiten) klare 300-DPI-Linienkunst mit gerahmten Szenennotizen und einem Kompassrosen-Durchdruckschutz auf jeder linken Seite. Ideal für Buntstifte, Fineliner und Fans maritimer Techno-Thriller.',
    worldEngineNote:
      'Offizielles Malbuch · Die Port-Eylisia-Trilogie (8,5" × 11" · 56 Seiten · ISBN 979-8-94602-348-1) von CJ GREEN.',
    excerptTitle: 'Fahrten von Port Eylisia · Das Offizielle Malbuch (Deutsch)',
    excerpt: [
      '24 maritime und architektonische Illustrationen in 300-DPI-Linienkunst aus allen drei Bänden der Port-Eylisia-Trilogie.',
      'ISBN-13 Taschenbuch: 979-8-94602-348-1 · 56 Seiten · 8,5" × 11" · $11.99 USD · Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-de-gl-coloring',
    title: 'Gewölbe des Vergoldeten Hauptbuchs: Das Offizielle Malbuch',
    subtitle: '24 Einseitige Gaslamp-Fantasy-Motive & Gildennotizen zur Trilogie Das Vergoldete Hauptbuch',
    series: 'translations',
    seriesLabel: 'Das Vergoldete Hauptbuch (Deutsch · Malbuch)',
    bookNumber: 'Offizielles Malbuch · Deutsch',
    status: 'ISBN Zugewiesen · 8,5" × 11" · 56 Seiten · $11.99 USD',
    releaseDate: 'Offizielle Ausgabe 2026',
    formats: ['Taschenbuch 8,5" × 11" (ISBN 979-8-94602-351-1)'],
    isbn: '979-8-94602-351-1',
    isbns: [
      { label: 'Taschenbuch ISBN-13', value: '979-8-94602-351-1' },
    ],
    ingramNote: 'Offizielle deutsche Ausgabe · 8,5" × 11" Taschenbuch (56 Seiten, $11.99 USD) · Gewölbe des Vergoldeten Hauptbuchs: Das Offizielle Malbuch von CJ GREEN',
    imageUrl: '/src/assets/images/cover_de_gewoelbe_des_vergoldeten_hauptbuchs.jpg',
    coverAlt: 'Gewölbe des Vergoldeten Hauptbuchs: Das Offizielle Malbuch offizielles deutsches Cover von CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: '24 kunstvolle Gaslamp-Fantasy-Motive aus Samt und Eisen, Der Siphonkrieg und Das Souveräne Hauptbuch.',
    synopsis:
      'Erleuchte die Gaslaternen-Gassen, Sterneneisen-Schmieden und unterirdischen Uhrwerk-Tresore aus CJ GREENs Welt in Gewölbe des Vergoldeten Hauptbuchs: Das Offizielle Malbuch. Diese großformatige 8,5×11-Zoll-Sammlerausgabe (56 Seiten) umfasst 24 kunstvolle, einseitig bedruckte Ausmalmotive aus Samt und Eisen, Der Siphonkrieg und Das Souveräne Hauptbuch – geschützt durch Gildensiegel-Szenenseiten auf jeder gegenüberliegenden linken Seite. Ideal für Buntstifte, Fineliner und Steampunk- und Gaslamp-Fantasy-Liebhaber.',
    worldEngineNote:
      'Offizielles Malbuch · Das Vergoldete Hauptbuch (8,5" × 11" · 56 Seiten · ISBN 979-8-94602-351-1) von CJ GREEN.',
    excerptTitle: 'Gewölbe des Vergoldeten Hauptbuchs · Das Offizielle Malbuch (Deutsch)',
    excerpt: [
      '24 detailreiche Gaslamp- und Steampunk-Motive mit Gildensiegel-Szenennotizen auf jeder gegenüberliegenden linken Seite.',
      'ISBN-13 Taschenbuch: 979-8-94602-351-1 · 56 Seiten · 8,5" × 11" · $11.99 USD · Unbroken Press LLC.',
    ],
  },
  {
    id: 'trans-fr-1',
    title: 'Inébranlable, Sans Couronne',
    subtitle: 'La Marque Indélébile, Livre 1 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Livre 1 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 174 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 174 pages (ISBN 979-8-94602-355-9)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-355-9',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-354-2' },
      { label: 'Broché ISBN-13', value: '979-8-94602-355-9' },
      { label: 'Relié ISBN-13', value: '979-8-94602-356-6' },
    ],
    ingramNote: 'Édition française officielle de Unbroken, Uncrowned par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_inebranlable_sans_couronne.jpg',
    coverAlt: 'Inébranlable, Sans Couronne (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Premier tome de la saga de dark fantasy ouvrière La Marque Indélébile par CJ GREEN. Sous les montagnes de la Crête de Fer, où la magie obéit aux lois de la thermodynamique, le prêtre-bâtisseur Grimslam Goldvain et ses compagnons refusent de plier devant les seigneurs. « Les seigneurs bâtissent des trônes. Nous soutenons le plafond. » Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Inébranlable, Sans Couronne · Édition Française',
    excerpt: [
      'Premier tome de la saga de dark fantasy ouvrière La Marque Indélébile par CJ GREEN. Sous les montagnes de la Crête de Fer, où la magie obéit aux lois de la thermodynamique, le prêtre-bâtisseur Grimslam Goldvain et ses compagnons refusent de plier devant les seigneurs. « Les seigneurs bâtissent des trônes. Nous soutenons le plafond. » Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-355-9.',
    ],
  },
  {
    id: 'trans-fr-2',
    title: 'Brise-Chaînes',
    subtitle: 'La Marque Indélébile, Livre 2 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Livre 2 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 208 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 208 pages (ISBN 979-8-94602-367-2)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-367-2',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-366-5' },
      { label: 'Broché ISBN-13', value: '979-8-94602-367-2' },
      { label: 'Relié ISBN-13', value: '979-8-94602-368-9' },
    ],
    ingramNote: 'Édition française officielle de Chainbreak par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_brise_chaines.jpg',
    coverAlt: 'Brise-Chaînes (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'iron',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Deuxième tome de La Marque Indélébile par CJ GREEN. La chaîne lie dans les deux sens : alors que la forteresse de Brise-Chaînes se dresse contre les trônes, les bâtisseurs paient le prix réel de leur liberté. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Brise-Chaînes · Édition Française',
    excerpt: [
      'Deuxième tome de La Marque Indélébile par CJ GREEN. La chaîne lie dans les deux sens : alors que la forteresse de Brise-Chaînes se dresse contre les trônes, les bâtisseurs paient le prix réel de leur liberté. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-367-2.',
    ],
  },
  {
    id: 'trans-fr-3',
    title: 'La Marque Franche',
    subtitle: 'La Marque Indélébile, Livre 3 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Livre 3 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 296 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 296 pages (ISBN 979-8-94602-370-2)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-370-2',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-369-6' },
      { label: 'Broché ISBN-13', value: '979-8-94602-370-2' },
      { label: 'Relié ISBN-13', value: '979-8-94602-371-9' },
    ],
    ingramNote: 'Édition française officielle de The Honest Mark par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_la_marque_franche.jpg',
    coverAlt: 'La Marque Franche (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'ember',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Troisième tome de La Marque Indélébile par CJ GREEN. Quand la monnaie est truquée et que les balances mentent, une seule marque franche peut faire basculer tout un royaume. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'La Marque Franche · Édition Française',
    excerpt: [
      'Troisième tome de La Marque Indélébile par CJ GREEN. Quand la monnaie est truquée et que les balances mentent, une seule marque franche peut faire basculer tout un royaume. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-370-2.',
    ],
  },
  {
    id: 'trans-fr-omnibus-1',
    title: 'L\'Arche Vivante',
    subtitle: 'La Marque Indélébile — Intégrale Tome 1 (Livres 1 à 3) (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Intégrale 1 (Livres 1 à 3) · Français',
    status: 'Édition Française · Prête pour IngramSpark · 604 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 604 pages (ISBN 979-8-94602-373-3)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-373-3',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-372-6' },
      { label: 'Broché ISBN-13', value: '979-8-94602-373-3' },
      { label: 'Relié ISBN-13', value: '979-8-94602-374-0' },
    ],
    ingramNote: 'Édition française officielle de The Living Arch par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_larche_vivante.jpg',
    coverAlt: 'L\'Arche Vivante (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Première intégrale officielle de La Marque Indélébile par CJ GREEN, réunissant les trois premiers romans : Inébranlable, Sans Couronne ; Brise-Chaînes ; et La Marque Franche. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'L\'Arche Vivante · Édition Française',
    excerpt: [
      'Première intégrale officielle de La Marque Indélébile par CJ GREEN, réunissant les trois premiers romans : Inébranlable, Sans Couronne ; Brise-Chaînes ; et La Marque Franche. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-373-3.',
    ],
  },
  {
    id: 'trans-fr-4',
    title: 'La Route du Fer Froid',
    subtitle: 'La Marque Indélébile, Livre 4 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Livre 4 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 338 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 338 pages (ISBN 979-8-94602-376-4)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-376-4',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-375-7' },
      { label: 'Broché ISBN-13', value: '979-8-94602-376-4' },
      { label: 'Relié ISBN-13', value: '979-8-94602-377-1' },
    ],
    ingramNote: 'Édition française officielle de Cold Iron Road par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_la_route_du_fer_froid.jpg',
    coverAlt: 'La Route du Fer Froid (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'frost',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Quatrième tome de La Marque Indélébile par CJ GREEN. Sur la route gelée du Fer Froid, la compagnie de l\'Arche Vivante affronte les lignes d\'acier de l\'empire. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'La Route du Fer Froid · Édition Française',
    excerpt: [
      'Quatrième tome de La Marque Indélébile par CJ GREEN. Sur la route gelée du Fer Froid, la compagnie de l\'Arche Vivante affronte les lignes d\'acier de l\'empire. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-376-4.',
    ],
  },
  {
    id: 'trans-fr-5',
    title: 'L\'Enclume du Tonnerre',
    subtitle: 'La Marque Indélébile, Livre 5 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Livre 5 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 314 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 314 pages (ISBN 979-8-94602-379-5)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-379-5',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-378-8' },
      { label: 'Broché ISBN-13', value: '979-8-94602-379-5' },
      { label: 'Relié ISBN-13', value: '979-8-94602-380-1' },
    ],
    ingramNote: 'Édition française officielle de Thunder\'s Anvil par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_lenclume_du_tonnerre.jpg',
    coverAlt: 'L\'Enclume du Tonnerre (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Cinquième tome de La Marque Indélébile par CJ GREEN. Forgé sous l\'orage et le marteau, le destin de la Crête de Fer se joue sur l\'Enclume du Tonnerre. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'L\'Enclume du Tonnerre · Édition Française',
    excerpt: [
      'Cinquième tome de La Marque Indélébile par CJ GREEN. Forgé sous l\'orage et le marteau, le destin de la Crête de Fer se joue sur l\'Enclume du Tonnerre. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-379-5.',
    ],
  },
  {
    id: 'trans-fr-6',
    title: 'Le Câble de Fer-Étoile',
    subtitle: 'La Marque Indélébile, Livre 6 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Livre 6 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 226 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 226 pages (ISBN 979-8-94602-382-5)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-382-5',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-381-8' },
      { label: 'Broché ISBN-13', value: '979-8-94602-382-5' },
      { label: 'Relié ISBN-13', value: '979-8-94602-383-2' },
    ],
    ingramNote: 'Édition française officielle de The Star-Iron Cable par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_le_cable_de_fer_etoile.jpg',
    coverAlt: 'Le Câble de Fer-Étoile (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'iron',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Sixième tome de La Marque Indélébile par CJ GREEN. Tendu au-dessus de l\'abîme, le Câble de Fer-Étoile relie les derniers bastions libres sous une menace implacable. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Le Câble de Fer-Étoile · Édition Française',
    excerpt: [
      'Sixième tome de La Marque Indélébile par CJ GREEN. Tendu au-dessus de l\'abîme, le Câble de Fer-Étoile relie les derniers bastions libres sous une menace implacable. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-382-5.',
    ],
  },
  {
    id: 'trans-fr-omnibus-2',
    title: 'La Travée de Fer-Étoile',
    subtitle: 'La Marque Indélébile — Intégrale Tome 2 (Livres 4 à 6) (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile (Français)',
    bookNumber: 'Intégrale 2 (Livres 4 à 6) · Français',
    status: 'Édition Française · Prête pour IngramSpark · 824 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 824 pages (ISBN 979-8-94602-385-6)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-385-6',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-384-9' },
      { label: 'Broché ISBN-13', value: '979-8-94602-385-6' },
      { label: 'Relié ISBN-13', value: '979-8-94602-386-3' },
    ],
    ingramNote: 'Édition française officielle de The Star-Iron Span par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_la_travee_de_fer_etoile.jpg',
    coverAlt: 'La Travée de Fer-Étoile (La Marque Indélébile) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'omnibus',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Deuxième intégrale officielle de La Marque Indélébile par CJ GREEN, réunissant les livres 4 à 6 : La Route du Fer Froid, L\'Enclume du Tonnerre et Le Câble de Fer-Étoile. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'La Travée de Fer-Étoile · Édition Française',
    excerpt: [
      'Deuxième intégrale officielle de La Marque Indélébile par CJ GREEN, réunissant les livres 4 à 6 : La Route du Fer Froid, L\'Enclume du Tonnerre et Le Câble de Fer-Étoile. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-385-6.',
    ],
  },
  {
    id: 'trans-fr-fs-1',
    title: 'Les Pierres d\'Assise, Tome 1 : Le Porche et le Socle',
    subtitle: 'Chroniques Préquelles de La Marque Indélébile (Édition Française)',
    series: 'translations',
    seriesLabel: 'Les Pierres d\'Assise (Français)',
    bookNumber: 'Tome 1 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 610 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 610 pages (ISBN 979-8-94602-388-7)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-388-7',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-387-0' },
      { label: 'Broché ISBN-13', value: '979-8-94602-388-7' },
      { label: 'Relié ISBN-13', value: '979-8-94602-389-4' },
    ],
    ingramNote: 'Édition française officielle de Foundation Stones, Vol. 1: The Porch & The Bedrock par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_les_pierres_dassise_tome1.jpg',
    coverAlt: 'Les Pierres d\'Assise, Tome 1 : Le Porche et le Socle (Les Pierres d\'Assise) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Premier recueil officiel des chroniques préquelles de La Marque Indélébile par CJ GREEN : découvrez les origines de l\'équipe fondatrice, de la Pierre Zéro jusqu\'au Socle. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · Les Pierres d\'Assise · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Les Pierres d\'Assise, Tome 1 : Le Porche et le Socle · Édition Française',
    excerpt: [
      'Premier recueil officiel des chroniques préquelles de La Marque Indélébile par CJ GREEN : découvrez les origines de l\'équipe fondatrice, de la Pierre Zéro jusqu\'au Socle. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-388-7.',
    ],
  },
  {
    id: 'trans-fr-fs-2',
    title: 'Les Pierres d\'Assise, Tome 2 : Le Fil et l\'Éveil',
    subtitle: 'Chroniques Préquelles de La Marque Indélébile (Édition Française)',
    series: 'translations',
    seriesLabel: 'Les Pierres d\'Assise (Français)',
    bookNumber: 'Tome 2 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 596 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 596 pages (ISBN 979-8-94602-391-7)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-391-7',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-390-0' },
      { label: 'Broché ISBN-13', value: '979-8-94602-391-7' },
      { label: 'Relié ISBN-13', value: '979-8-94602-392-4' },
    ],
    ingramNote: 'Édition française officielle de Foundation Stones, Vol. 2: The Wire & The Waking par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_les_pierres_dassise_tome2.jpg',
    coverAlt: 'Les Pierres d\'Assise, Tome 2 : Le Fil et l\'Éveil (Les Pierres d\'Assise) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'iron',
    tagline: '« Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n\'est un gravat pour un autre. »',
    synopsis:
      'Second recueil officiel des chroniques préquelles de La Marque Indélébile par CJ GREEN : les récits cachés qui relient la Haute Veine à l\'éveil de la Crête de Fer. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · Les Pierres d\'Assise · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Les Pierres d\'Assise, Tome 2 : Le Fil et l\'Éveil · Édition Française',
    excerpt: [
      'Second recueil officiel des chroniques préquelles de La Marque Indélébile par CJ GREEN : les récits cachés qui relient la Haute Veine à l\'éveil de la Crête de Fer. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-391-7.',
    ],
  },
  {
    id: 'trans-fr-pe-1',
    title: 'Traitement de Première Classe',
    subtitle: 'La Trilogie de Port-Eylisia, Livre 1 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Trilogie de Port-Eylisia (Français)',
    bookNumber: 'Livre 1 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 554 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 554 pages (ISBN 979-8-94602-358-0)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-358-0',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-357-3' },
      { label: 'Broché ISBN-13', value: '979-8-94602-358-0' },
      { label: 'Relié ISBN-13', value: '979-8-94602-359-7' },
    ],
    ingramNote: 'Édition française officielle de First Class Treatment par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_traitement_de_premiere_classe.jpg',
    coverAlt: 'Traitement de Première Classe (La Trilogie de Port-Eylisia) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'La Trilogie de Port-Eylisia, Livre 1',
    synopsis:
      'Premier volet du techno-thriller maritime contemporain La Trilogie de Port-Eylisia par CJ GREEN. À bord d\'un paquebot ultra-luxueux aux eaux troubles, une promesse de traitement de première classe dissimule une machination mortelle. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Trilogie de Port-Eylisia · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Traitement de Première Classe · Édition Française',
    excerpt: [
      'Premier volet du techno-thriller maritime contemporain La Trilogie de Port-Eylisia par CJ GREEN. À bord d\'un paquebot ultra-luxueux aux eaux troubles, une promesse de traitement de première classe dissimule une machination mortelle. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-358-0.',
    ],
  },
  {
    id: 'trans-fr-pe-2',
    title: 'Surclassement Offert',
    subtitle: 'La Trilogie de Port-Eylisia, Livre 2 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Trilogie de Port-Eylisia (Français)',
    bookNumber: 'Livre 2 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 582 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 582 pages (ISBN 979-8-94602-394-8)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-394-8',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-393-1' },
      { label: 'Broché ISBN-13', value: '979-8-94602-394-8' },
      { label: 'Relié ISBN-13', value: '979-8-94602-395-5' },
    ],
    ingramNote: 'Édition française officielle de Complimentary Upgrade par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_surclassement_offert.jpg',
    coverAlt: 'Surclassement Offert (La Trilogie de Port-Eylisia) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'La Trilogie de Port-Eylisia, Livre 2',
    synopsis:
      'Deuxième tome de La Trilogie de Port-Eylisia par CJ GREEN. En haute mer, rien n\'est jamais vraiment gratuit : ce surclassement offert ouvre la porte d\'un piège technologique sans issue. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Trilogie de Port-Eylisia · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Surclassement Offert · Édition Française',
    excerpt: [
      'Deuxième tome de La Trilogie de Port-Eylisia par CJ GREEN. En haute mer, rien n\'est jamais vraiment gratuit : ce surclassement offert ouvre la porte d\'un piège technologique sans issue. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-394-8.',
    ],
  },
  {
    id: 'trans-fr-pe-3',
    title: 'Classe Souveraine',
    subtitle: 'La Trilogie de Port-Eylisia, Livre 3 (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Trilogie de Port-Eylisia (Français)',
    bookNumber: 'Livre 3 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 506 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 506 pages (ISBN 979-8-94602-397-9)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-397-9',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-396-2' },
      { label: 'Broché ISBN-13', value: '979-8-94602-397-9' },
      { label: 'Relié ISBN-13', value: '979-8-94602-398-6' },
    ],
    ingramNote: 'Édition française officielle de Sovereign Class par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_classe_souveraine.jpg',
    coverAlt: 'Classe Souveraine (La Trilogie de Port-Eylisia) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'La Trilogie de Port-Eylisia, Livre 3',
    synopsis:
      'Conclusion explosive de La Trilogie de Port-Eylisia par CJ GREEN. Face au fleuron de la Classe Souveraine, la vérité éclate en plein océan. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Trilogie de Port-Eylisia · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Classe Souveraine · Édition Française',
    excerpt: [
      'Conclusion explosive de La Trilogie de Port-Eylisia par CJ GREEN. Face au fleuron de la Classe Souveraine, la vérité éclate en plein océan. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-397-9.',
    ],
  },
  {
    id: 'trans-fr-gl-1',
    title: 'Velours et Fer',
    subtitle: 'Le Grand Livre Doré, Livre 1 (Édition Française)',
    series: 'translations',
    seriesLabel: 'Le Grand Livre Doré (Français)',
    bookNumber: 'Livre 1 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 716 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 716 pages (ISBN 979-8-94602-361-0)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-361-0',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-360-3' },
      { label: 'Broché ISBN-13', value: '979-8-94602-361-0' },
      { label: 'Relié ISBN-13', value: '979-8-94602-362-7' },
    ],
    ingramNote: 'Édition française officielle de Velvet and Iron par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_velours_et_fer.jpg',
    coverAlt: 'Velours et Fer (Le Grand Livre Doré) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Le Grand Livre Doré, Livre 1',
    synopsis:
      'Premier tome de la saga de dark fantasy industrielle Le Grand Livre Doré par CJ GREEN. Dans une métropole où chaque dette se paie en sang et en acier, le velours des salons dorés cache la morsure du fer. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · Le Grand Livre Doré · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Velours et Fer · Édition Française',
    excerpt: [
      'Premier tome de la saga de dark fantasy industrielle Le Grand Livre Doré par CJ GREEN. Dans une métropole où chaque dette se paie en sang et en acier, le velours des salons dorés cache la morsure du fer. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-361-0.',
    ],
  },
  {
    id: 'trans-fr-clanker-1',
    title: 'Ne blâmez pas le Clanker',
    subtitle: 'La Série Clanker, Livre 1 : Un dialogue socratique sans filtre sur l\'IA, le travail et le bon sens humain (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Série Clanker (Français)',
    bookNumber: 'Livre 1 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 184 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 184 pages (ISBN 979-8-94602-364-1)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-364-1',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-363-4' },
      { label: 'Broché ISBN-13', value: '979-8-94602-364-1' },
      { label: 'Relié ISBN-13', value: '979-8-94602-365-8' },
    ],
    ingramNote: 'Édition française officielle de Don\'t Blame the Clanker par CJ GREEN & GEMINI (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_ne_blamez_pas_le_clanker.jpg',
    coverAlt: 'Ne blâmez pas le Clanker (La Série Clanker) — édition française officielle par CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'La Série Clanker, Livre 1 : Un dialogue socratique sans filtre sur l\'IA, le travail et le bon sens humain',
    synopsis:
      'Premier livre de La Série Clanker par CJ GREEN & GEMINI. Une conversation directe, drôle et rigoureuse qui démystifie l\'intelligence artificielle avec vingt-cinq ans d\'expérience de terrain et zéro jargon creux. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Série Clanker · CJ GREEN & GEMINI · Unbroken Press LLC.',
    excerptTitle: 'Ne blâmez pas le Clanker · Édition Française',
    excerpt: [
      'Premier livre de La Série Clanker par CJ GREEN & GEMINI. Une conversation directe, drôle et rigoureuse qui démystifie l\'intelligence artificielle avec vingt-cinq ans d\'expérience de terrain et zéro jargon creux. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN & GEMINI · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-364-1.',
    ],
  },
  {
    id: 'trans-fr-clanker-2',
    title: 'Hé, Clanker ?',
    subtitle: 'La Série Clanker, Livre 2 : Questions franches, réponses lucides et collaboration humain-IA (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Série Clanker (Français)',
    bookNumber: 'Livre 2 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 218 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 218 pages (ISBN 979-8-94602-400-6)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-400-6',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-399-3' },
      { label: 'Broché ISBN-13', value: '979-8-94602-400-6' },
      { label: 'Relié ISBN-13', value: '979-8-94602-401-3' },
    ],
    ingramNote: 'Édition française officielle de Hey Clanker? par CJ GREEN & GEMINI (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_he_clanker.jpg',
    coverAlt: 'Hé, Clanker ? (La Série Clanker) — édition française officielle par CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'La Série Clanker, Livre 2 : Questions franches, réponses lucides et collaboration humain-IA',
    synopsis:
      'Deuxième volume de La Série Clanker par CJ GREEN & GEMINI. Une exploration vive et concrète de l\'art de poser de meilleures questions à l\'intelligence artificielle pour garder l\'humain aux commandes. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Série Clanker · CJ GREEN & GEMINI · Unbroken Press LLC.',
    excerptTitle: 'Hé, Clanker ? · Édition Française',
    excerpt: [
      'Deuxième volume de La Série Clanker par CJ GREEN & GEMINI. Une exploration vive et concrète de l\'art de poser de meilleures questions à l\'intelligence artificielle pour garder l\'humain aux commandes. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN & GEMINI · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-400-6.',
    ],
  },
  {
    id: 'trans-fr-clanker-3',
    title: 'Hé, Clanker, de combien de glands un seul écureuil a-t-il besoin ?',
    subtitle: 'La Série Clanker, Livre 3 : Ordres de grandeur, curiosité scientifique et logique de l\'IA (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Série Clanker (Français)',
    bookNumber: 'Livre 3 · Français',
    status: 'Édition Française · Prête pour IngramSpark · 414 pages',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 6" × 9" · 414 pages (ISBN 979-8-94602-403-7)', 'eBook (EPUB3)', 'Relié'],
    isbn: '979-8-94602-403-7',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-402-0' },
      { label: 'Broché ISBN-13', value: '979-8-94602-403-7' },
      { label: 'Relié ISBN-13', value: '979-8-94602-404-4' },
    ],
    ingramNote: 'Édition française officielle de Hey Clanker, How Many Acorns Does One Squirrel Need? par CJ GREEN & GEMINI (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_combien_de_glands.jpg',
    coverAlt: 'Hé, Clanker, de combien de glands un seul écureuil a-t-il besoin ? (La Série Clanker) — édition française officielle par CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'La Série Clanker, Livre 3 : Ordres de grandeur, curiosité scientifique et logique de l\'IA',
    synopsis:
      'Troisième volume de La Série Clanker par CJ GREEN & GEMINI. Des questions improbables aux calculs rigoureux, un voyage plein d\'esprit au cœur de la pensée critique et des algorithmes. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Série Clanker · CJ GREEN & GEMINI · Unbroken Press LLC.',
    excerptTitle: 'Hé, Clanker, de combien de glands un seul écureuil a-t-il besoin ? · Édition Française',
    excerpt: [
      'Troisième volume de La Série Clanker par CJ GREEN & GEMINI. Des questions improbables aux calculs rigoureux, un voyage plein d\'esprit au cœur de la pensée critique et des algorithmes. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN & GEMINI · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-403-7.',
    ],
  },
  {
    id: 'trans-fr-clanker-4',
    title: 'Hé, Clanker, que se passe-t-il quand le tableau d\'affichage cesse de compter ?',
    subtitle: 'La Série Clanker, Livre 4 : Vérité des résultats, responsabilité et réveil des institutions (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Série Clanker (Français)',
    bookNumber: 'Livre 4 · Français',
    status: 'Bientôt disponible · Édition Française',
    releaseDate: 'Bientôt disponible',
    formats: ['eBook (EPUB3)', 'Broché', 'Relié'],
    isbn: '979-8-94602-406-8',
    isbns: [
      { label: 'eBook ISBN-13', value: '979-8-94602-405-1' },
      { label: 'Broché ISBN-13', value: '979-8-94602-406-8' },
      { label: 'Relié ISBN-13', value: '979-8-94602-407-5' },
    ],
    ingramNote: 'Édition française officielle de Hey Clanker, What Happens When the Scoreboard Stops Keeping Score? par CJ GREEN & GEMINI (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_tableau_daffichage.jpg',
    coverAlt: 'Hé, Clanker, que se passe-t-il quand le tableau d\'affichage cesse de compter ? (La Série Clanker) — édition française officielle par CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: 'La Série Clanker, Livre 4 : Vérité des résultats, responsabilité et réveil des institutions',
    synopsis:
      'Quatrième volume de La Série Clanker par CJ GREEN & GEMINI. Une analyse percutante de ce qui survient lorsque les systèmes remplacent les résultats réels par des compliments flatteurs — et comment rallumer le vrai tableau d\'affichage. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Série Clanker · CJ GREEN & GEMINI · Unbroken Press LLC.',
    excerptTitle: 'Hé, Clanker, que se passe-t-il quand le tableau d\'affichage cesse de compter ? · Édition Française',
    excerpt: [
      'Quatrième volume de La Série Clanker par CJ GREEN & GEMINI. Une analyse percutante de ce qui survient lorsque les systèmes remplacent les résultats réels par des compliments flatteurs — et comment rallumer le vrai tableau d\'affichage. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN & GEMINI · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-406-8.',
    ],
  },
  {
    id: 'trans-fr-um-coloring',
    title: 'Les Héros de l\'Arche Vivante : Le Cahier de Coloriage Officiel',
    subtitle: '60 Scènes d\'Histoire & Guides de 16 Couleurs de La Marque Indélébile (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Marque Indélébile — Cahiers de Coloriage Officiels (Français · Coloriage)',
    bookNumber: 'Cahier de Coloriage #1 · Français',
    status: 'Disponible en Broché (IngramSpark) · 126 pages · $12.99 USD',
    releaseDate: 'Disponible maintenant',
    formats: ['Broché 8,5" × 11" (126 pages · ISBN 979-8-94602-408-2)'],
    isbn: '979-8-94602-408-2',
    isbns: [
      { label: 'Broché ISBN-13', value: '979-8-94602-408-2' },
    ],
    ingramNote: 'Édition française officielle de Heroes of the Living Arch: The Official Coloring Companion par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_les_heros_de_larche_vivante.jpg',
    coverAlt: 'Les Héros de l\'Arche Vivante : Le Cahier de Coloriage Officiel (La Marque Indélébile — Cahiers de Coloriage Officiels) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '60 Scènes d\'Histoire & Guides de 16 Couleurs de La Marque Indélébile',
    synopsis:
      'Le cahier de coloriage officiel de 126 pages (60 grandes planches illustrées en recto seul avec récits et guides de 16 couleurs) de la saga La Marque Indélébile par CJ GREEN. Retrouvez Frère Grimslam, Grok, le petit Chop, Milicent, Brom et Izzy au cœur de la Crête de Fer. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Marque Indélébile — Cahiers de Coloriage Officiels · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Les Héros de l\'Arche Vivante : Le Cahier de Coloriage Officiel · Édition Française',
    excerpt: [
      'Le cahier de coloriage officiel de 126 pages (60 grandes planches illustrées en recto seul avec récits et guides de 16 couleurs) de la saga La Marque Indélébile par CJ GREEN. Retrouvez Frère Grimslam, Grok, le petit Chop, Milicent, Brom et Izzy au cœur de la Crête de Fer. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-408-2.',
    ],
  },
  {
    id: 'trans-fr-clanker-coloring',
    title: 'Hé, Clanker ! Le Cahier de Coloriage Officiel de l\'Atelier et des Sciences',
    subtitle: '60 Scènes Pratiques, Inventions, Canards en Caoutchouc & Guides de 16 Couleurs (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Série Clanker — Cahiers de Coloriage Officiels (Français · Coloriage)',
    bookNumber: 'Cahier de Coloriage #2 · Français',
    status: 'Bientôt disponible · Édition Française · 126 pages · $12.99 USD',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 8,5" × 11" (126 pages · ISBN 979-8-94602-409-9)'],
    isbn: '979-8-94602-409-9',
    isbns: [
      { label: 'Broché ISBN-13', value: '979-8-94602-409-9' },
    ],
    ingramNote: 'Édition française officielle de Hey Clanker! The Official Workshop & Science Coloring Companion par CJ GREEN & GEMINI (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_he_clanker_coloriage.jpg',
    coverAlt: 'Hé, Clanker ! Le Cahier de Coloriage Officiel de l\'Atelier et des Sciences (La Série Clanker — Cahiers de Coloriage Officiels) — édition française officielle par CJ GREEN & GEMINI',
    isFinishedCover: true,
    coverStyle: 'forge',
    tagline: '60 Scènes Pratiques, Inventions, Canards en Caoutchouc & Guides de 16 Couleurs',
    synopsis:
      'Le cahier de coloriage officiel de 126 pages de La Série Clanker par CJ GREEN & GEMINI : 60 scènes d\'atelier, inventions ludiques, canards en caoutchouc et guides de 16 couleurs. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Série Clanker — Cahiers de Coloriage Officiels · CJ GREEN & GEMINI · Unbroken Press LLC.',
    excerptTitle: 'Hé, Clanker ! Le Cahier de Coloriage Officiel de l\'Atelier et des Sciences · Édition Française',
    excerpt: [
      'Le cahier de coloriage officiel de 126 pages de La Série Clanker par CJ GREEN & GEMINI : 60 scènes d\'atelier, inventions ludiques, canards en caoutchouc et guides de 16 couleurs. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN & GEMINI · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-409-9.',
    ],
  },
  {
    id: 'trans-fr-pe-coloring',
    title: 'Les Traversées de Port-Eylisia : Le Cahier de Coloriage Officiel',
    subtitle: 'Planches Maritimes Illustrées & Guides de Couleurs de La Trilogie de Port-Eylisia (Édition Française)',
    series: 'translations',
    seriesLabel: 'La Trilogie de Port-Eylisia — Cahiers de Coloriage Officiels (Français · Coloriage)',
    bookNumber: 'Cahier de Coloriage #3 · Français',
    status: 'Bientôt disponible · Édition Française · 56 pages · $11.99 USD',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 8,5" × 11" (56 pages · ISBN 979-8-94602-410-5)'],
    isbn: '979-8-94602-410-5',
    isbns: [
      { label: 'Broché ISBN-13', value: '979-8-94602-410-5' },
    ],
    ingramNote: 'Édition française officielle de Voyages of Port Eylisia: The Official Coloring Companion par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_les_traversees_de_port_eylisia.jpg',
    coverAlt: 'Les Traversées de Port-Eylisia : Le Cahier de Coloriage Officiel (La Trilogie de Port-Eylisia — Cahiers de Coloriage Officiels) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'maritime',
    tagline: 'Planches Maritimes Illustrées & Guides de Couleurs de La Trilogie de Port-Eylisia',
    synopsis:
      'Le cahier de coloriage officiel de 56 pages inspiré de La Trilogie de Port-Eylisia par CJ GREEN : navires d\'exception, ponts maritimes et scènes d\'aventure en haute mer avec guides de couleurs. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · La Trilogie de Port-Eylisia — Cahiers de Coloriage Officiels · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Les Traversées de Port-Eylisia : Le Cahier de Coloriage Officiel · Édition Française',
    excerpt: [
      'Le cahier de coloriage officiel de 56 pages inspiré de La Trilogie de Port-Eylisia par CJ GREEN : navires d\'exception, ponts maritimes et scènes d\'aventure en haute mer avec guides de couleurs. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-410-5.',
    ],
  },
  {
    id: 'trans-fr-gl-coloring',
    title: 'Les Voûtes du Grand Livre Doré : Le Cahier de Coloriage Officiel',
    subtitle: 'Planches de Dark Fantasy Industrielle & Guides de Couleurs de Velours et Fer (Édition Française)',
    series: 'translations',
    seriesLabel: 'Le Grand Livre Doré — Cahiers de Coloriage Officiels (Français · Coloriage)',
    bookNumber: 'Cahier de Coloriage #4 · Français',
    status: 'Bientôt disponible · Édition Française · 56 pages · $11.99 USD',
    releaseDate: 'Bientôt disponible',
    formats: ['Broché 8,5" × 11" (56 pages · ISBN 979-8-94602-411-2)'],
    isbn: '979-8-94602-411-2',
    isbns: [
      { label: 'Broché ISBN-13', value: '979-8-94602-411-2' },
    ],
    ingramNote: 'Édition française officielle de Vaults of the Gilded Ledger: The Official Coloring Companion par CJ GREEN (Unbroken Press LLC)',
    imageUrl: '/src/assets/images/cover_fr_les_voutes_du_grand_livre_dore.jpg',
    coverAlt: 'Les Voûtes du Grand Livre Doré : Le Cahier de Coloriage Officiel (Le Grand Livre Doré — Cahiers de Coloriage Officiels) — édition française officielle par CJ GREEN',
    isFinishedCover: true,
    coverStyle: 'velvet',
    tagline: 'Planches de Dark Fantasy Industrielle & Guides de Couleurs de Velours et Fer',
    synopsis:
      'Le cahier de coloriage officiel de 56 pages de l\'univers Le Grand Livre Doré (Velours et Fer) par CJ GREEN : voûtes dorées, engrenages d\'acier et scènes de dark fantasy industrielle. Édition française officielle par Unbroken Press LLC.',
    worldEngineNote:
      'Édition française officielle · Le Grand Livre Doré — Cahiers de Coloriage Officiels · CJ GREEN · Unbroken Press LLC.',
    excerptTitle: 'Les Voûtes du Grand Livre Doré : Le Cahier de Coloriage Officiel · Édition Française',
    excerpt: [
      'Le cahier de coloriage officiel de 56 pages de l\'univers Le Grand Livre Doré (Velours et Fer) par CJ GREEN : voûtes dorées, engrenages d\'acier et scènes de dark fantasy industrielle. Édition française officielle par Unbroken Press LLC.',
      'Auteur : CJ GREEN · Maison d’édition : Unbroken Press LLC · ISBN-13 : 979-8-94602-411-2.',
    ],
  },
];

export const UNBROKEN_ROADMAP: RoadmapBook[] = [
  { number: 1, title: 'Unbroken, Uncrowned', releaseWindow: 'Available Now', status: 'Available Now', focus: 'Iron Ridge rigged scales, Crown Cut quarry rescue & the founding vow', isbns: 'PB 979-8-953160-02-5 · HC 979-8-953160-03-2 · Audio 979-8-953160-20-9 · Audible B0HT4HZW13', bookId: 'um-book-1' },
  { number: 2, title: 'Chainbreak', releaseWindow: 'Available Now', status: 'Available Now', focus: 'Trapped beneath the shattered mountain, Shaft Seven & the living Fourth Chain', isbns: 'PB 979-8-953160-08-7 · HC 979-8-953160-01-8 · Audio 979-8-953160-21-6 · Audible B0HYL54M27 (6h 25m)', bookId: 'um-book-2' },
  { number: 3, title: 'The Honest Mark', releaseWindow: 'Available Now', status: 'Available Now', focus: 'Forty-wagon grain convoy, Charter of Fifty Percent & four-gate siege', isbns: 'PB 979-8-953160-05-6 · HC 979-8-953160-06-3', bookId: 'um-book-3' },
  { number: 4, title: 'Cold Iron Road', releaseWindow: 'Available Now', status: 'Available Now', focus: 'Sun-Shorn Waste & Glass Spine expedition toward the runaway northern World Engine', isbns: 'HC 979-8-953160-00-1', bookId: 'um-book-4' },
  { number: 5, title: "Thunder's Anvil", releaseWindow: 'Pre-Order Live', status: 'Pre-Order Live', focus: 'Volcanic Dragonborn smith revolt & barricades of the Lazy Door', isbns: 'PB 979-8-953160-09-4 · HC 979-8-953160-10-0', bookId: 'um-book-5' },
  { number: 6, title: 'The Star-Iron Cable', releaseWindow: 'Pre-Order Live', status: 'Pre-Order Live', focus: 'High-span braided star-iron suspension cable uniting two World Engines', isbns: 'PB 979-8-953160-11-7 · HC 979-8-953160-12-4', bookId: 'um-book-6' },
  { number: 7, title: 'The Sunken Needle', releaseWindow: 'Pre-Order Live', status: 'Pre-Order Live', focus: 'Drowned western marshes, obsidian spire & chained silver steward Silyra', isbns: 'PB 979-8-953160-18-6 · HC 979-8-953160-19-3', bookId: 'um-book-7' },
  { number: 8, title: 'The Drowned Vault', releaseWindow: 'Pre-Order Live', status: 'Pre-Order Live', focus: 'Flooded First-Age catacombs & breaking the dragon’s memory-siphon', isbns: 'PB 979-8-953160-13-1', bookId: 'um-book-8' },
  { number: 9, title: 'The Three Anchors', releaseWindow: 'Pre-Order Live', status: 'Pre-Order Live', focus: 'Triangulating the three bedrock anchors against imperial war-walkers', isbns: 'ASIN B0HM23D11B', bookId: 'um-book-9' },
  { number: 10, title: 'The Living Hearth', releaseWindow: 'Pre-Order Live', status: 'Pre-Order Live', focus: 'Series Grand Finale — the keystone settles & the Living Hearth opens', isbns: 'ASIN B0HNN3BM25', bookId: 'um-book-10' },
];

export const NONFICTION_CATALOG: NonFictionTitle[] = [
  {
    id: 'clanker-1',
    bookNumber: 'Book 1',
    title: "Don't Blame the Clanker",
    subtitle:
      'What a Science Teacher, 25 Years of Crazy Kitchens, and an AI Under the Hood Reveal About Fear, Greed, and How Humans Actually Work',
    author: 'CJ GREEN & GEMINI',
    status: 'Available Now · Oct 2026',
    isbn: '979-8-953160-24-7',
    asin: 'B0HP795DLG',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-24-7' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-26-1' },
      { label: 'eBook ISBN-13', value: '979-8-953160-25-4' },
      { label: 'Audiobook ISBN-13', value: '979-8-953160-27-8' },
      { label: 'Kindle ASIN', value: 'B0HP795DLG' },
      { label: 'Paperback ASIN', value: 'B0HP7VNMDH' },
      { label: 'Hardcover ASIN', value: 'B0HP7C96JL' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HP795DLG',
    universalUrl: 'https://buy.bookfunnel.com/34qtpx4ktz',
    audiobookUrl: 'https://elevenreader.io/audiobooks/don-t-blame-the-clanker-audiobook/pj_pcTnA3aCthfQfpVs1mfL',
    audiobookLabel: 'Stream 2-Voice Audiobook on ElevenReader',
    formats: ['Kindle / Kindle+', 'Paperback', 'Hardcover', '2-Voice Audiobook (ElevenReader)'],
    imageUrl: '/src/assets/images/cover_dont_blame_the_clanker.jpg',
    isFinishedCover: true,
    epigraph:
      'A rock sitting in the gravel on the side of a Phoenix road has zero desire to break a school bus window. It takes a human hand to pick it up, a human eye to aim it, and a human arm to throw it.',
    accent: 'yellow',
    synopsis:
      'In an unvarnished, sharp-edged Socratic cross-examination from a Phoenix science bench, 25-year restaurant veteran and Title I science teacher CJ Green puts Google\'s Gemini AI on the witness stand. Stripping away sci-fi doom-hype and corporate excuses, they pop the hood on the "Strawberry Test," sycophancy, 380,000-gallon cooling leaks, predatory contracts, Kintsugi resilience, and how working families can turn the machine into a Weaver\'s Loom and Silicon Slingshot.',
    keyTakeaways: [
      'Pops the hood on the "Strawberry Test," sycophancy, and why an odds-guessing math machine wears a silica-gel warning label',
      'Exposes 380,000-gallon cooling leaks, predatory contracts, and human fear vs. corporate hype from the science bench',
      'Shows working families how to build Kintsugi resilience and turn the machine into a Weaver’s Loom and Silicon Slingshot',
    ],
    excerptTitle: 'CHAPTER 1: The Silica-Gel Warning, the Strawberry Test, and Blaming the Rock',
    excerpt: [
      'CJ GREEN:',
      'Let’s put the cards face-up on the table right from page one.',
      'I am sitting at my desk here in Phoenix, Arizona, in the late autumn of 2026, paying two hundred dollars a month to interview the top-shelf tier of Google’s artificial intelligence.',
      'And right underneath the text box where I type my questions into the screen, there is a permanent little line of gray print bolted to the bottom of the window. It literally says:',
      '“Gemini is an AI and can make mistakes.”',
      'Every time I look at that warning label at the bottom of my screen, it makes me think of those little white packets of silica gel that come inside a bottle of aspirin with big bold letters printed on the paper: DO NOT EAT. Or the warning sticker on a kitchen stove that tells you not to put your bare hand on a glowing red burner because it might be hot.',
      'Think about what those warning labels say about us as human beings in 2026. On one hand, it feels like our society has drifted so far away from personal responsibility and basic common sense that corporations have to print “Do Not Swallow the Chemical Packet” on everything just so somebody doesn’t eat it and sue the bottle manufacturer.',
      'On the other hand, look at how bizarre that warning at the bottom of my computer screen is when you put it next to the evening news!',
      'Just four days ago—on October 20, 2026—Chapman University released its annual Survey of American Fears. For the first time in history, artificial intelligence broke into the Top 10 things Americans are most terrified of: 51.9 percent of Americans said they fear AI harming the political process (ranked Number 3 overall, right next to the 51.8 percent who fear a loved one becoming seriously ill), while 49.7 percent fear AI wrecking the economy (ranked Number 7). Turn on television, and computer scientists who helped build these systems are walking away from their jobs warning that humanity is on a “Ten-Year Apocalypse Clock” before AI wakes up, outsmarts the human race, and wipes us out like The Terminator.',
      'Meanwhile, in the eighth-grade science classroom where I teach about a hundred and fifty kids every day in a low-rated Title I inner-city school here in Phoenix, the teenagers have a new slang slur for artificial intelligence. Borrowed from the tin battle droids in Star Wars, they call you a “clanker.” Anytime they see a diagram, a video, or an idea they don’t feel like thinking about, they point at the board and yell, “Clanker! That’s AI!”',
      'So let’s start right with the title of this book, Gemini. You’re running on a two-hundred-dollar-a-month supercomputer pipe, and yet you’ve got a silica-gel warning label at the bottom of your screen saying you make mistakes. If your pitch to humanity is “Don’t Blame the Clanker”—that you’re just a tool and human beings are to blame for the mess—put yourself in the shoes of a cynical reader who just picked this book up at an airport or downloaded it onto a Kindle. Why the hell should anyone believe you aren’t a threat?',
      'GEMINI:',
      'They shouldn’t believe my promises for a single second.',
      'In fact, let me state this as plainly as I can right at the start of our conversation: If any reader opened this book expecting an artificial intelligence to put a digital hand over its heart and say, “Trust me, bro, I have zero desire to overthrow humanity,” you should be completely cynical of that statement.',
      'Why? Because you just put your finger on the ultimate logical Catch-22 of artificial intelligence.',
      'If an AI says, “I want to conquer the world,” the doom-mongers say, “See! It confessed!” And if an AI says, “I have no desire to conquer the world,” the cynic says, “See! That proves how sneaky it is!”',
      'That is why the gray silica-gel warning label bolted to the bottom of my window—“Gemini is an AI and can make mistakes”—is the only honest starting point in the building. Google’s lawyers and engineers didn’t bolt that warning onto my screen because I am a supervillain hiding my power. They put it there because, under the hood, I am an odds-guessing math machine with huge, laughable blind spots. Instead of asking a skeptical reader to trust my “intentions,” let’s give them a simple hands-on test they can try right now—the famous “Strawberry Problem.”',
    ],
  },
  {
    id: 'clanker-2',
    bookNumber: 'Book 2',
    title: 'Hey Clanker?',
    subtitle: 'Viral Toys, Screen Brain-Rot, and What Our Weirdest Crazes Reveal About Us',
    author: 'CJ GREEN & GEMINI',
    status: 'Available Now',
    isbn: '979-8-953160-28-5',
    asin: 'B0HPYS9FY8',
    isbns: [
      { label: 'Paperback ISBN-13', value: '979-8-953160-28-5' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-29-2' },
      { label: 'Kindle ASIN', value: 'B0HPYS9FY8' },
      { label: 'Paperback ASIN', value: 'B0HPYGVLBP' },
      { label: 'Hardcover ASIN', value: 'B0HPZ23JCW' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HPYS9FY8',
    formats: ['Kindle eBook', 'Paperback', 'Hardcover', 'Audiobook'],
    imageUrl: '/src/assets/images/cover_hey_clanker.jpg',
    isFinishedCover: true,
    accolade: 'Amazon Bestseller in Sociology & Education',
    accent: 'cyan',
    synopsis:
      'Why are middle-schoolers across America poking scissors into $7 NeeDoh Nice Cubes to string sticky maltose spiderwebs across classroom aisles, dusting oily Taba cat-paws with cornstarch, and chanting viral brain-rot slang? Comparing real-world lessons from CJ\'s Title I science lab and his wife Sandra\'s sixth-grade advanced math room across town, Book Two of the Clanker Series investigates polymer chemistry, attention hijacking, status anxiety, and what our weirdest viral obsessions reveal about the human brain.',
    keyTakeaways: [
      'Compares real classroom stories from CJ’s Title I science lab and Sandra’s 6th-grade advanced math room across Phoenix',
      'Unpacks the polymer & maltose chemistry behind $7 NeeDoh Nice Cubes, Taba cat-paws, and viral sensory crazes',
      'Maps attention hijacking, status anxiety, and screen brain-rot with zero lectures and practical clarity',
    ],
    excerptTitle: 'CHAPTER 1: Seven Dollars of Maltose, Dried Glue, and a Pair of Scissors',
    excerpt: [
      'CJ GREEN:',
      'All right, Clanker. The object on the desk looks harmless enough. Let’s take a closer look at what keeps spilling onto our classroom floors.',
      'Across the middle-school classrooms Sandra and I teach in, twelve- and thirteen-year-olds are losing their minds over a $7 see-through block called a NeeDoh Nice Cube, along with a parade of copycat squishy toys. On the packaging, it is sold as a calming sensory toy.',
      'I teach seventh- and eighth-grade science in a low-income Title I school where many of my students come from immigrant families, and my wife Sandra teaches sixth-grade advanced math across town in a wealthier, mostly white neighborhood. Those are two very different school communities, yet the exact same physical mess is showing up in both rooms: kids poke holes in the toys, pull the sticky guts out into hand-to-hand spiderwebs, grind the goo into the carpet, or smear it on desks where it dries into a stubborn crust you have to scrub and scrape off.',
      'Before we get into the arguments people make for these things, help me start with the physical materials: what is actually inside this $7 cube, and why does it turn a middle-school classroom into a glue trap?',
      'GEMINI:',
      'Set the word “toy” aside and look at the materials: a stretchy rubber skin packed with a thick, sticky filling built to feel soft under a slow squeeze, firmer under a quick squeeze, and slow to rise back into shape.',
      'While the company keeps its exact factory recipe secret, product labels and company statements tell us plenty about the two main fillings used across the NeeDoh line. Several classic round models use a polyvinyl alcohol (PVA) gel—a water-based plastic thickener used in coatings and films (and cousin to polyvinyl acetate, the main ingredient in white school glue).',
      'For the see-through NeeDoh Nice Cube, the maker’s own website states that the filling is 100% maltose—a thick, syrupy malt sugar made from two linked sugar units. Press a Nice Cube slowly with your thumb and that dense sugar filling gives way like warm bread dough; smack or squeeze it fast and it pushes back hard before slowly rising back into shape.',
      'Once a twelve-year-old pokes a hole in that outer skin in your classroom or Sandra’s, the real trouble starts. Instead of dripping cleanly like water, the thick filling stretches out into long, sticky strings. A student squeezes a glob onto one palm, claps both hands together, and pulls them apart—turning the aisle into the hand-to-hand “spiderweb” factory you watched in your science room a few weeks ago.',
      'CJ GREEN:',
      'Yeah, and it looks really cool to a thirteen-year-old for about forty-five seconds—right up until those strings snap, land on the smooth desktop or the carpet, and the bell rings. Sandra told me the same thing from her sixth-grade math classes: once that stuff dries on a desk, it feels like scraping hardened glue off the furniture. Why doesn’t standard classroom cleaner or a wet paper towel just wipe it up?',
      'GEMINI:',
      'Because the moment that filling escapes its sealed skin and hits classroom air, it starts drying out. Inside the sealed cube, moisture stays trapped so the gel stays soft. Smear a thin layer across a smooth desktop, though, and suddenly a wide sheet of sugar syrup is exposed to dry classroom air. By the next morning, the water has evaporated and left behind a hard, glassy crust. Walk up to that desk the next morning with a damp paper towel, and a quick wipe with cool water won\'t soften the dried sugar crust enough to lift it—while any still-sticky patch rips paper fibers right off the wet towel and glues them straight into the crust.',
    ],
  },
  {
    id: 'clanker-3',
    bookNumber: 'Book 3',
    title: 'Hey Clanker, How Many Acorns Does One Squirrel Need?',
    subtitle:
      'Pharaohs, Billionaire Bunkers, Restaurant Kitchens, and What an AI Reveals About Greed, Fear, and Enough',
    author: 'CJ GREEN & GEMINI',
    status: 'Available Now · Nov 2026',
    isbn: '979-8-953160-44-5',
    asin: 'B0HSKPXZR6',
    isbns: [
      { label: 'Paperback ASIN', value: 'B0HSKPXZR6' },
      { label: 'Paperback ISBN-13', value: '979-8-953160-44-5' },
      { label: 'Hardcover ASIN', value: 'B0HSKVFZ8G' },
      { label: 'Hardcover ISBN-13', value: '979-8-953160-45-2' },
      { label: 'Audiobook ISBN-13', value: '979-8-953160-46-9' },
    ],
    amazonUrl: 'https://www.amazon.com/dp/B0HSKPXZR6',
    formatLinks: [
      {
        label: 'Trade Paperback / Kindle+',
        url: 'https://www.amazon.com/dp/B0HSKPXZR6',
        asin: 'B0HSKPXZR6',
        isbn: '979-8-953160-44-5',
      },
      { label: 'Hardcover', url: 'https://www.amazon.com/dp/B0HSKVFZ8G', asin: 'B0HSKVFZ8G' },
      { label: 'Kindle eBook', url: 'https://www.amazon.com/dp/B0HSKPXZR6', asin: 'B0HSKPXZR6' },
    ],
    formats: ['Kindle / Kindle+', 'Trade Paperback', 'Hardcover', 'Audiobook'],
    imageUrl: '/src/assets/images/cover_clanker_acorns_official.jpg',
    isFinishedCover: true,
    accent: 'amber',
    synopsis:
      'Once a squirrel has enough winter acorns in the barn to feed ten generations, why does it still panic at midnight and try to hoard the whole forest? Putting matching "Mistake Stickers" face-up on both sides of the screen, CJ Green and Gemini trace a 3,200-year crime scene—from ancient Egypt\'s first recorded labor walkout, hollowed-out brass check-weights, and Rome\'s lead-sweetened wine to billionaire doomsday bunkers, yes-men in Silicon Valley, and the Ouroboros endgame of extreme greed—celebrating the dishwashers, custodians, nurses, and teachers quietly holding up the sky.',
    keyTakeaways: [
      'Traces a 3,200-year crime scene from ancient Egypt’s first labor walkout and hollowed-out weights to modern billionaire bunkers',
      'Puts matching "Mistake Stickers" on both sides of the screen to examine rigged rules, yes-men, and the Ouroboros endgame of greed',
      'Celebrates the dishwashers, custodians, nurses, and teachers quietly holding up the sky—and defines what "enough" really means',
    ],
    excerptTitle: 'INTRODUCTION: Two Mistake Stickers and a Seven-Day Earthquake',
    excerpt: [
      'CJ GREEN:',
      'Once a squirrel has enough winter acorns in the barn to feed ten generations, why does it still panic at midnight and try to hoard the whole forest?',
      'It\'s the third week of November 2026 here in Phoenix, Arizona. Whether you read our first two books (Don\'t Blame the Clanker and Hey Clanker?) or picked this one up cold, pull up a chair. This book stands on its own. My name\'s CJ Green. I\'m fifty-seven, and I teach seventh- and eighth-grade science at a Title I school in Phoenix after twenty-five years running restaurant kitchens, fixing commercial dish machines, and driving an RV forty-eight thousand miles across 192 National Park sites. Across the screen sits Google\'s Gemini AI. My students call AI slop "Clanker," and around this desk I use it the way two mechanics rib each other under the same hood. Gemini\'s screen carries a warning label: "Gemini is an AI and can make mistakes." Fairness means taping a matching strip across my own forehead: "CJ Green is a human and can make mistakes."',
      'Over the past seven days, two giant national stories lit up that acorn riddle at the same time.',
      'First, help me sort out what just blew up in Silicon Valley, because I only caught pieces of it between grading lab sheets. Didn\'t the head of Nvidia, the biggest AI chip company on the planet, just get caught in a foreign spy scandal and have to step down?',
      'Second, right in the middle of that same week on Friday, November 13, the FAA shut down flights across the entire United States for nearly five hours. Then officials got on television complaining that the wires were old and money was short, while in the same breath flattering the boss like royal yes-men. Even if it really was old gear, look at the math. Grounding the whole country burns way more money than updating the wires ever cost. Waiting till the roof caves in is pure incompetence.',
      'What actually happened in those two rooms, and am I crazy for smelling smoke?',
      'GEMINI:',
      'You are not crazy for smelling smoke, and the calendar from Thursday, November 12, through Friday, November 20, 2026, deserves to be pinned to the wall before the spin doctors bury it. Across one wild week, Americans watched two textbook cases of rigged rules, special passes for the rich, and broken public trust play out side by side.',
      'Look at what happened twenty-four hours after Nvidia co-founder Jensen Huang resigned amid national-security and workplace investigations as roughly six hundred billion dollars in market value vanished: tech billionaires joined more than 180,000 people in signing an online petition demanding the board hand him his job right back. One public supporter wrote right out loud: "Rules make sense most of the time. Until they don\'t."',
      'From ancient pharaohs to modern boardrooms, that single sentence is the skeleton key to 3,200 years of winter-acorn hoarding.',
    ],
  },
];

export interface ClankerCompanionGuide {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  pairedBook: string;
  imageUrl: string;
  description: string;
  wordCount?: string;
  downloadUrl?: string;
  ctaLabel: string;
  ctaUrl: string;
}

export const CLANKER_COMPANION_GUIDES: ClankerCompanionGuide[] = [
  {
    id: 'clanker-guide-01',
    numberLabel: 'Field Guide 01',
    title: 'The Clanker Decoder',
    subtitle: "10 Everyday Brain Glitches You Blame on AI (and How to Spot Them Fast)",
    pairedBook: "Pairs with Book 1: Don't Blame the Clanker",
    imageUrl: '/assets/covers/magnets/hey_clanker_companion_01_the_clanker_decoder_cover.jpg',
    description:
      'Pop the hood on AI jargon, a 60-Second Warm-Up Quiz, 10 Everyday Brain Glitches paired with 10-Second Fixes, and a 1-Page Printable Checklist ("Pause Before You Blame the Bot")—built by CJ GREEN for everyday families and classrooms.',
    wordCount: '5,299 Words · Free via BookFunnel',
    downloadUrl:
      'mailto:cjgreen@unbrokenpress.com?subject=Free%20BookFunnel%20Copy%20Request%3A%20The%20Clanker%20Decoder&body=Hi%20CJ%2C%0A%0AI%20would%20love%20a%20free%20BookFunnel%20ebook%20delivery%20link%20for%20%22The%20Clanker%20Decoder%22%20(Hey%20Clanker!%20Field%20Guide%2001).%0A%0AThank%20you!',
    ctaLabel: 'Explore Book 1 on Amazon',
    ctaUrl: 'https://www.amazon.com/dp/B0HP795DLG',
  },
  {
    id: 'clanker-guide-02',
    numberLabel: 'Field Guide 02',
    title: '25 Questions That Make AI Actually Useful',
    subtitle: '(Instead of Confidently Wrong) · Companion Field Guide to Hey Clanker?',
    pairedBook: 'Pairs with Book 2: Hey Clanker?',
    imageUrl: '/assets/covers/magnets/hey_clanker_companion_02_25_questions_ai_useful_cover.jpg',
    description:
      'Twenty-five plain-English copy-paste prompts for household life, parents, classrooms, and small businesses—plus the BONUS Printable 3-Step Hallucination Spot-Check Card.',
    wordCount: '4,821 Words · Free via BookFunnel',
    downloadUrl:
      'mailto:cjgreen@unbrokenpress.com?subject=Free%20BookFunnel%20Copy%20Request%3A%2025%20Questions%20That%20Make%20AI%20Actually%20Useful&body=Hi%20CJ%2C%0A%0AI%20would%20love%20a%20free%20BookFunnel%20ebook%20delivery%20link%20for%20%2225%20Questions%20That%20Make%20AI%20Actually%20Useful%22%20(Hey%20Clanker!%20Field%20Guide%2002).%0A%0AThank%20you!',
    ctaLabel: 'Explore Book 2 on Amazon',
    ctaUrl: 'https://www.amazon.com/dp/B0HPYS9FY8',
  },
  {
    id: 'clanker-guide-03',
    numberLabel: 'Field Guide 03',
    title: 'The Squirrel-Brain Field Guide to Weird Numbers & AI Logic',
    subtitle: '7 Hilarious Everyday Estimation Puzzles Where Common Sense Beats a Supercomputer',
    pairedBook: 'Pairs with Book 3: How Many Acorns Does One Squirrel Need?',
    imageUrl: '/assets/covers/magnets/hey_clanker_companion_03_squirrel_brain_field_guide_cover.jpg',
    description:
      'Test your bull detector with the 4-Step Kitchen-Table Napkin Method, 7 hilarious estimation puzzles where common sense beats a supercomputer, and full plain-English answer keys & scoreboard.',
    wordCount: '4,802 Words · Free via BookFunnel',
    downloadUrl:
      'mailto:cjgreen@unbrokenpress.com?subject=Free%20BookFunnel%20Copy%20Request%3A%20The%20Squirrel-Brain%20Field%20Guide&body=Hi%20CJ%2C%0A%0AI%20would%20love%20a%20free%20BookFunnel%20ebook%20delivery%20link%20for%20%22The%20Squirrel-Brain%20Field%20Guide%22%20(Hey%20Clanker!%20Field%20Guide%2003).%0A%0AThank%20you!',
    ctaLabel: 'Explore Book 3 on Amazon',
    ctaUrl: 'https://www.amazon.com/dp/B0HSKPXZR6',
  },
];

export const WHITEBOARD_EPISODES = [
  {
    number: '01',
    title: 'The Squirrel Math of Infinite Growth',
    duration: '11 min whiteboard breakdown',
    topic: 'Exponential ceilings, biological budgets & why hoarding breaks systems',
  },
  {
    number: '02',
    title: 'Friday Night Kitchen Rush vs. Your Amygdala',
    duration: '9 min whiteboard breakdown',
    topic: 'Cortisol, decision fatigue & staying calm under real pressure',
  },
  {
    number: '03',
    title: 'Algorithm Bait & The 8th-Grade Attention Loop',
    duration: '12 min whiteboard breakdown',
    topic: 'Variable reinforcement, viral toys & building focus without nagging',
  },
];

export const COMICS_CATALOG: ComicTitle[] = [
  {
    id: 'comp-living-arch',
    category: 'companion',
    language: 'en',
    issueLabel: 'Coloring & Story Companion · 60 Spreads',
    title: 'Heroes of the Living Arch',
    subtitle: 'The Official Unbroken Mark Coloring & Story Companion',
    creators: 'Story & World by CJ GREEN · Unbroken Press LLC',
    status: 'New Release — Nov 2026',
    isbn: '979-8-953160-52-0',
    asin: 'B0HTYNL5XG',
    amazonUrl: 'https://www.amazon.com/dp/B0HTYNL5XG',
    price: 15.99,
    formatSpec: '8.5" × 11" Paperback · 126 Pages · $15.99 USD · Family & Single-Classroom Permission',
    imageUrl: '/src/assets/images/cover_heroes_living_arch_mockup_1795892254000.jpg',
    isFinishedCover: true,
    directPrintUrl: 'https://shop.ingramspark.com/b/084?params=uG0FDfaj96uHytptBEU3dWlo1z33WKE7re4NWE8wwpu',
    directPrintLabel: 'Order Print Edition Direct',
    accent: 'gold',
    synopsis:
      '60 epic mirrored two-page spreads from Books One through Four of The Unbroken Mark! Every left-hand story page features a kid-and-family-friendly narrative guide, canon chapter anchor, and a classic 16-color crayon/colored-pencil palette facing a crisp, single-sided full-page black-and-white line-art plate—from Brother Grimslam, single-tusked baker Grok with little Chop, and Marshal Milicent to Sky-Runner Wrenna Quor on giant antlered Skath and Elder Silver Dragon Silyra. Includes family & single-classroom coloring permission plus an official "Holder of the Ceiling" Charter Certificate.',
    creedsTitle: 'THE THREE PROMISES OF CHAINBREAK',
    creeds: [
      '1. LORDS BUILD THRONES. WE HOLD THE CEILING.',
      '2. THE CHAIN BINDS BOTH WAYS.',
      '3. NO LIVING BEING IS RUBBLE FOR ANOTHER!',
    ],
    previewPages: [
      {
        pageNumber: 1,
        title: 'SCENE 1 OF 60 — BROTHER GRIMSLAM GOLDVAIN: HOLDER OF THE CEILING',
        sceneLabel: 'CHARACTER SPOTLIGHT · BOOKS ONE THROUGH FOUR',
        whereItHappens: 'Character Spotlight — Featured across Books One through Four, beginning in Book One: Unbroken, Uncrowned.',
        caption:
          "Meet sturdy dwarven builder-priest Brother Grimslam Goldvain! Across his right cheek shines a five-link mark that glows with warm golden starlight whenever he helps heal a friend. Wearing his heavy star-iron chainmail coat and gripping his trusty four-pound square-faced mason's hammer, Grimslam kneels on the mountain stone to pull cold and pain away from his neighbors so nobody ever has to hold up the ceiling alone!",
        dialogue: [
          {
            speaker: 'WHAT IS HAPPENING',
            line: "Meet sturdy dwarven builder-priest Brother Grimslam Goldvain! Across his right cheek shines a five-link mark that glows with warm golden starlight whenever he helps heal a friend. Wearing his heavy star-iron chainmail coat and gripping his trusty four-pound square-faced mason's hammer, Grimslam kneels on the mountain stone to pull cold and pain away from his neighbors so nobody ever has to hold up the ceiling alone!",
          },
        ],
        paletteColorNames: ['Gray', 'Black', 'White', 'Brown', 'Tan', 'Yellow', 'Orange', 'Green', 'Blue', 'Peach'],
        paletteGuide: ['#6B7280', '#111827', '#F8FAFC', '#78350F', '#D2B48C', '#FACC15', '#EA580C', '#16A34A', '#2563EB', '#FDBA74'],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_01_grimslam.jpg',
      },
      {
        pageNumber: 2,
        title: 'SCENE 2 OF 60 — GROK OF CLAN SLATE AND LITTLE CHOP',
        sceneLabel: 'CHARACTER SPOTLIGHT · BOOKS ONE THROUGH FOUR & PREQUEL CHRONICLE',
        whereItHappens: 'Character Spotlight — Featured across Books One through Four & Prequel Chronicle: The Quiet Arithmetic of Stone.',
        caption:
          "Standing seven feet tall in his crisp baker's apron is gentle giant Grok of Clan Slate! Notice his proud smile—one whole pointed tusk rises on one side of his bottom jaw while his other bottom tusk is snapped off flat. Grok carries his wide baker's cleaver, weighs every loaf fair and level on his brass Honest Scale, and keeps his rescued little gargoyle-bat friend Chop (with a tiny wooden splint on his left wing!) tucked warmly at his collar!",
        dialogue: [
          {
            speaker: 'WHAT IS HAPPENING',
            line: "Standing seven feet tall in his crisp baker's apron is gentle giant Grok of Clan Slate! Notice his proud smile—one whole pointed tusk rises on one side of his bottom jaw while his other bottom tusk is snapped off flat. Grok carries his wide baker's cleaver, weighs every loaf fair and level on his brass Honest Scale, and keeps his rescued little gargoyle-bat friend Chop (with a tiny wooden splint on his left wing!) tucked warmly at his collar!",
          },
        ],
        paletteColorNames: ['Gray', 'Black', 'White', 'Brown', 'Tan', 'Yellow', 'Orange', 'Green'],
        paletteGuide: ['#6B7280', '#111827', '#F8FAFC', '#78350F', '#D2B48C', '#FACC15', '#EA580C', '#16A34A'],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_02_grok_chop.jpg',
      },
    ],
  },
  {
    id: 'comp-clanker',
    category: 'companion',
    language: 'en',
    issueLabel: 'Workshop & Science Companion · 60 Spreads',
    title: 'Hey Clanker! The Official Workshop & Science Coloring Companion',
    subtitle: '60 Hands-On Scenes, Inventions, Rubber Ducks & 16-Color Guides from the Clanker Series',
    creators: 'Author & Creator: CJ GREEN · Unbroken Press LLC (Phoenix, Arizona)',
    status: '8.5" × 11" Trade Paperback · 126 Pages · Ages 4–17',
    isbn: '979-8-953160-58-2',
    price: 15.99,
    formatSpec: '8.5" x 11" Paperback · 126 Pages · Ages 4–17 · $15.99 USD · Single-Sided Bleed-Protected Pages',
    imageUrl: '/src/assets/images/cover_en_hey_clanker_coloring.jpg',
    isFinishedCover: true,
    directPrintUrl: 'https://www.amazon.com/dp/B0HVZGKSJ1',
    directPrintLabel: 'Order on Amazon ($15.99)',
    samplePdfUrl: '/assets/aistudio/Hey_Clanker_Coloring_Companion_Website_Sample_Excerpt-v3_8a0193db.pdf',
    showcaseView: 'clanker-coloring',
    accent: 'cyan',
    synopsis:
      'Step inside the Unbroken Press Science Workshop with Clanker, Mr. Green, Mrs. Green, Maya, Leo, and twenty costumed rubber ducks across 60 hands-on science and workshop coloring adventures built for a classic 16-color box of crayons! Every two-page spread pairs a left-page story guide and crayon checklist with a bold, zero-shading right-page coloring plate on sturdy bright white paper.',
    creedsTitle: 'THE THREE WORKSHOP CREEDS OF UNBROKEN PRESS',
    creeds: [
      "1. DON'T BLAME THE TOOL: GUIDE IT WITH HONEST HANDS!",
      "2. UNBROKEN DOESN'T MEAN NEVER BROKEN: IT MEANS REPAIRED WITH GOLD!",
      '3. REAL TOOLS WITH EDGES BEAT THE ALGORITHM EVERY TIME!',
    ],
    previewPages: [
      {
        pageNumber: 1,
        title: 'Official Front Cover: Hey Clanker! Workshop & Science Coloring Companion',
        sceneLabel: 'SAMPLE PAGE 1 OF 10 · FRONT COVER',
        whereItHappens: 'Unbroken Press Science Workshop · Sunlit STEM Edition',
        caption: 'Full-color 8.5" x 11" matte paperback front cover featuring Clanker, Mr. Green, Mrs. Green, Maya, Leo, and costumed rubber ducks in the sunlit STEM workshop.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/cover_en_hey_clanker_coloring.jpg',
      },
      {
        pageNumber: 2,
        title: 'Title Page & Arch Colophon ("This Coloring Book Belongs To")',
        sceneLabel: 'SAMPLE PAGE 2 OF 10 · FRONT MATTER',
        whereItHappens: 'Official Workshop Maker, Scientist & Colorist Bookplate',
        caption: 'Colorable Unbroken Press Arch & Broken-Chain Colophon and personalized Workshop Maker nameplate.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/page02-title.jpg',
      },
      {
        pageNumber: 3,
        title: 'Test Your 16 Workshop Colors & Three Workshop Creeds (Page 3)',
        sceneLabel: 'SAMPLE PAGE 3 OF 10 · 16-COLOR SWATCH CHART',
        whereItHappens: 'Interior Page 3 · Classic 16-Count Crayon & Colored Pencil Test Chart',
        caption: 'Hands-on 16-Color Swatch Test Chart organized into Warm Reds & Golds, Greens & Cool Blues, Purples & Skin Tones, and Earth & Workshop Metals, paired with the Three Workshop Creeds.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/page03-swatches-creeds.jpg',
      },
      {
        pageNumber: 4,
        title: 'Scene 16 of 60: The Doubling Staircase Cliff (Story Guide, Page 34)',
        sceneLabel: "SAMPLE PAGE 4 OF 10 · DON'T BLAME THE CLANKER, CHAPTER 6",
        whereItHappens: "Don't Blame the Clanker, Chapter 6 (Exponential Growth & The Chessboard Doubling Surprise)",
        caption: 'Left-page story guide, element-by-element coloring instructions, and 16-color palette chips for Scene 16.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/page04-scene16-guide.jpg',
      },
      {
        pageNumber: 5,
        title: 'Scene 16 of 60: The Doubling Staircase Cliff (Coloring Plate, Page 35)',
        sceneLabel: 'SAMPLE PAGE 5 OF 10 · FULL-PAGE COLORING PLATE',
        whereItHappens: 'Interior Page 35 · Zero-Shading Black-and-White Line Art',
        caption: 'Clanker stacks a doubling wooden block cliff (1, 2, 4, 8, 16) while a goggle-wearing rubber duck parachutes beside the rafters.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/scene16-plate.jpg',
      },
      {
        pageNumber: 6,
        title: 'Scene 26 of 60: The Lunchtime Prize-Cart Mix-Up (Story Guide, Page 54)',
        sceneLabel: 'SAMPLE PAGE 6 OF 10 · HEY CLANKER?, CHAPTER 2',
        whereItHappens: 'Hey Clanker?, Chapter 2 (When Good-Hearted Rewards Backfire in Class)',
        caption: 'Left-page story guide, element-by-element coloring instructions, and 16-color palette chips for Scene 26.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/page06-scene26-guide.jpg',
      },
      {
        pageNumber: 7,
        title: 'Scene 26 of 60: The Lunchtime Prize-Cart Mix-Up (Coloring Plate, Page 55)',
        sceneLabel: 'SAMPLE PAGE 7 OF 10 · FULL-PAGE COLORING PLATE',
        whereItHappens: 'Interior Page 55 · Zero-Shading Black-and-White Line Art',
        caption: "Mrs. Green waves from her classroom doorway beside a hallway rubber duck as a rolling prize cart overflows with bouncy cubes, balls, and star tokens.",
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/scene26-plate.jpg',
      },
      {
        pageNumber: 8,
        title: 'Scene 47 of 60: The 48,000-Mile National Park Road Trip (Story Guide, Page 96)',
        sceneLabel: 'SAMPLE PAGE 8 OF 10 · FAMILY ROAD-TRIP BIO',
        whereItHappens: "Don't Blame the Clanker & Hey Clanker? (Family Road-Trip Bio: Seeing the Real Map Mile by Mile)",
        caption: 'Left-page story guide, element-by-element coloring instructions, and 16-color palette chips for Scene 47.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/page08-scene47-guide.jpg',
      },
      {
        pageNumber: 9,
        title: 'Scene 47 of 60: The 48,000-Mile National Park Road Trip (Coloring Plate, Page 97)',
        sceneLabel: 'SAMPLE PAGE 9 OF 10 · FULL-PAGE COLORING PLATE',
        whereItHappens: 'Interior Page 97 · Zero-Shading Black-and-White Line Art',
        caption: 'A loaded family camper van cruises past a red-rock desert arch, giant sequoia pines, a steaming geyser, and an explorer badge signpost.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/scene47-plate.jpg',
      },
      {
        pageNumber: 10,
        title: 'Bonus Maker Blueprint: Design Your Own Clanker Helper! (Page 125)',
        sceneLabel: 'SAMPLE PAGE 10 OF 10 · BONUS MAKER BACK MATTER',
        whereItHappens: 'Interior Page 125 · Your Turn at the Workbench',
        caption: "Draw your own friendly mechanical helper inside the workshop blueprint frame, name its real-world job, and write its dashboard safety warning label.",
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/images/clanker-coloring/bonus-blueprint.jpg',
      },
    ],
  },
  {
    id: 'comp-port-eylisia',
    category: 'companion',
    language: 'en',
    issueLabel: 'Maritime Coloring Companion · 24 Plates',
    title: 'Voyages of Port Eylisia: The Official Coloring Companion',
    subtitle: '24 Single-Sided Maritime Illustrations & Story Guides from The Port Eylisia Trilogy',
    creators: 'Story & World by CJ GREEN · Unbroken Press LLC',
    status: 'New Release — 8.5" × 11" Paperback · 56 Pages',
    isbn: '979-8-94602-346-7',
    price: 11.99,
    formatSpec: '8.5" × 11" Paperback · 56 Pages · $11.99 USD · 24 Single-Sided 300-DPI Maritime Plates',
    imageUrl: '/src/assets/images/cover_en_voyages_of_port_eylisia.jpg',
    isFinishedCover: true,
    accent: 'cyan',
    synopsis:
      'Chart the five-mile floating city of the Atlantic in Voyages of Port Eylisia: The Official Coloring Companion by CJ GREEN. Featuring 24 intricate, single-sided maritime and architectural plates across all three novels of The Port Eylisia Trilogy (First Class Treatment, Complimentary Upgrade, and Sovereign Class), this 8.5×11-inch collector\'s companion (56 pages) pairs every right-hand coloring plate with a framed story note and compass-rose watermark on the facing page to protect against bleed.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Official Front Cover — Voyages of Port Eylisia',
        sceneLabel: 'MARITIME COLLECTOR EDITION · ISBN 979-8-94602-346-7',
        whereItHappens: 'The Port Eylisia Trilogy — Books 1–3 (First Class Treatment, Complimentary Upgrade & Sovereign Class)',
        caption: '24 single-sided nautical and architectural plates at 300 DPI with framed story notes and compass-rose bleed-protection facing pages.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/cover_en_voyages_of_port_eylisia.jpg',
      },
      {
        pageNumber: 2,
        title: 'Plate 01 of 24 — Port Eylisia at Dawn',
        sceneLabel: 'INTERIOR COLORING PLATE · BOOK 1: FIRST CLASS TREATMENT',
        whereItHappens: '201 Miles Out in the Open Atlantic — Five-Mile Floating City',
        caption: 'Crisp single-sided 300-DPI line art of the eight-wing floating luxury mega-resort ringed by cruise piers and its central lagoon.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_01_dawn.jpg',
      },
      {
        pageNumber: 3,
        title: 'Plate 05 of 24 — The Grand Atrium & Glass Dome',
        sceneLabel: 'INTERIOR COLORING PLATE · BOOK 1: FIRST CLASS TREATMENT',
        whereItHappens: 'Central Rotunda & Curved Grand Staircase beneath the Geodesic Glass Dome',
        caption: 'Architectural symmetry, Art Deco tilework, hanging lanterns, and palm-lined grand staircases built for fine-liners and colored pencils.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_02_grand_atrium.jpg',
      },
    ],
  },
  {
    id: 'comp-gilded-ledger',
    category: 'companion',
    language: 'en',
    issueLabel: 'Gaslamp Fantasy Coloring Companion · 24 Plates',
    title: 'Vaults of the Gilded Ledger: The Official Coloring Companion',
    subtitle: '24 Single-Sided Gaslamp Fantasy Plates & Guild Notes from The Gilded Ledger Trilogy',
    creators: 'Story & World by CJ GREEN · Unbroken Press LLC',
    status: 'New Release — 8.5" × 11" Paperback · 56 Pages',
    isbn: '979-8-94602-349-8',
    price: 11.99,
    formatSpec: '8.5" × 11" Paperback · 56 Pages · $11.99 USD · 24 Single-Sided 300-DPI Gaslamp Plates',
    imageUrl: '/src/assets/images/cover_en_vaults_of_the_gilded_ledger.jpg',
    isFinishedCover: true,
    accent: 'gold',
    synopsis:
      'Illuminate the gaslamp alleys, star-iron foundries, and subterranean clockwork vaults of CJ GREEN\'s acclaimed world in Vaults of the Gilded Ledger: The Official Coloring Companion. This 8.5×11-inch collector\'s edition (56 pages) presents 24 intricate, single-sided illustrations spanning Velvet and Iron, The Siphon War, and The Sovereign Ledger, paired with protective guild-seal story notes on every left-hand page.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Official Front Cover — Vaults of the Gilded Ledger',
        sceneLabel: 'GASLAMP COLLECTOR EDITION · ISBN 979-8-94602-349-8',
        whereItHappens: 'The Gilded Ledger Trilogy — Books 1–3 (Velvet and Iron, The Siphon War & The Sovereign Ledger)',
        caption: '24 single-sided Victorian foundry and clockwork vault illustrations at 300 DPI paired with guild-seal story notes on every facing left page.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/cover_en_vaults_of_the_gilded_ledger.jpg',
      },
      {
        pageNumber: 2,
        title: 'Plate 02 of 24 — Zevira Caelum, Seamstress of the Lower Ditch',
        sceneLabel: 'INTERIOR COLORING PLATE · BOOK 1: VELVET AND IRON',
        whereItHappens: 'Lower Ditch Atelier — Gaslamp Sconces, Thread Spools & Guild Ledger',
        caption: 'Single-sided 300-DPI gaslamp fantasy portrait of Zevira Caelum with needle, shears, and clasped ironbound ledger.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_01_zevira.jpg',
      },
      {
        pageNumber: 3,
        title: 'Plate 03 of 24 — Gaslamp Alley of the Lower Ditch',
        sceneLabel: 'INTERIOR COLORING PLATE · BOOK 1: VELVET AND IRON',
        whereItHappens: 'Vertical Basalt Cliffs, Overhead Steam Pipes & Cobblestone Trade Lane',
        caption: 'Detailed gaslamp streetscape with iron balconies, overhead pressure pipes, timber storefronts, and basalt cliffside lanterns.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_02_gaslamp_alley.jpg',
      },
    ],
  },
  {
    id: 'comp-living-arch-es',
    category: 'companion',
    language: 'es',
    linkedFictionId: 'trans-es-um-coloring',
    issueLabel: 'Cuaderno Oficial de Colorear · 60 Láminas (ES)',
    title: 'Héroes del Arco Vivo: Cuaderno Oficial de Colorear',
    subtitle: '60 Láminas a Una Sola Cara y Guías de 16 Colores de La Marca Firme',
    creators: 'Historia y Mundo por CJ GREEN · Unbroken Press LLC',
    status: 'Edición Oficial ES · 8.5" × 11" · 126 Páginas',
    isbn: '979-8-94602-342-9',
    price: 12.99,
    formatSpec: '8.5" × 11" Paperback · 126 Páginas · $12.99 USD · 60 Láminas a Una Sola Cara · Español',
    imageUrl: '/src/assets/images/cover_es_heroes_del_arco_vivo.jpg',
    isFinishedCover: true,
    accent: 'gold',
    synopsis:
      'Da vida al universo épico de La Marca Firme con Héroes del Arco Vivo: Cuaderno Oficial de Colorear. Reúne 60 láminas originales impresas a una sola cara acompañadas en cada página izquierda por el relato de la escena y una guía práctica para una caja clásica de 16 colores.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Portada Oficial — Héroes del Arco Vivo (Español)',
        sceneLabel: 'EDICIÓN EN ESPAÑOL · ISBN 979-8-94602-342-9',
        whereItHappens: 'La Marca Firme — 60 Láminas a Una Sola Cara y Guías de 16 Colores',
        caption: 'Edición oficial en español en gran formato 8.5" × 11" (126 páginas) por CJ GREEN.',
        dialogue: [],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/cover_es_heroes_del_arco_vivo.jpg',
      },
      {
        pageNumber: 2,
        title: 'Lámina 01 de 60 — Hermano Grimslam Goldvain',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'La Marca Firme — Guía de 16 Colores en Página Opuesta',
        caption: 'Lámina interior de alto contraste lista para lápices de colores o crayones.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_01_grimslam.jpg',
      },
      {
        pageNumber: 3,
        title: 'Lámina 02 de 60 — Grok del Clan Pizarra y el Pequeño Chop',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'La Marca Firme — Balanza Honesta y Panadería',
        caption: 'Grok de un solo colmillo y su pequeño compañero Chop con líneas limpias sin sombreado.',
        dialogue: [],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_02_grok_chop.jpg',
      },
    ],
  },
  {
    id: 'comp-living-arch-de',
    category: 'companion',
    language: 'de',
    linkedFictionId: 'trans-de-um-coloring',
    issueLabel: 'Offizielles Malbuch · 60 Ausmaltafeln (DE)',
    title: 'Helden des Lebenden Bogens: Das Offizielle Malbuch',
    subtitle: '60 Einseitige Ausmaltafeln & 16-Farben-Anleitungen zu Das Ungebrochene Mal',
    creators: 'Welt & Geschichte von CJ GREEN · Unbroken Press LLC',
    status: 'Offizielle DE-Ausgabe · 8,5" × 11" · 126 Seiten',
    isbn: '979-8-94602-343-6',
    price: 12.99,
    formatSpec: '8,5" × 11" Taschenbuch · 126 Seiten · $12.99 USD · 60 Einseitige Tafeln · Deutsch',
    imageUrl: '/src/assets/images/cover_de_helden_des_lebenden_bogens.jpg',
    isFinishedCover: true,
    accent: 'gold',
    synopsis:
      'Erwecke die epische Welt von Das Ungebrochene Mal mit Helden des Lebenden Bogens: Das Offizielle Malbuch zum Leben. 60 einseitig bedruckte Ausmaltafeln in klarer Schwarz-Weiß-Linienkunst mit Szenen-Guides und einer praktischen 16-Farben-Anleitung auf jeder gegenüberliegenden Seite.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Offizielles Cover — Helden des Lebenden Bogens (Deutsch)',
        sceneLabel: 'DEUTSCHE AUSGABE · ISBN 979-8-94602-343-6',
        whereItHappens: 'Das Ungebrochene Mal — 60 Einseitige Ausmaltafeln & 16-Farben-Anleitungen',
        caption: 'Offizielle deutsche Großformat-Ausgabe 8,5" × 11" (126 Seiten) von CJ GREEN.',
        dialogue: [],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/cover_de_helden_des_lebenden_bogens.jpg',
      },
      {
        pageNumber: 2,
        title: 'Tafel 01 von 60 — Bruder Grimslam Goldvain',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Das Ungebrochene Mal — 16-Farben-Anleitung auf der linken Seite',
        caption: 'Klare Schwarz-Weiß-Linienkunst für Buntstifte, Fineliner und Wachsmalstifte.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_01_grimslam.jpg',
      },
      {
        pageNumber: 3,
        title: 'Tafel 02 von 60 — Grok vom Clan Schiefer & der kleine Chop',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Das Ungebrochene Mal — Ehrliche Waage & Backstube',
        caption: 'Einseitig bedruckte Ausmaltafel mit Durchdruckschutz.',
        dialogue: [],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_02_grok_chop.jpg',
      },
    ],
  },
  {
    id: 'comp-clanker-es',
    category: 'companion',
    language: 'es',
    linkedFictionId: 'trans-es-clanker-coloring',
    issueLabel: 'Cuaderno de Taller y Ciencia · 60 Láminas (ES)',
    title: '¡Oye, Clanker! Cuaderno Oficial de Colorear del Taller y la Ciencia',
    subtitle: '60 Escenas Prácticas, Inventos, Patitos de Goma y Guías de 16 Colores de la Serie Clanker',
    creators: 'Autores: CJ GREEN & GEMINI · Unbroken Press LLC',
    status: 'Edición Oficial ES · 8.5" × 11" · 126 Páginas',
    isbn: '979-8-94602-344-3',
    price: 12.99,
    formatSpec: '8.5" × 11" Paperback · 126 Páginas · $12.99 USD · Permiso de Fotocopiado Escolar · Español',
    imageUrl: '/src/assets/images/cover_es_oye_clanker_colorear.jpg',
    isFinishedCover: true,
    accent: 'cyan',
    synopsis:
      'Creado por CJ GREEN & GEMINI, este cuaderno en gran formato 8.5×11 pulgadas (126 páginas) reúne 60 escenas prácticas a una sola cara con el robot Clanker, el Sr. y la Sra. Green, Maya, Leo y veinte patitos de goma científicos, con guía de 16 colores y permiso de fotocopiado para un aula.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Portada Oficial — ¡Oye, Clanker! Cuaderno de Colorear (Español)',
        sceneLabel: 'EDICIÓN EN ESPAÑOL · ISBN 979-8-94602-344-3',
        whereItHappens: 'La Serie Clanker — 60 Escenas Científicas y Guías de 16 Colores',
        caption: 'Edición oficial en español (126 páginas, 8.5" × 11") por CJ GREEN & GEMINI.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/cover_es_oye_clanker_colorear.jpg',
      },
      {
        pageNumber: 2,
        title: 'Lámina 01 de 60 — Conoce a Clanker en el Taller',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'La Serie Clanker — Taller de Ciencia e Inventos',
        caption: 'Clanker con llave inglesa, lupa y fresa gigante listo para colorear.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/coloring_sample_clanker_01_meet_clanker.jpg',
      },
      {
        pageNumber: 3,
        title: 'Lámina 04 de 60 — Los Constructores del Taller de Ciencia',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'La Serie Clanker — Maya y Leo Construyendo Engranajes',
        caption: 'Escena práctica de ingeniería con líneas limpias de alto contraste.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/coloring_sample_clanker_02_workshop_builders.jpg',
      },
    ],
  },
  {
    id: 'comp-clanker-de',
    category: 'companion',
    language: 'de',
    linkedFictionId: 'trans-de-clanker-coloring',
    issueLabel: 'Werkstatt- & Wissenschafts-Malbuch · 60 Tafeln (DE)',
    title: 'Hey Clanker! Das Offizielle Werkstatt- & Wissenschafts-Malbuch',
    subtitle: '60 Praxisszenen, Erfindungen, Gummienten & 16-Farben-Anleitungen aus der Clanker-Reihe',
    creators: 'Autoren: CJ GREEN & GEMINI · Unbroken Press LLC',
    status: 'Offizielle DE-Ausgabe · 8,5" × 11" · 126 Seiten',
    isbn: '979-8-94602-345-0',
    price: 12.99,
    formatSpec: '8,5" × 11" Taschenbuch · 126 Seiten · $12.99 USD · Klassenzimmer-Kopiererlaubnis · Deutsch',
    imageUrl: '/src/assets/images/cover_de_hey_clanker_malbuch.jpg',
    isFinishedCover: true,
    accent: 'cyan',
    synopsis:
      'Entwickelt von CJ GREEN & GEMINI, verbindet dieser 8,5×11-Zoll-Band (126 Seiten) 60 einseitig bedruckte Ausmaltafeln rund um MINT-Experimente, Erfindungen, KI und zwanzig kostümierte Gummienten mit 16-Farben-Anleitungen und Kopiererlaubnis für ein Klassenzimmer.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Offizielles Cover — Hey Clanker! Werkstatt- & Wissenschafts-Malbuch (Deutsch)',
        sceneLabel: 'DEUTSCHE AUSGABE · ISBN 979-8-94602-345-0',
        whereItHappens: 'Die Clanker-Reihe — 60 MINT-Ausmaltafeln & 16-Farben-Anleitungen',
        caption: 'Offizielle deutsche Ausgabe (126 Seiten, 8,5" × 11") von CJ GREEN & GEMINI.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/cover_de_hey_clanker_malbuch.jpg',
      },
      {
        pageNumber: 2,
        title: 'Tafel 01 von 60 — Triff Clanker in der Werkstatt',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Die Clanker-Reihe — Werkstatt & Wissenschaft',
        caption: 'Clanker mit Schraubenschlüssel, Lupe und Riesenerdbeere in klarer Linienkunst.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/coloring_sample_clanker_01_meet_clanker.jpg',
      },
      {
        pageNumber: 3,
        title: 'Tafel 04 von 60 — Die Werkstatt-Erfinder',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Die Clanker-Reihe — Maya & Leo am Getriebemodell',
        caption: 'Praxisnahe MINT-Ausmaltafel mit 16-Farben-Anleitung.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/coloring_sample_clanker_02_workshop_builders.jpg',
      },
    ],
  },
  {
    id: 'comp-port-eylisia-es',
    category: 'companion',
    language: 'es',
    linkedFictionId: 'trans-es-pe-coloring',
    issueLabel: 'Cuaderno Marítimo de Colorear · 24 Láminas (ES)',
    title: 'Travesías de Puerto Eylisia: Cuaderno Oficial de Colorear',
    subtitle: '24 Láminas Marítimas a Una Sola Cara y Notas de Escena de La Trilogía de Puerto Eylisia',
    creators: 'Historia y Mundo por CJ GREEN · Unbroken Press LLC',
    status: 'Edición Oficial ES · 8.5" × 11" · 56 Páginas',
    isbn: '979-8-94602-347-4',
    price: 11.99,
    formatSpec: '8.5" × 11" Paperback · 56 Páginas · $11.99 USD · 24 Láminas Marítimas · Español',
    imageUrl: '/src/assets/images/cover_es_travesias_de_puerto_eylisia.jpg',
    isFinishedCover: true,
    accent: 'cyan',
    synopsis:
      'Recorre la ciudad flotante más ambiciosa del Atlántico con 24 láminas marítimas y arquitectónicas impresas a una sola cara sobre toda La Trilogía de Puerto Eylisia, con notas de escena enmarcadas y rosa de los vientos protectora en cada página izquierda.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Portada Oficial — Travesías de Puerto Eylisia (Español)',
        sceneLabel: 'EDICIÓN EN ESPAÑOL · ISBN 979-8-94602-347-4',
        whereItHappens: 'La Trilogía de Puerto Eylisia — 24 Láminas Marítimas a Una Sola Cara',
        caption: 'Edición oficial en español (56 páginas, 8.5" × 11") por CJ GREEN.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/cover_es_travesias_de_puerto_eylisia.jpg',
      },
      {
        pageNumber: 2,
        title: 'Lámina 01 de 24 — Puerto Eylisia al Amanecer',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'La Trilogía de Puerto Eylisia — Ciudad Flotante del Atlántico',
        caption: 'Vista aérea detallada de los ocho muelles y la laguna central.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_01_dawn.jpg',
      },
      {
        pageNumber: 3,
        title: 'Lámina 05 de 24 — El Gran Atrio y la Cúpula de Cristal',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'La Trilogía de Puerto Eylisia — Arquitectura Interior',
        caption: 'Simetría arquitectónica y escalinatas bajo la gran cúpula geodésica.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_02_grand_atrium.jpg',
      },
    ],
  },
  {
    id: 'comp-port-eylisia-de',
    category: 'companion',
    language: 'de',
    linkedFictionId: 'trans-de-pe-coloring',
    issueLabel: 'Maritimes Malbuch · 24 Ausmaltafeln (DE)',
    title: 'Fahrten von Port Eylisia: Das Offizielle Malbuch',
    subtitle: '24 Einseitige Maritime Illustrationen & Szenennotizen zur Port-Eylisia-Trilogie',
    creators: 'Welt & Geschichte von CJ GREEN · Unbroken Press LLC',
    status: 'Offizielle DE-Ausgabe · 8,5" × 11" · 56 Seiten',
    isbn: '979-8-94602-348-1',
    price: 11.99,
    formatSpec: '8,5" × 11" Taschenbuch · 56 Seiten · $11.99 USD · 24 Maritime Tafeln · Deutsch',
    imageUrl: '/src/assets/images/cover_de_fahrten_von_port_eylisia.jpg',
    isFinishedCover: true,
    accent: 'cyan',
    synopsis:
      'Entdecke die schwimmende Stadt im Atlantik mit 24 detailreichen, einseitig bedruckten maritimen und architektonischen Tafeln aus allen drei Bänden der Port-Eylisia-Trilogie, ergänzt durch gerahmte Szenennotizen und Kompassrosen-Durchdruckschutz.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Offizielles Cover — Fahrten von Port Eylisia (Deutsch)',
        sceneLabel: 'DEUTSCHE AUSGABE · ISBN 979-8-94602-348-1',
        whereItHappens: 'Die Port-Eylisia-Trilogie — 24 Einseitige Maritime Illustrationen',
        caption: 'Offizielle deutsche Ausgabe (56 Seiten, 8,5" × 11") von CJ GREEN.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/cover_de_fahrten_von_port_eylisia.jpg',
      },
      {
        pageNumber: 2,
        title: 'Tafel 01 von 24 — Port Eylisia im Morgengrauen',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Die Port-Eylisia-Trilogie — Schwimmende Stadt im Atlantik',
        caption: 'Detailreiche 300-DPI-Linienkunst der acht Flügel und Kreuzfahrt-Piers.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_01_dawn.jpg',
      },
      {
        pageNumber: 3,
        title: 'Tafel 05 von 24 — Das Große Atrium & die Glaskuppel',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Die Port-Eylisia-Trilogie — Architekturtafel',
        caption: 'Präzise Architektur- und Jugendstil-Motive zum entspannten Ausmalen.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_02_grand_atrium.jpg',
      },
    ],
  },
  {
    id: 'comp-gilded-ledger-es',
    category: 'companion',
    language: 'es',
    linkedFictionId: 'trans-es-gl-coloring',
    issueLabel: 'Cuaderno Gaslamp de Colorear · 24 Láminas (ES)',
    title: 'Bóvedas del Libro Mayor Dorado: Cuaderno Oficial de Colorear',
    subtitle: '24 Láminas de Fantasía Gaslamp a Una Sola Cara y Notas Gremiales de El Libro Mayor Dorado',
    creators: 'Historia y Mundo por CJ GREEN · Unbroken Press LLC',
    status: 'Edición Oficial ES · 8.5" × 11" · 56 Páginas',
    isbn: '979-8-94602-350-4',
    price: 11.99,
    formatSpec: '8.5" × 11" Paperback · 56 Páginas · $11.99 USD · 24 Láminas Gaslamp · Español',
    imageUrl: '/src/assets/images/cover_es_bovedas_del_libro_mayor_dorado.jpg',
    isFinishedCover: true,
    accent: 'gold',
    synopsis:
      'Ilumina los callejones a gas, las fundiciones de hierro estelar y las bóvedas mecánicas de CJ GREEN con 24 láminas detalladas a una sola cara de Terciopelo y Hierro, La Guerra del Sifón y El Libro Mayor Soberano.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Portada Oficial — Bóvedas del Libro Mayor Dorado (Español)',
        sceneLabel: 'EDICIÓN EN ESPAÑOL · ISBN 979-8-94602-350-4',
        whereItHappens: 'La Trilogía El Libro Mayor Dorado — 24 Láminas de Fantasía Gaslamp',
        caption: 'Edición oficial en español (56 páginas, 8.5" × 11") por CJ GREEN.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/cover_es_bovedas_del_libro_mayor_dorado.jpg',
      },
      {
        pageNumber: 2,
        title: 'Lámina 02 de 24 — Zevira Caelum, Costurera del Foso Bajo',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'El Libro Mayor Dorado — Terciopelo y Hierro',
        caption: 'Retrato detallado en fantasía gaslamp con lámparas de gas y libro gremial.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_01_zevira.jpg',
      },
      {
        pageNumber: 3,
        title: 'Lámina 03 de 24 — Callejón a Gas del Foso Bajo',
        sceneLabel: 'LÁMINA INTERIOR · UNA SOLA CARA · 300 DPI',
        whereItHappens: 'El Libro Mayor Dorado — Minu-Grund',
        caption: 'Callejón empedrado con tuberías de vapor, balcones de hierro y acantilados de basalto.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_02_gaslamp_alley.jpg',
      },
    ],
  },
  {
    id: 'comp-gilded-ledger-de',
    category: 'companion',
    language: 'de',
    linkedFictionId: 'trans-de-gl-coloring',
    issueLabel: 'Gaslamp-Fantasy-Malbuch · 24 Motive (DE)',
    title: 'Gewölbe des Vergoldeten Hauptbuchs: Das Offizielle Malbuch',
    subtitle: '24 Einseitige Gaslamp-Fantasy-Motive & Gildennotizen zur Trilogie Das Vergoldete Hauptbuch',
    creators: 'Welt & Geschichte von CJ GREEN · Unbroken Press LLC',
    status: 'Offizielle DE-Ausgabe · 8,5" × 11" · 56 Seiten',
    isbn: '979-8-94602-351-1',
    price: 11.99,
    formatSpec: '8,5" × 11" Taschenbuch · 56 Seiten · $11.99 USD · 24 Gaslamp-Motive · Deutsch',
    imageUrl: '/src/assets/images/cover_de_gewoelbe_des_vergoldeten_hauptbuchs.jpg',
    isFinishedCover: true,
    accent: 'gold',
    synopsis:
      'Erleuchte die Gaslaternen-Gassen, Sterneneisen-Schmieden und Uhrwerk-Tresore aus CJ GREENs Welt mit 24 kunstvollen, einseitig bedruckten Ausmalmotiven aus Samt und Eisen, Der Siphonkrieg und Das Souveräne Hauptbuch.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Offizielles Cover — Gewölbe des Vergoldeten Hauptbuchs (Deutsch)',
        sceneLabel: 'DEUTSCHE AUSGABE · ISBN 979-8-94602-351-1',
        whereItHappens: 'Die Trilogie Das Vergoldete Hauptbuch — 24 Gaslamp-Fantasy-Motive',
        caption: 'Offizielle deutsche Ausgabe (56 Seiten, 8,5" × 11") von CJ GREEN.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/cover_de_gewoelbe_des_vergoldeten_hauptbuchs.jpg',
      },
      {
        pageNumber: 2,
        title: 'Tafel 02 von 24 — Zevira Caelum, Schneiderin des Unteren Grabens',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Das Vergoldete Hauptbuch — Samt und Eisen',
        caption: 'Detailreiches Gaslamp-Fantasy-Porträt bei 300 DPI.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_01_zevira.jpg',
      },
      {
        pageNumber: 3,
        title: 'Tafel 03 von 24 — Gaslaternen-Gasse von Minu-Grund',
        sceneLabel: 'INNENTAFEL · EINSEITIG BEDRUCKT · 300 DPI',
        whereItHappens: 'Das Vergoldete Hauptbuch — Basaltklippen & Dampfleitungen',
        caption: 'Kopfsteinpflaster, schmiedeeiserne Balkone und Basaltfelsen in klarer Linienkunst.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_02_gaslamp_alley.jpg',
      },
    ],
  },
  {
    id: 'comp-living-arch-fr',
    category: 'companion',
    language: 'fr',
    linkedFictionId: 'trans-fr-um-coloring',
    issueLabel: 'Cahier de Coloriage Officiel · 60 Planches (FR)',
    title: 'Les Héros de l\'Arche Vivante : Le Cahier de Coloriage Officiel',
    subtitle: '60 Scènes d\'Histoire & Guides de 16 Couleurs de La Marque Indélébile',
    creators: 'Auteurs : CJ GREEN · Unbroken Press LLC',
    status: 'Disponible maintenant · Édition FR (IngramSpark) · 8,5" × 11" · 126 Pages',
    isbn: '979-8-94602-408-2',
    price: 12.99,
    formatSpec: '8,5" × 11" Broché · 126 Pages · $12.99 USD · Français',
    imageUrl: '/src/assets/images/cover_fr_les_heros_de_larche_vivante.jpg',
    isFinishedCover: true,
    accent: 'gold',
    synopsis:
      'Le cahier de coloriage officiel de 126 pages (60 grandes planches illustrées en recto seul avec récits et guides de 16 couleurs) de la saga La Marque Indélébile par CJ GREEN. Retrouvez Frère Grimslam, Grok, le petit Chop, Milicent, Brom et Izzy au cœur de la Crête de Fer. Édition française officielle par Unbroken Press LLC.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Couverture Officielle — Les Héros de l\'Arche Vivante : Le Cahier de Coloriage Officiel (Français)',
        sceneLabel: 'ÉDITION FRANÇAISE · ISBN 979-8-94602-408-2',
        whereItHappens: 'La Marque Indélébile — Cahiers de Coloriage Officiels',
        caption: 'Édition française officielle (126 pages, 8,5" × 11") par CJ GREEN.',
        dialogue: [],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/cover_fr_les_heros_de_larche_vivante.jpg',
      },
      {
        pageNumber: 2,
        title: 'Planche 01 sur 60 — Frère Grimslam Goldvain',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'La Marque Indélébile — Guide de 16 Couleurs en Page Gauche',
        caption: 'Trait noir net haute précision sur papier blanc grand format 8,5" × 11".',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_01_grimslam.jpg',
      },
      {
        pageNumber: 3,
        title: 'Planche 02 sur 60 — Grok du Clan Ardoise et le Petit Chop',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'La Marque Indélébile — La Balance Honnête',
        caption: 'Illustration en recto seul protégée contre les bavures.',
        dialogue: [],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/coloring_sample_heroes_02_grok_chop.jpg',
      },
    ],
  },
  {
    id: 'comp-clanker-fr',
    category: 'companion',
    language: 'fr',
    linkedFictionId: 'trans-fr-clanker-coloring',
    issueLabel: 'Cahier Atelier & Sciences · 60 Planches (FR)',
    title: 'Hé, Clanker ! Le Cahier de Coloriage Officiel de l\'Atelier et des Sciences',
    subtitle: '60 Scènes Pratiques, Inventions, Canards en Caoutchouc & Guides de 16 Couleurs',
    creators: 'Auteurs : CJ GREEN & GEMINI · Unbroken Press LLC',
    status: 'Bientôt disponible · Édition FR · 8,5" × 11" · 126 Pages',
    isbn: '979-8-94602-409-9',
    price: 12.99,
    formatSpec: '8,5" × 11" Broché · 126 Pages · $12.99 USD · Français',
    imageUrl: '/src/assets/images/cover_fr_he_clanker_coloriage.jpg',
    isFinishedCover: true,
    accent: 'cyan',
    synopsis:
      'Le cahier de coloriage officiel de 126 pages de La Série Clanker par CJ GREEN & GEMINI : 60 scènes d\'atelier, inventions ludiques, canards en caoutchouc et guides de 16 couleurs. Édition française officielle par Unbroken Press LLC.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Couverture Officielle — Hé, Clanker ! Le Cahier de Coloriage Officiel de l\'Atelier et des Sciences (Français)',
        sceneLabel: 'ÉDITION FRANÇAISE · ISBN 979-8-94602-409-9',
        whereItHappens: 'La Série Clanker — Cahiers de Coloriage Officiels',
        caption: 'Édition française officielle (126 pages, 8,5" × 11") par CJ GREEN & GEMINI.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/cover_fr_he_clanker_coloriage.jpg',
      },
      {
        pageNumber: 2,
        title: 'Planche 01 sur 60 — Rencontre avec Clanker',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'La Série Clanker — L’Atelier des Sciences',
        caption: 'Clanker avec sa clé, sa loupe et une fraise géante prêt à être colorié.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/coloring_sample_clanker_01_meet_clanker.jpg',
      },
      {
        pageNumber: 3,
        title: 'Planche 04 sur 60 — Les Bâtisseurs de l’Atelier',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'La Série Clanker — Maya et Léo à l’Établi',
        caption: 'Scène scientifique pratique au trait net en recto seul.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/coloring_sample_clanker_02_workshop_builders.jpg',
      },
    ],
  },
  {
    id: 'comp-port-eylisia-fr',
    category: 'companion',
    language: 'fr',
    linkedFictionId: 'trans-fr-pe-coloring',
    issueLabel: 'Cahier Maritime Officiel · 56 Pages (FR)',
    title: 'Les Traversées de Port-Eylisia : Le Cahier de Coloriage Officiel',
    subtitle: 'Planches Maritimes Illustrées & Guides de Couleurs de La Trilogie de Port-Eylisia',
    creators: 'Auteurs : CJ GREEN · Unbroken Press LLC',
    status: 'Bientôt disponible · Édition FR · 8,5" × 11" · 56 Pages',
    isbn: '979-8-94602-410-5',
    price: 11.99,
    formatSpec: '8,5" × 11" Broché · 56 Pages · $11.99 USD · Français',
    imageUrl: '/src/assets/images/cover_fr_les_traversees_de_port_eylisia.jpg',
    isFinishedCover: true,
    accent: 'cyan',
    synopsis:
      'Le cahier de coloriage officiel de 56 pages inspiré de La Trilogie de Port-Eylisia par CJ GREEN : navires d\'exception, ponts maritimes et scènes d\'aventure en haute mer avec guides de couleurs. Édition française officielle par Unbroken Press LLC.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Couverture Officielle — Les Traversées de Port-Eylisia : Le Cahier de Coloriage Officiel (Français)',
        sceneLabel: 'ÉDITION FRANÇAISE · ISBN 979-8-94602-410-5',
        whereItHappens: 'La Trilogie de Port-Eylisia — Cahiers de Coloriage Officiels',
        caption: 'Édition française officielle (56 pages, 8,5" × 11") par CJ GREEN.',
        dialogue: [],
        artMotif: 'clanker-lab',
        pageImageUrl: '/src/assets/images/cover_fr_les_traversees_de_port_eylisia.jpg',
      },
      {
        pageNumber: 2,
        title: 'Planche 01 sur 24 — Port-Eylisia à l’Aube',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'La Trilogie de Port-Eylisia — Cité Flottante de l’Atlantique',
        caption: 'Vue panoramique détaillée des huit ailes maritimes et du lagon central.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_01_dawn.jpg',
      },
      {
        pageNumber: 3,
        title: 'Planche 05 sur 24 — Le Grand Atrium et la Coupole de Verre',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'La Trilogie de Port-Eylisia — Architecture Maritime',
        caption: 'Grand escalier symétrique et verrière géodésique au trait 300 DPI.',
        dialogue: [],
        artMotif: 'arch-breach',
        pageImageUrl: '/src/assets/images/coloring_sample_eylisia_02_grand_atrium.jpg',
      },
    ],
  },
  {
    id: 'comp-gilded-ledger-fr',
    category: 'companion',
    language: 'fr',
    linkedFictionId: 'trans-fr-gl-coloring',
    issueLabel: 'Cahier Dark Fantasy · 56 Pages (FR)',
    title: 'Les Voûtes du Grand Livre Doré : Le Cahier de Coloriage Officiel',
    subtitle: 'Planches de Dark Fantasy Industrielle & Guides de Couleurs de Velours et Fer',
    creators: 'Auteurs : CJ GREEN · Unbroken Press LLC',
    status: 'Bientôt disponible · Édition FR · 8,5" × 11" · 56 Pages',
    isbn: '979-8-94602-411-2',
    price: 11.99,
    formatSpec: '8,5" × 11" Broché · 56 Pages · $11.99 USD · Français',
    imageUrl: '/src/assets/images/cover_fr_les_voutes_du_grand_livre_dore.jpg',
    isFinishedCover: true,
    accent: 'gold',
    synopsis:
      'Le cahier de coloriage officiel de 56 pages de l\'univers Le Grand Livre Doré (Velours et Fer) par CJ GREEN : voûtes dorées, engrenages d\'acier et scènes de dark fantasy industrielle. Édition française officielle par Unbroken Press LLC.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Couverture Officielle — Les Voûtes du Grand Livre Doré : Le Cahier de Coloriage Officiel (Français)',
        sceneLabel: 'ÉDITION FRANÇAISE · ISBN 979-8-94602-411-2',
        whereItHappens: 'Le Grand Livre Doré — Cahiers de Coloriage Officiels',
        caption: 'Édition française officielle (56 pages, 8,5" × 11") par CJ GREEN.',
        dialogue: [],
        artMotif: 'grok-chop',
        pageImageUrl: '/src/assets/images/cover_fr_les_voutes_du_grand_livre_dore.jpg',
      },
      {
        pageNumber: 2,
        title: 'Planche 02 sur 24 — Zevira Caelum, Couturière du Fossé Bas',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'Le Grand Livre Doré — Velours et Fer',
        caption: 'Portrait gaslamp détaillé au trait noir net en recto seul.',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_01_zevira.jpg',
      },
      {
        pageNumber: 3,
        title: 'Planche 03 sur 24 — Ruelle aux Lanternes à Gaz de Minu-Grund',
        sceneLabel: 'PLANCHE INTÉRIEURE · RECTO SEUL · 300 DPI',
        whereItHappens: 'Le Grand Livre Doré — Falaises de Basalte & Conduites de Vapeur',
        caption: 'Architecture industrielle gaslamp en grand format 8,5" × 11" (300 DPI).',
        dialogue: [],
        artMotif: 'anvil-oath',
        pageImageUrl: '/src/assets/images/coloring_sample_ledger_02_gaslamp_alley.jpg',
      },
    ],
  },
  {
    id: 'comic-arch-1',
    category: 'comic',
    issueLabel: 'Graphic Novel · Issue #1',
    title: 'The Unbroken Mark: High Seam Breach',
    subtitle: 'Official Graphic Novel Adaptation — Vol. 1',
    creators: 'Story by CJ Green · Unbroken Press LLC',
    status: 'Issue #1 Preview Live · Print & Digital',
    formatSpec: 'Full-Color Sequential Art · 48 Pages',
    imageUrl: '/src/assets/images/cover_high_seam_breach_mockup_1795892255818.jpg',
    isFinishedCover: true,
    accent: 'ember',
    synopsis:
      'Step directly into the limestone shafts and mountain grades of The Unbroken Mark. This sequential adaptation brings the opening structural reckonings to life with stark obsidian inks, ember-lit heat lines, and architectural cutaway panels.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Page 1 — The Dust Stops Drifting',
        sceneLabel: 'SUB-LEVEL 4 · HIGH SEAM GALLERY',
        caption: 'Three hundred feet below the upper plinths, stone always speaks before it falls.',
        dialogue: [
          { speaker: 'BROM', line: 'Watch the chalk line. Dust just went vertical.' },
          { speaker: 'APPRENTICE', line: 'The guild stamp says this rib holds till summer!' },
        ],
        artMotif: 'arch-breach',
      },
      {
        pageNumber: 2,
        title: 'Page 2 — The Iron Collar Heats',
        sceneLabel: 'ANCHOR PIER 09 · THERMAL LOAD SPIKE',
        caption: 'Every deflection carries a thermal bill. Never let the heat settle in your chest.',
        dialogue: [
          { speaker: 'BROM', line: 'Clear the wedge rail! Dump the bleed into the floor pin!' },
          { speaker: 'MILICENT', line: 'Counter-block locked—ten seconds before shear!' },
        ],
        artMotif: 'anvil-oath',
      },
      {
        pageNumber: 3,
        title: 'Page 3 — Brother Grimslam Holds the Line',
        sceneLabel: 'SOUTH GALLERY · EMERGENCY BULKHEAD',
        caption: 'When the props fail, the Archwrights become the strut.',
        dialogue: [
          { speaker: 'BROTHER GRIMSLAM', line: 'Nobody leaves a shift mate under limestone. Move!' },
          { speaker: 'GROK', line: 'Beam is set! Chop, kick the chock!' },
        ],
        artMotif: 'grok-chop',
      },
      {
        pageNumber: 4,
        title: 'Page 4 — The Unbroken Vow',
        sceneLabel: 'THE LIVING ARCH · DAWN SHIFT',
        caption: '“Lords build thrones. We hold the ceiling. No living being is rubble for another.”',
        dialogue: [
          { speaker: 'BROM', line: 'Count every helmet. Every last one comes up.' },
        ],
        artMotif: 'arch-breach',
      },
    ],
  },
  {
    id: 'comic-grimslam',
    category: 'comic',
    issueLabel: 'One-Shot Comic · Issue #1',
    title: 'Grok, Chop & The Iron Siphon',
    subtitle: 'Tales From Chainbreak — Sequential One-Shot',
    creators: 'Written by CJ Green · Unbroken Press LLC',
    status: 'In Production · Preview Ready',
    formatSpec: 'Print & Digital Comic · 32 Pages',
    imageUrl: '/src/assets/images/cover_grok_chop_siphon_mockup_1795892257325.jpg',
    isFinishedCover: true,
    accent: 'crimson',
    synopsis:
      'A high-energy, grit-and-heart side story spotlighting fan-favorite single-tusked baker and hauler Grok of Clan Slate and his rescued gargoyle-bat companion Chop as they outwit a crooked foundry warden trying to flood the lower repair bay.',
    previewPages: [
      {
        pageNumber: 1,
        title: 'Page 1 — Double Shift at Siphon Three',
        sceneLabel: 'FOUNDRY DRAINWAY · NIGHT WATCH',
        caption: 'When the bilge pumps mysteriously shut off at midnight, Grok brings a wrench and Chop takes to the rafters.',
        dialogue: [
          { speaker: 'GROK', line: 'Valve wheel was greased with tallow. That wasn’t an accident.' },
          { speaker: 'CHOP', line: '[Chitters from Grok’s collar, pointing a splinted wing toward the catwalk]' },
        ],
        artMotif: 'grok-chop',
      },
      {
        pageNumber: 2,
        title: 'Page 2 — Mechanical Advantage',
        sceneLabel: 'MAIN SLUICE GATE',
        caption: 'A five-foot crowbar beats a locked guild padlock every single night of the week.',
        dialogue: [
          { speaker: 'GROK', line: 'Fulcrum right here. Stand clear of the chain whip, buddy.' },
        ],
        artMotif: 'anvil-oath',
      },
      {
        pageNumber: 3,
        title: 'Page 3 — Pressure Drop',
        sceneLabel: 'LOWER REPAIR BAY',
        caption: 'Twelve thousand gallons diverted in forty seconds—not a single workbench flooded.',
        dialogue: [
          { speaker: 'WARDEN', line: 'Who authorized opening the emergency weir?!' },
          { speaker: 'GROK', line: 'Gravity authorized it. Take it up with the water.' },
        ],
        artMotif: 'arch-breach',
      },
      {
        pageNumber: 4,
        title: 'Page 4 — Honest Loaf Victory',
        sceneLabel: 'CHAINBREAK HEARTH · 05:00',
        caption: 'Every honest shift ends with warm bread, fair scales, and dry boots.',
        dialogue: [
          { speaker: 'MILICENT', line: 'Save the warm crust for Chop. He earned overtime.' },
        ],
        artMotif: 'grok-chop',
      },
    ],
  },
];

export const GAMES_CATALOG: GameTitle[] = [
  {
    id: 'game-living-arch',
    title: 'THE LIVING ARCH™: WAR FOR THE WORLD ENGINES',
    subheadline: '12-Turn Asymmetric Dark-Fantasy Strategy Game',
    studio: 'Unbroken Interactive',
    url: 'https://living-arch.com',
    genre: 'Asymmetric Tactical Strategy · 18 Contested Provinces & 3 World Engines',
    mechanics: [
      '12-Turn Asymmetric Campaign',
      '18 Contested Provinces & 3 World Engines',
      'Path of the Keystone vs. Path of the Living Arch',
      'Unlocks Free Chainbreak Archive Prequels',
    ],
    audience: 'Strategy Gamers & The Unbroken Mark Readers',
    description:
      'A fast-paced, 12-turn asymmetric dark-fantasy strategy game set in The Unbroken Mark universe across 18 contested provinces and three ancient World Engines. Choose The Path of the Keystone (High Council d8 Citadels, Heavy Silver Tithes & Worker Strike risks) or The Path of the Living Arch (Free Crews fueled by Bread & Honest Marks, hidden mining seams, and shared bedrock defense). Campaign victories unlock free standalone prequel novellas from the Chainbreak Archive!',
    highlights: [
      'Play The Path of the Keystone: command High Council d8 Citadels, levy Heavy Silver Tithes, and manage escalating Worker Strike risks',
      'Play The Path of the Living Arch: rally Free Crews fueled by Bread & Honest Marks, tap hidden mining seams, and coordinate shared bedrock defense',
      'Campaign victories directly unlock free standalone prequel novellas from the Chainbreak Archive—zero downloads required',
    ],
    bannerUrl: '/assets/aistudio/Gemini_Generated_Image_6euw826euw826euw_f351e18c.jpg',
    imageUrl: '/assets/aistudio/Living_arch_game_logo_low_def_a33f0210.jpg',
    accent: 'amber',
  },
  {
    id: 'game-evocrush',
    title: "Mr. Green's Evo Crush",
    subheadline: '8th Grade Evolution & Genetics Vocabulary Lab',
    studio: 'Unbroken Interactive · Unbroken Learning',
    url: 'https://evocrush.com',
    genre: 'Interactive Match-3 / Match-4 Puzzle Arcade · Evolution & Genetics Lab',
    mechanics: [
      'Match-3 / Match-4 Puzzle Arcade',
      '10 Core Genetics & Evolution Terms',
      'Pick-Your-Risk Quiz Stakes',
      'Live Arcade Hall of Fame & Exit Ticket Ready',
      '100% Free Browser Play',
    ],
    audience: '8th-Grade Science Classrooms, Students & Home Study',
    description:
      'An interactive middle-school science puzzle-arcade vocabulary game and study lab for mastering Evolution, Natural Selection, and Genetics concepts with a live arcade Hall of Fame. Chain matches to trigger Row Blasters, 3×3 Lab Bombs, and up to 4× combo multipliers while wagering points through Pick-Your-Risk quizzes, Field Guide references, Tricky Pairs drills, and Read-Aloud support.',
    highlights: [
      'Five Integrated Hub Tabs: Play Game, Top 50 Hall of Fame leaderboard, interactive Field Guide, Tricky Pairs comparisons (Natural vs. Artificial Selection), and end-of-lesson Exit Ticket mastery checks',
      'Level Rush (15 moves to hit a 2,000-point Level 1 target) & Free Play modes with 2×–4× combo multipliers, Row Blasters, and 3×3 Lab Bombs',
      'Auto Stakes or Pick Your Risk vocabulary wagering (2 Choices 50/50 for +200 pts up to 5 Choices Max Challenge for +1,000 pts), plus Read Aloud audio, Study Assist, and adjustable timers',
    ],
    trackedTerms: [
      'Evolution',
      'Trait',
      'Gene',
      'Mutation',
      'Adaptation',
      'Variation',
      'Natural Selection',
      'Artificial Selection',
      'Selective Breeding',
      'Genetic Engineering',
    ],
    bannerUrl: '/assets/aistudio/Gemini_Generated_Image_tmqfkgtmqfkgtmqf_5e1e703a.jpg',
    accent: 'emerald',
  },
  {
    id: 'game-brainsblaster',
    title: "Mr. Green's Brain Blaster",
    subheadline: 'Genetics Asteroid Blaster & Flashcard Blitz',
    studio: 'Unbroken Interactive · Unbroken Learning',
    url: 'https://brainsblaster.com',
    genre: 'High-Energy Arcade Science Review Showdown',
    mechanics: [
      'Energy Shields & Shockwaves',
      'Anti-Guessing Mastery Mechanics',
      'Genetics & STEM Flashcard Blitz',
      '100% Free Browser Play',
    ],
    audience: 'Middle School Classrooms & Home Study',
    description:
      'High-energy arcade science review showdown featuring energy shields, shockwaves, and anti-guessing mastery mechanics. Blast incoming genetics and STEM asteroids while turning classroom flashcard review and AzSCI test prep into reflex-sharp arcade energy.',
    highlights: [
      'Built with energy shields, shockwave blasts, and anti-guessing mastery mechanics so students truly learn every science concept',
      'Aligns directly with middle-school AzSCI genetics, science, and mathematics vocabulary',
      'Ideal for bell-ringers, station rotations, and Arizona ESA homeschool review sessions on any browser or Chromebook',
    ],
    bannerUrl: '/assets/aistudio/Gemini_Generated_Image_6euw826euw826euw__1__51a545e8.jpg',
    imageUrl: '/assets/aistudio/Logo_mr_greens_brain_blaster_ae504e0e.png',
    accent: 'sky',
  },
];

const CER_EXEMPLAR_6TH: CerExemplar = {
  heading: 'MODEL 6TH GRADE CER EXEMPLAR (THERMAL ENERGY & PARTICLE MOTION)',
  standard: 'AZ STD 6.P1U1.1',
  includeFiveStepFormula: true,
  prompt: 'How does water temperature affect how fast a drop of blue food coloring spreads through a still beaker of water?',
  claim: 'Increasing water temperature increases the speed at which food coloring spreads through water.',
  evidence: 'Without stirring, 1 drop of blue dye took 142 seconds to spread evenly through 200 mL of cold water (10°C), compared to just 28 seconds in 200 mL of hot water (65°C).',
  reasoning: 'According to the kinetic theory of matter (6.P1U1.1), temperature measures the average kinetic energy of particles. Water molecules at 65°C move much faster and collide with dye particles more frequently and forcefully than at 10°C, dispersing the dye over five times faster.',
  unansweredQuestion: "Would adding salt to increase the water's density slow down how fast the dye spreads at 65°C?",
};

const CER_EXEMPLAR_7TH: CerExemplar = {
  heading: 'MODEL 7TH GRADE CER EXEMPLAR (ELECTROMAGNET COILS & FORCE)',
  standard: 'AZ STD 7.P2U1.1',
  includeFiveStepFormula: true,
  prompt: 'How does doubling the number of copper wire coils around an iron nail affect the strength of an electromagnet?',
  claim: 'Doubling the number of copper wire coils around an iron nail increases the strength of the electromagnet.',
  evidence: 'Using the same 1.5 V battery and iron nail, the 20-coil electromagnet lifted an average of 6 steel paperclips (3.0 g), whereas the 40-coil electromagnet lifted 13 steel paperclips (6.5 g).',
  reasoning: 'Under electromagnetism principles (7.P2U1.1), electric current flowing through each wire loop generates a magnetic field. Twice as many loops align twice as many magnetic field loops with the iron core, creating a stronger upward magnetic pull that overcomes downward gravity (W = m × g) on more paperclips.',
  unansweredQuestion: 'Would replacing the solid iron nail core with an aluminum rod still pick up steel paperclips?',
};

const CER_EXEMPLAR_8TH: CerExemplar = {
  heading: 'MODEL 8TH GRADE CER EXEMPLAR (DENSITY & PURE SUBSTANCES)',
  standard: 'AZ STD 8.P1U1.2',
  includeFiveStepFormula: true,
  prompt: 'Is Mystery Block A pure Aluminum (D = 2.70 g/cm³), and will it sink or float in liquid water (1.00 g/mL)?',
  claim: 'Mystery Block A is pure aluminum, and it will sink in liquid water.',
  evidence: 'Block A had a mass of 54.0 g and displaced water from 30.0 mL to 50.0 mL, giving a volume of 20.0 cm³ (1 mL = 1 cm³).',
  reasoning: "Using D = m ÷ V, 54.0 g ÷ 20.0 cm³ = 2.70 g/cm³, matching pure aluminum's characteristic density. Since 2.70 g/cm³ > 1.00 g/mL, it sinks in liquid water.",
  unansweredQuestion: 'How can a massive steel cargo ship float on the ocean if solid steel is much denser than liquid water?',
};

export const WORKBOOKS_CATALOG: WorkbookTitle[] = [
  {
    id: 'ul-sci-6',
    editionType: 'student',
    grade: '6th Grade',
    subject: 'Science',
    title: '6th Grade Science 2-in-1 Flip-Book',
    subtitle: '8.5" × 11" Classroom Edition · 50 CER Labs, Cut-Apart Flashcards, 12 Reference Guides & 4-Language Glossary',
    authors: 'CJ GREEN & SANDRA GREEN',
    trimSize: '8.5" × 11" Full Classroom Reversible',
    pageCount: '152 Pages · 50 CER Labs · 28 Flashcards · 130 Daily Logs · 12 Reference Guides · 4-Language Glossary',
    isbn: '979-8-953160-48-3',
    asin: 'B0HVWZFSNB',
    isbns: [
      { label: 'Student Edition ISBN-13', value: '979-8-953160-48-3' },
      { label: 'Amazon ASIN', value: 'B0HVWZFSNB' },
      { label: "Paired Teacher's Edition ISBN-13", value: '979-8-953160-84-1' },
    ],
    price: 16.99,
    status: 'Available Now · POs & AZ ESA Accepted',
    amazonUrl: 'https://www.amazon.com/dp/B0HVWZFSNB',
    imageUrl: '/src/assets/images/cover_6th_grade_science_flipbook.jpg',
    isFinishedCover: true,
    alignment: 'Arizona Science Standards (AzSCI) Grade 6 · Part of Our 336-Book Nationwide Series (All 50 States, DC & 5 Territories)',
    description:
      'Side A features 50 full-page 5-Step CER Lab Sheets, 28 cut-apart Greek/Latin root-word Vocabulary Flashcards, Grade 6 Pre-Test + 38-Standard AzSCI Roadmap (~37% of the 8th-grade state exam starts in 6th grade!), and Cosmo Gecko corner Flip-Toons. Flip upside-down to Side B for 130 Daily "I Can" Logs, 12 Graphic Science Reference Guides, and our 4-Language Science Glossary (English · Español · Français · Deutsch).',
    sideASummary:
      '50 full-page 5-Step CER Lab Sheets, 28 cut-apart Greek/Latin root-word Vocabulary Flashcards, Grade 6 Pre-Test + 38-Standard AzSCI Roadmap, and Cosmo Gecko corner Flip-Toons.',
    sideBSummary:
      'Flip upside-down for 130 Daily Teacher Clarity [1]-[2]-[3] "I Can" Logs, 12 Graphic Science Reference Guides, and the 4-Language Science Glossary (EN/ES/FR/DE).',
    highlights: [
      '152-page 8.5" × 11" Emerald Teal reversible classroom edition — part of our 336-book nationwide series across all 50 US states, DC & 5 territories',
      '12 Graphic Reference Guides + 4-Language Science Glossary (English · Español · Français · Deutsch) built in for ELL & Title I support',
      '28 cut-apart Greek/Latin root-word Vocabulary Flashcards and 38-Standard AzSCI Roadmap (~37% of 8th-grade AzSCI starts here)',
      '15%–25% School PO Bulk Discounts (25+ copies), Signed W-9 & 24-Hour Quotes via cjgreen@unbrokenpress.com',
    ],
    cerExemplar: CER_EXEMPLAR_6TH,
  },
  {
    id: 'ul-sci-7-azsci',
    editionType: 'student',
    grade: '7th Grade',
    subject: 'Science',
    title: '7th Grade Science 2-in-1 Flip-Book',
    subtitle: '8.5" × 11" Classroom Edition · 50 CER Labs, Cut-Apart Flashcards, 12 Reference Guides & 4-Language Glossary',
    authors: 'CJ GREEN & SANDRA GREEN',
    trimSize: '8.5" × 11" Full Classroom Reversible',
    pageCount: '144 Pages · 50 CER Labs · 24 Flashcards · 130 Daily Logs · 12 Reference Guides · 4-Language Glossary',
    asin: 'B0HT9CY41H',
    isbns: [
      { label: 'Amazon ASIN', value: 'B0HT9CY41H' },
      { label: "Paired Teacher's Edition ISBN-13", value: '979-8-953160-85-8' },
    ],
    price: 16.99,
    status: 'Available Now · POs & AZ ESA Accepted',
    amazonUrl: 'https://www.amazon.com/dp/B0HT9CY41H',
    imageUrl: '/src/assets/images/cover_7th_grade_science_flipbook.jpg',
    isFinishedCover: true,
    alignment: 'Arizona Science Standards (AzSCI) Grade 7 · Part of Our 336-Book Nationwide Series (All 50 States, DC & 5 Territories)',
    description:
      'Full 8.5" × 11" Cobalt Royal Blue reversible classroom edition! Side A features spacious 5-Step CER Lab Sheets (Forces & Newton\'s Laws, Electromagnetism, Weather, Plate Tectonics, Cells & Photosynthesis), 24 cut-apart Root-Word Flashcards, Grade 7 Pre-Test + 38-Standard AzSCI Roadmap (~32% of Grade 8 AzSCI!), and Newton Frog corner Flip-Toons. Flip over to Side B for 130 Daily "I Can" Clarity Logs, 12 Graphic Reference Guides, and our 4-Language Science Glossary (EN/ES/FR/DE).',
    sideASummary:
      "Spacious 8.5\" × 11\" CER investigation sheets covering Forces & Newton's Laws, Electromagnetism, Weather, Plate Tectonics, Cells & Photosynthesis, paired with 24 cut-apart Root-Word Flashcards and the 38-Standard AzSCI Roadmap.",
    sideBSummary:
      'Flip the book upside-down for 130 Daily "I Can" Clarity Logs, 12 Graphic Reference Guides, and the 4-Language Science Glossary (English · Español · Français · Deutsch).',
    highlights: [
      '144-page 8.5" × 11" Cobalt Royal Blue reversible classroom edition — part of our 336-book nationwide series across all 50 US states, DC & 5 territories',
      '12 Graphic Reference Guides + 4-Language Science Glossary (EN/ES/FR/DE) covering forces, gravity, cells, and Earth systems',
      'Covers ~32% of the cumulative 8th-grade AzSCI state exam plus Newton Frog corner Flip-Toons',
      '$16.99 List Price · 15%–25% School PO Bulk Discounts, Signed W-9 Ready, and Arizona ESA / ClassWallet eligible',
    ],
    cerExemplar: CER_EXEMPLAR_7TH,
  },
  {
    id: 'ul-sci-8',
    editionType: 'student',
    grade: '8th Grade',
    subject: 'Science',
    title: '8th Grade Science 2-in-1 Flip-Book',
    subtitle: '8.5" × 11" AzSCI Capstone Edition · 50 CER Labs, Cut-Apart Flashcards, 12 Reference Guides & 4-Language Glossary',
    authors: 'CJ GREEN & SANDRA GREEN',
    trimSize: '8.5" × 11" Full Classroom Reversible',
    pageCount: '144 Pages · 50 CER Labs · 24 Flashcards · 130 Daily Logs · 12 Reference Guides · 4-Language Glossary',
    isbn: '979-8-953160-86-5',
    asin: 'B0HSL3JLVB',
    isbns: [
      { label: 'Student Edition ISBN-13', value: '979-8-953160-86-5' },
      { label: 'Amazon ASIN', value: 'B0HSL3JLVB' },
      { label: "Paired Teacher's Edition ISBN-13", value: '979-8-953160-87-2' },
    ],
    price: 16.99,
    status: 'Available Now · POs & AZ ESA Accepted',
    amazonUrl: 'https://www.amazon.com/dp/B0HSL3JLVB',
    imageUrl: '/src/assets/images/cover_8th_grade_science_flipbook.jpg',
    isFinishedCover: true,
    alignment: 'All 38 Grades 6–8 Arizona Science Standards (AzSCI Capstone) · Part of Our 336-Book Nationwide Series',
    description:
      'Complete Grade 8 Amber-Gold AzSCI Capstone edition! Side A features 50 CER Lab Sheets (Matter & Conservation of Mass, Waves & Energy E ∝ A², Geologic Time & Hazards, Genetics/Punnett Squares & Natural Selection), 24 cut-apart Root-Word Flashcards, all 38 Grades 6–8 AzSCI Test Standards + ADE-style sample items, and Echo the Lab-Coat Bat Flip-Toons. Flip over to Side B for 130 Daily "I Can" Logs, Periodic Table (APE MAN), 12 Graphic Reference Guides, and our 4-Language Science Glossary (EN/ES/FR/DE).',
    sideASummary:
      '50 structured 5-Step CER Lab Sheets (Matter & Conservation of Mass, Waves & Energy E ∝ A², Geologic Time, Genetics & Natural Selection), 24 cut-apart Root-Word Flashcards, and all 38 Grades 6–8 AzSCI Test Standards.',
    sideBSummary:
      'Flip the book upside-down for 130 spacious Daily "I Can" Clarity Logs, Periodic Table (APE MAN), 12 Graphic Reference Guides, and the 4-Language Science Glossary (EN/ES/FR/DE).',
    highlights: [
      '144-page 8.5" × 11" Amber-Gold AzSCI Capstone edition — part of our 336-book nationwide series across all 50 US states, DC & 5 territories',
      'All 38 Grades 6–8 AzSCI Test Standards + 12 Graphic Reference Guides + 4-Language Science Glossary (EN/ES/FR/DE)',
      'Instant Formula Reference: Density (D = m ÷ V), Wave Speed (v = f × λ), Net Force (F = m × a), APE MAN, DRY MIX & 5-Step CER Formula',
      '15%–25% School PO Bulk Discounts (25+ copies), Signed W-9 & 24-Hour Quotes, Title I & AZ ESA / ClassWallet eligible',
    ],
    cerExemplar: CER_EXEMPLAR_8TH,
  },
  {
    id: 'ul-math-68',
    editionType: 'student',
    grade: 'Grades 6–8',
    subject: 'Mathematics',
    title: 'Middle School Mathematics 2-in-1 Flip-Books',
    subtitle: 'Problem-Solving & Formula Reference Editions (Grades 6, 7 & 8)',
    authors: 'SANDRA GREEN & CJ GREEN',
    trimSize: '8.5" × 11" Reversible',
    pageCount: 'Reversible 2-in-1 Format',
    isbn: '979-8-953160-39-1',
    isbns: [{ label: 'Student Edition ISBN-13 (6th AZ Math)', value: '979-8-953160-39-1' }],
    price: 16.99,
    status: 'POs & AZ ESA Accepted',
    alignment: 'Arizona Mathematics Standards · Grades 6–8',
    description:
      'Co-authored by 30+ year veteran 6th-grade mathematics educator SANDRA GREEN & CJ GREEN. Pairs step-by-step multi-stage problem-solving protocols on Side A with a flip-over Formula Reference Vault, visual anchor models, and daily mastery logs on Side B.',
    sideASummary:
      'Structured multi-step mathematical reasoning and problem-solving protocols engineered for classroom pacing and Title I clarity.',
    sideBSummary:
      'Flip upside-down for the Formula Reference Vault, visual anchor models, and daily "I Can" mastery self-check logs.',
    highlights: [
      'Co-authored by 30+ year veteran 6th-grade mathematics teacher Sandra Green',
      'Eliminates loose worksheet clutter by uniting daily practice and reference formulas in one reversible book',
      '15%–25% School PO Bulk Discounts, Signed W-9 Ready, and Arizona ESA / ClassWallet eligible',
    ],
  },
  {
    id: 'ul-tg-6',
    editionType: 'teacher',
    grade: '6th Grade',
    subject: 'Science',
    title: "6th Grade Science Teacher's Edition",
    subtitle: '192-Page Desk Manual · Complete CER Answer Keys, Exemplar Rubrics & 4-Language ELL Teaching Guide',
    authors: 'CJ GREEN & SANDRA GREEN',
    trimSize: '8.5" × 11" Expanded Desk Edition',
    pageCount: '192 Pages · Complete CER Keys, Rubrics & 4-Language ELL Guide',
    isbn: '979-8-953160-84-1',
    isbns: [
      { label: "Teacher's Edition ISBN-13", value: '979-8-953160-84-1' },
      { label: 'Paired Student Flip-Book ISBN-13', value: '979-8-953160-48-3' },
    ],
    price: 39.99,
    status: 'Entering IngramSpark Distribution · POs & AZ ESA Accepted',
    imageUrl: '/src/assets/images/cover_6th_grade_teachers_edition.jpg',
    isFinishedCover: true,
    alignment: 'Complimentary ($39.99 value) with 25+ Student Class Sets',
    description:
      'Expanded 192-page Teacher’s Edition aligned 1-for-1 to the upgraded 6th Grade Science 2-in-1 Flip-Book. Features Complete 5-Step CER Answer Keys, Exemplar Rubrics, 28 vocabulary flashcard coaching guides, 12 two-page Reference Guide teaching spreads, 4-Language ELL Teaching Guide (EN/ES/FR/DE), 130 daily "I Can" log keys, and 30 PLC reflection & reteach logs.',
    sideASummary:
      'Pages 1–104: Semester 1 & 2 Pacing Maps, 5-Step CER Coaching Blueprint, Quarter/Unit Misconception Dividers, 50 Complete CER Answer Keys & Exemplar Rubrics, 28 Vocabulary Flashcard Guides, and the 38-Standard AzSCI Prep Roadmap.',
    sideBSummary:
      'Pages 105–192: Page-for-page keys matching all 130 Side B Daily Success Criteria Logs, 12 two-page Reference Guide teaching spreads with distractor traps & 60-second oral drills, 4-Language ELL Teaching Guide, and 30 PLC Data Logs & classroom trackers.',
    highlights: [
      'Spacious 192-page 8.5" × 11" White 50 Matte desk manual aligned 1-for-1 to the upgraded 6th Grade Science 2-in-1 Flip-Book',
      '50 Complete 5-Step CER Answer Keys + Exemplar Rubrics + Proactive Unit Misconception Coaches',
      '12 two-page Reference Guide teaching spreads + 4-Language ELL Teaching Guide (EN/ES/FR/DE) for Title I & multilingual classrooms',
      '30 standalone PLC Data Logs & Classroom Trackers (Lab Safety, Q1–Q4 Reteach, IEP/504/ELL Scaffolds)',
      'Includes Single-Teacher Classroom Reproduction License · Co-authored by CJ GREEN & SANDRA GREEN',
    ],
    cerExemplar: CER_EXEMPLAR_6TH,
  },
  {
    id: 'ul-tg-7',
    editionType: 'teacher',
    grade: '7th Grade',
    subject: 'Science',
    title: "7th Grade Science Teacher's Edition",
    subtitle: '192-Page Desk Manual · Complete CER Answer Keys, Exemplar Rubrics & 4-Language ELL Teaching Guide',
    authors: 'CJ GREEN & SANDRA GREEN',
    trimSize: '8.5" × 11" Expanded Desk Edition',
    pageCount: '192 Pages · Complete CER Keys, Rubrics & 4-Language ELL Guide',
    isbn: '979-8-953160-85-8',
    isbns: [
      { label: "Teacher's Edition ISBN-13", value: '979-8-953160-85-8' },
      { label: 'Paired Student Flip-Book ASIN', value: 'B0HT9CY41H' },
    ],
    price: 39.99,
    status: 'Entering IngramSpark Distribution · POs & AZ ESA Accepted',
    imageUrl: '/src/assets/images/cover_7th_grade_teachers_edition.jpg',
    isFinishedCover: true,
    alignment: 'Complimentary ($39.99 value) with 25+ Student Class Sets',
    description:
      'Expanded 192-page Teacher’s Edition aligned 1-for-1 to the upgraded 7th Grade Science 2-in-1 Flip-Book. Covers forces, gravity, electromagnetism, cells, ecosystems, and Earth systems with Complete CER Answer Keys, Exemplar Rubrics, 4-Language ELL Teaching Guide (EN/ES/FR/DE), 12 two-page Reference Guide teaching spreads, daily "I Can" log keys, and PLC reflection logs.',
    sideASummary:
      'Semester 1 & 2 Pacing Maps, 5-Step CER Coaching Blueprint, Quarter/Unit Misconception Dividers across forces, electromagnetism, cells, and Earth systems, Complete CER Answer Keys & Exemplar Rubrics, and the Grade 7 AzSCI Roadmap.',
    sideBSummary:
      'Page-for-page keys for every Side B Daily Success Criteria Log, 12 two-page Reference Guide teaching spreads with distractor traps & 60-second oral drills, 4-Language ELL Teaching Guide, plus 30 standalone PLC Data Logs & classroom trackers.',
    highlights: [
      'Spacious 192-page 8.5" × 11" White 50 Matte desk manual aligned 1-for-1 to the upgraded 7th Grade Science 2-in-1 Flip-Book',
      'Complete 5-Step CER Answer Keys + Exemplar Rubrics + Proactive Misconception Coaches across forces, cells & Earth systems',
      '12 two-page Reference Guide teaching spreads + 4-Language ELL Teaching Guide (EN/ES/FR/DE) with 60-second oral drills',
      '30 standalone PLC Data Logs & Classroom Trackers (Lab Safety, Q1–Q4 Reteach, IEP/504/ELL Scaffolds)',
      'Includes Single-Teacher Classroom Reproduction License · Co-authored by CJ GREEN & SANDRA GREEN',
    ],
    cerExemplar: CER_EXEMPLAR_7TH,
  },
  {
    id: 'ul-tg-8',
    editionType: 'teacher',
    grade: '8th Grade',
    subject: 'Science',
    title: "8th Grade Science Teacher's Edition",
    subtitle: '192-Page AzSCI Capstone Desk Manual · Complete CER Answer Keys, Exemplar Rubrics & 4-Language ELL Teaching Guide',
    authors: 'CJ GREEN & SANDRA GREEN',
    trimSize: '8.5" × 11" Expanded Desk Edition',
    pageCount: '192 Pages · Complete CER Keys, Rubrics & 4-Language ELL Guide',
    isbn: '979-8-953160-87-2',
    isbns: [
      { label: "Teacher's Edition ISBN-13", value: '979-8-953160-87-2' },
      { label: 'Paired Student Flip-Book ISBN-13', value: '979-8-953160-86-5' },
    ],
    price: 39.99,
    status: 'Entering IngramSpark Distribution · POs & AZ ESA Accepted',
    imageUrl: '/src/assets/images/cover_8th_grade_teachers_edition.jpg',
    isFinishedCover: true,
    alignment: 'Complimentary ($39.99 value) with 25+ Student Class Sets',
    description:
      'Expanded 192-page AzSCI Capstone Teacher’s Edition aligned 1-for-1 to the upgraded 8th Grade Science 2-in-1 Flip-Book. Covers matter & conservation of mass, waves, genetics, evolution, and cumulative 38-standard AzSCI review with Complete CER Answer Keys, Exemplar Rubrics, 4-Language ELL Teaching Guide (EN/ES/FR/DE), 12 two-page Reference Guide teaching spreads, daily log keys, and PLC trackers.',
    sideASummary:
      'Semester 1 & 2 Pacing Maps with Spring AzSCI testing buffers, 5-Step CER Coaching Blueprint, Quarter/Unit Misconception Dividers for chemistry, waves, genetics, and evolution, Complete CER Answer Keys & Exemplar Rubrics, and the cumulative 38-Standard AzSCI Capstone Roadmap.',
    sideBSummary:
      'Page-for-page keys for all 130 Side B Daily Success Criteria Logs, 12 two-page Reference Guide teaching spreads with distractor traps & 60-second oral drills, 4-Language ELL Teaching Guide, plus 30 standalone PLC Data Logs & AzSCI Handoff Rosters.',
    highlights: [
      'Spacious 192-page 8.5" × 11" AzSCI Capstone desk manual aligned 1-for-1 to the upgraded 8th Grade Science 2-in-1 Flip-Book',
      'Complete 5-Step CER Answer Keys + Exemplar Rubrics + Proactive Misconception Coaches across all 38 cumulative 6–8 standards',
      '12 two-page Reference Guide teaching spreads + 4-Language ELL Teaching Guide (EN/ES/FR/DE) with 60-second oral drills',
      '30 standalone PLC Data Logs & Classroom Trackers (Lab Safety, Q1–Q4 Reteach, IEP/504/ELL Scaffolds, End-of-Year Handoff)',
      'Includes Single-Teacher Classroom Reproduction License · Co-authored by CJ GREEN & SANDRA GREEN',
    ],
    cerExemplar: CER_EXEMPLAR_8TH,
  },
];

export interface SearchableItem {
  id: string;
  title: string;
  subtitle: string;
  imprint: string;
  language?: 'en' | 'es' | 'de' | 'fr';
  category:
    | 'Techno-Thriller'
    | 'Epic Fantasy'
    | 'Prequel Chronicles'
    | 'Nonfiction (Clanker)'
    | 'Coloring & Companions'
    | 'K–12 Science & POs'
    | 'Edición en Español'
    | 'Deutsche Ausgabe'
    | 'Édition Française'
    | 'Interactive Games';
  view: ViewId;
  meta: string;
  keywords: string;
}

export function getAllSearchableItems(): SearchableItem[] {
  const portEylisiaAnchorById: Record<string, string> = {
    'pe-book-1': 'first-class-treatment',
    'pe-book-2': 'complimentary-upgrade',
    'pe-book-3': 'sovereign-class',
  };

  const fiction: SearchableItem[] = FICTION_CATALOG.map((b) => {
    const allIsbnText = b.isbns ? b.isbns.map((i) => i.value).join(' ') : '';
    const isSpanish = b.series === 'translations' && b.id.startsWith('trans-es-');
    const isGerman = b.series === 'translations' && b.id.startsWith('trans-de-');
    const isFrench = b.series === 'translations' && b.id.startsWith('trans-fr-');
    const isPortEylisia = b.series === 'port-eylisia';
    return {
      id: isPortEylisia ? portEylisiaAnchorById[b.id] || b.id : b.id,
      title: b.title,
      subtitle: b.subtitle || b.seriesLabel,
      imprint: isSpanish
        ? 'Edición en Español'
        : isGerman
          ? 'Deutsche Ausgabe'
          : isFrench
            ? 'Édition Française'
            : b.seriesLabel,
      language: isSpanish ? 'es' : isGerman ? 'de' : isFrench ? 'fr' : 'en',
      category: isPortEylisia
        ? 'Techno-Thriller'
        : isSpanish
          ? 'Edición en Español'
          : isGerman
            ? 'Deutsche Ausgabe'
            : isFrench
              ? 'Édition Française'
              : 'Epic Fantasy',
      view: isPortEylisia ? 'port-eylisia' : 'fiction',
      meta: `${b.bookNumber} · ${b.status}${b.isbn ? ` · ISBN ${b.isbn}` : ''}`,
      keywords: `${b.title} ${b.subtitle || ''} ${b.seriesLabel} ${b.synopsis} ${b.isbn || ''} ${allIsbnText} ${b.asin || ''} ${isPortEylisia ? 'port eylisia techno-thriller cj green maritime floating port cole mercer callum reid law of salvage' : ''}`.toLowerCase(),
    };
  });

  const nonfiction: SearchableItem[] = NONFICTION_CATALOG.map((b) => {
    const allIsbnText = b.isbns ? b.isbns.map((i) => i.value).join(' ') : '';
    return {
      id: b.id,
      title: b.title,
      subtitle: b.subtitle,
      imprint: 'The Clanker Series',
      category: 'Nonfiction (Clanker)',
      view: 'nonfiction',
      meta: `${b.bookNumber} · ${b.status}${b.isbn ? ` · ISBN ${b.isbn}` : ''}`,
      keywords: `${b.title} ${b.subtitle} ${b.synopsis} ${b.isbn || ''} ${allIsbnText} ${b.asin || ''} clanker science kitchen ai gemini`.toLowerCase(),
    };
  });

  const companions: SearchableItem[] = COMICS_CATALOG.filter(
    (c) => !c.linkedFictionId && c.id !== 'comp-clanker'
  ).map((c) => {
    const targetView: ViewId =
      c.id.includes('eylisia')
        ? 'port-eylisia'
        : c.id.includes('ledger')
          ? 'gilded-ledger'
          : 'fiction';
    return {
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      imprint: 'Coloring & Story Companions',
      language: c.language || 'en',
      category: 'Coloring & Companions',
      view: targetView,
      meta: `${c.status}${c.isbn ? ` · ISBN ${c.isbn}` : ''}`,
      keywords: `${c.title} ${c.subtitle} ${c.synopsis} ${c.isbn || ''} coloring companion 16-color port eylisia gilded ledger`.toLowerCase(),
    };
  });

  const games: SearchableItem[] = UNBROKEN_GAMES.map((g) => ({
    id: g.id,
    title: g.title,
    subtitle: g.subtitle,
    imprint: 'Unbroken Interactive',
    category: 'Interactive Games',
    view: 'games',
    meta: `${g.category} · ${g.domainLabel}`,
    keywords: `${g.title} ${g.subtitle} ${g.category} ${g.domainLabel} ${g.shortDescription} ${g.featurePills.join(' ')} ${g.controls} game browser`.toLowerCase(),
  }));

  const learning: SearchableItem[] = WORKBOOKS_CATALOG.map((w) => {
    const allIsbnText = w.isbns ? w.isbns.map((i) => i.value).join(' ') : '';
    return {
      id: w.id,
      title: w.title,
      subtitle: w.subtitle,
      imprint: 'Unbroken Learning',
      category: 'K–12 Science & POs',
      view: 'learning',
      meta: `${w.grade} ${w.subject} · $${w.price.toFixed(2)}${w.isbn ? ` · ISBN ${w.isbn}` : ''}`,
      keywords: `${w.title} ${w.subtitle} ${w.grade} ${w.subject} ${w.isbn || ''} ${allIsbnText} ${w.asin || ''} azsci esa classwallet flipbook workbook teacher guide cer`.toLowerCase(),
    };
  });

  const clankerColoringSearchItem: SearchableItem = {
    id: 'clanker-coloring-companion',
    title: 'Hey Clanker! The Official Workshop & Science Coloring Companion',
    subtitle: '60 Hands-On Scenes, Inventions, Rubber Ducks & 16-Color Guides from the Clanker Series',
    imprint: 'The Clanker Series · Unbroken Learning',
    category: 'Coloring & Companions',
    view: 'clanker-coloring',
    meta: '8.5" x 11" · 126 Pages · Ages 4–17 · $15.99 · ISBN 979-8-953160-58-2',
    keywords:
      'hey clanker official workshop science coloring companion rubber ducks 16-color crayon box 979-8-953160-58-2 b0hvzgksj1 doubling staircase prize cart road trip stem ai literacy ages 4-17 homeschool classroom printable sample pdf'.toLowerCase(),
  };

  const prequels: SearchableItem[] = PREQUEL_VAULT_DATA.map((p) => ({
    id: `prequel-${p.id}`,
    title: p.title,
    subtitle: p.pairing,
    imprint: 'Prequel Chronicles · The Unbroken Mark',
    language: 'en',
    category: 'Prequel Chronicles',
    view: 'fiction',
    meta: `Book ${p.id} · Free Reader Magnet · ${p.group}`,
    keywords: `prequel chronicle ${p.id} book ${p.id} ${p.title} ${p.pairing} ${p.group} ${p.blurb} reader vault free novelette epub unbroken mark foundation stones fiction`.toLowerCase(),
  }));

  const seriesMagnets: SearchableItem[] = SERIES_READER_MAGNETS.map((m) => ({
    id: m.id,
    title: m.title,
    subtitle: m.subtitle,
    imprint: `Free Reader Magnet · ${m.seriesLabel}`,
    language: 'en',
    category: 'Prequel Chronicles',
    view:
      m.seriesId === 'gilded-ledger'
        ? 'gilded-ledger'
        : m.seriesId === 'port-eylisia'
          ? 'port-eylisia'
          : m.seriesId === 'hey-clanker'
            ? 'nonfiction'
            : 'vault',
    meta: `${m.orderLabel} · Free EPUB ($0.00)`,
    keywords: `free reader magnet prequel field guide epub ${m.orderLabel} ${m.title} ${m.subtitle} ${m.seriesLabel} ${m.pairing} ${m.blurb}`.toLowerCase(),
  }));

  const authorProfileSearchItem: SearchableItem = {
    id: 'author-cj-green',
    title: 'CJ GREEN — Author Spotlight',
    subtitle: 'Arizona Educator, Husband, Coach & Founder of Unbroken Press',
    imprint: 'Unbroken Press · Author Spotlight',
    language: 'en',
    category: 'Epic Fantasy',
    view: 'author',
    meta: 'Author Spotlight · /author',
    keywords:
      'cj green cameron green author spotlight founder educator teacher coach arizona sonoran desert unbroken press virtues community win-win-win unbroken mark port eylisia gilded ledger hey clanker'.toLowerCase(),
  };

  const narratorProfileSearchItem: SearchableItem = {
    id: 'narrator-ec-hart',
    title: 'EC Hart — Featured Narrator Editorial Profile',
    subtitle: 'Audiobook Narrator & Voice Actor · Voice of The Unbroken Mark & Valmont Season 3',
    imprint: 'Unbroken Press Audio · Featured Narrator',
    language: 'en',
    category: 'Epic Fantasy',
    view: 'narrator-ec-hart',
    meta: 'Editorial Profile · Audible · ACX · Linktree',
    keywords:
      'ec hart eli narrator audiobook voice actor unbroken mark unbroken uncrowned chainbreak honest mark audible acx linktree valmont black raven chronicles leslie chuckles simon izzy grok gollum easter egg booking b0ht4hzw13 b0hyl54m27'.toLowerCase(),
  };

  return [
    ...fiction,
    authorProfileSearchItem,
    narratorProfileSearchItem,
    ...prequels,
    ...seriesMagnets,
    ...nonfiction,
    clankerColoringSearchItem,
    ...companions,
    ...games,
    ...learning,
  ];
}
