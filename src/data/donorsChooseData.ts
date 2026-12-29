// ============================================================================
// UNBROKEN LEARNING — DONORSCHOOSE (AMAZON BUSINESS) CLASSROOM FUNDING CONFIG
// Add new ASINs, ISBNs, or National NGSS editions in one line below.
// ============================================================================

export const DONORS_CHOOSE_TEACHERS_URL = 'https://www.donorschoose.org/teachers';

export interface DonorsChooseStep {
  number: string;
  title: string;
  body: string;
  highlight?: string;
  tipLabel?: string;
  tipText?: string;
}

export interface DonorsChooseCatalogItem {
  id: string;
  title: string;
  category: 'flip-books' | 'stem-shelf' | 'bilingual-pair';
  gradeBand: string;
  asin?: string;
  isbn?: string;
  hardcoverIsbn?: string;
  copyTitleEnabled?: boolean;
  amazonUrl?: string;
  amazonLinkLabel?: string;
  statusNote?: string;
}

export interface DonorsChooseCatalogGroup {
  id: 'flip-books' | 'stem-shelf' | 'bilingual-pair';
  heading: string;
  subheading: string;
}

export const DONORS_CHOOSE_STEPS: DonorsChooseStep[] = [
  {
    number: '01',
    title: 'Start a Standard Classroom Project',
    body: 'Log in at donorschoose.org/teachers and select Standard Classroom Project → Supplies → Amazon Business.',
    tipLabel: 'Tip',
    tipText:
      'Choose a Standard Project rather than a "Classroom Essentials" list so your cart qualifies for GivingTuesday, #FillEveryShelf, and corporate 2x match campaigns.',
  },
  {
    number: '02',
    title: 'Search by Exact ASIN, ISBN, or Title',
    body: 'Inside the DonorsChoose Amazon Business pop-up window, paste the exact ASIN or ISBN (or search the exact book title) from our catalog below to pull up the Prime-eligible print edition.',
  },
  {
    number: '03',
    title: 'Hit the "Fast-Funding" Cart Sweet Spot',
    body: 'Aim for a ~$280–$450 raw supply cart so your final donor-facing goal lands around $400–$620—the sweet spot for corporate flash-funders filtering by Lowest Cost to Complete.',
  },
  {
    number: '04',
    title: 'Write a Screening-Proof Essay',
    body: 'Describe how hands-on Claim-Evidence-Reasoning (CER) trackers, benchmark prep, or AI literacy/bilingual readers will empower your students.',
    tipLabel: 'Screener Pro-Tip',
    tipText:
      'Never include student names, room numbers, or external website URLs in your DonorsChoose essay so volunteer screeners approve your project on the first pass.',
  },
];

export const DONORS_CHOOSE_GROUPS: DonorsChooseCatalogGroup[] = [
  {
    id: 'flip-books',
    heading: 'Science 2-in-1 Flip-Books (Classroom Sets)',
    subheading: 'Reversible CER labs, daily "I Can" clarity trackers & benchmark prep',
  },
  {
    id: 'stem-shelf',
    heading: 'AI Literacy, STEM & Classroom Library Titles',
    subheading: 'Socratic Room C105 pop-science, workshop coloring & critical thinking print editions',
  },
  {
    id: 'bilingual-pair',
    heading: 'Bilingual Upper-Grade Classroom Library Pair (English & Spanish)',
    subheading: 'Side-by-side English and Spanish editions for dual-language & ELD shelves',
  },
];

