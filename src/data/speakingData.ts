export const SPEAKING_INQUIRY_EMAIL = 'cjgreen@unbrokenpress.com';
export const SPEAKING_WEBHOOK_URL = '';
export const SPEAKER_ONE_SHEET_PDF_URL =
  '/assets/aistudio/CJ_and_Sandra_Green_Speaker_One_Sheet_Unbroken_Press_d3283e75.pdf';
export const SPEAKER_ONE_SHEET_PREVIEW_IMG_URL =
  '/images/speaking/speaker-one-sheet-preview.jpg';

export const PROCUREMENT_TRUST_ITEMS: string[] = [
  'Active Public-School Educators & Published Authors',
  'Solo Keynote or Dynamic Husband-and-Wife Duo Format',
  'School District PO & W-9 Ready • Arizona ESA / ClassWallet Educational Materials Vendor (Itemized Invoice & DirectPay Ready)',
  'Custom All-Staff Book Bundles Available',
];

export interface KeynoteProgram {
  id: string;
  numberLabel: string;
  title: string;
  topicOptionValue: string;
  bestFor: string;
  overview: string;
  takeaways: string[];
}

export const SIGNATURE_KEYNOTES: KeynoteProgram[] = [
  {
    id: 'keynote-clanker',
    numberLabel: 'Keynote 01',
    title: "Don't Blame the Clanker: The 90/10 Human Workbench in the Age of AI",
    topicOptionValue: "Don't Blame the Clanker: The 90/10 Human Workbench in the Age of AI",
    bestFor:
      'School District Opening Convocations, Corporate Annual Kickoffs, Association Plenaries & Tech-Readiness Town Halls (45 to 60 Minutes)',
    overview:
      "Inspired by the acclaimed Clanker Nonfiction Series, this lively, laugh-out-loud two-voice keynote cuts straight through both AI panic and Silicon Valley hype. Using unforgettable everyday analogies, live Socratic banter, and real stories from Title I classrooms and commercial dish pits, CJ and Sandra show educators and business teams how to keep human judgment, craft, and ethics firmly in the driver's seat (the 90%) while putting modern tools to work on repetitive busywork (the 10%).",
    takeaways: [
      "Practical 'Pop-the-Hood' literacy that replaces AI anxiety with calm, ethical confidence.",
      "How to spot automated 'slop' and protect authentic human relationships in schools and workplaces.",
      'Three Monday-morning workflows that save hours without sacrificing professional rigor.',
    ],
  },
  {
    id: 'keynote-ceiling',
    numberLabel: 'Keynote 02',
    title: 'Holding Up the Ceiling Together: Grit, Mano Vuelta & High-Trust Culture',
    topicOptionValue: 'Holding Up the Ceiling Together: Grit, Mano Vuelta & High-Trust Culture',
    bestFor:
      'Back-to-School All-Staff Welcome Addresses, Leadership Offsites, First-Year Teacher Inductions & Operations Teams (45 to 60 Minutes)',
    overview:
      "Opening-week teams do not need hollow corporate buzzwords; they need to feel seen, respected, and reconnected to why their work matters. Drawing on forty-eight thousand miles of cross-country exploration, blue-collar service roots, and decades of turning diverse classrooms into high-performing teams, CJ and Sandra deliver an energizing, heartfelt address on 'Mano Vuelta' (the returned hand): how shared weight, clear expectations, and everyday humor carry an organization through its toughest seasons.",
    takeaways: [
      'Proven culture resets for combatting mid-year burnout and isolation across campuses and departments.',
      'Why high standards and warm human grace reinforce each other rather than compete.',
      'Actionable daily habits that build immediate trust from the front office to the front line.',
    ],
  },
  {
    id: 'keynote-edges',
    numberLabel: 'Keynote 03',
    title: 'Real Tools With Real Edges: Sparking Curiosity, Grit & Focus in a Screen-Saturated World',
    topicOptionValue: 'Real Tools With Real Edges: Sparking Curiosity & Focus',
    bestFor:
      'K-12 Professional Development Summits, STEM & Curriculum Conferences, Parent/Community Nights & Education Foundations (60 Minutes + Optional Breakout)',
    overview:
      'How do we get students and teams off passive glass and back into active problem-solving? Blending 8th-grade science lab routines, 6th-grade accelerated math strategies, and tactile hands-on systems, Sandra and CJ share battle-tested ways to rebuild attention spans, productive struggle, and joyful curiosity.',
    takeaways: [
      'Five-minute high-engagement routines that work without Wi-Fi or expensive software.',
      'Structuring productive friction so learners and teams take ownership of hard problems.',
      'Optional afternoon breakout workshop available for instructional leaders and department teams.',
    ],
  },
];

