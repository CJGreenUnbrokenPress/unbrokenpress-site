/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export interface MathFluencyBook {
  id: string;
  bookNumber: string;
  title: string;
  subtitle: string;
  gradeBand: string;
  isbn: string;
  price: string;
  coverUrl: string;
  coverAlt: string;
  esaEligible: boolean;
  highlights: string[];
}

export type KeepsakeGiver = 'grandparent' | 'aunt' | 'uncle';

export interface KeepsakeGiftBook {
  id: string;
  giver: KeepsakeGiver;
  giverLabel: string;
  topic: 'Classic Cursive' | 'Old-School Life Skills' | '50 States Heritage';
  title: string;
  subtitle: string;
  isbn: string;
  price: string;
  coverUrl: string;
  coverAlt: string;
  highlights: string[];
}

export const MATH_FLUENCY_180_BOOKS: MathFluencyBook[] = [
  {
    id: 'math-180-book-1',
    bookNumber: 'Book 1',
    title: '180 Days of Daily Math Fluency: Addition & Subtraction',
    subtitle: 'Digits 0–20 · 30 Problems Per Day · Full School Year',
    gradeBand: 'Grades K–2',
    isbn: '979-8-94602-421-1',
    price: '$12.99',
    coverUrl: '/images/new-releases/math-book1-add-sub-k2.jpg',
    coverAlt:
      '180 Days of Daily Math Fluency: Addition & Subtraction (Grades K–2) Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    esaEligible: true,
    highlights: [
      '180 structured daily practice pages with optional Beat My Personal Best timer',
      '4 worked visual strategy quick-guides, coloring progress grid & line graph',
      '100% verified answer key + 7 scissors-safe cut-and-color fridge certificates',
    ],
  },
  {
    id: 'math-180-book-2',
    bookNumber: 'Book 2',
    title: '180 Days of Daily Math Fluency: Multiplication & Division',
    subtitle: 'Facts 0–12 · 30 Problems Per Day · Full School Year',
    gradeBand: 'Grades 3–5',
    isbn: '979-8-94602-422-8',
    price: '$12.99',
    coverUrl: '/images/new-releases/math-book2-mult-div-35.jpg',
    coverAlt:
      '180 Days of Daily Math Fluency: Multiplication & Division (Grades 3–5) Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    esaEligible: true,
    highlights: [
      '180 progressive daily fluency pages building fact-family automaticity',
      'Visual strategy quick-guides, daily score tracker & zero-stress pacing',
      'Complete verified answer key + 7 cut-and-color milestone certificates',
    ],
  },
  {
    id: 'math-180-book-3',
    bookNumber: 'Book 3',
    title: '180 Days of Daily Math Fluency: Pre-K & Kindergarten Tracing & Counting',
    subtitle: 'Number Formation 0–20, Ten-Frames & Early Number Sense',
    gradeBand: 'Pre-K & K',
    isbn: '979-8-94602-423-5',
    price: '$12.99',
    coverUrl: '/images/new-releases/math-book3-prek-k-tracing.jpg',
    coverAlt:
      '180 Days of Daily Math Fluency: Pre-K & K Tracing & Counting Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    esaEligible: true,
    highlights: [
      'Guided numeral tracing, counting sets, ten-frames & early addition readiness',
      'Large motor-friendly writing lines designed for young learners',
      'Built-in visual coloring tracker + 7 milestone celebration certificates',
    ],
  },
  {
    id: 'math-180-book-4',
    bookNumber: 'Book 4',
    title: '180 Days of Daily Math Fluency: Multi-Digit Regrouping',
    subtitle: 'Carrying, Borrowing & Multi-Digit Place-Value Mastery',
    gradeBand: 'Grades 2–4',
    isbn: '979-8-94602-424-2',
    price: '$12.99',
    coverUrl: '/images/new-releases/math-book4-multidigit-regrouping.jpg',
    coverAlt:
      '180 Days of Daily Math Fluency: Multi-Digit Regrouping (Grades 2–4) Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    esaEligible: true,
    highlights: [
      'Clean place-value alignment grids for 2-, 3-, and 4-digit carrying & borrowing',
      'Step-by-step worked strategy guides before each unit',
      '100% verified answer key + progress trackers & fridge award certificates',
    ],
  },
  {
    id: 'math-180-book-5',
    bookNumber: 'Book 5',
    title: '180 Days of Daily Math Fluency: Fractions, Decimals & Percents',
    subtitle: 'Equivalency, Operations & Real-World Ratio Fluency',
    gradeBand: 'Grades 4–6',
    isbn: '979-8-94602-425-9',
    price: '$12.99',
    coverUrl: '/images/new-releases/math-book5-fractions-decimals-percents.jpg',
    coverAlt:
      '180 Days of Daily Math Fluency: Fractions, Decimals & Percents (Grades 4–6) Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    esaEligible: true,
    highlights: [
      'Bridges fraction operations, decimal place value & percent conversions daily',
      'Visual model strategy guides that make rational numbers click',
      'Complete verified answer key + 7 achievement certificates',
    ],
  },
  {
    id: 'math-180-book-6',
    bookNumber: 'Book 6 · Large Print',
    title: '180 Days of Daily Math Fluency: Large-Print Adult Brain-Fitness',
    subtitle: 'Sharp-Mind Daily Arithmetic & Mental Agility Workouts',
    gradeBand: 'Adults & Seniors',
    isbn: '979-8-94602-426-6',
    price: '$13.99',
    coverUrl: '/images/new-releases/math-book6-adult-brain-fitness.jpg',
    coverAlt:
      '180 Days of Daily Math Fluency: Large-Print Adult Brain-Fitness Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    esaEligible: false,
    highlights: [
      'Crisp large-print 8.5" × 11" pages engineered for comfortable daily focus',
      '180 zero-stress cognitive warm-ups with optional personal-best tracking',
      'Full verified answer key in the back for effortless self-checking',
    ],
  },
];

