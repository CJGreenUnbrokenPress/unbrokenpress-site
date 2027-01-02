/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  STUDIO_INFO,
  ViewId,
  WORKBOOKS_CATALOG,
  WorkbookTitle,
} from '../data/catalogData';
import {
  CLANKER_COLORING_COVER_URL,
  CLANKER_COLORING_META,
  CLANKER_COLORING_SAMPLE_PDF_URL,
} from '../data/clankerColoringData';
import { BookCoverArt } from '../components/BookCoverArt';
import { DisclosurePanel } from '../components/DisclosurePanel';
import { WorkbookDetailModal } from '../components/WorkbookDetailModal';
import { DonorsChooseGuideSection } from '../components/DonorsChooseGuideSection';
import { SandraTptShowcase } from '../components/SandraTptShowcase';
import { SANDRA_TPT_STORE } from '../data/sandraTptCatalog';
import {
  SCIENCE_FLAGSHIP_TPT_PACKS,
  SCIENCE_FLAGSHIP_TPT_STORE_URL,
  ScienceFlagshipCategory,
} from '../data/scienceFlagshipTptData';
import { StateFlipBookCoverCard } from '../components/StateFlipBookCoverCard';
import { getRealStateCoverUrl } from '../data/stateCoverAssets';
import { UsScienceMap } from '../components/UsScienceMap';
import {
  getJurisdictionRolloutTier,
  STATE_BOWKER_ISBNS,
  US_SCIENCE_JURISDICTIONS,
} from '../data/usJurisdictionsData';
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import pbisVol1Cover from '../assets/images/cover_pbis_vol1_elementary_k4.jpg';
import pbisVol2Cover from '../assets/images/cover_pbis_vol2_middle_school_58.jpg';
import pbisVol3Cover from '../assets/images/cover_pbis_vol3_unified_k8.jpg';
import {
  KEEPSAKE_GIFT_BOOKS,
  KeepsakeGiver,
  MATH_FLUENCY_180_BOOKS,
} from '../data/newReleasesLearningData';

