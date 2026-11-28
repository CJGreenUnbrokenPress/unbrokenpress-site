export type GameCategory = 'Edutainment & Classroom' | 'Dark Fantasy Strategy';

export interface UnbrokenGame {
  id: string;
  title: string;
  subtitle: string;
  domainLabel: string;
  playUrl: string;
  bannerUrl: string;
  category: GameCategory;
  audienceTag: string;
  playtime: string;
  controls: string;
  accentGradient: string;
  accentBorder: string;
  buttonClasses: string;
  featurePills: string[];
  shortDescription: string;
  highlights: string[];
  companionBook: {
    label: string;
    title: string;
    url: string;
  };
}

export const UNBROKEN_GAMES: UnbrokenGame[] = [
  {
    id: 'evo-crush',
    title: "Mr. Green's Evo Crush",
    subtitle: '8th Grade Evolution & Genetics Vocabulary Lab',
    domainLabel: 'EvoCrush.com',
    playUrl: 'https://evocrush.com/',
    bannerUrl: '/images/games/evo-crush-banner.jpg',
    category: 'Edutainment & Classroom',
    audienceTag: 'Grades 6–9 STEM & Arcade Puzzle Fans',
    playtime: '5–15 Min Sessions (Level Rush or Free Play)',
    controls: 'Mouse & Mobile Touch + Read-Aloud Audio',
    accentGradient: 'from-emerald-950/90 via-slate-900 to-cyan-950/80',
    accentBorder: 'border-emerald-500/40 hover:border-emerald-400',
    buttonClasses: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950',
    featurePills: [
      'Match-4 Puzzle Arcade',
      '10 Core Genetics & Evolution Terms',
      'Pick-Your-Risk Quiz Stakes',
      'Read-Aloud & Exit Ticket Ready',
      'Top 50 Leaderboard',
    ],
    shortDescription:
      'Chain 4+ matches to trigger Row Blasters, 3×3 Lab Bombs, and up to 4× combo multipliers while mastering 10 essential evolution and genetics concepts. Built with a custom Pick-Your-Risk challenge system, interactive Field Guide, Tricky Pairs drills, Read-Aloud audio support, and a Top 50 leaderboard.',
    highlights: [
      '5 integrated modes: Play Game, Top 50, Field Guide, Tricky Pairs, and Exit Ticket',
      '3-Star mastery tracking across Evolution, Natural Selection, Mutation, Adaptation & more',
      'Pick-Your-Risk stakes from 2-Choice (50/50) up to 5-Choice Max Challenge (+1,000 pts)',
    ],
    companionBook: {
      label: 'Pair with the Official Classroom Workbook',
      title: '8th Grade Science 2-in-1 Flip-Book (AzSCI Test Ready)',
      url: 'https://www.amazon.com/dp/B0HSL3JLVB',
    },
  },
  {
    id: 'living-arch',
    title: 'The Living Arch™: War for the World Engines',
    subtitle: 'Asymmetric 18-Province Dark Fantasy Strategy Game',
    domainLabel: 'Living-Arch.com',
    playUrl: 'https://living-arch.com/',
    bannerUrl: '/images/games/living-arch-banner.jpg',
    category: 'Dark Fantasy Strategy',
    audienceTag: 'Strategy Gamers & Dark Fantasy Readers',
    playtime: '~30 Minutes (12 Seasonal Turns)',
    controls: 'Mouse/Keyboard, Mobile Touch & Gamepad Controller',
    accentGradient: 'from-stone-950 via-zinc-900 to-amber-950/80',
    accentBorder: 'border-amber-500/40 hover:border-amber-400',
    buttonClasses: 'bg-amber-500 hover:bg-amber-400 text-stone-950',
    featurePills: [
      '1P vs. Tactical AI',
      '18 Territories & Deep-Seam Tunnels',
      'Doctrinal RPS + Dice Combat',
      '30-Minute Campaign',
      'Mouse, Touch & Controller Ready',
    ],
    shortDescription:
      "Command either the gilded Keystone citadels of the High Council or the unbreakable Living Arch solidarity of Chainbreak's free crews across an 18-province map of surface haul-roads and subterranean tunnels. Outmaneuver rival AI commanders using Doctrinal Rock-Paper-Scissors stances, polyhedral dice clashes, and thermodynamic supply lines.",
    highlights: [
      'Battle for the Three World Engines: The Heart, Thunder’s Anvil (The Hand), and The Sunken Needle (The Brain)',
      'Asymmetric economies: Silver Tithes & d8 Citadels vs. Honest Marks, Caloric Rations & Conduit Grounding',
      'Full HTML5 Gamepad API controller support alongside mobile touch and desktop hotkeys',
    ],
    companionBook: {
      label: 'Read the Epic Saga Behind the Game',
      title: 'The Living Arch: The Unbroken Mark Omnibus (Books 1–3)',
      url: 'https://www.amazon.com/dp/B0HQWKXH84',
    },
  },
  {
    id: 'brain-blaster',
    title: "Mr. Green's Brain Blaster™",
    subtitle: '2-Minute Genetics Asteroid Blaster & Flashcard Blitz',
    domainLabel: 'BrainsBlaster.com',
    playUrl: 'https://brainsblaster.com/',
    bannerUrl: '/images/games/brain-blaster-banner.jpg',
    category: 'Edutainment & Classroom',
    audienceTag: 'Middle School STEM & Fast-Reflex Arcade Players',
    playtime: '2-Minute Arcade Blitz + Self-Paced Study Deck',
    controls: 'Mouse, Keyboard [Space] & Mobile Touch',
    accentGradient: 'from-indigo-950 via-slate-900 to-fuchsia-950/80',
    accentBorder: 'border-cyan-400/40 hover:border-cyan-300',
    buttonClasses: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950',
    featurePills: [
      '2-Minute DNA Turret Blitz',
      '12 Interactive Genetics Flashcards',
      'Pause-to-Study Clock Freeze',
      'Global Top 50 Leaderboard',
      '100% Free Browser Play',
    ],
    shortDescription:
      'Man the glowing DNA double-helix laser turret and blast the matching genetics asteroids out of the sky before the 2-minute clock hits zero! Stumped mid-wave? Flip over to the built-in 12-card Study Deck—complete with phonetic pronunciations and visual cues—while your game clock freezes automatically.',
    highlights: [
      'Automatic Pause-to-Study clock freeze lets students review alleles, gametes & chromosomes mid-match',
      'Phonetic syllable guides and visual memory cues built into all 12 flippable study cards',
      'Classic 3-letter arcade initials plus optional Google Sign-In for Global Top 50 rankings',
    ],
    companionBook: {
      label: 'Explore the Brain Science & Classroom Tools',
      title: 'Hey Clanker? & Unbroken Learning Flip-Books',
      url: 'https://www.amazon.com/dp/B0HPY59FY8',
    },
  },
];