export interface SpeakerBio {
  name: string;
  roleLine: string;
  bio: string;
}

export const SPEAKER_BIOS: SpeakerBio[] = [
  {
    name: 'CJ Green (Cameron Green)',
    roleLine: 'Author · Managing Member, Unbroken Press LLC · 8th-Grade Title I Science Educator',
    bio: 'Author, Managing Member of Unbroken Press LLC, and active 8th-grade Title I public-school science educator in Phoenix, Arizona. Before entering the classroom, Cameron spent 25 years in restaurant kitchens, commercial operations, and field troubleshooting, bringing rare blue-collar clarity and storytelling warmth to every stage.',
  },
  {
    name: 'Sandra Green',
    roleLine: '6th-Grade Accelerated Mathematics Educator · Co-Founder, Unbroken Press LLC',
    bio: 'Active 6th-grade accelerated mathematics educator, Co-Founder of Unbroken Press LLC, and master of classroom culture, structured thinking, and turning complex concepts into joyful wins (often assisted by her legendary classroom squadron of twenty costumed rubber ducks).',
  },
];

export const EVENT_TYPE_OPTIONS: string[] = [
  'School District Opening Convocation / All-Staff Welcome Back',
  'District or Campus Professional Development (PD) / In-Service Day',
  'Corporate Annual Kickoff / All-Hands Town Hall',
  'Education or Industry Association Conference Plenary',
  'Leadership Offsite / Fireside Dialogue',
  'Virtual / Livestream Keynote',
];

export const AUDIENCE_SIZE_OPTIONS: string[] = [
  'Under 100',
  '100 to 300',
  '300 to 750',
  '750 to 1,500+',
  'Multiple Sessions',
];

export const PRESENTATION_FORMAT_OPTIONS: string[] = [
  '60-Minute Co-Presented Keynote (CJ & Sandra Green Duo)',
  '60-Minute Solo Keynote (CJ Green)',
  'Keynote + Follow-Up Breakout Workshop / Half-Day',
  'Fireside Q&A / Panel Session',
];

export const KEYNOTE_TOPIC_OPTIONS: string[] = [
  "Don't Blame the Clanker: The 90/10 Human Workbench in the Age of AI",
  'Holding Up the Ceiling Together: Grit, Mano Vuelta & High-Trust Culture',
  'Real Tools With Real Edges: Sparking Curiosity & Focus',
  'Custom Topic Tailored to Our Annual Theme',
];

export const BOOK_BUNDLE_YES_OPTION =
  'Yes: Include discounted bulk book pricing in our proposal (100+ copies)';

export const BOOK_BUNDLE_OPTIONS: string[] = [
  BOOK_BUNDLE_YES_OPTION,
  'Possibly: Send options alongside the speaking honorarium',
  'Keynote presentation only',
];

export const HONORARIUM_BUDGET_OPTIONS: string[] = [
  '$3,500 to $5,000 (Local / Arizona Educator Single-Session Tier)',
  '$5,000 to $7,500 (Co-Presented Duo Keynote / Keynote + Workshop Tier)',
  '$7,500 to $12,500+ (Corporate Kickoff / Out-of-State / Full-Day Tier)',
  'District Grant / Title II-A PO: Please Send Formal Written Quote',
];

export const CONTRACTING_METHOD_OPTIONS: string[] = [
  'School District Purchase Order (PO)',
  'Corporate Invoice / ACH / Card',
  'Conference Stipend + Book Buy',
  'Other',
];