interface PbisPlaybookVolume {
  id: string;
  volumeLabel: string;
  badge: string;
  title: string;
  gradeBand: string;
  pages: number;
  trim: string;
  price: string;
  isbn: string;
  editionNote: string;
  coverUrl: string;
  coverAlt: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

const PBIS_PLAYBOOK_VOLUMES: PbisPlaybookVolume[] = [
  {
    id: 'pbis-vol1-k4',
    volumeLabel: 'Volume I',
    badge: 'Grades K–4 · 200 Pages',
    title: 'The Turnkey Elementary PBIS Playbook (Grades K–4)',
    gradeBand: 'Grades K–4',
    pages: 200,
    trim: '8.5" × 11"',
    price: '$29.99',
    isbn: '979-8-94602-413-6',
    editionNote: 'English US Edition with Reproducible Bilingual Spanish Student & Family Forms',
    coverUrl: pbisVol1Cover,
    coverAlt: 'The Turnkey Elementary PBIS Playbook (Grades K–4) Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    summary:
      'A complete Tier 1 & Tier 2 elementary behavior toolkit designed for principals, K–4 teachers, and paraprofessionals—ready to photocopy and launch across your campus in 30 days.',
    highlights: [
      '10 Visual/Icon Tier 1 Matrices + 12 Short 5–10 Min Story & Role-Play Launch Lessons',
      'Calm-Down Corner Posters, Feelings Thermometer, Breathing Cards & Star/Marble Rewards',
      'Smiley/Star Tier 2 CICO Sheets, 30-Min Staff PD Scripts & Bilingual EN/ES Family Forms',
    ],
  },
  {
    id: 'pbis-vol2-58',
    volumeLabel: 'Volume II',
    badge: 'Grades 5–8 · 204 Pages',
    title: 'The Turnkey Middle School PBIS Playbook (Grades 5–8)',
    gradeBand: 'Grades 5–8',
    pages: 204,
    trim: '8.5" × 11"',
    price: '$29.99',
    isbn: '979-8-94602-412-9',
    editionNote: 'English US Edition with Reproducible Bilingual Spanish Student & Family Forms',
    coverUrl: pbisVol2Cover,
    coverAlt: 'The Turnkey Middle School PBIS Playbook (Grades 5–8) Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    summary:
      'Built for small-school principals, deans, counselors, and middle school teams who need field-tested 4Rs matrices, Minor/Major flowcharts, and teen-respected Tier 2 systems without district bloat.',
    highlights: [
      '9 Campus Behavior Matrices, 12 Ready-to-Teach Launch Lessons & Minor/Major Flowcharts',
      'Zero-Budget Teen Privilege Menus, 55+ Shout-Outs & Complete 6- & 7-Period Tier 2 CICO',
      'Restorative Think Sheets, 30-Min Staff PD Scripts & Bilingual EN/ES Student & Family Forms',
    ],
  },
  {
    id: 'pbis-vol3-k8',
    volumeLabel: 'Volume III · Master Campus Edition',
    badge: 'Complete K–8 · 408 Pages',
    title: 'The Turnkey K–8 Small-School PBIS Campus Playbook — Complete Unified Edition',
    gradeBand: 'Complete K–8 Campus',
    pages: 408,
    trim: '8.5" × 11"',
    price: '$44.99',
    isbn: '979-8-94602-414-3',
    editionNote:
      'Combines Vol. I + Vol. II + Vertical K–8 Alignment Bridge + Reproducible Bilingual Spanish Student & Family Forms',
    coverUrl: pbisVol3Cover,
    coverAlt: 'The Turnkey K–8 Small-School PBIS Campus Playbook Complete Unified Edition Front Cover — UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN',
    summary:
      'One campus, one shared language. Unites the entire Grades K–4 Elementary system, the entire Grades 5–8 Middle School system, and our Vertical K–8 Alignment Bridge in one 408-page reproducible master volume.',
    highlights: [
      'Full Vol. I (K–4) + Full Vol. II (5–8) + Vertical K–8 Alignment Bridge & Grade 4→5 Transition',
      'Shared Core Values Crosswalk, 5-Person K–8 Team Charter & Cross-Age Buddy Leadership',
      'All-Campus PD, Fidelity Walkthroughs & Complete Bilingual EN/ES K–8 Student & Family Forms',
    ],
    featured: true,
  },
];

interface EsaTurnkeyBundle {
  sku: string;
  tier: 'homeschool' | 'school' | 'iep504';
  tag: string;
  title: string;
  price: string;
  audience: string;
  components: string[];
  highlight?: boolean;
}

const ESA_TURNKEY_BUNDLES: EsaTurnkeyBundle[] = [
  // Tier A — ESA Homeschool Family Kits ($79–$249)
  {
    sku: 'UL-ESA-1',
    tier: 'homeschool',
    tag: 'TIER A · STARTER KIT',
    title: 'Math Mastery Starter Kit',
    price: '$79',
    audience: 'Grades K–12 Homeschool · Digital + Print Supplies',
    components: [
      'K–12 Math Brain Break & Exit Ticket Mega Pack (Digital PDF License)',
      '1 Branded Unbroken Learning Spiral Graph Journal',
      '1 Branded Zippered Student Pencil Case',
    ],
  },
  {
    sku: 'UL-ESA-2',
    tier: 'homeschool',
    tag: 'TIER A · SCIENCE LAB',
    title: 'State Science 2-in-1 Lab Bundle',
    price: '$129',
    audience: 'Grades 6–8 · State-Aligned Secular Science',
    components: [
      'State Science 2-in-1 Flip-Book (Printed Edition + Digital Companion)',
      'Unbroken Learning Science Lab Spiral Journal',
      'Scientific Method 18" × 24" Instructional Reference Chart',
      'Science Vocabulary & Concept Flashcard Deck',
    ],
    highlight: true,
  },
  {
    sku: 'UL-ESA-3',
    tier: 'homeschool',
    tag: 'TIER A · BILINGUAL EN/ES',
    title: 'Bilingual PBIS & SEL Home-Academy Kit',
    price: '$149',
    audience: 'Grades K–8 · Positive Behavior & Self-Regulation',
    components: [
      'Turnkey K–8 Bilingual PBIS Playbook (Printed + Digital Printables)',
      '2 Bilingual Visual Instructional Reference Charts (EN/ES)',
      'Student Reflection Spiral Journal',
      'Quiet Focus Pencil-Grip & Branded Supply Pouch',
    ],
  },
  {
    sku: 'UL-ESA-4',
    tier: 'homeschool',
    tag: 'MOST POPULAR · ALL-SUBJECT',
    title: 'Complete All-Subject Annual Homeschool Box',
    price: '$249',
    audience: 'Full-Year Multi-Subject ESA Curriculum + Supplies',
    components: [
      'State Science 2-in-1 Flip-Book + K–12 Math Brain Break & Exit Ticket Mega Pack',
      'Turnkey K–8 Bilingual PBIS Playbook (Print + Digital)',
      '2 Branded Spiral Notebooks + 2 Instructional Reference Charts',
      'Branded Zippered Pencil Case + Concept Flashcard Deck',
    ],
    highlight: true,
  },

  // Tier B — Small / Charter / Religious School & Microschool Suites ($299–$799)
  {
    sku: 'UL-SCH-1',
    tier: 'school',
    tag: 'TIER B · 5–10 STUDENTS',
    title: 'Microschool / Co-op Classroom Pack',
    price: '$299',
    audience: 'Microschools, Pods & Homeschool Co-ops (5–10 Students)',
    components: [
      'Multi-Student Site License (Math Brain Breaks & Exit Tickets + State Science 2-in-1 Flip-Books)',
      '5 Printed State Science 2-in-1 Flip-Books',
      '5 Branded Unbroken Learning Spiral Journals',
      '2 Classroom 18" × 24" Instructional Reference Charts',
    ],
  },
  {
    sku: 'UL-SCH-2',
    tier: 'school',
    tag: 'TIER B · UP TO 15 TEACHERS',
    title: 'Turnkey K–8 Bilingual PBIS Campus Launch Pack',
    price: '$499',
    audience: 'Small, Charter & Religious Schools (K–8 Campus)',
    components: [
      'Full K–8 Bilingual PBIS Playbook Campus License (up to 15 teachers)',
      '3 Printed Administrator & Lead-Team PBIS Playbooks',
      '6 Bilingual Classroom Instructional Reference Charts',
      '5 Staff PBIS Planning Spiral Journals',
    ],
    highlight: true,
  },
  {
    sku: 'UL-SCH-3',
    tier: 'school',
    tag: 'TIER B · FULL CAMPUS SUITE',
    title: 'Full-School Multi-Chain Curriculum & Supply Suite',
    price: '$799',
    audience: 'Campus-Wide License Across All 3 Unbroken Learning Pillars',
    components: [
      'Campus-Wide License: Bilingual PBIS + State Science 2-in-1 Flip-Books + K–12 Math Mega Packs',
      '10 Printed Lab & Math Spiral Journals + 10 Instructional Reference Charts',
      '5 Printed State Science 2-in-1 Flip-Books + 5 Branded Supply Pouches',
    ],
    highlight: true,
  },

  // Tier C — IEP / 504 Assistive & Executive-Function Toolkits ($139–$229)
  {
    sku: 'UL-504-1',
    tier: 'iep504',
    tag: 'IEP / 504 · ADHD & EF',
    title: 'Focus & Executive-Function 504/IEP Toolkit',
    price: '$139',
    audience: 'ADHD, Executive Function & 504/IEP Support (Grades K–12)',
    components: [
      'K–12 Math Brain Break & Exit Ticket Mega Pack (Digital) + Bilingual PBIS Self-Regulation Tracker (Print)',
      'Silent Non-Ticking Visual Countdown Study Timer',
      'Silent Desk Sensory Strips & Tactile Pencil Grips + Branded Zippered Accommodation Pouch',
      '18" × 24" "Focus & Brain Break" Matte Instructional Reference Chart',
    ],
  },
  {
    sku: 'UL-IEP-2',
    tier: 'iep504',
    tag: 'IEP / 504 · DYSLEXIA & SLD',
    title: 'Dyslexia & Guided-Reading Assistive Toolkit',
    price: '$159',
    audience: 'Dyslexia, SLD & Visual-Tracking IEP Support (Grades K–8)',
    components: [
      'Guided-Reading Color Overlay Strips & Line-Tracking Magnifier Set',
      'State Science 2-in-1 Visual Flip-Book (Chunked, Dyslexia-Friendly Layout)',
      'High-Contrast Spiral Reading & Vocabulary Journal',
      'Silent Visual Countdown Study Timer + Branded Zippered Storage Pouch',
    ],
    highlight: true,
  },
  {
    sku: 'UL-IEP-3',
    tier: 'iep504',
    tag: 'COMPLETE SENSORY & PBIS SUITE',
    title: 'Complete Sensory, Auditory & PBIS Accommodation Suite',
    price: '$229',
    audience: 'Autism, SPD, ADHD & Full IEP / FL FES-UA Aligned',
    components: [
      'Everything in UL-504-1 + Guided-Reading Dyslexia Overlay & Magnifier Set',
      'Portable Auditory-Masking White Noise Study Device (IEP/504 Aligned)',
      'Turnkey K–8 Bilingual PBIS Playbook (Print + Digital)',
      '2 Matte Low-Glare Visual Schedule & Self-Regulation Instructional Reference Charts',
    ],
    highlight: true,
  },
];

interface SavedLearningQuote {
  flipSide?: 'A' | 'B';
  counts?: Partial<QuoteGradeSelection>;
  buyerName?: string;
  schoolName?: string;
  purchaseType?: 'school-po' | 'esa-classwallet';
}

interface LearningViewProps {
  onNavigate?: (view: ViewId, itemId?: string) => void;
}

interface QuoteGradeSelection {
  sci6: number;
  sci7azsci: number;
  sci8: number;
  math68: number;
}

type QuoteFieldKey = keyof QuoteGradeSelection;

const QUOTE_SHORT_LABELS: Record<QuoteFieldKey, string> = {
  sci6: '6th Grade Science',
  sci7azsci: '7th Grade Science',
  sci8: '8th Grade Science',
  math68: 'Middle School Math (Gr. 6–8)',
};

export const LearningView: React.FC<LearningViewProps> = ({ onNavigate }) => {
  const savedQuote = getJsonCookie<SavedLearningQuote>(COOKIE_NAMES.learningQuote, {});

  // Interactive Reversible Flip-Book Simulator State
  const [flipSide, setFlipSide] = useState<'A' | 'B'>(
    savedQuote.flipSide === 'B' ? 'B' : 'A'
  );
  const [inspectedWorkbook, setInspectedWorkbook] = useState<WorkbookTitle | null>(null);

  // Instant Classroom Quote & PO Request Generator State
  const [counts, setCounts] = useState<QuoteGradeSelection>({
    sci6: typeof savedQuote.counts?.sci6 === 'number' ? savedQuote.counts.sci6 : 0,
    sci7azsci: typeof savedQuote.counts?.sci7azsci === 'number' ? savedQuote.counts.sci7azsci : 0,
    sci8: typeof savedQuote.counts?.sci8 === 'number' ? savedQuote.counts.sci8 : 60,
    math68: typeof savedQuote.counts?.math68 === 'number' ? savedQuote.counts.math68 : 0,
  });
  const [buyerName, setBuyerName] = useState(
    typeof savedQuote.buyerName === 'string' ? savedQuote.buyerName : ''
  );
  const [schoolName, setSchoolName] = useState(
    typeof savedQuote.schoolName === 'string' ? savedQuote.schoolName : ''
  );
  const [purchaseType, setPurchaseType] = useState<'school-po' | 'esa-classwallet'>(
    savedQuote.purchaseType === 'esa-classwallet' ? 'esa-classwallet' : 'school-po'
  );
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [esaBundleTier, setEsaBundleTier] = useState<'all' | 'homeschool' | 'school' | 'iep504'>('all');
  const [keepsakeFilter, setKeepsakeFilter] = useState<'all' | KeepsakeGiver>('all');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleGoToEsaGenerator = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate('esa', 'invoice-generator');
    }
  };
  const [copiedAzTemplate, setCopiedAzTemplate] = useState(false);
  const [copiedTptEssay, setCopiedTptEssay] = useState(false);
  const [activeQuoteTarget, setActiveQuoteTarget] = useState<QuoteFieldKey>('sci6');
  const hasMountedQuoteRef = useRef(false);

  const tptDonorsChooseEssay =
    'My students need standards-aligned, zero-prep science instruction that works for every learner—including English Language Learners and students who rely on structured Claim-Evidence-Reasoning (CER) scaffolds. With this TPT Gift Card, I will equip our classroom with Unbroken Learning by CJ GREEN dual-tone digital downloads (Full-Color projection plus Ink-Saving B&W copier editions), including Bilingual EN/ES Science Packs, CER Data Investigations, State Science Reference Packets, and Emergency Sub Plans. Every resource arrives with verified teacher answer keys and grading rubrics so students keep learning at full rigor all year long.';

  const handleCopyTptEssay = async () => {
    try {
      await navigator.clipboard.writeText(tptDonorsChooseEssay);
      setCopiedTptEssay(true);
      setTimeout(() => setCopiedTptEssay(false), 2400);
    } catch {
      setCopiedTptEssay(false);
    }
  };

  const azDonorsChooseTemplate = [
    'PROJECT TITLE: Hands-On Reversible Science Flip-Books for Arizona AzSCI Mastery',
    '',
    'ABOUT MY STUDENTS & PROJECT:',
    'My middle school science students thrive when complex labs, Claim-Evidence-Reasoning (CER) writing, and academic vocabulary are organized in one durable, hands-on tool they can keep all year.',
    '',
    'These 2-in-1 reversible Arizona Science Standards (AzSCI) Flip-Books combine 50 structured CER lab sheets, Greek/Latin root-word flashcards, and 38-standard AzSCI roadmaps on Side A with daily "I Can" clarity logs and graphic science reference guides on Side B. Eliminating loose worksheets helps every learner build confidence, track daily mastery, and arrive ready for the cumulative AzSCI exam.',
    '',
    'AMAZON BUSINESS VERIFIED ASINs (Unbroken Learning by CJ GREEN):',
    '- 8th Grade Science 2-in-1 Flip-Book (AzSCI Test Edition): ASIN B0HSL3JLVB',
    '- 7th Grade Science 2-in-1 Flip-Book (8.5"x11" AzSCI Prep): ASIN B0HT9CY41H',
    '- 6th Grade Science 2-in-1 Flip-Book (8.5"x11" AzSCI Prep): ASIN B0HVWZFSNB',
  ].join('\n');

  const handleCopyAzTemplate = async () => {
    try {
      await navigator.clipboard.writeText(azDonorsChooseTemplate);
      setCopiedAzTemplate(true);
      setTimeout(() => setCopiedAzTemplate(false), 2400);
    } catch {
      setCopiedAzTemplate(false);
    }
  };

  useEffect(() => {
    if (!hasMountedQuoteRef.current) {
      hasMountedQuoteRef.current = true;
      return;
    }
    setJsonCookie(
      COOKIE_NAMES.learningQuote,
      {
        flipSide,
        counts,
        buyerName: buyerName.slice(0, 80),
        schoolName: schoolName.slice(0, 100),
        purchaseType,
      },
      90
    );
  }, [flipSide, counts, buyerName, schoolName, purchaseType]);

  const [selectedStateCode, setSelectedStateCode] = useState<string>('AZ');
  const [studentGradeFilter, setStudentGradeFilter] = useState<
    'all' | '6th' | '7th' | '8th'
  >('all');
  const [tptStoreTab, setTptStoreTab] = useState<'science' | 'math'>('science');
  const [scienceFlagshipFilter, setScienceFlagshipFilter] = useState<
    'all' | ScienceFlagshipCategory
  >('all');
  const [donorsWalkthroughSignal, setDonorsWalkthroughSignal] = useState(0);

  const selectedJurisdiction = useMemo(
    () =>
      US_SCIENCE_JURISDICTIONS.find((j) => j.code === selectedStateCode) ||
      US_SCIENCE_JURISDICTIONS[2],
    [selectedStateCode]
  );
  const selectedJurisdictionTier = useMemo(
    () => getJurisdictionRolloutTier(selectedJurisdiction),
    [selectedJurisdiction]
  );
  const isArizonaSelected = selectedJurisdiction.code === 'AZ';

  const filteredScienceFlagshipPacks = useMemo(() => {
    if (scienceFlagshipFilter === 'all') return SCIENCE_FLAGSHIP_TPT_PACKS;
    return SCIENCE_FLAGSHIP_TPT_PACKS.filter((p) => p.category === scienceFlagshipFilter);
  }, [scienceFlagshipFilter]);

  const studentScienceEditions = useMemo(
    () => WORKBOOKS_CATALOG.filter((w) => w.editionType === 'student' && w.subject === 'Science'),
    []
  );
  const mathFlipBookEdition = useMemo(
    () => WORKBOOKS_CATALOG.find((w) => w.id === 'ul-math-68'),
    []
  );

  const activeStateStudentEditions = useMemo(() => {
    if (isArizonaSelected) return studentScienceEditions;
    const statusLabel =
      selectedJurisdictionTier === 'wave1'
        ? 'Bowker ISBNs Assigned · Direct / ESA Ready'
        : 'Print-Ready · School PO & Direct Pre-Order';
    return studentScienceEditions.map((base) => {
      const gradeNum: 6 | 7 | 8 = base.grade.includes('6th')
        ? 6
        : base.grade.includes('7th')
          ? 7
          : 8;
      const realCoverUrl = getRealStateCoverUrl(
        selectedJurisdiction.code,
        'student',
        gradeNum
      );
      const stateIsbn = STATE_BOWKER_ISBNS[selectedJurisdiction.code]?.student[gradeNum];
      return {
        ...base,
        id: `${base.id}-${selectedJurisdiction.code.toLowerCase()}`,
        title: `${gradeNum}th Grade ${selectedJurisdiction.name} Science 2-in-1 Flip-Book`,
        subtitle: `${selectedJurisdiction.examName} & ${selectedJurisdiction.standardsName} Edition · 8.5" × 11" Classroom Format`,
        alignment: `${selectedJurisdiction.name} · ${selectedJurisdiction.examName} (${selectedJurisdiction.standardsName})`,
        status: statusLabel,
        amazonUrl: undefined,
        asin: undefined,
        isbn: stateIsbn,
        isbns: stateIsbn ? [{ label: 'Paperback ISBN-13', value: stateIsbn }] : undefined,
        imageUrl: realCoverUrl ?? base.imageUrl,
        isFinishedCover: Boolean(realCoverUrl),
        authors: 'UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN',
        description: `Reversible 2-in-1 middle school science flip-book built specifically for ${selectedJurisdiction.name} (${selectedJurisdiction.examName} · ${selectedJurisdiction.standardsName}). Side A delivers 50 structured Claim-Evidence-Reasoning (CER) lab sheets and Greek/Latin root-word flashcards; flip upside-down to Side B for 130 daily "I Can" mastery trackers, 12 Graphic Reference Guides, and our 4-Language Science Glossary (EN/ES/FR/DE).`,
      };
    });
  }, [isArizonaSelected, selectedJurisdiction, selectedJurisdictionTier, studentScienceEditions]);

  const filteredStudentEditions = useMemo(() => {
    if (studentGradeFilter === 'all') return activeStateStudentEditions;
    if (studentGradeFilter === '6th') {
      return activeStateStudentEditions.filter((w) => w.grade.includes('6th'));
    }
    if (studentGradeFilter === '7th') {
      return activeStateStudentEditions.filter((w) => w.grade.includes('7th'));
    }
    return activeStateStudentEditions.filter((w) => w.grade.includes('8th'));
  }, [activeStateStudentEditions, studentGradeFilter]);

  const teacherGuides = useMemo(
    () => WORKBOOKS_CATALOG.filter((w) => w.editionType === 'teacher'),
    []
  );

  const activeStateTeacherGuides = useMemo(() => {
    if (isArizonaSelected) return teacherGuides;
    const statusLabel =
      selectedJurisdictionTier === 'wave1'
        ? 'Bowker ISBNs Assigned · Entering Distribution'
        : 'Print-Ready · School PO & Direct Pre-Order';
    return teacherGuides.map((base) => {
      const gradeNum: 6 | 7 | 8 = base.grade.includes('6th')
        ? 6
        : base.grade.includes('7th')
          ? 7
          : 8;
      const realCoverUrl = getRealStateCoverUrl(
        selectedJurisdiction.code,
        'teacher',
        gradeNum
      );
      const stateIsbn = STATE_BOWKER_ISBNS[selectedJurisdiction.code]?.teacher[gradeNum];
      return {
        ...base,
        id: `${base.id}-${selectedJurisdiction.code.toLowerCase()}`,
        title: `${gradeNum}th Grade ${selectedJurisdiction.name} Science Teacher's Edition`,
        subtitle: `192-Page Desk Mirror · ${selectedJurisdiction.examName} Answer Keys, Rubrics & 4-Language ELL Guide`,
        alignment: `${selectedJurisdiction.name} · ${selectedJurisdiction.examName} (${selectedJurisdiction.standardsName})`,
        status: statusLabel,
        amazonUrl: undefined,
        asin: undefined,
        isbn: stateIsbn,
        isbns: stateIsbn ? [{ label: 'Teacher Edition ISBN-13', value: stateIsbn }] : undefined,
        imageUrl: realCoverUrl ?? base.imageUrl,
        isFinishedCover: Boolean(realCoverUrl),
        authors: 'UNBROKEN LEARNING ▪ CJ GREEN & SANDRA GREEN',
        description: `Complete 192-page Teacher's Edition aligned 1-for-1 with the ${selectedJurisdiction.name} ${gradeNum}th Grade Science 2-in-1 Flip-Book (${selectedJurisdiction.examName}). Includes verified CER exemplar keys, 4-point grading rubrics, pacing calendar, and 4-Language ELL teaching supports.`,
      };
    });
  }, [isArizonaSelected, selectedJurisdiction, selectedJurisdictionTier, teacherGuides]);

  const jumpToDonorsChoose = () => {
    setDonorsWalkthroughSignal((n) => n + 1);
    document.getElementById('donorschoose-funding')?.scrollIntoView({ behavior: 'smooth' });
  };

  const dynamicQuoteItems = useMemo(
    () =>
      [
        {
          key: 'sci6' as QuoteFieldKey,
          shortLabel: `6th Grade ${selectedJurisdiction.code} Science`,
          label: isArizonaSelected
            ? '6th Grade Science 2-in-1 Flip-Book (8.5" × 11")'
            : `6th Grade ${selectedJurisdiction.name} Science Flip-Book (8.5" × 11")`,
          code: isArizonaSelected
            ? 'ASIN B0HVWZFSNB · ISBN 979-8-953160-48-3'
            : `${selectedJurisdiction.code} · ${selectedJurisdiction.examName}`,
          price: 16.99,
        },
        {
          key: 'sci7azsci' as QuoteFieldKey,
          shortLabel: `7th Grade ${selectedJurisdiction.code} Science`,
          label: isArizonaSelected
            ? '7th Grade Science 2-in-1 Flip-Book (8.5" × 11")'
            : `7th Grade ${selectedJurisdiction.name} Science Flip-Book (8.5" × 11")`,
          code: isArizonaSelected
            ? 'ASIN B0HT9CY41H'
            : `${selectedJurisdiction.code} · ${selectedJurisdiction.examName}`,
          price: 16.99,
        },
        {
          key: 'sci8' as QuoteFieldKey,
          shortLabel: `8th Grade ${selectedJurisdiction.code} Science`,
          label: isArizonaSelected
            ? '8th Grade Science 2-in-1 Flip-Book (8.5" × 11")'
            : `8th Grade ${selectedJurisdiction.name} Science Flip-Book (8.5" × 11")`,
          code: isArizonaSelected
            ? 'ASIN B0HSL3JLVB · ISBN 979-8-953160-86-5'
            : `${selectedJurisdiction.code} · ${selectedJurisdiction.examName}`,
          price: 16.99,
        },
        {
          key: 'math68' as QuoteFieldKey,
          shortLabel: 'Middle School Math (Gr. 6–8)',
          label: 'Middle School Math 2-in-1 Flip-Books (Gr. 6–8)',
          code: 'ISBN 979-8-953160-39-1 · SANDRA GREEN & CJ GREEN',
          price: 16.99,
        },
      ] as const,
    [isArizonaSelected, selectedJurisdiction]
  );

  const activeQuoteItem =
    dynamicQuoteItems.find((item) => item.key === activeQuoteTarget) || dynamicQuoteItems[0];

  const quoteMath = useMemo(() => {
    const totalCopies = counts.sci6 + counts.sci7azsci + counts.sci8 + counts.math68;
    let discountRate = 0;
    let tierLabel = 'Standard Retail (1–24 copies)';
    if (totalCopies >= 150) {
      discountRate = 0.25;
      tierLabel = 'District / Schoolwide Tier (150+ copies · 25% off)';
    } else if (totalCopies >= 75) {
      discountRate = 0.2;
      tierLabel = 'Department Set Tier (75–149 copies · 20% off)';
    } else if (totalCopies >= 25) {
      discountRate = 0.15;
      tierLabel = 'Classroom Set Tier (25–74 copies · 15% off)';
    }

    const retailSubtotal = dynamicQuoteItems.reduce(
      (sum, item) => sum + counts[item.key] * item.price,
      0
    );
    const discountAmount = retailSubtotal * discountRate;
    const netTotal = retailSubtotal - discountAmount;
    const unitAfterDiscount = totalCopies > 0 ? netTotal / totalCopies : 0;
    const complimentaryTeacherGuides = Math.floor(totalCopies / 25);

    return {
      totalCopies,
      discountRate,
      tierLabel,
      retailSubtotal,
      discountAmount,
      netTotal,
      unitAfterDiscount,
      complimentaryTeacherGuides,
    };
  }, [counts, dynamicQuoteItems]);

  const handleQuickPreset = (copies: number) => {
    setCounts((prev) => ({ ...prev, [activeQuoteTarget]: copies }));
  };

  const handleAddFromCatalog = (wb: WorkbookTitle) => {
    const el = document.getElementById('quote-generator');
    if (wb.id.startsWith('ul-sci-6') || wb.id.startsWith('ul-tg-6')) {
      setActiveQuoteTarget('sci6');
      setCounts((c) => ({ ...c, sci6: Math.max(c.sci6, 30) }));
    }
    if (wb.id.startsWith('ul-sci-7') || wb.id.startsWith('ul-tg-7')) {
      setActiveQuoteTarget('sci7azsci');
      setCounts((c) => ({ ...c, sci7azsci: Math.max(c.sci7azsci, 30) }));
    }
    if (wb.id.startsWith('ul-sci-8') || wb.id.startsWith('ul-tg-8')) {
      setActiveQuoteTarget('sci8');
      setCounts((c) => ({ ...c, sci8: Math.max(c.sci8, 30) }));
    }
    if (wb.id === 'ul-math-68') {
      setActiveQuoteTarget('math68');
      setCounts((c) => ({ ...c, math68: Math.max(c.math68, 30) }));
    }
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const quoteSummaryText = useMemo(() => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const isFamilyOrder = purchaseType === 'esa-classwallet';
    const lines: string[] = [
      isFamilyOrder
        ? 'UNBROKEN PRESS LLC — ITEMIZED CURRICULUM QUOTE / INVOICE REQUEST'
        : 'UNBROKEN PRESS LLC — INSTITUTIONAL CURRICULUM QUOTE / PO REQUEST',
      `Date: ${todayIso}`,
      'Category: Curriculum / Educational Materials',
      `Jurisdiction & Standards: ${selectedJurisdiction.name} (${selectedJurisdiction.code} · ${selectedJurisdiction.examName})`,
      isFamilyOrder
        ? `Student Name: ${schoolName || '[Please enter student name]'}`
        : `School / Organization: ${schoolName || '[Please enter]'}`,
      isFamilyOrder
        ? `Parent / Guardian Name: ${buyerName || '[Please enter parent name]'}`
        : `Contact Name: ${buyerName || '[Please enter]'}`,
      '',
      'Itemized Educational Materials:',
    ];
    for (const item of dynamicQuoteItems) {
      const qty = counts[item.key];
      if (qty > 0) {
        lines.push(`- ${item.label} (${item.code}) — Qty ${qty} @ $${item.price.toFixed(2)} list`);
      }
    }
    lines.push('');
    lines.push(`Total Student Copies: ${quoteMath.totalCopies}`);
    lines.push(`Pricing Tier: ${quoteMath.tierLabel}`);
    lines.push(`Estimated Avg. Unit Price: $${quoteMath.unitAfterDiscount.toFixed(2)}`);
    lines.push(`Estimated Net Subtotal: $${quoteMath.netTotal.toFixed(2)} (Savings: $${quoteMath.discountAmount.toFixed(2)})`);
    lines.push(`Complimentary 192-Page Master Teacher's Guides Included: ${quoteMath.complimentaryTeacherGuides}`);
    lines.push('');
    lines.push(
      isFamilyOrder
        ? 'Please reply with a clean itemized Unbroken Press LLC PDF invoice showing Student Name, Parent Name, Date, Book Title/Grade, and Single Category (Curriculum / Educational Materials).'
        : 'Please send an official PDF Quote & Signed W-9 for Unbroken Press LLC.'
    );
    lines.push('');
    lines.push('Vendor Credentials: Unbroken Press LLC (Phoenix, AZ) • D-U-N-S®: 15-254-5514 • AZ ACC ID: 25141590 • Bowker ISBN Prefix: 979-8-953160 • Signed W-9 Ready');
    return lines.join('\n');
  }, [buyerName, schoolName, purchaseType, counts, quoteMath, dynamicQuoteItems, selectedJurisdiction]);

  const quoteSubject = `Unbroken Learning Quote Request (${selectedJurisdiction.code}) — ${quoteMath.totalCopies} Copies${schoolName ? ` (${schoolName})` : ''}`;

  const mailtoHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    quoteSubject
  )}&body=${encodeURIComponent(quoteSummaryText)}`;

  const gmailQuoteHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${encodeURIComponent(quoteSubject)}&body=${encodeURIComponent(quoteSummaryText)}`;

  const classwalletGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${encodeURIComponent('ClassWallet Direct Pay Invoice Request')}`;

  const buildEsaBundleMailto = (bundle?: EsaTurnkeyBundle) => {
    const subject = bundle
      ? `ClassWallet Direct Pay Invoice Request — ${bundle.sku}: ${bundle.title} (${bundle.price})`
      : 'ClassWallet Direct Pay Itemized Invoice Request — Unbroken Learning ESA Bundles';
    const body = bundle
      ? [
          'Hello Unbroken Press LLC / Unbroken Learning Team,',
          '',
          `Please send a pre-formatted, line-by-line ClassWallet-ready itemized PDF invoice for:`,
          `- Bundle SKU: ${bundle.sku} — ${bundle.title} (${bundle.price})`,
          '',
          'Student Full Name (as listed in ClassWallet / ESA portal): ',
          'Parent / Guardian or School Contact Name: ',
          'State ESA Program (e.g., AZ ESA Q3, AL CHOOSE Act, FL SUFS, NC ESA+, AR LEARNS): ',
          'Shipping Address: ',
          'Grade Level / State Edition (if applicable): ',
          '',
          'Thank you!',
        ].join('\n')
      : [
          'Hello Unbroken Press LLC / Unbroken Learning Team,',
          '',
          'Please send a pre-formatted, line-by-line ClassWallet-ready itemized PDF invoice for the following Unbroken Learning ESA bundle(s):',
          '- Bundle SKU(s) & Quantity: ',
          '- Student Full Name (as listed in ClassWallet / ESA portal): ',
          '- Parent / Guardian or School Contact Name: ',
          '- State ESA Program (e.g., AZ ESA Q3, AL CHOOSE Act, FL SUFS, NC ESA+, AR LEARNS): ',
          '- Shipping Address: ',
          '',
          'Thank you!',
        ].join('\n');
    return `mailto:cjgreen@unbrokenpress.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(quoteSummaryText);
      setCopiedQuote(true);
      setTimeout(() => setCopiedQuote(false), 2200);
    } catch {
      setCopiedQuote(false);
    }
  };

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* 1. Flagship Studio-Lit Dark-Blueprint Unbroken Learning Hero */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-[#0B1220] text-white">
        {/* Full-Bleed 16:9 Studio Flip-Books Artwork (Dark Blueprint Left + Fanned 6th/7th/8th Flip-Books Right) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={resolveAssetUrl('/src/assets/images/hero_unbroken_learning_flipbooks.jpg')}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-[74%_center] sm:object-right opacity-95"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,18,32,0.96) 0%, rgba(11,18,32,0.88) 42%, rgba(11,18,32,0.34) 68%, rgba(11,18,32,0.08) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,18,32,0.45) 0%, rgba(11,18,32,0) 22%, rgba(11,18,32,0) 76%, #0B1220 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.9)]" />
              <span>Unbroken Learning · 336 Nationwide Flip-Books · All 56 U.S. Jurisdictions</span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
              <span className="block">Classroom-Tested Flip-Books.</span>
              <span className="block text-teal-300">Built for All 50 States &amp; Territories.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Co-authored by <strong className="font-semibold text-white">CJ GREEN &amp; SANDRA GREEN</strong> — Grade color-coded 8.5&quot; × 11&quot; Student 2-in-1 Flip-Books (<strong className="text-[#F5C451]">$16.99</strong>) &amp; 192-page Teacher&rsquo;s Editions (<strong className="text-[#F5C451]">$39.99</strong>) featuring 12 Graphic Reference Guides and our 4-Language Science Glossary.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-300">
              <span>School &amp; District POs (15–25% Off)</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Signed W-9 Ready</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>State ESA / ClassWallet</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>DonorsChoose Eligible</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#nationwide-science-map"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('nationwide-science-map')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_8px_24px_rgba(245,196,81,0.28)] whitespace-nowrap hover:bg-amber-300 transition-colors"
              >
                <span>Explore 50-State &amp; Territory Map</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#student-editions"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('student-editions')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-teal-400/55 bg-teal-950/65 px-5 py-2.5 text-sm font-semibold text-teal-100 backdrop-blur-sm whitespace-nowrap hover:border-teal-300 hover:bg-teal-900/75 hover:text-white transition-colors"
              >
                <span>Browse $16.99 Flip-Books</span>
              </a>
              <a
                href="#quote-generator"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('quote-generator')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-slate-950/60 px-4 py-2.5 text-sm font-semibold text-slate-100 backdrop-blur-sm whitespace-nowrap hover:border-[#F5C451]/60 hover:text-[#F5C451] transition-colors"
              >
                <span>Instant PO Quote</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Educator Resource Navigator Bar */}
      <nav
        aria-label="Educator resource navigator"
        className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs"
      >
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <span className="mr-1 font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Resources:
          </span>
          {(
            [
              { id: 'nationwide-science-map', label: '50-State & Territory Map (56)' },
              { id: 'new-releases-2027', label: 'New Releases (15 Books)' },
              { id: 'student-editions', label: 'Student Flip-Books ($16.99)' },
              { id: 'teacher-guides', label: "Teacher's Editions ($39.99)" },
              { id: 'sandra-cre8ed-2-teach', label: 'Cre-8-ed 2 Teach (5.0 ★)' },
              { id: 'pbis-playbooks', label: 'PBIS Playbooks (K–8)' },
              { id: 'educator-tpt-hub', label: 'TpT Stores (Science & 95 Math)' },
              { id: 'donorschoose-funding', label: 'DonorsChoose & ESA Funding', openWalkthrough: true },
              { id: 'classwallet-esa', label: 'ClassWallet / ESA Direct Pay' },
              { id: 'quote-generator', label: 'Instant PO Quote' },
              { id: 'flip-simulator', label: 'How 2-in-1 Works' },
            ] as const
          ).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                if ('openWalkthrough' in link && link.openWalkthrough) {
                  jumpToDonorsChoose();
                } else {
                  document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#0F1E3A] whitespace-nowrap transition-colors hover:border-[#047857] hover:bg-emerald-50 hover:text-[#047857]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 1.5 Interactive Clickable 50-State + DC + 5 U.S. Territories Science Map */}
      <UsScienceMap
        selectedCode={selectedStateCode}
        onSelectCode={(code) => setSelectedStateCode(code)}
      />

      {/* 2. Dynamic State-Powered Student Editions & Expanded 192-Page Master Teacher's Guides */}
      <section id="student-editions" className="scroll-mt-28 border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#0F1E3A] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#F5C451]">
                  {selectedJurisdiction.code}
                </span>
                <p className="text-xs font-semibold text-[#047857]">
                  UNBROKEN LEARNING ▪ CJ GREEN &amp; SANDRA GREEN · {selectedJurisdiction.examName} · $16.99
                </p>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                {selectedJurisdiction.name} 2-in-1 Science Flip-Books (Grades 6, 7 &amp; 8)
              </h2>
              <p className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                  {selectedJurisdictionTier === 'live'
                    ? 'LIVE ON AMAZON PRIME & CLASSWALLET ESA'
                    : selectedJurisdictionTier === 'wave1'
                      ? 'BOWKER ISBNs ASSIGNED · PRINT-READY & ESA / PO READY'
                      : 'PRINT-READY (56/56 BUILT) · DIRECT / SCHOOL PO READY'}
                </span>
                <span>
                  Aligned to {selectedJurisdiction.standardsName} · Includes 12 Graphic Reference Guides &amp; 4-Language Science Glossary (EN/ES/FR/DE).
                </span>
              </p>
            </div>

            {/* Grade Filter Pills */}
            <div
              role="group"
              aria-label="Filter student flip-books by grade"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  { id: 'all', label: `All Grades (${studentScienceEditions.length})` },
                  { id: '6th', label: '6th Grade' },
                  { id: '7th', label: '7th Grade' },
                  { id: '8th', label: '8th Grade' },
                ] as const
              ).map((pill) => {
                const active = studentGradeFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setStudentGradeFilter(pill.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'border-[#0F1E3A] bg-[#0F1E3A] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F1E3A]/40 hover:text-[#0F1E3A]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-7 md:grid-cols-3">
            {filteredStudentEditions.map((wb) => {
              const gradeNum: 6 | 7 | 8 = wb.grade.includes('6th')
                ? 6
                : wb.grade.includes('7th')
                  ? 7
                  : 8;
              return (
              <article
                key={wb.id}
                className="group flex flex-col justify-between rounded-md border border-slate-200 bg-[#F8FAFC] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F1E3A]/45"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setInspectedWorkbook(wb)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#047857]"
                    aria-label={`Look inside ${wb.title}`}
                  >
                    {Boolean(
                      getRealStateCoverUrl(selectedJurisdiction.code, 'student', gradeNum)
                    ) ? (
                      <BookCoverArt
                        title={wb.title}
                        subtitle={wb.subtitle}
                        kicker={`${wb.grade} · ${wb.subject}`}
                        author={wb.authors}
                        imageUrl={getRealStateCoverUrl(
                          selectedJurisdiction.code,
                          'student',
                          gradeNum
                        )}
                        isFinishedCover
                        variant="workbook-student"
                        aspectClass="aspect-[17/22]"
                        compact
                      />
                    ) : (
                      <StateFlipBookCoverCard
                        stateCode={selectedJurisdiction.code}
                        stateName={selectedJurisdiction.name}
                        examName={selectedJurisdiction.examName}
                        standardsName={selectedJurisdiction.standardsName}
                        gradeNumber={gradeNum}
                        editionType="student"
                        statusBadge={
                          selectedJurisdictionTier === 'wave1'
                            ? 'Wave 1 · Bowker ISBNs Assigned'
                            : 'Print-Ready · School PO Ready'
                        }
                      />
                    )}
                  </button>

                  {/* Clean non-dangling metadata row */}
                  <div className="mt-4 flex items-start justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#047857] whitespace-nowrap">
                        {selectedJurisdiction.code} · {wb.grade}
                      </span>
                      <span className="text-xs font-medium leading-snug text-slate-600">
                        {wb.status || (wb.amazonUrl ? 'Available Now' : 'Direct / ESA Ready')}
                      </span>
                    </div>
                    <span className="font-mono font-semibold tabular-nums text-[#0F1E3A] shrink-0 pt-0.5">
                      ${wb.price.toFixed(2)}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#0F1E3A]">
                    {wb.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-600 line-clamp-2">{wb.subtitle}</p>

                  <DisclosurePanel
                    variant="light"
                    label="Details & Standards Alignment"
                    openLabel="Hide Details"
                    className="mt-3"
                    triggerClassName="w-full"
                  >
                    <p className="text-xs leading-relaxed text-slate-600">
                      {wb.description}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {wb.trimSize} · {wb.authors}
                    </p>
                    <div className="mt-1 font-mono text-[11px] tabular-nums text-slate-500">
                      {wb.isbn && <span>ISBN {wb.isbn}</span>}
                      {wb.isbn && wb.asin && <span> · </span>}
                      {wb.asin && <span>ASIN {wb.asin}</span>}
                      {!wb.isbn && !wb.asin && (
                        <span>{selectedJurisdiction.name} · {selectedJurisdiction.examName}</span>
                      )}
                    </div>
                  </DisclosurePanel>
                </div>

                {/* Look Inside + Dual Purchase Options (Buy Direct / School PO & ESA + Amazon Prime) */}
                <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setInspectedWorkbook(wb)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#0F1E3A]/25 bg-white px-3 py-2 text-xs font-semibold text-[#0F1E3A] whitespace-nowrap hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Look Inside / Sample Pages</span>
                  </button>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <a
                      href="/esa#invoice-generator"
                      onClick={handleGoToEsaGenerator}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0F1E3A] px-3 py-2 text-center text-[11px] font-bold text-white hover:bg-[#192F59] transition-colors"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Buy Direct / ESA</span>
                    </a>

                    {wb.amazonUrl ? (
                      <a
                        href={wb.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#047857] px-3 py-2 text-center text-[11px] font-bold text-white hover:bg-[#065F46] transition-colors"
                      >
                        <span>Amazon Prime</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddFromCatalog(wb)}
                        className="inline-flex items-center justify-center gap-1 rounded-md border border-emerald-600/40 bg-emerald-50 px-2.5 py-2 text-center text-[11px] font-bold text-[#047857] hover:bg-emerald-100 transition-colors cursor-pointer"
                      >
                        <span>School PO Quote</span>
                      </button>
                    )}
                  </div>

                  {!wb.amazonUrl && (
                    <p className="text-center font-mono text-[10px] text-slate-500">
                      Coming to Amazon · Request Direct / ESA Pre-Order Today
                    </p>
                  )}
                </div>
              </article>
              );
            })}
          </div>

          {mathFlipBookEdition && (
            <div className="mt-6 flex flex-col gap-4 rounded-md border border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#047857]">
                  Middle School Mathematics · Co-Authored by SANDRA GREEN &amp; CJ GREEN
                </p>
                <h3 className="mt-0.5 font-display text-lg font-semibold text-[#0F1E3A]">
                  {mathFlipBookEdition.title} (Grades 6–8 · $16.99)
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600">
                  {mathFlipBookEdition.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInspectedWorkbook(mathFlipBookEdition)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#0F1E3A]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1E3A] hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Specs &amp; ISBN</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAddFromCatalog(mathFlipBookEdition)}
                  className="rounded-md bg-[#0F1E3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#192F59] cursor-pointer whitespace-nowrap"
                >
                  Add Math to PO Quote
                </button>
              </div>
            </div>
          )}

          {/* Teacher's Editions (Grades 6–8 · $39.99) */}
          <div id="teacher-guides" className="scroll-mt-28 mt-14 border-t border-slate-200 pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#047857]">
                  1-for-1 Desk Mirrors · 192 Pages · UNBROKEN LEARNING ▪ CJ GREEN &amp; SANDRA GREEN
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                  {selectedJurisdiction.name} Teacher&rsquo;s Editions (Grades 6, 7 &amp; 8 · $39.99)
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Aligned to {selectedJurisdiction.name} ({selectedJurisdiction.examName}) with Complete CER Answer Keys, Exemplar Rubrics &amp; 4-Language ELL Teaching Guide.
                </p>
              </div>
              <p className="text-xs font-medium text-slate-600">
                1 Complimentary Teacher&rsquo;s Edition ($39.99 value) included free with every 25+ student class set.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
              {activeStateTeacherGuides.map((tg) => {
                const gradeNum: 6 | 7 | 8 = tg.grade.includes('6th')
                  ? 6
                  : tg.grade.includes('7th')
                    ? 7
                    : 8;
                return (
                <article
                  key={tg.id}
                  className="group flex flex-col justify-between rounded-md border border-emerald-200 bg-emerald-50/35 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#047857]/60"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setInspectedWorkbook(tg)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#047857]"
                      aria-label={`Look inside ${tg.title}`}
                    >
                      {Boolean(
                        getRealStateCoverUrl(selectedJurisdiction.code, 'teacher', gradeNum)
                      ) ? (
                        <BookCoverArt
                          title={tg.title}
                          subtitle={tg.subtitle}
                          kicker={`${tg.grade} · Teacher's Guide`}
                          author={tg.authors}
                          imageUrl={getRealStateCoverUrl(
                            selectedJurisdiction.code,
                            'teacher',
                            gradeNum
                          )}
                          isFinishedCover
                          variant="workbook-teacher"
                          aspectClass="aspect-[17/22]"
                          compact
                        />
                      ) : (
                        <StateFlipBookCoverCard
                          stateCode={selectedJurisdiction.code}
                          stateName={selectedJurisdiction.name}
                          examName={selectedJurisdiction.examName}
                          standardsName={selectedJurisdiction.standardsName}
                          gradeNumber={gradeNum}
                          editionType="teacher"
                          statusBadge={
                            selectedJurisdictionTier === 'wave1'
                              ? 'Wave 1 · Bowker ISBNs Assigned'
                              : 'Print-Ready · School PO Ready'
                          }
                        />
                      )}
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#047857]">
                        {selectedJurisdiction.code} · {tg.grade} · 192 Pages
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[#0F1E3A]">
                        ${tg.price.toFixed(2)}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#0F1E3A]">
                      {tg.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-600 line-clamp-2">
                      {tg.subtitle}
                    </p>

                    <DisclosurePanel
                      variant="light"
                      label="Details, Alignment & ISBN"
                      openLabel="Hide Details"
                      className="mt-3"
                      triggerClassName="w-full"
                    >
                      <p className="text-xs leading-relaxed text-slate-600">
                        {tg.description}
                      </p>
                      <p className="mt-2 text-[11px] font-medium text-[#047857]">
                        {tg.alignment}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-500">
                        {tg.trimSize} · {tg.authors}
                      </p>
                      <p className="mt-1 font-mono text-[11px] tabular-nums text-slate-500">
                        {tg.isbn ? `ISBN ${tg.isbn} · IngramSpark & School PO Ready` : `${selectedJurisdiction.name} · IngramSpark & School PO Ready`}
                      </p>
                    </DisclosurePanel>
                  </div>

                  <div className="mt-5 flex flex-col gap-2 border-t border-emerald-200/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setInspectedWorkbook(tg)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#047857]/35 bg-white px-3 py-2 text-xs font-semibold text-[#0F1E3A] whitespace-nowrap hover:bg-emerald-50 transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                      <span>Look Inside / Sample Pages</span>
                    </button>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <a
                        href="/esa#invoice-generator"
                        onClick={handleGoToEsaGenerator}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0F1E3A] px-3 py-2 text-center text-[11px] font-bold text-white hover:bg-[#192F59] transition-colors"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Buy Direct / ESA</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleAddFromCatalog(tg)}
                        className="rounded-md bg-[#047857] px-3 py-2 text-center text-[11px] font-bold text-white hover:bg-[#065F46] transition-colors cursor-pointer"
                      >
                        Free w/ 25+ PO
                      </button>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </div>

          {/* Featured Hands-On STEM & AI Literacy Companion (Grades 3 to 8 & Homeschool) */}
          <div className="mt-14 border-t border-slate-200 pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#047857]">
                  Featured STEM &amp; AI Literacy Companion • Grades 3 to 8, Families &amp; Homeschoolers
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                  Screen-Free Science, Workshop &amp; AI Literacy Activity Book
                </h2>
              </div>
              <p className="font-mono text-xs font-semibold text-[#0F1E3A] tabular-nums">
                Print ISBN-13: {CLANKER_COLORING_META.isbn13} • {CLANKER_COLORING_META.priceDisplay}
              </p>
            </div>

            <article className="mt-6 grid grid-cols-1 items-center gap-8 rounded-lg border-2 border-[#0E224A]/25 bg-[#0E224A] p-6 text-white shadow-sm sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <button
                  type="button"
                  onClick={() => onNavigate?.('clanker-coloring')}
                  className="group block w-full overflow-hidden rounded-sm border-2 border-[#FCC224]/60 bg-[#0B1A3A] p-1.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FCC224]"
                  aria-label="Inspect Hey Clanker! The Official Workshop & Science Coloring Companion"
                >
                  <div className="aspect-[17/22] w-full bg-[#0E224A]">
                    <img
                      src={CLANKER_COLORING_COVER_URL}
                      alt="Hey Clanker! The Official Workshop & Science Coloring Companion Front Cover"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>
              </div>

              <div className="lg:col-span-9">
                <p className="font-mono text-xs font-bold tracking-wider text-[#FCC224] tabular-nums">
                  {CLANKER_COLORING_META.statusLine}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#FCC224] sm:text-3xl">
                  {CLANKER_COLORING_META.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {CLANKER_COLORING_META.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#FEF5DA]/90 line-clamp-2">
                  {CLANKER_COLORING_META.shortHook}
                </p>

                <DisclosurePanel
                  variant="blueprint"
                  label="Classroom Reproduction & Science Highlights"
                  openLabel="Hide Highlights"
                  className="mt-4"
                >
                  <div className="grid grid-cols-1 gap-3 border-t border-[#C8A987]/25 pt-3 text-xs text-[#FEF5DA] sm:grid-cols-3">
                    <div>
                      <span className="block font-mono font-bold text-[#FCC224]">
                        CLASSROOM REPRODUCTION
                      </span>
                      <span className="mt-1 block leading-relaxed">
                        Includes explicit permission for teachers and homeschoolers to photocopy individual plates for single-classroom activities.
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono font-bold text-[#FCC224]">
                        CLASSIC 16-COLOR BOX
                      </span>
                      <span className="mt-1 block leading-relaxed">
                        Every spread uses a standard 16-count crayon or colored pencil box with checklist chips right on the page.
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono font-bold text-[#FCC224]">
                        REAL CLASSROOM SCIENCE
                      </span>
                      <span className="mt-1 block leading-relaxed">
                        Covers exponential growth, sidewalk water meters, strawberry token counting, and hands-on engineering blueprints.
                      </span>
                    </div>
                  </div>
                </DisclosurePanel>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.amazon.com/dp/B0HVZGKSJ1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#FCC224] px-5 py-2.5 text-xs font-bold text-[#0E224A] hover:bg-[#FDE047] transition-colors whitespace-nowrap"
                  >
                    <span>Order on Amazon ($15.99)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate?.('clanker-coloring')}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#FCC224]/60 bg-[#1E427E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#26529A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Peek Inside &amp; View 16-Color Spreads</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FCC224]" aria-hidden="true" />
                  </button>

                  {CLANKER_COLORING_SAMPLE_PDF_URL && (
                    <a
                      href={CLANKER_COLORING_SAMPLE_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-[#C8A987]/55 bg-[#0B1A3A] px-4 py-2.5 text-xs font-semibold text-[#FEF5DA] hover:border-[#FCC224] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5 text-[#FCC224]" aria-hidden="true" />
                      <span>Download Free 10-Page Sample PDF</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2.5 Featured Partner Storefront: Sandra Green — Cre-8-ed 2 Teach (Teachers Pay Teachers) */}
      <section
        id="sandra-cre8ed-2-teach"
        className="scroll-mt-24 border-b border-amber-200/80 bg-gradient-to-b from-[#FFFDF7] via-[#FEF9EC]/60 to-white py-14"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-xl border-2 border-amber-300/70 bg-white shadow-sm">
            {/* Warm Navy-to-Emerald Top Accent Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#0F1E3A] via-[#17305A] to-[#047857] px-6 py-3 text-white">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-200">
                  Featured Educator Partner · Teachers Pay Teachers Storefront
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 font-mono text-[11px] font-bold text-amber-200">
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
                <span>
                  {SANDRA_TPT_STORE.ratingDisplay} / 5.0 · {SANDRA_TPT_STORE.reviewCount} Verified 5-Star Reviews
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Left Column: Profile, Experience & Story */}
                <div className="lg:col-span-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-amber-400 bg-[#0F1E3A] shadow-sm">
                      <img
                        src={SANDRA_TPT_STORE.avatarUrl}
                        alt="Sandra Green — Cre-8-ed 2 Teach on Teachers Pay Teachers"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857]">
                        Veteran TpT Seller · Co-Author of Unbroken Learning Flip-Books
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F1E3A] sm:text-3xl">
                        {SANDRA_TPT_STORE.educatorName} —{' '}
                        <span className="text-[#047857]">{SANDRA_TPT_STORE.storeName}</span>
                      </h2>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {SANDRA_TPT_STORE.educationLine}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    Backed by <strong className="font-semibold text-[#0F1E3A]">30+ years of classroom teaching</strong> and{' '}
                    <strong className="font-semibold text-[#0F1E3A]">years of veteran experience on Teachers Pay Teachers</strong>,{' '}
                    Sandra Green&rsquo;s <strong className="font-semibold text-[#047857]">{SANDRA_TPT_STORE.storeName}</strong>{' '}
                    storefront has earned a perfect <strong className="font-semibold text-[#0F1E3A]">5.0-star rating across {SANDRA_TPT_STORE.reviewCount} educator reviews</strong>.
                    Every download—from Engage NY &amp; Eureka Math full reviews and student tool kits to interactive notebooking and Flip-Book companion resources—is built, refined, and proven in real middle school classrooms.
                  </p>

                  {/* Trust Badges Strip */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-xs font-bold text-amber-950">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                      <span>5.0 ★ ({SANDRA_TPT_STORE.reviewCount} Educator Reviews)</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs font-semibold text-sky-950">
                      <Award className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                      <span>{SANDRA_TPT_STORE.experienceBadge}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-950">
                      <BookOpen className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                      <span>{SANDRA_TPT_STORE.totalProducts} Classroom-Tested Resources</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-[#0F1E3A]">
                      <Users className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                      <span>{SANDRA_TPT_STORE.followersCount}+ Followers</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                      {SANDRA_TPT_STORE.honorBadge}
                    </span>
                  </div>
                </div>

                {/* Right Column: High-Impact Stat Card + Direct TpT CTAs */}
                <div className="lg:col-span-4">
                  <div className="rounded-lg border border-amber-200/90 bg-gradient-to-b from-amber-50/70 to-slate-50 p-5">
                    <div className="flex items-center justify-between border-b border-amber-200/70 pb-3">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
                        Verified TpT Reputation
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                        <Star className="h-3.5 w-3.5 fill-amber-500" aria-hidden="true" />
                        <Star className="h-3.5 w-3.5 fill-amber-500" aria-hidden="true" />
                        <Star className="h-3.5 w-3.5 fill-amber-500" aria-hidden="true" />
                        <Star className="h-3.5 w-3.5 fill-amber-500" aria-hidden="true" />
                        <Star className="h-3.5 w-3.5 fill-amber-500" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-md border border-slate-200/80 bg-white px-2 py-2.5">
                        <div className="font-display text-lg font-bold text-[#0F1E3A] tabular-nums">
                          {SANDRA_TPT_STORE.ratingDisplay}★
                        </div>
                        <div className="font-mono text-[10px] font-semibold uppercase text-slate-500">
                          Rating
                        </div>
                      </div>
                      <div className="rounded-md border border-slate-200/80 bg-white px-2 py-2.5">
                        <div className="font-display text-lg font-bold text-[#047857] tabular-nums">
                          {SANDRA_TPT_STORE.reviewCount}
                        </div>
                        <div className="font-mono text-[10px] font-semibold uppercase text-slate-500">
                          Reviews
                        </div>
                      </div>
                      <div className="rounded-md border border-slate-200/80 bg-white px-2 py-2.5">
                        <div className="font-display text-lg font-bold text-[#0F1E3A] tabular-nums">
                          {SANDRA_TPT_STORE.totalProducts}
                        </div>
                        <div className="font-mono text-[10px] font-semibold uppercase text-slate-500">
                          Resources
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-2.5">
                      <a
                        href={SANDRA_TPT_STORE.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0F1E3A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1B335E] transition-colors"
                      >
                        <span>Visit Cre-8-ed 2 Teach on TpT</span>
                        <ExternalLink className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setTptStoreTab('math');
                          window.setTimeout(() => {
                            document
                              .getElementById('educator-tpt-hub')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }, 50);
                        }}
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-[#047857]/40 bg-white px-4 py-2 text-xs font-bold text-[#047857] hover:bg-emerald-50 transition-colors cursor-pointer"
                      >
                        <span>Browse All {SANDRA_TPT_STORE.totalProducts} Resources &amp; {SANDRA_TPT_STORE.freebieCount} Freebies</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.15 New Releases Showcase: 180 Days of Daily Math Fluency (6 Books) & Family Keepsake Gift Series (9 Books) */}
      <section
        id="new-releases-2027"
        className="scroll-mt-24 border-t border-slate-200 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9] py-16"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-50 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
                  <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>New 2027 Print Releases · 15 New Workbooks</span>
                </span>
                <span className="inline-flex items-center rounded-full border border-emerald-600/30 bg-emerald-50 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  ClassWallet ESA Direct Pay Eligible
                </span>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                UNBROKEN LEARNING • CJ GREEN &amp; SANDRA GREEN
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F1E3A] sm:text-3xl">
                180 Days of Daily Math Fluency &amp; Family Keepsake Gift Series
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Two brand-new print series crafted for calm daily skill-building and meaningful family mentorship—featuring verified Bowker ISBN-13s, crisp 8.5&quot; × 11&quot; layouts, and instant self-serve ClassWallet ESA Direct Pay invoicing on every student workbook.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-1.5 lg:items-end">
              <span className="font-mono text-xs font-bold text-[#0F1E3A]">
                14 Student ESA Editions + 1 Large-Print Adult Brain-Fitness Edition
              </span>
              <a
                href="/esa#invoice-generator"
                onClick={handleGoToEsaGenerator}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F1E3A] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0F766E]"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Self-Serve ClassWallet ESA Invoice</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Series 1: 180 Days of Daily Math Fluency (Books 1–6) */}
          <div className="mt-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                  Series 1 · 6 Print Volumes · Zero-Stress Daily Practice
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0F1E3A] sm:text-2xl">
                  180 Days of Daily Math Fluency (Books 1–6)
                </h3>
                <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Built on our &ldquo;Beat My Personal Best&rdquo; stress-free philosophy: 30 daily problems, visual strategy quick-guides, coloring progress trackers, 100% verified answer keys, and 7 cut-and-color fridge awards.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-600 whitespace-nowrap">
                Books 1–5: $12.99 (ESA Eligible) · Book 6 Adult: $13.99
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MATH_FLUENCY_180_BOOKS.map((book) => {
                const emailSubject = book.esaEligible
                  ? `ClassWallet ESA Direct Pay Invoice — ${book.title} (ISBN ${book.isbn} · ${book.price})`
                  : `Direct Print Order Inquiry — ${book.title} (ISBN ${book.isbn} · ${book.price})`;
                const emailBody = [
                  'Hello Unbroken Learning (CJ GREEN & SANDRA GREEN),',
                  '',
                  book.esaEligible
                    ? 'Please send a ClassWallet-ready itemized PDF invoice for:'
                    : 'I would like to order / request a direct invoice for:',
                  `- Title: ${book.title}`,
                  `- Grade / Audience: ${book.gradeBand}`,
                  `- ISBN-13: ${book.isbn}`,
                  `- Unit Price: ${book.price} US`,
                  '- Quantity: 1',
                  ...(book.esaEligible
                    ? [
                        '- Student Full Name (as listed in ClassWallet / ESA portal): ',
                        '- State ESA Program: ',
                      ]
                    : []),
                  '',
                  'Thank you!',
                ].join('\n');
                const mailHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

                return (
                  <article
                    key={book.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#0F766E]/55 hover:shadow-md"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#0F766E]/25 bg-[#0F766E]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                          {book.bookNumber}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                            book.esaEligible
                              ? 'border border-emerald-300 bg-emerald-50 text-emerald-800'
                              : 'border border-amber-300 bg-amber-50 text-amber-900'
                          }`}
                        >
                          {book.gradeBand}
                        </span>
                      </div>

                      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-900/5 p-2">
                        <div className="mx-auto aspect-[425/550] max-w-[215px] overflow-hidden rounded-sm shadow-sm">
                          <img
                            src={book.coverUrl}
                            alt={book.coverAlt}
                            width={425}
                            height={550}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>

                      <h4 className="mt-4 font-display text-base font-bold leading-snug text-[#0F1E3A]">
                        {book.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-slate-600">
                        {book.subtitle}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-y border-slate-100 py-2 font-mono text-xs">
                        <span className="text-base font-extrabold text-[#0F1E3A] tabular-nums">
                          {book.price}
                        </span>
                        <span className="text-[11px] font-semibold text-[#0F766E] tabular-nums">
                          ISBN {book.isbn}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                        {book.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                            <span className="leading-snug">{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4">
                      {book.esaEligible ? (
                        <>
                          <a
                            href="/esa#invoice-generator"
                            onClick={handleGoToEsaGenerator}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#0F1E3A] px-3.5 py-2.5 text-center text-xs font-bold text-white transition-colors hover:bg-[#0F766E]"
                          >
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>ClassWallet ESA Direct Pay Invoice ({book.price})</span>
                          </a>
                          <a
                            href={mailHref}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-center text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#0F766E] hover:bg-emerald-50 hover:text-[#0F766E]"
                          >
                            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Email Custom ESA / School PO Invoice</span>
                          </a>
                        </>
                      ) : (
                        <a
                          href={mailHref}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#B47B2B] px-3.5 py-2.5 text-center text-xs font-bold text-white transition-colors hover:bg-[#96631E]"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Order Large-Print Adult Edition ({book.price})</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Series 2: Grandparent / Favorite Aunt / Favorite Uncle Keepsake Gift Series (9 Books) */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B47B2B]">
                  Series 2 · 9 Keepsake Gift Editions · $14.99 Each
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0F1E3A] sm:text-2xl">
                  Grandparent, Favorite Aunt &amp; Favorite Uncle Keepsake Gift Series
                </h3>
                <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Heirloom-quality 8.5&quot; × 11&quot; student workbooks pairing Classic Cursive Handwriting, Old-School Real-World Life Skills, and Back-to-School &amp; 50 States Heritage with guided dedication pages, thank-you letters, and intergenerational family interview prompts.
                </p>
              </div>

              {/* Filter Pills by Gift Edition */}
              <div
                role="tablist"
                aria-label="Filter Keepsake Gift Series by family edition"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(
                  [
                    { id: 'all', label: 'All 9 Editions' },
                    { id: 'grandparent', label: 'Grandma & Grandpa (3)' },
                    { id: 'aunt', label: 'Favorite Aunt (3)' },
                    { id: 'uncle', label: 'Favorite Uncle (3)' },
                  ] as const
                ).map((tab) => {
                  const isActive = keepsakeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setKeepsakeFilter(tab.id)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'border-[#0F1E3A] bg-[#0F1E3A] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {KEEPSAKE_GIFT_BOOKS.filter(
                (book) => keepsakeFilter === 'all' || book.giver === keepsakeFilter
              ).map((book) => {
                const emailSubject = `ClassWallet ESA Direct Pay Invoice — ${book.title} (ISBN ${book.isbn} · ${book.price})`;
                const emailBody = [
                  'Hello Unbroken Learning (CJ GREEN & SANDRA GREEN),',
                  '',
                  'Please send a ClassWallet-ready itemized PDF invoice for:',
                  `- Title: ${book.title}`,
                  `- Keepsake Edition: ${book.giverLabel} · ${book.topic}`,
                  `- ISBN-13: ${book.isbn}`,
                  `- Unit Price: ${book.price} US (ESA / ClassWallet Eligible)`,
                  '- Quantity: 1',
                  '- Student Full Name (as listed in ClassWallet / ESA portal): ',
                  '- State ESA Program: ',
                  '',
                  'Thank you!',
                ].join('\n');
                const mailHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

                return (
                  <article
                    key={book.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-amber-500/60 hover:shadow-md"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-amber-400/50 bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-950">
                          {book.giverLabel}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                          {book.topic}
                        </span>
                      </div>

                      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-amber-950/5 p-2">
                        <div className="mx-auto aspect-[425/550] max-w-[215px] overflow-hidden rounded-sm shadow-sm">
                          <img
                            src={book.coverUrl}
                            alt={book.coverAlt}
                            width={425}
                            height={550}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>

                      <h4 className="mt-4 font-display text-base font-bold leading-snug text-[#0F1E3A]">
                        {book.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-slate-600">
                        {book.subtitle}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-y border-slate-100 py-2 font-mono text-xs">
                        <span className="text-base font-extrabold text-[#0F1E3A] tabular-nums">
                          {book.price}
                        </span>
                        <span className="text-[11px] font-semibold text-[#0F766E] tabular-nums">
                          ISBN {book.isbn}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                        {book.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                            <span className="leading-snug">{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4">
                      <a
                        href="/esa#invoice-generator"
                        onClick={handleGoToEsaGenerator}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#0F1E3A] px-3.5 py-2.5 text-center text-xs font-bold text-white transition-colors hover:bg-[#0F766E]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>ClassWallet ESA Direct Pay Invoice ({book.price})</span>
                      </a>
                      <a
                        href={mailHref}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-center text-[11px] font-semibold text-slate-700 transition-colors hover:border-amber-600 hover:bg-amber-50 hover:text-amber-900"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Email Custom ESA / Gift Invoice</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3.25 Turnkey Small-School PBIS Playbook Series (Grades K–8) */}
      <section
        id="pbis-playbooks"
        className="scroll-mt-24 border-t border-slate-200 bg-gradient-to-b from-[#F4F8F9] via-white to-[#F8FAFC] py-16"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#0F766E]/30 bg-[#0F766E]/10 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                  3-Volume Print Series · Production-Ready
                </span>
                <span className="inline-flex items-center rounded-full border border-amber-500/35 bg-amber-50 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
                  Bilingual EN/ES Forms Inside Every Volume
                </span>
              </div>
              <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                UNBROKEN LEARNING • CJ GREEN &amp; SANDRA GREEN
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F1E3A] sm:text-3xl">
                Turnkey Small-School PBIS Playbook Series (Grades K–8)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Engineered for small schools, charter campuses, microschools, and K–8 leadership teams. Each 8.5&quot; × 11&quot; volume pairs a 30-day launch roadmap, ready-to-photocopy Tier 1 &amp; Tier 2 matrices, and 30-minute staff PD scripts with reproducible bilingual English &amp; Spanish student and family forms—backed by a single-campus photocopy license.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-1.5 lg:items-end">
              <span className="font-mono text-xs font-bold text-[#0F1E3A]">
                Verified Bowker ISBN-13s · Direct PO &amp; ESA Eligible
              </span>
              <a
                href="/esa#invoice-generator"
                onClick={handleGoToEsaGenerator}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F1E3A] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0F766E]"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Generate School PO / ESA Invoice</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PBIS_PLAYBOOK_VOLUMES.map((vol) => {
              const poSubject = `School PO / Direct Invoice Request — ${vol.title} (ISBN ${vol.isbn})`;
              const poBody = [
                'Hello Unbroken Learning (CJ GREEN & SANDRA GREEN),',
                '',
                `I would like to request a School Purchase Order / Direct Invoice for:`,
                `- Title: ${vol.title}`,
                `- Edition: ${vol.editionNote}`,
                `- Specs: ${vol.pages} pages · ${vol.trim} · ${vol.price}`,
                `- ISBN-13: ${vol.isbn}`,
                '- Quantity Needed: [Please enter quantity]',
                '- Campus / Organization Name: [Please enter name]',
                '',
                'Thank you!',
              ].join('\n');
              const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO_INFO.email)}&su=${encodeURIComponent(poSubject)}&body=${encodeURIComponent(poBody)}`;

              return (
                <article
                  key={vol.id}
                  className={`flex flex-col justify-between rounded-xl border p-5 shadow-xs transition-all hover:shadow-md ${
                    vol.featured
                      ? 'border-amber-500/70 bg-gradient-to-b from-amber-50/45 via-white to-white ring-1 ring-amber-400/40'
                      : 'border-slate-200 bg-white hover:border-[#0F766E]/50'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                          vol.featured
                            ? 'bg-amber-100 text-amber-950 border border-amber-400/60'
                            : 'bg-[#0F766E]/10 text-[#0F766E] border border-[#0F766E]/25'
                        }`}
                      >
                        {vol.volumeLabel}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums">
                        {vol.badge}
                      </span>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-[#0F2933]/5 p-2">
                      <div className="mx-auto aspect-[17/22] max-w-[240px] overflow-hidden rounded-sm shadow-sm">
                        <img
                          src={vol.coverUrl}
                          alt={vol.coverAlt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#0F1E3A]">
                      {vol.title}
                    </h3>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-slate-100 py-2 font-mono text-xs">
                      <span className="text-base font-extrabold text-[#0F1E3A] tabular-nums">
                        {vol.price}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="font-semibold text-slate-700 tabular-nums">
                        {vol.pages} pp · {vol.trim}
                      </span>
                      <span className="w-full text-[11px] font-semibold text-[#0F766E] tabular-nums">
                        ISBN-13: {vol.isbn}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[11px] font-semibold leading-snug text-slate-700">
                      {vol.editionNote}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {vol.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                      {vol.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              vol.featured ? 'text-amber-700' : 'text-[#0F766E]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4">
                    <a
                      href="/esa#invoice-generator"
                      onClick={handleGoToEsaGenerator}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-md px-3.5 py-2.5 text-center text-xs font-bold text-white transition-colors ${
                        vol.featured
                          ? 'bg-[#B47B2B] hover:bg-[#96631E]'
                          : 'bg-[#0F1E3A] hover:bg-[#0F766E]'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Request School Purchase Order / Direct Invoice</span>
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={gmailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-2 text-[11px] font-semibold text-[#0F1E3A] transition-colors hover:border-[#0F766E] hover:bg-emerald-50/60"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                        <span>Open in Gmail</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-2 text-[11px] font-semibold text-[#0F1E3A] transition-colors hover:border-[#0F766E] hover:bg-white cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                            <span className="text-emerald-800">Email Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                            <span>Copy PO Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#0F2933] px-5 py-4 text-white sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300">
                UNBROKEN LEARNING • CJ GREEN &amp; SANDRA GREEN
              </p>
              <p className="mt-0.5 text-xs text-slate-200">
                Ordering multiple staff copies for a K–8 school, charter campus, or microschool? Use our instant ClassWallet / School PO Invoice Generator or email{' '}
                <span className="font-mono font-semibold text-white">{STUDIO_INFO.email}</span> for campus volume quotes.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  <span>Copied {STUDIO_INFO.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy {STUDIO_INFO.email}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 3.5 Featured Digital Materials: Family-Built Educator Hub (Science by CJ GREEN + Math by Sandra Green) + AZ DonorsChoose */}
      <section id="educator-tpt-hub" className="scroll-mt-24 border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Family Educator Hub Intro Strip + Sleek Store Switcher Tabs */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857]">
                Family-Built Middle School Educator Hub · Teachers Pay Teachers
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                Middle School Science by CJ GREEN &amp; Middle School Math by Sandra Green
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Switch Teachers Pay Teachers Storefront"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tptStoreTab === 'science'}
                onClick={() => setTptStoreTab('science')}
                className={`rounded-md px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  tptStoreTab === 'science'
                    ? 'bg-[#0F1E3A] text-white shadow-xs'
                    : 'text-slate-700 hover:text-[#0F1E3A]'
                }`}
              >
                Science · Unbroken Learning (98+ Active Digital Downloads)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tptStoreTab === 'math'}
                onClick={() => setTptStoreTab('math')}
                className={`rounded-md px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  tptStoreTab === 'math'
                    ? 'bg-[#047857] text-white shadow-xs'
                    : 'text-slate-700 hover:text-[#047857]'
                }`}
              >
                Math · Cre-8-ed 2 Teach (95 Resources)
              </button>
            </div>
          </div>

          {/* Teachers Pay Teachers Live Storefront — Middle School Science by CJ GREEN & Sandra Green */}
          {tptStoreTab === 'science' && (
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857]">
                  UNBROKEN LEARNING ▪ CJ GREEN &amp; SANDRA GREEN · Teachers Pay Teachers
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                  Unbroken Learning by CJ GREEN — Live TpT Storefront
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                  <strong>98+ Active Digital Downloads</strong>—including the newly live <strong>Complete Middle School Science CER Handbook</strong>, <strong>7 State-Aligned Science Reference &amp; Test-Readiness Packets (AZ, TX, CA, FL, NY, PA, IL)</strong>, <strong>4 FREE Classroom Samplers</strong>, Bilingual EN/ES ELL Science Packs, 30-Day Bell Ringers, and K–12 Dual-Tone Emergency Sub Plans.
                </p>
              </div>
              <a
                href={SCIENCE_FLAGSHIP_TPT_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md bg-[#047857] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065F46] transition-colors whitespace-nowrap"
              >
                <span>Visit Official TpT Store</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* 98+ Active Digital Downloads Highlight Strip */}
            <div className="mt-6 rounded-lg border border-[#0F1E3A]/15 bg-[#0F1E3A] p-5 text-white">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FCC224] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0F1E3A]">
                      98+ Active Digital Downloads on TpT
                    </span>
                    <span className="font-mono text-[11px] text-emerald-300">
                      4 FREE Classroom Samplers · Dual-Tone (Full-Color + B&amp;W Copier)
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    CER Handbook, 7 State Science Reference Packets &amp; K–12 Sub Plans
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-200">
                    Try our <strong className="text-[#FCC224]">4 FREE Classroom Samplers</strong>, grab the new <strong className="text-white">Complete Middle School Science CER Handbook</strong> or <strong className="text-white">7 State-Aligned Science Reference &amp; Test-Readiness Packets (AZ, TX, CA, FL, NY, PA, IL)</strong>, and explore 98+ active digital downloads with verified answer keys.
                  </p>
                </div>
                <a
                  href={SCIENCE_FLAGSHIP_TPT_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-md bg-[#FCC224] px-4 py-2 text-xs font-bold text-[#0F1E3A] hover:bg-[#FDE047] transition-colors whitespace-nowrap"
                >
                  <span>Browse All 98+ Downloads</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  badge: 'FREE DOWNLOAD',
                  badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
                  title: '5 AM Emergency Science Sub Plan',
                  price: 'FREE',
                  desc: 'Complete zero-prep middle school science rescue packet with clear student directions, reading passage, and answer key—designed for unexpected sick mornings.',
                },
                {
                  badge: 'CLASSROOM TOOLKIT',
                  badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
                  title: 'CER Classroom Toolkit',
                  price: '$4.99',
                  desc: 'Ready-to-print 5-Step Claim-Evidence-Reasoning (CER) lab templates, sentence stems, grading rubrics, and student self-check scaffolds for Grades 6–8.',
                },
                {
                  badge: 'BUNDLE & SAVE',
                  badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
                  title: 'Emergency Science Sub Plans 3-Pack',
                  price: '$5.99',
                  desc: 'Three complete, high-engagement middle school science sub plans covering core life, physical, and Earth science concepts—print once and keep in your sub binder all year.',
                },
              ].map((prod) => (
                <article
                  key={prod.title}
                  className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${prod.badgeClass}`}
                      >
                        {prod.badge}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#0F1E3A] tabular-nums">
                        {prod.price}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#0F1E3A]">
                      {prod.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {prod.desc}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <a
                      href={SCIENCE_FLAGSHIP_TPT_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:text-[#065F46]"
                    >
                      <span>Get on Teachers Pay Teachers</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* 12 Middle School Science Flagship Packs (Bilingual EN/ES · CER · 30-Day Bell Ringers) */}
            <div className="mt-8 border-t border-slate-200 pt-7">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857]">
                    NEW FLAGSHIP COLLECTION · 12 DUAL-TONE MIDDLE SCHOOL SCIENCE PACKS (GRADES 6–8)
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F1E3A] sm:text-2xl">
                    Middle School Science Flagship Packs (Bilingual EN/ES · CER · Bell Ringers)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    NGSS &amp; Arizona AzSS aligned · 6 Bilingual EN/ES ELL Packs ($5.99), 3 Science CER 10-Lab Packs ($5.50 · 30 Investigations), and 3 Daily 30-Day Bell-Ringer &amp; Error-Analysis Packs ($5.50 · 90 Warm-Ups).
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Filter Science Flagship Packs"
                  className="inline-flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      { id: 'all', label: 'All Flagship (12)' },
                      { id: 'bilingual', label: 'Bilingual EN/ES (6)' },
                      { id: 'cer', label: 'CER Case Studies (3)' },
                      { id: 'bell-ringers', label: '30-Day Bell Ringers (3)' },
                    ] as const
                  ).map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setScienceFlagshipFilter(pill.id)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        scienceFlagshipFilter === pill.id
                          ? 'border-[#047857] bg-[#047857] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-[#047857] hover:text-[#047857]'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredScienceFlagshipPacks.map((pack) => (
                  <article
                    key={pack.id}
                    className="flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center gap-3.5 border-b border-slate-100 bg-slate-50/80 p-3.5">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white shadow-xs">
                          <img
                            src={resolveAssetUrl(pack.coverUrl)}
                            alt={`${pack.title} — ${pack.brandCredit}`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-emerald-900">
                              {pack.grade} · {pack.categoryLabel}
                            </span>
                            <span className="font-mono text-sm font-bold text-[#0F1E3A] tabular-nums">
                              {pack.price}
                            </span>
                          </div>
                          <h4 className="mt-1.5 font-display text-sm font-bold leading-snug text-[#0F1E3A] line-clamp-2">
                            {pack.title}
                          </h4>
                          <p className="mt-1 font-mono text-[10px] text-slate-500 truncate">
                            {pack.pages} · Dual-Tone PDF
                          </p>
                        </div>
                      </div>

                      <div className="p-4">
                        <p className="text-xs leading-relaxed text-slate-600 line-clamp-3">
                          {pack.summary}
                        </p>
                        <p className="mt-2 font-mono text-[10px] text-slate-500">
                          {pack.standards}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#047857]">
                          {pack.bundleTier}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-3">
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-500 truncate">
                        {pack.brandCredit}
                      </span>
                      <a
                        href={pack.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#0F1E3A] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#1E3A5F] transition-colors whitespace-nowrap"
                      >
                        <span>View on TpT</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs">
              <span className="font-medium text-emerald-950">
                Looking for Middle School Math? Explore <strong className="font-bold">Sandra Green&rsquo;s Cre-8-ed 2 Teach</strong> storefront (5.0 ★ · 540 Reviews · 95 Engage NY &amp; Eureka Math resources).
              </span>
              <button
                type="button"
                onClick={() => setTptStoreTab('math')}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#047857] px-3.5 py-1.5 font-bold text-white hover:bg-[#065F46] cursor-pointer whitespace-nowrap"
              >
                <span>Open 95 Math Resources</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
          )}

          {/* Sandra Green — Cre-8-ed 2 Teach Complete 95-Resource Math Catalog */}
          {tptStoreTab === 'math' && <SandraTptShowcase />}

          {/* Boxed Callout Card: Fund Your Classroom at $0 Out-of-Pocket — DonorsChoose® & School Funding Guide */}
          <div
            id="tpt-donorschoose-funding-guide"
            className="scroll-mt-28 rounded-xl border-2 border-[#0F1E3A]/20 bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0FDF4] p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#047857]">
                  Print + Digital Funding Pathways · $0 Out-of-Pocket for Teachers
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1E3A] sm:text-3xl">
                  Fund Your Classroom at $0 Out-of-Pocket — DonorsChoose® &amp; School Funding Guide
                </h2>
              </div>
              <a
                href="https://www.teacherspayteachers.com/store/unbroken-learning-by-cj-green"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-md bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46] transition-colors whitespace-nowrap"
              >
                <span>Open Unbroken Learning on TpT</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Path 1 — Physical 2-in-1 Flip-Books & Teacher's Editions */}
              <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 lg:col-span-5">
                <div>
                  <span className="inline-flex rounded-full bg-[#0F1E3A] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F5C451]">
                    Path 1 · Physical Books
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#0F1E3A]">
                    Physical 2-in-1 Science Flip-Books &amp; Teacher&rsquo;s Editions
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    Order physical classroom sets ($16.99 Student / $39.99 Teacher&rsquo;s Edition, 15%–25% bulk discounts + 1 free Teacher&rsquo;s Edition per 25 copies) via <strong className="text-[#0F1E3A]">District PO / ClassWallet ESA</strong> using our instant quote tool, or request physical copies through <strong className="text-[#0F1E3A]">DonorsChoose approved book vendors</strong>.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('quote-generator')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#0F1E3A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#192F59] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Open Instant PO / ESA Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={jumpToDonorsChoose}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#047857] hover:text-[#047857] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>AZ Book ASINs ↓</span>
                  </button>
                </div>
              </div>

              {/* Path 2 — Digital Downloads (98+ Active Downloads via TPT Gift Card Exception) */}
              <div className="flex flex-col justify-between rounded-lg border-2 border-[#047857]/35 bg-emerald-50/45 p-5 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#047857] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      Path 2 · Digital Downloads (98+ Active)
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#047857]">
                      TPT Gift Card Exception · Up to $500/Project
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#0F1E3A]">
                    98+ Active Digital Downloads — CER Handbook, 7 State Packets, Bilingual ELL &amp; Sub Plans
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                      <span>
                        Even after DonorsChoose&rsquo;s general gift-card ban, <strong className="text-[#0F1E3A]">TPT Gift Cards remain an official DonorsChoose exception</strong> (<strong className="text-[#0F1E3A]">$100 increments</strong>, up to <strong className="text-[#0F1E3A]">5 cards / $500 per project</strong>).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                      <span>
                        In your DonorsChoose project &ldquo;Why&rdquo; essay, describe the specific <strong className="text-[#0F1E3A]">Unbroken Learning by CJ GREEN</strong> standards-aligned digital downloads (Emergency Sub Plans, Bilingual EN/ES Science Packs, CER &amp; State Science Reference Packets) you plan to use for your students.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                      <span>
                        Once funded, electronic TPT gift codes arrive within <strong className="text-[#0F1E3A]">~3 business days</strong> and can be redeemed directly on our official{' '}
                        <a
                          href="https://www.teacherspayteachers.com/store/unbroken-learning-by-cj-green"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#047857] underline underline-offset-2 hover:text-[#065F46]"
                        >
                          Unbroken Learning by CJ GREEN TpT storefront
                        </a>
                        .
                      </span>
                    </li>
                  </ul>

                  {/* 1-Click Sample DonorsChoose Essay Snippet Box */}
                  <div className="mt-4 rounded-md border border-emerald-200 bg-white p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0F1E3A]">
                        Ready-to-Paste DonorsChoose &ldquo;Why&rdquo; Essay Snippet (3 Sentences)
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyTptEssay}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#047857] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#065F46] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedTptEssay ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Sample DonorsChoose Essay Snippet</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600 italic">
                      &ldquo;{tptDonorsChooseEssay}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Required Trademark & Eligibility Compliance Footer */}
            <p className="mt-5 border-t border-slate-200 pt-3.5 text-[11px] leading-relaxed text-slate-500">
              Independent educator funding guide by Unbroken Press LLC. DonorsChoose® and TPT® are trademarks of their respective owners; subject to current DonorsChoose teacher eligibility and redemption guidelines.
            </p>
          </div>

          {/* Get a Free Class Set via DonorsChoose (Arizona Teachers) */}
          <div
            id="donorschoose-funding"
            className="scroll-mt-28 rounded-lg border-2 border-[#047857]/30 bg-gradient-to-br from-[#F0FDF4] via-white to-[#F8FAFC] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857]">
                  Arizona Public &amp; Charter Educators · Unaffiliated Districts Welcome
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                  Get a Free Class Set via DonorsChoose (Arizona Teachers)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Teachers at any eligible Arizona public or charter school can request a full classroom set of AzSCI 2-in-1 Flip-Books at $0 out-of-pocket through DonorsChoose&apos;s Amazon Business vendor portal. Copy our screening-proof template and paste the exact verified ASIN for your grade level:
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {[
                    { grade: '8th Grade AzSCI', asin: 'B0HSL3JLVB', url: 'https://www.amazon.com/dp/B0HSL3JLVB' },
                    { grade: '7th Grade AzSCI', asin: 'B0HT9CY41H', url: 'https://www.amazon.com/dp/B0HT9CY41H' },
                    { grade: '6th Grade AzSCI', asin: 'B0HVWZFSNB', url: 'https://www.amazon.com/dp/B0HVWZFSNB' },
                  ].map((item) => (
                    <a
                      key={item.asin}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col rounded-md border border-emerald-200 bg-white px-3.5 py-2.5 hover:border-[#047857] transition-colors"
                    >
                      <span className="text-[11px] font-semibold text-slate-600">{item.grade}</span>
                      <span className="mt-0.5 font-mono text-xs font-bold text-[#0F1E3A]">
                        ASIN: {item.asin}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-md border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F1E3A]">
                      Ready-to-Paste DonorsChoose Template
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAzTemplate}
                      className="inline-flex items-center gap-1.5 rounded bg-[#047857] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#065F46] transition-colors cursor-pointer"
                    >
                      {copiedAzTemplate ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Template</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-2.5 max-h-40 overflow-y-auto whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-slate-600">
                    {azDonorsChooseTemplate}
                  </pre>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                    <a
                      href="https://www.donorschoose.org/teachers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:text-[#065F46]"
                    >
                      <span>Start Project on DonorsChoose</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={jumpToDonorsChoose}
                      className="text-xs font-medium text-slate-500 underline hover:text-[#0F1E3A] cursor-pointer"
                    >
                      Full Step-by-Step Guide ↓
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Classroom Crowdfunding: DonorsChoose Guide (Amazon Business) */}
      <DonorsChooseGuideSection
        expandWalkthroughSignal={donorsWalkthroughSignal}
        onJumpToDirectQuote={() => {
          document.getElementById('quote-generator')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 4.5 Obsidian, Teal & Gold ClassWallet / ESA Direct Pay Approved Vendor Storefront */}
      <section
        id="classwallet-esa"
        className="scroll-mt-28 border-t border-b border-[#F5C451]/30 bg-[#0B1220] py-16 text-white"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#F5C451]/35 bg-gradient-to-br from-[#0F172A] via-[#0B1220] to-[#0D1B24] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-8 lg:p-10">
            {/* Header & Verified Vendor Badge */}
            <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C451]/50 bg-[#F5C451]/12 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#F5C451]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                    <span>ClassWallet Verified Direct Pay Vendor • UNBROKEN LEARNING • CJ GREEN &amp; SANDRA GREEN</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-teal-300 uppercase">
                    <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>AZ ESA Q3 &amp; AL CHOOSE Act (Jan 4) Ready</span>
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Turnkey ESA &amp; ClassWallet Direct Pay Bundles
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Zero-audit-friction curriculum, branded student supplies, and IEP/504 assistive toolkits by{' '}
                  <strong className="font-semibold text-white">UNBROKEN LEARNING • CJ GREEN &amp; SANDRA GREEN</strong>{' '}
                  (Unbroken Press LLC).{' '}
                  <strong className="font-semibold text-[#F5C451]">
                    Every bundle includes a pre-formatted, line-by-line ClassWallet-ready itemized PDF invoice
                  </strong>{' '}
                  — timed for Arizona ESA Q3 disbursements, the Alabama CHOOSE Act universal launch (Jan 4), Florida SUFS / FES-UA, NC ESA+, and AR LEARNS.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildEsaBundleMailto()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold text-slate-950 shadow-[0_8px_24px_rgba(245,196,81,0.28)] transition-colors hover:bg-amber-300 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Request ClassWallet Invoice (Email)</span>
                </a>
                <a
                  href="/esa#invoice-generator"
                  onClick={handleGoToEsaGenerator}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-teal-400/60 bg-teal-500/15 px-5 py-2.5 text-xs font-bold text-teal-200 transition-colors hover:border-teal-300 hover:bg-teal-500/25 whitespace-nowrap"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>10-Sec Self-Serve PDF Invoice</span>
                </a>
                <a
                  href="/downloads/Unbroken_Learning_ClassWallet_ESA_Catalog_2027.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#F5C451]/50 bg-[#F5C451]/10 px-4 py-2.5 text-xs font-semibold text-[#F5C451] transition-colors hover:bg-[#F5C451]/20 whitespace-nowrap"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>2027 ESA Catalog (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/20 bg-slate-950/75 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#F5C451]/60 hover:text-white whitespace-nowrap cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                      <span className="text-teal-300">Copied {STUDIO_INFO.email}!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                      <span>Copy Email ({STUDIO_INFO.email})</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Line-by-Line Invoice Assurance Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-teal-400/30 bg-teal-950/35 px-4 py-3 text-xs text-teal-100">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 font-semibold text-teal-200">
                  <Check className="h-3.5 w-3.5 text-teal-400 shrink-0" aria-hidden="true" />
                  Pre-Formatted Line-by-Line ClassWallet Itemized PDF Invoice
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-[#F5C451] shrink-0" aria-hidden="true" />
                  Verified Bowker ISBN-13s &amp; Compliant Educational Supply Descriptions
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <Check className="h-3.5 w-3.5 text-[#F5C451] shrink-0" aria-hidden="true" />
                  100% Secular · Ships Direct After Direct Pay Approval
                </span>
              </div>
              <a
                href={buildEsaBundleMailto()}
                className="font-mono text-[11px] font-bold text-[#F5C451] underline underline-offset-2 hover:text-amber-200"
              >
                cjgreen@unbrokenpress.com
              </a>
            </div>

            {/* Flagship New Release Print Spotlight — The Complete IEP & 504 Support Workbook ($29.99) */}
            <div
              id="iep-504-support-workbook"
              className="mt-6 overflow-hidden rounded-xl border border-[#F5C451]/55 bg-gradient-to-br from-[#131E33] via-[#0E1729] to-[#0B1E26] p-5 shadow-[0_14px_40px_rgba(0,0,0,0.45)] sm:p-6 lg:p-7"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                {/* Left: High-Res 8.5x11 Front Cover */}
                <div className="mx-auto w-full max-w-[240px] lg:col-span-3 lg:max-w-none">
                  <div className="relative overflow-hidden rounded-lg border-2 border-[#F5C451]/60 bg-slate-950 shadow-[0_16px_36px_rgba(0,0,0,0.65)]">
                    <img
                      src="/images/iep-504-workbook-cover.jpg"
                      alt="The Complete IEP & 504 Support Workbook — 240-Page Print Edition (ISBN 979-8-94602-420-4) by UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN"
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-cover"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full border border-[#F5C451]/80 bg-slate-950/95 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F5C451] shadow">
                      $29.99 · ESA READY
                    </span>
                  </div>
                </div>

                {/* Right: Full Spec, 8 Feature Pillars & ClassWallet Order CTAs */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-9">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/55 bg-[#F5C451]/15 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F5C451]">
                        <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>NEW 240-PAGE PRINT FLAGSHIP · ESA &amp; CLASSWALLET ELIGIBLE</span>
                      </span>
                      <span className="inline-flex items-center rounded-full border border-teal-400/45 bg-teal-500/15 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-teal-200">
                        ISBN 979-8-94602-420-4 · 8.5&quot; × 11&quot; · 240 Pages
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[26px]">
                          The Complete IEP &amp; 504 Support Workbook
                        </h3>
                        <p className="mt-0.5 font-mono text-xs font-semibold tracking-wide text-teal-300">
                          UNBROKEN LEARNING • CJ GREEN &amp; SANDRA GREEN
                        </p>
                      </div>
                      <div className="shrink-0 sm:text-right">
                        <span className="font-display text-2xl font-extrabold text-[#F5C451] sm:text-3xl">
                          $29.99
                        </span>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
                          US Print · ESA Eligible
                        </p>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                      Built for parents, IEP/504 families, and educators who need practical, zero-fluff visual tools ready the moment school stress hits—printed large-format (8.5&quot; × 11&quot;, 240 pages) with Bowker ISBN{' '}
                      <span className="font-mono font-semibold text-[#F5C451]">979-8-94602-420-4</span> for clean ClassWallet &amp; state ESA approval as soon as funds populate.
                    </p>

                    <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-2 text-xs text-slate-200 sm:grid-cols-2">
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">5-Second Crisis-to-Solution Visual Flowchart</strong> — instant de-escalation routing when a meltdown starts
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">12-Behavior Pre-Referral Matrix</strong> — clear, teacher-ready documentation &amp; intervention tracking
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">16 Expressive Comic-Style Cue Cards</strong> — with scissors-safe cut-out backing pages
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">Oxygen Mask Caregiver Self-Care</strong> — realistic reset protocols for burned-out parents &amp; teachers
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">Visual Schedule Flip-Book</strong> — micro-step home &amp; after-school transition routines
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">Executive Function (EF) Planner</strong> — visual time-blocking &amp; chunking for ADHD &amp; neurodivergent learners
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">CER Writing Scaffold</strong> — structured Claim-Evidence-Reasoning graphic organizers
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-white">IEP / 504 Meeting Prep Scripts</strong> — word-for-word advocacy templates &amp; parent-input checklists
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                    <a
                      href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
                        'ClassWallet Direct Pay Invoice Request — The Complete IEP & 504 Support Workbook (ISBN 979-8-94602-420-4 · $29.99)'
                      )}&body=${encodeURIComponent(
                        [
                          'Hello Unbroken Learning / Unbroken Press LLC,',
                          '',
                          'Please send a ClassWallet-ready itemized PDF invoice for:',
                          '- Item: The Complete IEP & 504 Support Workbook (240-Page Print, 8.5" x 11")',
                          '- ISBN-13: 979-8-94602-420-4',
                          '- Publisher: UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN (Unbroken Press LLC)',
                          '- Unit Price: $29.99 US (ESA / ClassWallet Eligible)',
                          '',
                          'Quantity: 1',
                          'Student Full Name (as listed in ClassWallet / ESA portal): ',
                          'Parent / Guardian Name: ',
                          'State ESA Program (e.g., AZ ESA Q3, AL CHOOSE Act, FL SUFS, NC ESA+, AR LEARNS): ',
                          'Shipping Address: ',
                          '',
                          'Thank you!',
                        ].join('\n')
                      )}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold text-slate-950 shadow-[0_8px_24px_rgba(245,196,81,0.28)] transition-colors hover:bg-amber-300 whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Order via ClassWallet / Request ESA Invoice ($29.99)</span>
                    </a>
                    <a
                      href="/esa#invoice-generator"
                      onClick={handleGoToEsaGenerator}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-teal-400/60 bg-teal-500/15 px-4 py-2.5 text-xs font-bold text-teal-200 transition-colors hover:border-teal-300 hover:bg-teal-500/25 whitespace-nowrap"
                    >
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>10-Sec Self-Serve ESA PDF Invoice</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Tier Filter Tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="ESA bundle tiers">
              {(
                [
                  { id: 'all', label: 'All 10 Turnkey Bundles' },
                  { id: 'homeschool', label: 'Tier A · ESA Homeschool Kits ($79–$249)' },
                  { id: 'school', label: 'Tier B · School & Co-op Suites ($299–$799)' },
                  { id: 'iep504', label: 'IEP / 504 Assistive Toolkits ($139–$229)' },
                ] as const
              ).map((tab) => {
                const active = esaBundleTier === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setEsaBundleTier(tab.id)}
                    className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#F5C451] bg-[#F5C451] text-slate-950 shadow-[0_0_16px_rgba(245,196,81,0.25)]'
                        : 'border-white/15 bg-slate-900/80 text-slate-300 hover:border-teal-400/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tier A — ESA Homeschool Family Kits ($79–$249) */}
            {(esaBundleTier === 'all' || esaBundleTier === 'homeschool') && (
              <div className="mt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-teal-300">
                      Tier A · ESA Homeschool Family Kits ($79–$249)
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                      Turnkey Student Curriculum &amp; Branded Supply Bundles
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    4 Family Kits · Instant Digital + Branded Print Fulfillment
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {ESA_TURNKEY_BUNDLES.filter((b) => b.tier === 'homeschool').map((bundle) => (
                    <article
                      key={bundle.sku}
                      className={`flex flex-col justify-between rounded-lg border p-5 transition-colors ${
                        bundle.highlight
                          ? 'border-[#F5C451]/60 bg-[#131F36] shadow-[0_0_24px_rgba(245,196,81,0.08)]'
                          : 'border-white/12 bg-slate-950/65 hover:border-teal-400/45'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                              bundle.highlight
                                ? 'bg-[#F5C451] text-slate-950'
                                : 'border border-teal-400/40 bg-teal-500/15 text-teal-200'
                            }`}
                          >
                            {bundle.sku}
                          </span>
                          <span className="font-mono text-xl font-extrabold tabular-nums text-[#F5C451] shrink-0">
                            {bundle.price}
                          </span>
                        </div>
                        <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {bundle.tag}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                          {bundle.title}
                        </h4>
                        <p className="mt-1 text-[11px] font-semibold text-teal-300">
                          {bundle.audience}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                          {bundle.components.map((item) => (
                            <li key={item} className="flex items-start gap-1.5">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 border-t border-white/10 pt-3.5">
                        <a
                          href={buildEsaBundleMailto(bundle)}
                          className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold transition-colors ${
                            bundle.highlight
                              ? 'bg-[#F5C451] text-slate-950 hover:bg-amber-300'
                              : 'border border-teal-400/50 bg-teal-500/15 text-teal-100 hover:bg-teal-500/25'
                          }`}
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Request {bundle.sku} Invoice</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Tier B — Small / Charter / Religious School & Microschool Suites ($299–$799) */}
            {(esaBundleTier === 'all' || esaBundleTier === 'school') && (
              <div className="mt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5C451]">
                      Tier B · Small / Charter / Religious School &amp; Microschool Suites ($299–$799)
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                      Campus-Wide Licenses, Printed Playbooks &amp; Co-op Classroom Packs
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    3 Campus Suites · Clean Single-Invoice School PO &amp; ESA Ready
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {ESA_TURNKEY_BUNDLES.filter((b) => b.tier === 'school').map((bundle) => (
                    <article
                      key={bundle.sku}
                      className={`flex flex-col justify-between rounded-lg border p-5 transition-colors ${
                        bundle.highlight
                          ? 'border-[#F5C451]/60 bg-[#131F36] shadow-[0_0_24px_rgba(245,196,81,0.08)]'
                          : 'border-white/12 bg-slate-950/65 hover:border-[#F5C451]/45'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                              bundle.highlight
                                ? 'bg-[#F5C451] text-slate-950'
                                : 'border border-[#F5C451]/40 bg-[#F5C451]/12 text-[#F5C451]'
                            }`}
                          >
                            {bundle.sku}
                          </span>
                          <span className="font-mono text-xl font-extrabold tabular-nums text-[#F5C451] shrink-0">
                            {bundle.price}
                          </span>
                        </div>
                        <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {bundle.tag}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                          {bundle.title}
                        </h4>
                        <p className="mt-1 text-[11px] font-semibold text-teal-300">
                          {bundle.audience}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                          {bundle.components.map((item) => (
                            <li key={item} className="flex items-start gap-1.5">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 border-t border-white/10 pt-3.5">
                        <a
                          href={buildEsaBundleMailto(bundle)}
                          className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold transition-colors ${
                            bundle.highlight
                              ? 'bg-[#F5C451] text-slate-950 hover:bg-amber-300'
                              : 'border border-[#F5C451]/50 bg-[#F5C451]/12 text-[#F5C451] hover:bg-[#F5C451]/22'
                          }`}
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Request {bundle.sku} Invoice</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Tier C — IEP / 504 Assistive & Executive-Function Toolkits ($139–$229) */}
            {(esaBundleTier === 'all' || esaBundleTier === 'iep504') && (
              <div className="mt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-teal-400/25 pb-2">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-teal-300">
                      IEP / 504 Assistive &amp; Executive-Function Toolkits ($139–$229)
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                      Audit-Proof Sensory, Dyslexia &amp; Executive-Function Accommodation Kits
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-teal-200/80">
                    3 Neurodivergent Toolkits · AZ ESA Disability &amp; FL FES-UA Aligned
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {ESA_TURNKEY_BUNDLES.filter((b) => b.tier === 'iep504').map((bundle) => (
                    <article
                      key={bundle.sku}
                      className={`flex flex-col justify-between rounded-lg border p-5 transition-colors ${
                        bundle.highlight
                          ? 'border-teal-400/55 bg-gradient-to-br from-[#0F242B] via-[#101C2C] to-[#0B1220] shadow-[0_0_24px_rgba(45,212,191,0.10)]'
                          : 'border-teal-400/25 bg-slate-950/70 hover:border-teal-400/55'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="rounded-full bg-teal-400 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950">
                            {bundle.sku}
                          </span>
                          <span className="font-mono text-xl font-extrabold tabular-nums text-[#F5C451] shrink-0">
                            {bundle.price}
                          </span>
                        </div>
                        <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-300/85">
                          {bundle.tag}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                          {bundle.title}
                        </h4>
                        <p className="mt-1 text-[11px] font-semibold text-amber-200/90">
                          {bundle.audience}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-200">
                          {bundle.components.map((item) => (
                            <li key={item} className="flex items-start gap-1.5">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 border-t border-white/10 pt-3.5">
                        <a
                          href={buildEsaBundleMailto(bundle)}
                          className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md bg-teal-400 px-3 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-teal-300"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Request {bundle.sku} Invoice</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Individual Science Flip-Books & Multi-Pack Reference Drawer */}
            <DisclosurePanel
              label="Individual Science Flip-Books & Co-op Print Packs ($16.99–$374.99)"
              variant="dark"
              className="mt-7"
              triggerClassName="w-full justify-between rounded-lg border border-white/15 bg-slate-950/60 px-4 py-3 text-xs font-semibold text-slate-200 hover:border-[#F5C451]/45"
            >
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    tag: 'INDIVIDUAL VOLUME',
                    title: 'Single Student 2-in-1 Flip-Book',
                    price: '$16.99',
                    perk: 'Grade 6, 7, or 8 · State-Aligned',
                    desc: '8.5" × 11" reversible secular student workbook with 50 CER inquiry labs, vocabulary flashcards, 4-language ELL glossary, and 130 daily "I Can" logs.',
                  },
                  {
                    tag: 'INSTRUCTIONAL GUIDE',
                    title: "Single Teacher's Guide",
                    price: '$39.99',
                    perk: 'Complete Keys & Scored Rubrics',
                    desc: 'Full 1-for-1 instructional mirror with complete answer keys, scored 0–4 CER exemplars, pacing calendars, and 4-language ELL teaching supports.',
                  },
                  {
                    tag: 'FREE SHIPPING',
                    title: 'Complete Grade-Level Science Kit',
                    price: '$54.99',
                    perk: '1 Student Flip-Book + 1 Teacher Guide',
                    desc: "Includes 1 Student 2-in-1 Flip-Book + 1 matching Teacher's Guide for Grade 6, 7, or 8 in your state's standards edition.",
                  },
                  {
                    tag: 'FULL MIDDLE SCHOOL',
                    title: 'Complete 3-Year Middle School Bundle',
                    price: '$149.99',
                    perk: 'Free Shipping · 6 Print Volumes',
                    desc: "All 3 Student 2-in-1 Flip-Books (Grades 6, 7 & 8) + all 3 matching Teacher's Guides — a complete multi-year secular science sequence.",
                  },
                  {
                    tag: 'MICROSCHOOL & CO-OP',
                    title: 'Science Flip-Book 10-Pack',
                    price: '$159.99',
                    perk: "+ FREE Teacher's Guide ($39.99 Value)",
                    desc: "10 Student 2-in-1 Flip-Books (mix or match grades) plus 1 complimentary Teacher's Guide on one clean itemized ESA invoice.",
                  },
                  {
                    tag: 'MICROSCHOOL & CO-OP',
                    title: 'Science Flip-Book 25-Pack',
                    price: '$374.99',
                    perk: "+ FREE Teacher's Guide ($39.99 Value)",
                    desc: "25 Student 2-in-1 Flip-Books (mix or match grades) plus 1 complimentary Teacher's Guide with tracked U.S. ground fulfillment.",
                  },
                ].map((bundle) => (
                  <article
                    key={bundle.title}
                    className="rounded-lg border border-white/10 bg-slate-950/75 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-300">
                        {bundle.tag}
                      </span>
                      <span className="font-mono text-base font-extrabold text-[#F5C451]">
                        {bundle.price}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-display text-sm font-bold text-white">
                      {bundle.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-[11px] text-emerald-300">{bundle.perk}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{bundle.desc}</p>
                  </article>
                ))}
              </div>
            </DisclosurePanel>

            {/* 3-Step ClassWallet Direct Pay Instructions */}
            <div className="mt-7 rounded-lg border border-[#F5C451]/25 bg-slate-950/75 p-5 sm:p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5C451]">
                How to Order via ClassWallet Direct Pay (3 Simple Steps)
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-md border border-white/10 bg-[#0F172A]/80 p-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F5C451] font-mono text-xs font-extrabold text-slate-950">
                    1
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-white">Choose Your Bundle</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Select any Tier A Homeschool Kit, Tier B School / Co-op Suite, or IEP/504 Assistive Toolkit above — all pre-built for fast ESA approval.
                  </p>
                </div>

                <div className="rounded-md border border-white/10 bg-[#0F172A]/80 p-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F5C451] font-mono text-xs font-extrabold text-slate-950">
                    2
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-white">
                    Receive Your Line-by-Line ClassWallet PDF Invoice
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Click any{' '}
                    <a
                      href={buildEsaBundleMailto()}
                      className="font-semibold text-[#F5C451] underline underline-offset-2 hover:text-amber-200"
                    >
                      Request Invoice
                    </a>{' '}
                    button to email{' '}
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="font-semibold text-teal-300 underline underline-offset-2 hover:text-teal-200 cursor-pointer"
                    >
                      {copiedEmail ? 'Copied!' : 'cjgreen@unbrokenpress.com'}
                    </button>{' '}
                    (or open{' '}
                    <a
                      href={classwalletGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
                    >
                      Gmail
                    </a>{' '}
                    /{' '}
                    <a
                      href="/esa#invoice-generator"
                      onClick={handleGoToEsaGenerator}
                      className="font-semibold text-[#F5C451] underline underline-offset-2 hover:text-amber-200"
                    >
                      10-Sec Generator
                    </a>
                    ).
                  </p>
                </div>

                <div className="rounded-md border border-white/10 bg-[#0F172A]/80 p-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F5C451] font-mono text-xs font-extrabold text-slate-950">
                    3
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-white">
                    Pay Unbroken Press LLC via ClassWallet Direct Pay
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Log in to ClassWallet, select <strong className="text-white">Direct Pay</strong>, search{' '}
                    <strong className="text-[#F5C451]">Unbroken Press LLC</strong>, upload your itemized PDF invoice under{' '}
                    <em>Curriculum / Educational Materials</em>, and submit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Institutional POs, Arizona ESA / ClassWallet & Instant Quote Calculator */}
      <section id="quote-generator" className="scroll-mt-28 py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Institutional Assurance & ESA Box */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#047857]">
                  Procurement &amp; Funding Programs
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                  Official School POs &amp; Arizona ESA / ClassWallet Ready
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  We work directly with district business offices, Title I coordinators, charter principals, and ESA homeschool families to make ordering fast, compliant, and paper-clean.
                </p>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F1E3A]">
                      15%–25% Classroom Set Bulk Discounts
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      25–74 copies receive 15% off · 75–149 copies receive 20% off · 150+ copies receive 25% off list price ($16.99 Student Editions · 1 Free $39.99 Teacher&rsquo;s Edition per 25+ Class Set).
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-semibold text-[#0F1E3A]">
                    Complimentary Teacher’s Guides Included
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Every 25 student Flip-Books ordered on a school PO includes one complimentary 192-page Master Teacher’s Guide ($39.99 value).
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-semibold text-[#0F1E3A]">
                    Official School &amp; District POs (Signed W-9 Ready)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Net-30 institutional invoicing via Unbroken Press LLC (Phoenix, AZ). Signed W-9, Sole-Source / Standards Alignment sheet, and official Bowker ISBN catalog sheet sent within 24 hours.
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-semibold text-[#0F1E3A]">
                    Arizona ESA &amp; ClassWallet Families
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Approved Direct Pay Educational Materials Vendor—every invoice is formatted cleanly with Student Name, Parent Name, Date, Book Title/Grade, and Single Category (<em>Curriculum / Educational Materials</em>) for smooth first-pass approval.
                  </p>

                  {/* Compact 4-Step ClassWallet Direct Pay in 60 Seconds Mini-Guide */}
                  <div className="mt-3 rounded-md border border-emerald-200 bg-emerald-50/65 p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                      How to Pay with ClassWallet Direct Pay in 60 Seconds
                    </p>
                    <ol className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                      <li>
                        <strong className="font-mono text-[#0F1E3A]">1.</strong> Generate your itemized <strong className="text-[#0F1E3A]">Unbroken Press LLC</strong> PDF quote on the right (include Student Name &amp; Parent Name).
                      </li>
                      <li>
                        <strong className="font-mono text-[#0F1E3A]">2.</strong> Log into your state ClassWallet ESA portal and click <strong className="text-[#0F1E3A]">Pay Vendor</strong>.
                      </li>
                      <li>
                        <strong className="font-mono text-[#0F1E3A]">3.</strong> Search <strong className="text-[#0F1E3A]">Unbroken Press LLC</strong> (Approved Direct Pay Vendor) and upload your clean PDF invoice.
                      </li>
                      <li>
                        <strong className="font-mono text-[#0F1E3A]">4.</strong> Select the matching single <strong className="text-[#0F1E3A]">Curriculum / Educational Materials</strong> category and submit—zero out-of-pocket reimbursement wait!
                      </li>
                    </ol>
                  </div>
                </div>

                <div className="border-t border-slate-200 bg-slate-50 -mx-6 -mb-6 rounded-b-md px-6 py-4 space-y-3">
                  <p className="font-mono text-[11px] leading-relaxed text-slate-700">
                    <strong className="font-semibold text-[#0F1E3A]">Vendor Credentials:</strong>{' '}
                    Unbroken Press LLC (Phoenix, AZ) • D-U-N-S®: 15-254-5514 • AZ ACC ID: 25141590 • Bowker ISBN Prefix: 979-8-953160 • Signed W-9 Ready
                  </p>
                  <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2">
                    <img
                      src="/images/ibpa-proud-member.jpg"
                      alt="Proud Member — Independent Book Publishers Association (IBPA)"
                      loading="lazy"
                      decoding="async"
                      className="h-9 w-auto shrink-0 rounded-[2px] object-contain"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F1E3A]">
                        Proud Member — Independent Book Publishers Association (IBPA)
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Verified independent K–12 educational &amp; trade publisher · IngramSpark &amp; Amazon Business compliant
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Quote & PO Generator Calculator */}
            <div className="lg:col-span-7">
              <div className="rounded-md border border-slate-300 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0F1E3A]">
                      Instant Classroom Quote &amp; PO Request Generator
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Select quantities to calculate tiered bulk pricing and generate a pre-filled PO inquiry.
                    </p>
                  </div>
                </div>

                {/* Order Type Toggle */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPurchaseType('school-po')}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      purchaseType === 'school-po'
                        ? 'bg-[#0F1E3A] text-white'
                        : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    School / District PO
                  </button>
                  <button
                    type="button"
                    onClick={() => setPurchaseType('esa-classwallet')}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      purchaseType === 'esa-classwallet'
                        ? 'bg-[#047857] text-white'
                        : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Arizona ESA / ClassWallet
                  </button>
                </div>

                {/* Dynamic Quick Class Size Presets (Targets Active Focused/Clicked Field) */}
                <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50/70 p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#047857] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      Quick Presets Target: {activeQuoteItem.shortLabel || QUOTE_SHORT_LABELS[activeQuoteTarget]}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-slate-600">
                      State: {selectedJurisdiction.name} ({selectedJurisdiction.code})
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="text-slate-600">Click any grade card below, then tap a preset:</span>
                    {[30, 60, 100, 120, 150].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleQuickPreset(preset)}
                        className={`rounded border px-2.5 py-1 font-mono tabular-nums font-semibold transition-colors cursor-pointer ${
                          counts[activeQuoteTarget] === preset
                            ? 'border-[#047857] bg-[#047857] text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-[#047857] hover:text-[#047857]'
                        }`}
                      >
                        {preset} copies
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grade Quantity Inputs (Click or Focus Any Row to Target Quick Presets) */}
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {dynamicQuoteItems.map((row) => {
                    const isActiveTarget = activeQuoteTarget === row.key;
                    return (
                    <div
                      key={row.key}
                      onClick={() => {
                        setActiveQuoteTarget(row.key);
                        document.getElementById(`qty-${row.key}`)?.focus();
                      }}
                      className={`rounded-md border p-3.5 transition-all cursor-pointer ${
                        isActiveTarget
                          ? 'border-[#047857] bg-emerald-50/75 ring-2 ring-[#047857]/25 shadow-xs'
                          : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <label
                          htmlFor={`qty-${row.key}`}
                          className="block text-xs font-semibold text-[#0F1E3A] cursor-pointer"
                        >
                          {row.label}
                        </label>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#047857] shrink-0">
                          ${row.price.toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1">
                        <p className="font-mono text-[11px] text-slate-500">{row.code}</p>
                        {isActiveTarget && (
                          <span className="rounded bg-[#047857]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#047857]">
                            Preset Target
                          </span>
                        )}
                      </div>
                      <input
                        id={`qty-${row.key}`}
                        type="number"
                        min={0}
                        max={5000}
                        value={counts[row.key]}
                        onFocus={() => setActiveQuoteTarget(row.key)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveQuoteTarget(row.key);
                        }}
                        onChange={(e) => {
                          setActiveQuoteTarget(row.key);
                          const val = Math.max(0, parseInt(e.target.value || '0', 10) || 0);
                          setCounts((prev) => ({ ...prev, [row.key]: val }));
                        }}
                        className={`mt-2 w-full rounded border bg-white px-3 py-1.5 font-mono text-sm tabular-nums text-slate-900 focus:outline-none ${
                          isActiveTarget
                            ? 'border-[#047857] ring-1 ring-[#047857]/30'
                            : 'border-slate-300 focus:border-[#047857]'
                        }`}
                      />
                    </div>
                    );
                  })}
                </div>

                {/* Optional School/Student & Contact/Parent Inputs */}
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="po-school" className="block text-xs font-medium text-slate-700">
                      {purchaseType === 'esa-classwallet'
                        ? 'Student Name (for itemized PDF invoice)'
                        : 'School / District Name (optional)'}
                    </label>
                    <input
                      id="po-school"
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder={
                        purchaseType === 'esa-classwallet'
                          ? 'e.g. Jordan Morales'
                          : 'e.g. Desert Ridge Middle School'
                      }
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#047857] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="po-buyer" className="block text-xs font-medium text-slate-700">
                      {purchaseType === 'esa-classwallet'
                        ? 'Parent / Guardian Name (for itemized PDF invoice)'
                        : 'Your Name & Role (optional)'}
                    </label>
                    <input
                      id="po-buyer"
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder={
                        purchaseType === 'esa-classwallet'
                          ? 'e.g. Elena Morales'
                          : 'e.g. Dr. Elena Morales, Principal'
                      }
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#047857] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Live Calculation Breakdown */}
                <div className="mt-6 rounded-md border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#047857]">{quoteMath.tierLabel}</span>
                    <span className="font-mono tabular-nums text-slate-600">
                      ${quoteMath.unitAfterDiscount.toFixed(2)} / book
                    </span>
                  </div>

                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-slate-600">Total Student Flip-Books</dt>
                      <dd className="font-mono font-semibold tabular-nums text-slate-900">
                        {quoteMath.totalCopies}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-600">List Price Subtotal</dt>
                      <dd className="font-mono tabular-nums text-slate-700">
                        ${quoteMath.retailSubtotal.toFixed(2)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-[#047857]">
                      <dt>Institutional Bulk Savings ({Math.round(quoteMath.discountRate * 100)}%)</dt>
                      <dd className="font-mono font-semibold tabular-nums">
                        −${quoteMath.discountAmount.toFixed(2)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-[#047857]">
                      <dt>Complimentary 192-Page Teacher’s Guides</dt>
                      <dd className="font-mono font-semibold tabular-nums">
                        {quoteMath.complimentaryTeacherGuides} Free
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-slate-300 pt-3 text-base font-semibold text-[#0F1E3A]">
                      <dt>Estimated Order Total (Excl. Shipping)</dt>
                      <dd className="font-mono tabular-nums">
                        ${quoteMath.netTotal.toFixed(2)}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={gmailQuoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#047857] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#065F46] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Quote in Gmail</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-emerald-700/40 bg-emerald-50 px-4 py-3 text-xs font-semibold text-[#047857] whitespace-nowrap hover:bg-emerald-100 transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Default Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-800 whitespace-nowrap hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {copiedQuote ? (
                      <>
                        <Check className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                        <span>Copied Summary!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Quote Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive 2-in-1 Flip-Book Format Demonstration (Relocated near bottom above footer) */}
      <section id="flip-simulator" className="scroll-mt-28 border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#047857]">
                Interactive Format Demonstration
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                How the Reversible 2-in-1 Flip-Book Works
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                One physical book replaces both a lab manual and a daily clarity binder. Flip it over and upside-down to switch immediately between structured CER investigation labs and daily &ldquo;I Can&rdquo; mastery tracking.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFlipSide((s) => (s === 'A' ? 'B' : 'A'))}
              className="inline-flex items-center gap-2 self-start rounded-md bg-[#047857] px-5 py-3 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#065F46] transition-colors cursor-pointer md:self-auto"
            >
              <RotateCw
                className={`h-4 w-4 transition-transform duration-300 ${
                  flipSide === 'B' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span>
                {flipSide === 'A'
                  ? 'Flip Upside-Down to Side B'
                  : 'Flip Back to Side A'}
              </span>
            </button>
          </div>

          {/* Segmented Side Switcher */}
          <div className="mt-6 flex flex-wrap gap-2 rounded-md border border-slate-200 bg-[#F8FAFC] p-1.5 w-fit">
            <button
              type="button"
              onClick={() => setFlipSide('A')}
              className={`rounded px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                flipSide === 'A'
                  ? 'bg-[#0F1E3A] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Side A: 50 CER Labs &amp; Root-Word Flashcards
            </button>
            <button
              type="button"
              onClick={() => setFlipSide('B')}
              className={`rounded px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                flipSide === 'B'
                  ? 'bg-[#047857] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Side B (Upside-Down): 130 Daily &ldquo;I Can&rdquo; Logs &amp; 12 Reference Guides
            </button>
          </div>

          {/* Interactive Physical Spread Preview */}
          <div className="mt-6 overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm transition-all duration-200">
            <div
              className={`flex flex-wrap items-center justify-between gap-2 px-6 py-3 text-xs font-semibold text-white transition-colors ${
                flipSide === 'A' ? 'bg-[#0F1E3A]' : 'bg-[#047857]'
              }`}
            >
              <span>
                {flipSide === 'A'
                  ? 'SIDE A ACTIVE · FRONT COVER UP — 50 CER LABS & ROOT-WORD FLASHCARDS'
                  : 'SIDE B ACTIVE · BOOK FLIPPED 180° — 130 DAILY "I CAN" LOGS & 12 GRAPHIC REFERENCE GUIDES'}
              </span>
              <span className="font-mono tabular-nums">8.5&quot; × 11&quot; Classroom Edition</span>
            </div>

            {flipSide === 'A' ? (
              <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>LAB 14 OF 50 · PHYSICAL SCIENCE</span>
                    <span>{selectedJurisdiction.examName}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0F1E3A]">
                    Thermal Energy &amp; Mass Transfer CER Lab
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Guiding Question: Why does a 200g cast-iron skillet retain heat longer than a 200g aluminum pan heated on the same burner?
                  </p>
                  <div className="mt-5 space-y-3 text-xs">
                    <div className="rounded border border-slate-200 bg-slate-50 p-3.5">
                      <p className="font-semibold text-[#0F1E3A]">1. Claim (1 Clear Sentence)</p>
                      <p className="mt-1 text-slate-500">
                        State which material holds more thermal energy per degree change based on the observed cooling curve.
                      </p>
                    </div>
                    <div className="rounded border border-slate-200 bg-slate-50 p-3.5">
                      <p className="font-semibold text-[#0F1E3A]">2. Evidence (Measured Data)</p>
                      <p className="mt-1 font-mono tabular-nums text-slate-600">
                        t=0m: 92°C → t=5m: Iron 68°C vs. Aluminum 51°C (ΔT = 24°C vs. 41°C)
                      </p>
                    </div>
                    <div className="rounded border border-slate-200 bg-slate-50 p-3.5">
                      <p className="font-semibold text-[#0F1E3A]">3. Reasoning (Scientific Principle)</p>
                      <p className="mt-1 text-slate-500">
                        Connect specific heat capacity, kinetic molecular motion, and conservation of thermal energy.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 bg-slate-50/60">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>UNIT VOCABULARY · ROOT-WORD FLASHCARDS</span>
                    <span>CUT OR FOLD PRACTICE</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0F1E3A]">
                    High-Frequency Science Word Roots
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Helps Title I, ELL, and honors students decode unfamiliar state assessment vocabulary in seconds.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { root: 'therm-', meaning: 'Heat / thermal energy', ex: 'Endothermic, Thermostat' },
                      { root: 'kine-', meaning: 'Motion / movement', ex: 'Kinetic energy, Kinematics' },
                      { root: 'geo-', meaning: 'Earth / ground', ex: 'Geothermal, Geology' },
                      { root: 'photo-', meaning: 'Light', ex: 'Photosynthesis, Photon' },
                    ].map((card) => (
                      <div
                        key={card.root}
                        className="rounded border border-dashed border-slate-300 bg-white p-3.5"
                      >
                        <p className="font-mono text-sm font-semibold text-[#047857]">
                          {card.root}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-800">
                          {card.meaning}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {card.ex}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>WEEK 18 · DAILY CLARITY LOG (130 DAYS)</span>
                    <span>STUDENT SELF-CHECK</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0F1E3A]">
                    Daily &ldquo;I Can&rdquo; Standards Tracker
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Two-minute bell-ringer and exit-ticket structure that keeps students accountable for every standard without loose worksheet clutter.
                  </p>
                  <div className="mt-5 overflow-hidden rounded border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 text-slate-700">
                        <tr>
                          <th className="px-3 py-2 font-semibold">Day</th>
                          <th className="px-3 py-2 font-semibold">&ldquo;I Can&rdquo; Learning Target</th>
                          <th className="px-3 py-2 font-semibold text-right">Mastery</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        <tr>
                          <td className="px-3 py-2.5 font-mono tabular-nums text-slate-500">086</td>
                          <td className="px-3 py-2.5 text-slate-800">Model balanced vs. unbalanced forces</td>
                          <td className="px-3 py-2.5 text-right font-mono text-[#047857]">4 / 4</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2.5 font-mono tabular-nums text-slate-500">087</td>
                          <td className="px-3 py-2.5 text-slate-800">Interpret acceleration from velocity graphs</td>
                          <td className="px-3 py-2.5 text-right font-mono text-[#047857]">3 / 4</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2.5 font-mono tabular-nums text-slate-500">088</td>
                          <td className="px-3 py-2.5 text-slate-800">Predict wave energy from amplitude &amp; frequency</td>
                          <td className="px-3 py-2.5 text-right font-mono text-slate-500">In Review</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="p-6 sm:p-8 bg-emerald-50/40">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>GRAPHIC REFERENCE GUIDE 07 OF 12</span>
                    <span>QUICK VISUAL REFERENCE</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0F1E3A]">
                    Newton&rsquo;s Laws &amp; Energy Reference Anchors
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Clean, distraction-free one-page visual summaries students reference all year before quizzes and state benchmark exams.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-3">
                    <div className="rounded border border-emerald-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#0F1E3A]">Force &amp; Acceleration</span>
                        <span className="font-mono text-xs font-semibold text-[#047857]">F = m × a</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        Doubling net force doubles acceleration; doubling mass halves acceleration for the same push.
                      </p>
                    </div>
                    <div className="rounded border border-emerald-200 bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#0F1E3A]">Kinetic Energy</span>
                        <span className="font-mono text-xs font-semibold text-[#047857]">KE = ½mv²</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        Speed is squared: doubling velocity quadruples kinetic energy on impact.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <WorkbookDetailModal
        workbook={inspectedWorkbook}
        onClose={() => setInspectedWorkbook(null)}
        onAddToQuote={handleAddFromCatalog}
      />
    </div>
  );
};
