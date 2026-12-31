// ============================================================================
// CONFIGURABLE STORE & SAMPLE LINKS (1-LINE EDITING)
// ============================================================================
export const CLANKER_COLORING_BUY_URL: string = 'https://www.amazon.com/dp/B0HVZGKSJ1';
export const CLANKER_COLORING_SAMPLE_PDF_URL =
  '/assets/aistudio/Hey_Clanker_Coloring_Companion_Website_Sample_Excerpt-v3_8a0193db.pdf';

export const CLANKER_COLORING_COVER_URL =
  '/assets/aistudio/Hey_Clanker_Coloring_Companion_Front_Cover_Web.jpg';

export const CLANKER_COLORING_BLUEPRINT_IMG_URL =
  '/images/clanker-coloring/bonus-blueprint.jpg';

export const CLANKER_COLORING_PROMO_VIDEO_URL =
  '/assets/aistudio/Hey_Clanker_Coloring_Book_FB_Ad_15s_9x16_59d31806.mp4';

export interface WorkshopCrayonColor {
  id: string;
  name: string;
  shortLabel: string;
  hex: string;
  group: 'Warm Reds & Golds' | 'Greens & Cool Blues' | 'Purples & Skin Tones' | 'Earth & Workshop Metals';
  lightText?: boolean;
}

export interface ColoringGuideStep {
  element: string;
  guidance: string;
}

export interface SampleSpreadTab {
  id: 'scene-16' | 'scene-26' | 'scene-47';
  tabLabel: string;
  sceneHeader: string;
  title: string;
  pagesLabel: string;
  whereItAppears: string;
  whatIsHappening: string;
  coloringGuide: ColoringGuideStep[];
  paletteChips: string[];
  plateImageUrl: string;
  plateImageAlt: string;
}