export const DONORS_CHOOSE_CATALOG: DonorsChooseCatalogItem[] = [
  // Science 2-in-1 Flip-Books
  {
    id: 'dc-sci-7-cer',
    title: '7th Grade Science 2-in-1 Flip-Book: CER & Success Criteria',
    category: 'flip-books',
    gradeBand: 'Grade 7 · 6" × 9" Portable Workbook',
    asin: 'B0HQ2ML2LP',
    isbn: '979-8-953160-47-6',
    amazonUrl: 'https://www.amazon.com/dp/B0HQ2ML2LP',
  },
  {
    id: 'dc-sci-7-azsci',
    title: '7th Grade Science 8.5"×11" AzSCI Prep 2-in-1 Flip-Book',
    category: 'flip-books',
    gradeBand: 'Grade 7 · 8.5" × 11" AzSCI Workbook ($16.87)',
    asin: 'B0HT9CY41H',
    amazonUrl: 'https://www.amazon.com/dp/B0HT9CY41H',
  },
  {
    id: 'dc-sci-8-cer',
    title: '8th Grade Science 2-in-1 Flip-Book: CER & Success Criteria',
    category: 'flip-books',
    gradeBand: 'Grade 8 · 6" × 9" Portable Workbook',
    asin: 'B0HPZTD325',
    amazonUrl: 'https://www.amazon.com/dp/B0HPZTD325',
  },
  {
    id: 'dc-sci-8-azsci',
    title: '8th Grade Science 2-in-1 Flip-Book AzSCI Test Ready',
    category: 'flip-books',
    gradeBand: 'Grade 8 · 8.5" × 11" AzSCI Capstone',
    asin: 'B0HSL3JLVB',
    isbn: '979-8-953160-86-5',
    amazonUrl: 'https://www.amazon.com/dp/B0HSL3JLVB',
  },
  {
    id: 'dc-sci-6-azsci',
    title: '6th Grade Science 8.5"×11" AzSCI Prep 2-in-1 Flip-Book',
    category: 'flip-books',
    gradeBand: 'Grade 6 · 8.5" × 11" AzSCI Workbook ($16.86)',
    asin: 'B0HVWZFSNB',
    isbn: '979-8-953160-48-3',
    copyTitleEnabled: true,
    amazonUrl: 'https://www.amazon.com/dp/B0HVWZFSNB',
    amazonLinkLabel: 'View on Amazon',
    statusNote: 'Paste Paperback ISBN (979-8-953160-48-3) or ASIN B0HVWZFSNB in Amazon Business',
  },

  // AI Literacy, STEM & Classroom Library Titles
  {
    id: 'dc-clanker-1',
    title: "Don't Blame the Clanker",
    category: 'stem-shelf',
    gradeBand: 'Grades 7–12 · AI Literacy Paperback & Hardcover',
    isbn: '979-8-953160-24-7',
    hardcoverIsbn: '979-8-953160-26-1',
    copyTitleEnabled: true,
    statusNote: 'Paste Paperback ISBN in Amazon Business for print edition',
    amazonUrl: 'https://www.amazon.com/dp/B0HP795DLG',
  },
  {
    id: 'dc-clanker-2',
    title: 'Hey Clanker?',
    category: 'stem-shelf',
    gradeBand: 'Grades 7–12 · STEM & Culture Paperback & Hardcover',
    isbn: '979-8-953160-28-5',
    hardcoverIsbn: '979-8-953160-29-2',
    copyTitleEnabled: true,
    statusNote: 'Paste Paperback ISBN in Amazon Business for print edition',
    amazonUrl: 'https://www.amazon.com/dp/B0HPYS9FY8',
  },
  {
    id: 'dc-clanker-3',
    title: 'Hey Clanker, How Many Acorns Does One Squirrel Need?',
    category: 'stem-shelf',
    gradeBand: 'Grades 7–12 · Live Paperback & Hardcover',
    isbn: '979-8-953160-44-5',
    hardcoverIsbn: '979-8-953160-45-2',
    asin: 'B0HSKPXZR6',
    copyTitleEnabled: true,
    statusNote: 'Paste Paperback ISBN (979-8-953160-44-5) or ASIN B0HSKPXZR6 in Amazon Business',
    amazonUrl: 'https://www.amazon.com/dp/B0HSKPXZR6',
  },
  {
    id: 'dc-clanker-coloring',
    title: 'Hey Clanker! The Official Workshop & Science Coloring Companion',
    category: 'stem-shelf',
    gradeBand: 'Ages 4–17 · 8.5" × 11" Paperback (126 Pages)',
    asin: 'B0HVZGKSJ1',
    isbn: '979-8-953160-68-2',
    copyTitleEnabled: true,
    amazonUrl: 'https://a.co/d/05mTeEYC',
    amazonLinkLabel: 'View on Amazon',
    statusNote: 'Paste Paperback ISBN (979-8-953160-68-2) or ASIN B0HVZGKSJ1 in Amazon Business',
  },

  // Bilingual Upper-Grade Classroom Library Pair (English & Spanish)
  {
    id: 'dc-unbroken-en',
    title: 'Unbroken, Uncrowned',
    category: 'bilingual-pair',
    gradeBand: 'Upper Grades · English Paperback & Hardcover',
    asin: 'B0HKGK33L7',
    isbn: '979-8-953160-02-5',
    hardcoverIsbn: '979-8-953160-03-2',
    copyTitleEnabled: true,
    statusNote: 'Print Paperback ASIN: B0HKGK33L7 (Kindle: B0HKGK33JF)',
    amazonUrl: 'https://www.amazon.com/dp/B0HKGK33L7',
  },
  {
    id: 'dc-unbroken-es',
    title: 'Inquebrantable, Sin Corona',
    category: 'bilingual-pair',
    gradeBand: 'Upper Grades · Spanish Edition Paperback & Hardcover',
    isbn: '979-8-953160-04-9',
    hardcoverIsbn: '979-8-953160-07-0',
    copyTitleEnabled: true,
    statusNote: 'Paste Paperback ISBN in Amazon Business for print edition',
    amazonUrl: 'https://www.amazon.com/dp/B0HKHH7FRB',
  },
];

export const DONORS_CHOOSE_COMPLIANCE_NOTICE =
  "Independent Publisher & Public Integrity Notice: Unbroken Press LLC is an independent educational publisher and is not affiliated with, sponsored by, or endorsed by DonorsChoose. Print titles are fulfilled through Amazon Prime / Amazon Business inside the DonorsChoose vendor directory (and wholesale via IngramSpark). Founded by active Arizona public school educators, Unbroken Press LLC maintains a strict conflict-of-interest policy in compliance with A.R.S. § 38-503 and DonorsChoose eligibility rules: educators employed within the founders' own public school district may not request Unbroken Press titles via classroom crowdfunding.";
