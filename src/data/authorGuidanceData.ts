export const AUTHOR_INTAKE_EMAIL = 'cjgreen@unbrokenpress.com';
export const AUTHOR_INTAKE_WEBHOOK_URL = '';

export interface CollaborationWay {
  id: string;
  numberLabel: string;
  title: string;
  rateLine: string;
  description: string;
  ownershipPromise?: string;
  ownershipNoteTitle?: string;
  ownershipNoteBody?: string;
  groundRules?: string[];
  examplePartnerSlug?: string;
}

export const COLLABORATION_WAYS: CollaborationWay[] = [
  {
    id: 'way-coaching',
    numberLabel: 'Way 1',
    title: 'A Friendly Ear: 1-on-1 Coaching & Practical Advice',
    rateLine: 'Free 30-Minute Fit Chat first · $80 / hour thereafter if you want ongoing sessions',
    description:
      'Sometimes you do not need anyone to take over your files. You just want an honest partner to talk through what we have seen work, what tends to flop, and which steps come first across editing, formatting, pricing, KDP, and IngramSpark.',
    ownershipPromise:
      'Zero strings attached. You keep 100% of your copyright, your accounts, and your royalties.',
  },
  {
    id: 'way-setup',
    numberLabel: 'Way 2',
    title: 'Collaborative Setup: Helping You Build Your Own Independent Press Foundation',
    rateLine:
      '$400 to $800 flat fee (agreed upfront depending on book complexity, after your free 30-minute chat)',
    description:
      'If formatting margins, bleed wraps, barcodes, and distributor dashboards feel overwhelming, we can roll up our sleeves alongside you to prepare your print-ready interior and cover files and guide you through setting up your own accounts ($400 for straightforward prose books; up to $800 for illustrated titles, 8.5" x 11" workbooks, or multi-format releases).',
    ownershipNoteTitle: 'Why You Buy Your Own ISBNs',
    ownershipNoteBody:
      'In this collaborative setup, please know upfront that you will be responsible for purchasing your own ISBNs directly from Bowker (or choosing free platform ISBNs) inside your own accounts. We insist on doing it this way for YOUR protection: whoever buys the ISBN is listed as the official Publisher of Record, so owning your own ISBNs guarantees you retain 100% of your independent press identity, 100% of your rights, and 100% of every royalty dollar your books earn.',
  },
  {
    id: 'way-resident-webpage',
    numberLabel: 'Way 3',
    title: 'Cooperative Home Base: A Resident Independent Press Webpage on unbrokenpress.com',
    rateLine:
      '$300 one-time setup · $0 going forward (includes up to 4 edits per year; $50 per extra edit)',
    description:
      'Many new independent authors want a clean, professional home page for their books and their own press name without getting stuck paying $250+ every year for website subscriptions and tech upkeep. In a friendly cooperative spirit, we can build and host a dedicated full-page showcase for your own independent press or author catalog right here under unbrokenpress.com (for example, unbrokenpress.com/#partners/your-press-name), plus share a partner link from our site to yours.',
    groundRules: [
      '$300 one-time build fee for your custom full-page press showcase, and $0 recurring annual hosting fees going forward for as long as unbrokenpress.com operates (with family-friendly/community content standards).',
      'Includes up to 4 updates or edits per calendar year at no charge (such as adding a new release, swapping a cover, or updating blurbs and links; annual edits reset each year).',
      '$50 per additional edit or page addition if you ever need more than 4 updates in a single year.',
      '100% your own press: Your page celebrates your own author or independent press name in friendly cooperation with Unbroken Press, and every buy button links straight to your own retail listings so you keep 100% of your book sales.',
    ],
    examplePartnerSlug: 'your-press-name',
  },
];

export const JOURNEY_STAGE_OPTIONS: string[] = [
  'Brand-new writer hoping to publish my very first book',
  'Started trying to format or upload on my own and got stuck',
  'Published 1 or 2 books before and looking for a friendly collaborator to help me grow',
  'Independent author mainly interested in the $300 cooperative Resident Webpage',
];