export const CLANKER_COLORING_META = {
  eyebrow: 'UNBROKEN PRESS LLC • THE CLANKER SERIES OFFICIAL COMPANION',
  statusLine: '8.5" x 11" TRADE PAPERBACK • 126 PAGES • AGES 4–17 • $15.99 USD',
  title: 'HEY CLANKER! THE OFFICIAL WORKSHOP & SCIENCE COLORING COMPANION',
  subtitle:
    '60 Hands-On Scenes, Inventions, Rubber Ducks & 16-Color Guides from the Clanker Series',
  authorImprint: 'CJ Green • Unbroken Press LLC (Phoenix, Arizona)',
  isbn13: '979-8-953160-58-2',
  asin: 'B0HVZGKSJ1',
  priceDisplay: '$15.99 USD',
  shortHook:
    'Step inside Room C105 with Clanker, Mr. Green, Mrs. Green, Maya, Leo, and twenty costumed rubber ducks across 60 hands-on science and workshop coloring adventures built for a classic 16-color box of crayons!',
  leadCallout:
    'Grab your crayons, pop the hood, and step inside the Room C105 workshop!',
  descriptionParagraphs: [
    'What happens when a friendly riveted tin robot teams up with an eighth-grade Arizona science teacher, a sixth-grade math teacher, two curious student makers, and a squadron of twenty costumed rubber ducks? You get sixty unforgettable, screen-free adventures into how everyday machines, real-world science, and modern AI actually work.',
    "Bringing to life the favorite analogies, classroom experiments, road-trip memories, and working-class wisdom of Don't Blame the Clanker and Hey Clanker?, Hey Clanker! The Official Workshop & Science Coloring Companion turns big questions about technology into joyful, hands-on family and classroom conversations.",
    'Every two-page spread pairs an engaging left-page story and element-by-element coloring guide with a bold, crisp right-page illustration printed on sturdy 70lb bright white paper. Better yet, the entire book is engineered around a classic 16-color box of crayons or colored pencils, so kids, parents, and teachers never have to hunt for fifty mystery shades just to bring the workshop to life.',
  ],
  insideFeatures: [
    {
      heading: '60 Mirrored Story & Coloring Spreads',
      body: "Left-page 'Where It Appears' book connections and kid-friendly science guides sit directly across from full-page, zero-shading coloring plates.",
    },
    {
      heading: 'Built for a Classic 16-Color Crayon Box',
      body: 'Open with a hands-on 16-Color Swatch Test Chart and use convenient crayon checklist chips at the bottom of every scene guide.',
    },
    {
      heading: 'Real Science, Everyday Tools & Big Laughs',
      body: "Count the R's in a giant garden strawberry, check a desert sidewalk water meter, stack a sky-high doubling staircase, repair a bubbling restaurant dish-machine, cruise 48,000 miles of national park highways, and practice the Four-Pillar Playbook.",
    },
    {
      heading: 'Bonus Maker Back Matter',
      body: 'Finish all sixty scenes to earn your colorable Official Master Builder Certificate and sketch your own invention on the Design Your Own Clanker Helper! blueprint page.',
    },
    {
      heading: 'Family, Homeschool & Classroom Friendly',
      body: 'Includes explicit permission for families, homeschoolers, and classroom teachers to photocopy individual coloring plates from a purchased copy for non-commercial personal or single-classroom activities.',
    },
  ],
  specs: [
    { label: 'Series', value: 'The Clanker Series (Official Coloring & Activity Companion)' },
    { label: 'Author & Creator', value: 'CJ Green' },
    { label: 'Publisher', value: 'Unbroken Press LLC (Phoenix, Arizona)' },
    { label: 'Print ISBN-13', value: '979-8-953160-58-2', isIsbn: true },
    { label: 'Amazon ASIN', value: 'B0HVZGKSJ1', isIsbn: true },
    { label: 'Trim Size', value: '8.5" x 11" (Portrait)' },
    { label: 'Page Count', value: '126 Pages (60 Illustrated Spreads + Front & Back Matter)' },
    { label: 'Paper & Finish', value: '70lb Bright White Uncoated Interior / Matte Paperback Cover' },
    { label: 'Recommended Audience', value: 'Ages 4 to 17, Kids, Parents, Homeschoolers & Classrooms' },
    { label: 'Retail Price', value: '$15.99 USD' },
  ],
};

export const THREE_WORKSHOP_CREEDS = [
  "1. DON'T BLAME THE TOOL: GUIDE IT WITH HONEST HANDS!",
  "2. UNBROKEN DOESN'T MEAN NEVER BROKEN: IT MEANS REPAIRED WITH GOLD!",
  '3. REAL TOOLS WITH EDGES BEAT THE ALGORITHM EVERY TIME!',
];