export const KEEPSAKE_GIFT_BOOKS: KeepsakeGiftBook[] = [
  // Grandma & Grandpa Editions
  {
    id: 'keepsake-gp-cursive',
    giver: 'grandparent',
    giverLabel: 'Grandma & Grandpa',
    topic: 'Classic Cursive',
    title: 'Classic Cursive Handwriting Mastery — Grandma & Grandpa Edition',
    subtitle: '52° Slant Guides, Proverbs, Signature Studio & Thank-You Letters',
    isbn: '979-8-94602-427-3',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-grandparent-cursive.jpg',
    coverAlt:
      'Classic Cursive Handwriting Mastery (Grandma & Grandpa Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'Dedication page, A–Z cursive strokes & personal Signature Studio',
      'Guided Thank-You Letter stationery & "Ask Grandma & Grandpa" prompts',
    ],
  },
  {
    id: 'keepsake-gp-lifeskills',
    giver: 'grandparent',
    giverLabel: 'Grandma & Grandpa',
    topic: 'Old-School Life Skills',
    title: 'Old-School Real-World Life Skills — Grandma & Grandpa Edition',
    subtitle: 'Analog Clocks, Counting Change, Maps, Letters & Practical Wisdom',
    isbn: '979-8-94602-428-0',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-grandparent-life-skills.jpg',
    coverAlt:
      'Old-School Real-World Life Skills (Grandma & Grandpa Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'Hands-on real-world skills: analog time, making change, envelopes & budgeting',
      'Intergenerational "Ask Grandma & Grandpa" story prompts & photo awards',
    ],
  },
  {
    id: 'keepsake-gp-50states',
    giver: 'grandparent',
    giverLabel: 'Grandma & Grandpa',
    topic: '50 States Heritage',
    title: 'Back-to-School & 50 States Heritage — Grandma & Grandpa Edition',
    subtitle: 'All 50 States, American Civics, Study Habits & Keepsake Interviews',
    isbn: '979-8-94602-429-7',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-grandparent-50-states.jpg',
    coverAlt:
      'Back-to-School & 50 States Heritage Workbook (Grandma & Grandpa Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'All 50 U.S. states, capitals, civics foundations & organized study habits',
      'Includes "Interview Grandma & Grandpa About Their School Days" pages',
    ],
  },

  // Favorite Aunt Editions
  {
    id: 'keepsake-aunt-cursive',
    giver: 'aunt',
    giverLabel: 'Favorite Aunt',
    topic: 'Classic Cursive',
    title: 'Classic Cursive Handwriting Mastery — Favorite Aunt Edition',
    subtitle: '52° Slant Guides, Proverbs, Signature Studio & Thank-You Letters',
    isbn: '979-8-94602-430-3',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-aunt-cursive.jpg',
    coverAlt:
      'Classic Cursive Handwriting Mastery (Favorite Aunt Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'Dedication page, A–Z cursive strokes & personal Signature Studio',
      'Guided Thank-You Letter stationery & "Ask Your Favorite Aunt" prompts',
    ],
  },
  {
    id: 'keepsake-aunt-lifeskills',
    giver: 'aunt',
    giverLabel: 'Favorite Aunt',
    topic: 'Old-School Life Skills',
    title: 'Old-School Real-World Life Skills — Favorite Aunt Edition',
    subtitle: 'Analog Clocks, Counting Change, Maps, Letters & Practical Wisdom',
    isbn: '979-8-94602-431-0',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-aunt-life-skills.jpg',
    coverAlt:
      'Old-School Real-World Life Skills (Favorite Aunt Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'Hands-on real-world skills: analog time, making change, envelopes & budgeting',
      'Keepsake "Ask Your Favorite Aunt" story prompts & photo awards',
    ],
  },
  {
    id: 'keepsake-aunt-50states',
    giver: 'aunt',
    giverLabel: 'Favorite Aunt',
    topic: '50 States Heritage',
    title: 'Back-to-School & 50 States Heritage — Favorite Aunt Edition',
    subtitle: 'All 50 States, American Civics, Study Habits & Keepsake Interviews',
    isbn: '979-8-94602-432-7',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-aunt-50-states.jpg',
    coverAlt:
      'Back-to-School & 50 States Heritage Workbook (Favorite Aunt Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'All 50 U.S. states, capitals, civics foundations & organized study habits',
      'Includes "Interview Your Favorite Aunt About Her School Days" pages',
    ],
  },

  // Favorite Uncle Editions
  {
    id: 'keepsake-uncle-cursive',
    giver: 'uncle',
    giverLabel: 'Favorite Uncle',
    topic: 'Classic Cursive',
    title: 'Classic Cursive Handwriting Mastery — Favorite Uncle Edition',
    subtitle: '52° Slant Guides, Proverbs, Signature Studio & Thank-You Letters',
    isbn: '979-8-94602-433-4',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-uncle-cursive.jpg',
    coverAlt:
      'Classic Cursive Handwriting Mastery (Favorite Uncle Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'Dedication page, A–Z cursive strokes & personal Signature Studio',
      'Guided Thank-You Letter stationery & "Ask Your Favorite Uncle" prompts',
    ],
  },
  {
    id: 'keepsake-uncle-lifeskills',
    giver: 'uncle',
    giverLabel: 'Favorite Uncle',
    topic: 'Old-School Life Skills',
    title: 'Old-School Real-World Life Skills — Favorite Uncle Edition',
    subtitle: 'Analog Clocks, Counting Change, Maps, Letters & Practical Wisdom',
    isbn: '979-8-94602-434-1',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-uncle-life-skills.jpg',
    coverAlt:
      'Old-School Real-World Life Skills (Favorite Uncle Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'Hands-on real-world skills: analog time, making change, envelopes & budgeting',
      'Keepsake "Ask Your Favorite Uncle" story prompts & photo awards',
    ],
  },
  {
    id: 'keepsake-uncle-50states',
    giver: 'uncle',
    giverLabel: 'Favorite Uncle',
    topic: '50 States Heritage',
    title: 'Back-to-School & 50 States Heritage — Favorite Uncle Edition',
    subtitle: 'All 50 States, American Civics, Study Habits & Keepsake Interviews',
    isbn: '979-8-94602-435-8',
    price: '$14.99',
    coverUrl: '/images/new-releases/keepsake-uncle-50-states.jpg',
    coverAlt:
      'Back-to-School & 50 States Heritage Workbook (Favorite Uncle Keepsake Gift Edition) — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    highlights: [
      'All 50 U.S. states, capitals, civics foundations & organized study habits',
      'Includes "Interview Your Favorite Uncle About His School Days" pages',
    ],
  },
];