export const GENRE_OPTIONS: string[] = [
  'Fantasy / Sci-Fi',
  'General Fiction / Mystery / Thriller',
  'Romance',
  'Nonfiction / Memoir',
  "Children's / Coloring / Activity Book",
  'Classroom / Educational Workbook',
  'Poetry / Other',
];

export const FORMAT_OPTIONS: string[] = [
  'Kindle eBook',
  'Paperback',
  'Hardcover',
  'Audiobook',
  'Still figuring that out',
];

export const MANUSCRIPT_STAGE_OPTIONS: string[] = [
  'Still writing or outlining my first draft',
  'First draft is finished, working through revisions/editing',
  'Manuscript is edited and finished in Word or Google Docs, ready for book formatting',
  'Files are mostly built (or book is live), just stuck on technical hurdles or looking for a webpage',
];

export const EDITING_SO_FAR_OPTIONS: string[] = [
  'Self-edited',
  'Shared with beta readers/friends',
  'Professionally edited/proofread',
  'Not edited yet',
];

export const COVER_VISUALS_OPTIONS: string[] = [
  'Have finished cover files',
  'Have front cover image only (need full-wrap print cover)',
  'Still figuring out cover art',
  'Book includes interior illustrations/tables',
];

export const RESIDENT_WEBPAGE_HELP_LABEL =
  'Cooperative Resident Press / Author Webpage on unbrokenpress.com ($300 one-time, $0 ongoing, 4 edits/yr included, $50 per extra edit)';

export const HELP_NEEDED_OPTIONS: string[] = [
  'Start with the Free 30-Minute Friendly Chat to talk things through and see if timing & fit line up',
  '1-on-1 Coaching & Honest Advice on what works and what to avoid ($80/hr if we continue past the free half-hour)',
  'Hands-On Help Setting Up My Own Independent Files & Accounts ($400 to $800 flat fee; I purchase my own ISBNs & keep 100% of my press and royalties)',
  RESIDENT_WEBPAGE_HELP_LABEL,
  'Partner Link / Friendly Cross-Showcase Inquiry',
];

export const ISBN_CHECKIN_OPTIONS: string[] = [
  'Got it! I understand I will purchase my own ISBNs (or use free platform ISBNs) in my own accounts so I retain 100% of my independent press identity, rights, and royalties.',
  'ISBNs are still confusing to me, and I would love for you to explain how they work during our free 30-minute chat!',
];

export const AI_DISCLOSURE_OPTIONS: string[] = [
  '100% human-written text and human-made art',
  'Human-written with AI used only for brainstorming, grammar, or editing checks',
  'Includes AI-generated text or AI-generated illustrations/cover art',
];

export const TIMEFRAME_OPTIONS: string[] = [
  'Hoping for help within the next month if you have an opening',
  'Next 1 to 3 months',
  'Next 3 to 6 months',
  'No rush at all, happy to wait for an open window!',
];

/* ============================================================================
   RESIDENT PARTNER PRESS REGISTRY (/#partners/:slug)
   Add future cooperative author/press pages here so each partner gets a full
   standalone showcase at unbrokenpress.com/#partners/<slug>.
============================================================================ */

export interface PartnerPressBook {
  title: string;
  subtitle?: string;
  formatSummary: string;
  isbn?: string;
  blurb: string;
  coverImageUrl?: string;
  retailUrl: string;
  retailLabel: string;
}

export interface ResidentPartnerPress {
  slug: string;
  pressName: string;
  authorName: string;
  location: string;
  tagline: string;
  bioParagraphs: string[];
  contactEmail?: string;
  externalWebsiteUrl?: string;
  books: PartnerPressBook[];
}

export const RESIDENT_PARTNER_PRESSES: ResidentPartnerPress[] = [];