export const CLASSIC_16_CRAYON_COLORS: WorkshopCrayonColor[] = [
  { id: 'red', name: 'Red', shortLabel: 'Red', hex: '#D92626', group: 'Warm Reds & Golds', lightText: true },
  { id: 'red-orange', name: 'Red-Orange', shortLabel: 'Red-Orange', hex: '#E85426', group: 'Warm Reds & Golds', lightText: true },
  { id: 'orange', name: 'Orange', shortLabel: 'Orange', hex: '#F2851D', group: 'Warm Reds & Golds', lightText: false },
  { id: 'yellow', name: 'Yellow', shortLabel: 'Yellow', hex: '#FACC15', group: 'Warm Reds & Golds', lightText: false },
  { id: 'yellow-green', name: 'Yellow-Green', shortLabel: 'Yellow-Green', hex: '#94C93D', group: 'Greens & Cool Blues', lightText: false },
  { id: 'green', name: 'Green', shortLabel: 'Green', hex: '#1F9D55', group: 'Greens & Cool Blues', lightText: true },
  { id: 'blue-green', name: 'Blue-Green', shortLabel: 'Blue-Green', hex: '#139A9A', group: 'Greens & Cool Blues', lightText: true },
  { id: 'blue', name: 'Blue', shortLabel: 'Blue', hex: '#2563EB', group: 'Greens & Cool Blues', lightText: true },
  { id: 'violet', name: 'Violet (Purple)', shortLabel: 'Violet', hex: '#7C3AED', group: 'Purples & Skin Tones', lightText: true },
  { id: 'pink', name: 'Pink', shortLabel: 'Pink', hex: '#F472B6', group: 'Purples & Skin Tones', lightText: false },
  { id: 'peach', name: 'Peach', shortLabel: 'Peach', hex: '#FBCBA4', group: 'Purples & Skin Tones', lightText: false },
  { id: 'tan', name: 'Tan', shortLabel: 'Tan', hex: '#D2A679', group: 'Earth & Workshop Metals', lightText: false },
  { id: 'brown', name: 'Brown', shortLabel: 'Brown', hex: '#7B4A24', group: 'Earth & Workshop Metals', lightText: true },
  { id: 'gray', name: 'Gray', shortLabel: 'Gray', hex: '#8892A0', group: 'Earth & Workshop Metals', lightText: true },
  { id: 'white', name: 'White', shortLabel: 'White', hex: '#FFFFFF', group: 'Purples & Skin Tones', lightText: false },
  { id: 'black', name: 'Black', shortLabel: 'Black', hex: '#18181B', group: 'Earth & Workshop Metals', lightText: true },
];

export const COLOR_HEX_BY_CHIP_NAME: Record<string, string> = {
  Red: '#D92626',
  'Red-Orange': '#E85426',
  Orange: '#F2851D',
  Yellow: '#FACC15',
  'Yellow-Green': '#94C93D',
  Green: '#1F9D55',
  'Blue-Green': '#139A9A',
  Blue: '#2563EB',
  Violet: '#7C3AED',
  'Violet (Purple)': '#7C3AED',
  Pink: '#F472B6',
  Peach: '#FBCBA4',
  Tan: '#D2A679',
  Brown: '#7B4A24',
  Gray: '#8892A0',
  White: '#FFFFFF',
  Black: '#18181B',
};

export const SAMPLE_SPREAD_TABS: SampleSpreadTab[] = [
  {
    id: 'scene-16',
    tabLabel: 'Scene 16: Doubling Staircase',
    sceneHeader: 'SCENE 16 OF 60 • WORKSHOP & SCIENCE STORY GUIDE',
    title: 'THE DOUBLING STAIRCASE CLIFF',
    pagesLabel: 'Pages 34-35',
    whereItAppears:
      "Don't Blame the Clanker, Chapter 6 (Exponential Growth & The Chessboard Doubling Surprise)",
    whatIsHappening:
      'One block, then two, then four, then eight, then sixteen... whoa! When something doubles at every single step, it looks tiny and harmless at first, then suddenly rockets straight up to the workshop rafters like a skyscraper cliff! While Clanker stacks the doubling wooden blocks sky-high, a brave little goggle-wearing rubber duck floats safely down beside the tower under a striped parachute.',
    coloringGuide: [
      {
        element: 'Doubling Block Staircase',
        guidance:
          'Color each step column a fresh crayon shade: Green (1), Blue (2), Violet (Purple) (4), Orange (8), and Red and Yellow alternating up the giant 16-block tower!',
      },
      {
        element: 'Parachuting Rubber Duck',
        guidance:
          'Color the duck bright Yellow with an Orange bill, Blue-Green goggles, and a Red and White striped parachute canopy.',
      },
      {
        element: 'Clanker & His Apron',
        guidance:
          "Shade Clanker's riveted tin body Gray, his chest clockwork gears Yellow, and his shop apron Tan.",
      },
      {
        element: 'Workshop Floor & Rafters',
        guidance:
          'Color the wooden rafters and workbench planks warm Brown and Tan.',
      },
    ],
    paletteChips: [
      'Green',
      'Blue',
      'Violet',
      'Orange',
      'Red',
      'Yellow',
      'Blue-Green',
      'White',
      'Gray',
      'Tan',
      'Brown',
    ],
    plateImageUrl: '/images/clanker-coloring/scene16-plate.jpg',
    plateImageAlt:
      'Scene 16 Coloring Plate (Page 35): Clanker stacking a doubling staircase of wooden blocks beside a parachuting rubber duck',
  },
  {
    id: 'scene-26',
    tabLabel: 'Scene 26: Prize-Cart Mix-Up',
    sceneHeader: 'SCENE 26 OF 60 • WORKSHOP & SCIENCE STORY GUIDE',
    title: 'THE LUNCHTIME PRIZE-CART MIX-UP',
    pagesLabel: 'Pages 54-55',
    whereItAppears:
      'Hey Clanker?, Chapter 2 (When Good-Hearted Rewards Backfire in Class)',
    whatIsHappening:
      "Rumble-rumble-squeak! Just when every teacher has finally restored calm focus after lunch, a cheerful rolling school prize cart overflowing with bouncy gel cubes, rubber balls, and star tokens zooms right past Mrs. Green's classroom door! Peeking out in her cozy cardigan beside a costumed hallway duck, Mrs. Green can only laugh at the funny school-day timing.",
    coloringGuide: [
      {
        element: 'Rolling School Prize Cart',
        guidance:
          'Shade the two-tier metal cart Gray and Blue, and color the overflowing bouncy cubes, balls, and star tokens bright Red, Yellow, Green, Blue-Green, and Pink.',
      },
      {
        element: 'Mrs. Green',
        guidance:
          'Color her patterned cardigan Violet (Purple) and Pink over a White collared shirt, with Yellow and White hair accented by graceful Gray temple streaks and Peach skin.',
      },
      {
        element: 'Hallway Shelf Duck',
        guidance:
          'Make the spectator duck bright Yellow with an Orange bill and a Blue detective cap.',
      },
      {
        element: 'School Lockers & Hallway Trim',
        guidance:
          'Alternate Blue-Green and Tan across the neat hallway lockers and classroom doorframe.',
      },
    ],
    paletteChips: [
      'Gray',
      'White',
      'Blue',
      'Red',
      'Yellow',
      'Green',
      'Blue-Green',
      'Pink',
      'Violet',
      'Peach',
      'Orange',
      'Tan',
    ],
    plateImageUrl: '/images/clanker-coloring/scene26-plate.jpg',
    plateImageAlt:
      'Scene 26 Coloring Plate (Page 55): Mrs. Green waving from her classroom doorway as a rolling prize cart zooms past a hallway duck',
  },
  {
    id: 'scene-47',
    tabLabel: 'Scene 47: National Park Road Trip',
    sceneHeader: 'SCENE 47 OF 60 • WORKSHOP & SCIENCE STORY GUIDE',
    title: 'THE 48,000-MILE NATIONAL PARK ROAD TRIP',
    pagesLabel: 'Pages 96-97',
    whereItAppears:
      "Don't Blame the Clanker & Hey Clanker? (Family Road-Trip Bio: Seeing the Real Map Mile by Mile)",
    whatIsHappening:
      'Forty-eight thousand miles of open highway can teach you more about wonder than forty-eight million pixels on a phone! Winding down a scenic park road with gear strapped to the roof, this cheerful family camper van cruises past a towering red-rock desert arch, giant sequoia pines, a steaming geyser, and a wooden milestone signpost hung with explorer park badges!',
    coloringGuide: [
      {
        element: 'Family Camper Van & Roof Gear',
        guidance:
          'Color the classic road-trip van Blue-Green and White with Orange and Red suitcases strapped securely up top!',
      },
      {
        element: 'Red-Rock Arch & Giant Sequoias',
        guidance:
          'Layer the natural stone arch in Red-Orange, Orange, and Tan, and color the towering forest trees deep Green and Brown.',
      },
      {
        element: 'Steaming Park Geyser',
        guidance:
          'Tint the erupting geyser spray Blue and White against Gray mineral rocks.',
      },
      {
        element: 'Wooden Signpost & Park Shield Badges',
        guidance:
          'Shade the timber post Brown and fill the cactus, mountain, and pine badges in Yellow, Green, and Violet (Purple).',
      },
    ],
    paletteChips: [
      'Blue-Green',
      'White',
      'Orange',
      'Red',
      'Red-Orange',
      'Tan',
      'Green',
      'Brown',
      'Blue',
      'Gray',
      'Yellow',
      'Violet',
    ],
    plateImageUrl: '/images/clanker-coloring/scene47-plate.jpg',
    plateImageAlt:
      'Scene 47 Coloring Plate (Page 97): Family camper van winding past a red-rock arch, giant sequoia pines, steaming geyser, and park badge signpost',
  },
];

export interface ClankerSamplePdfPage {
  pageNumber: number;
  label: string;
  caption: string;
  imageUrl: string;
}

export const CLANKER_SAMPLE_PDF_PAGES: ClankerSamplePdfPage[] = [
  {
    pageNumber: 1,
    label: 'Page 1: Front Cover',
    caption: 'Official Front Cover: Hey Clanker! The Official Workshop & Science Coloring Companion',
    imageUrl: CLANKER_COLORING_COVER_URL,
  },
  {
    pageNumber: 2,
    label: 'Page 2: Title & Colophon',
    caption: 'Title Page & Arch Colophon ("This Coloring Book Belongs To")',
    imageUrl: '/images/clanker-coloring/page02-title.jpg',
  },
  {
    pageNumber: 3,
    label: 'Page 3: 16-Color Chart',
    caption: 'Test Your 16 Workshop Colors & Three Workshop Creeds (Interior Page 3)',
    imageUrl: '/images/clanker-coloring/page03-swatches-creeds.jpg',
  },
  {
    pageNumber: 4,
    label: 'Page 4: Scene 16 Guide',
    caption: 'Scene 16 of 60: The Doubling Staircase Cliff (Story Guide, Page 34)',
    imageUrl: '/images/clanker-coloring/page04-scene16-guide.jpg',
  },
  {
    pageNumber: 5,
    label: 'Page 5: Scene 16 Plate',
    caption: 'Scene 16 of 60: The Doubling Staircase Cliff (Coloring Plate, Page 35)',
    imageUrl: '/images/clanker-coloring/scene16-plate.jpg',
  },
  {
    pageNumber: 6,
    label: 'Page 6: Scene 26 Guide',
    caption: 'Scene 26 of 60: The Lunchtime Prize-Cart Mix-Up (Story Guide, Page 54)',
    imageUrl: '/images/clanker-coloring/page06-scene26-guide.jpg',
  },
  {
    pageNumber: 7,
    label: 'Page 7: Scene 26 Plate',
    caption: 'Scene 26 of 60: The Lunchtime Prize-Cart Mix-Up (Coloring Plate, Page 55)',
    imageUrl: '/images/clanker-coloring/scene26-plate.jpg',
  },
  {
    pageNumber: 8,
    label: 'Page 8: Scene 47 Guide',
    caption: 'Scene 47 of 60: The 48,000-Mile National Park Road Trip (Story Guide, Page 96)',
    imageUrl: '/images/clanker-coloring/page08-scene47-guide.jpg',
  },
  {
    pageNumber: 9,
    label: 'Page 9: Scene 47 Plate',
    caption: 'Scene 47 of 60: The 48,000-Mile National Park Road Trip (Coloring Plate, Page 97)',
    imageUrl: '/images/clanker-coloring/scene47-plate.jpg',
  },
  {
    pageNumber: 10,
    label: 'Page 10: Maker Blueprint',
    caption: 'Bonus Maker Blueprint: Design Your Own Clanker Helper! (Page 125)',
    imageUrl: CLANKER_COLORING_BLUEPRINT_IMG_URL,
  },
];
