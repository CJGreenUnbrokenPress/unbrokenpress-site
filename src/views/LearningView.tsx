/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  RotateCw,
  ShieldCheck,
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
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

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
  sci7: number;
  sci8: number;
  sci8cer: number;
  math68: number;
}

const QUOTE_ITEMS = [
  { key: 'sci8', label: '8th Grade Science Flip-Book (8.5" × 11")', code: 'ISBN 979-8-953160-86-5', price: 16.88 },
  { key: 'sci8cer', label: '8th Grade Science Flip-Book: CER (6" × 9")', code: 'ASIN B0HPZTD325', price: 7.0 },
  { key: 'sci7azsci', label: '7th Grade Science Flip-Book (8.5" × 11")', code: 'ASIN B0HT9CY41H', price: 16.87 },
  { key: 'sci7', label: '7th Grade Science Flip-Book: CER (6" × 9")', code: 'ISBN 979-8-953160-47-6', price: 7.0 },
  { key: 'sci6', label: '6th Grade Science Flip-Book (8.5" × 11")', code: 'ASIN B0HVWZFSNB · ISBN 979-8-953160-48-3', price: 16.86 },
  { key: 'math68', label: 'Middle School Math (Gr. 6–8)', code: 'ISBN 979-8-953160-39-1', price: 16.88 },
] as const;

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
    sci7: typeof savedQuote.counts?.sci7 === 'number' ? savedQuote.counts.sci7 : 0,
    sci8: typeof savedQuote.counts?.sci8 === 'number' ? savedQuote.counts.sci8 : 60,
    sci8cer: typeof savedQuote.counts?.sci8cer === 'number' ? savedQuote.counts.sci8cer : 0,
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
  const [copiedAzTemplate, setCopiedAzTemplate] = useState(false);
  const hasMountedQuoteRef = useRef(false);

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

  const [studentGradeFilter, setStudentGradeFilter] = useState<
    'all' | '8th' | '7th' | '6th' | 'math'
  >('all');
  const [donorsWalkthroughSignal, setDonorsWalkthroughSignal] = useState(0);

  const studentEditions = useMemo(
    () => WORKBOOKS_CATALOG.filter((w) => w.editionType === 'student'),
    []
  );
  const filteredStudentEditions = useMemo(() => {
    if (studentGradeFilter === 'all') return studentEditions;
    if (studentGradeFilter === '8th') {
      return studentEditions.filter((w) => w.grade.includes('8th'));
    }
    if (studentGradeFilter === '7th') {
      return studentEditions.filter((w) => w.grade.includes('7th'));
    }
    if (studentGradeFilter === '6th') {
      return studentEditions.filter((w) => w.grade.includes('6th'));
    }
    return studentEditions.filter((w) => w.subject.toLowerCase().includes('math'));
  }, [studentEditions, studentGradeFilter]);

  const teacherGuides = useMemo(
    () => WORKBOOKS_CATALOG.filter((w) => w.editionType === 'teacher'),
    []
  );

  const jumpToDonorsChoose = () => {
    setDonorsWalkthroughSignal((n) => n + 1);
    document.getElementById('donorschoose-guide')?.scrollIntoView({ behavior: 'smooth' });
  };

  const quoteMath = useMemo(() => {
    const totalCopies =
      counts.sci6 + counts.sci7azsci + counts.sci7 + counts.sci8 + counts.sci8cer + counts.math68;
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

    const retailSubtotal = QUOTE_ITEMS.reduce(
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
  }, [counts]);

  const handleQuickPreset = (copies: number) => {
    setCounts({ sci6: 0, sci7azsci: 0, sci7: 0, sci8: copies, sci8cer: 0, math68: 0 });
  };

  const handleAddFromCatalog = (wb: WorkbookTitle) => {
    const el = document.getElementById('quote-generator');
    if (wb.id === 'ul-sci-6' || wb.id === 'ul-tg-6') {
      setCounts((c) => ({ ...c, sci6: Math.max(c.sci6, 30) }));
    }
    if (wb.id === 'ul-sci-7-azsci' || wb.id === 'ul-tg-7') {
      setCounts((c) => ({ ...c, sci7azsci: Math.max(c.sci7azsci, 30) }));
    }
    if (wb.id === 'ul-sci-7') {
      setCounts((c) => ({ ...c, sci7: Math.max(c.sci7, 30) }));
    }
    if (wb.id === 'ul-sci-8' || wb.id === 'ul-tg-8') {
      setCounts((c) => ({ ...c, sci8: Math.max(c.sci8, 30) }));
    }
    if (wb.id === 'ul-sci-8-compact') {
      setCounts((c) => ({ ...c, sci8cer: Math.max(c.sci8cer, 30) }));
    }
    if (wb.id === 'ul-math-68') setCounts((c) => ({ ...c, math68: Math.max(c.math68, 30) }));
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const quoteSummaryText = useMemo(() => {
    const lines: string[] = [
      'UNBROKEN LEARNING — CLASSROOM QUOTE / PO REQUEST',
      `Order Path: ${purchaseType === 'school-po' ? 'Official School / District Purchase Order (Signed W-9 Requested)' : 'Arizona ESA / ClassWallet Educational Materials Order'}`,
      schoolName ? `School / Organization: ${schoolName}` : 'School / Organization: [Please enter]',
      buyerName ? `Contact Name: ${buyerName}` : 'Contact Name: [Please enter]',
      '',
      'Selected Student Flip-Book Quantities:',
    ];
    for (const item of QUOTE_ITEMS) {
      const qty = counts[item.key];
      if (qty > 0) {
        lines.push(`- ${item.label} (${item.code}, $${item.price.toFixed(2)} list): ${qty} copies`);
      }
    }
    lines.push('');
    lines.push(`Total Student Copies: ${quoteMath.totalCopies}`);
    lines.push(`Pricing Tier: ${quoteMath.tierLabel}`);
    lines.push(`Estimated Avg. Unit Price: $${quoteMath.unitAfterDiscount.toFixed(2)}`);
    lines.push(`Estimated Net Subtotal: $${quoteMath.netTotal.toFixed(2)} (Savings: $${quoteMath.discountAmount.toFixed(2)})`);
    lines.push(`Complimentary 192-Page Master Teacher's Guides Included: ${quoteMath.complimentaryTeacherGuides}`);
    lines.push('');
    lines.push('Please send an official PDF Quote & Signed W-9 for Unbroken Press LLC.');
    lines.push('');
    lines.push('Vendor Credentials: Unbroken Press LLC (Phoenix, AZ) • D-U-N-S®: 15-254-5514 • AZ ACC ID: 25141590 • Bowker ISBN Prefix: 979-8-953160 • Signed W-9 Ready');
    return lines.join('\n');
  }, [buyerName, schoolName, purchaseType, counts, quoteMath]);

  const mailtoHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Unbroken Learning Quote Request — ${quoteMath.totalCopies} Copies${schoolName ? ` (${schoolName})` : ''}`
  )}&body=${encodeURIComponent(quoteSummaryText)}`;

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
      {/* 1. High-Trust Institutional Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:py-12 lg:px-8">
          {/* Full-Width Centered Monumental Institutional Headline */}
          <div className="border-b border-slate-200 pb-7 text-center">
            <p className="text-xs font-semibold tracking-wide text-[#047857]">
              Unbroken Learning · K–12 Curriculum &amp; Study Aids
            </p>
            <h1 className="mt-3 w-full text-center font-display text-[clamp(2.1rem,5.2vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F1E3A]">
              <span className="block">Classroom-Tested Flip-Books.</span>
              <span className="block text-[#047857]">Built by Arizona Educators.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:text-base">
              Co-authored by Phoenix educators <strong className="font-semibold text-slate-900">CJ GREEN &amp; SANDRA GREEN</strong> for school districts, Title I classrooms, homeschoolers, and Arizona ESA families.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-700">
                <span>School &amp; District POs (15–25% Off)</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Signed W-9 Ready</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Arizona ESA / ClassWallet</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>DonorsChoose Eligible</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#quote-generator"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('quote-generator')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0F1E3A] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#192F59] transition-colors"
                >
                  <span>Build Instant PO Quote</span>
                </a>
                <a
                  href="#donorschoose-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToDonorsChoose();
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-[#C99E4C] bg-[#FBF8F1] px-4 py-3 text-sm font-semibold text-[#0F1E3A] whitespace-nowrap hover:bg-[#F5EDD9] transition-colors"
                >
                  <span>Fund via DonorsChoose</span>
                </a>
                <a
                  href="#flip-simulator"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('flip-simulator')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0F1E3A] whitespace-nowrap hover:bg-slate-50 transition-colors"
                >
                  <span>Try 2-in-1 Flip Simulator</span>
                </a>
              </div>

              <DisclosurePanel
                variant="light"
                label="What’s Inside Every 2-in-1 Flip-Book"
                openLabel="Hide Flip-Book Overview"
                className="mt-4"
              >
                <p className="text-xs leading-relaxed text-slate-600">
                  Every student 2-in-1 Flip-Book combines 50–112 structured Claim-Evidence-Reasoning (CER) labs, root-word vocabulary flashcards, daily &ldquo;I Can&rdquo; clarity logs, and front-cover formula toolkits—paired with 192-page Master Teacher&rsquo;s Guides.
                </p>
              </DisclosurePanel>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[240px] overflow-hidden rounded-md border border-slate-200 bg-stone-900">
                <img
                  src={resolveAssetUrl(STUDIO_INFO.learningHeroImage)}
                  alt="Sunlit middle school science workbench with open reversible STEM workbook, glass prism, compass, and calculator"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/60 to-stone-900/20"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                  <div>
                    <p className="inline-block rounded-full bg-stone-950/75 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                      AzSCI &amp; Arizona Standards Aligned
                    </p>
                    <p className="mt-1.5 text-sm">
                      Reversible Student Workbooks + 192-Page 1-for-1 Master Teacher’s Guides
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-200 whitespace-nowrap">
                    $7.00–$16.88 Retail
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Educator Quick-Jump Bar */}
      <nav
        aria-label="Educator section quick-jump"
        className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs"
      >
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <span className="mr-1 font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Quick Jump:
          </span>
          {(
            [
              { id: 'flip-simulator', label: 'Flip-Book Simulator' },
              { id: 'student-editions', label: 'Student Editions' },
              { id: 'teacher-guides', label: "Teacher's Guides" },
              { id: 'educator-tpt-hub', label: 'Science & Math TpT' },
              { id: 'sandra-tpt-catalog', label: 'Cre-8-ed 2 Teach (95)' },
              { id: 'quote-generator', label: 'Instant PO / ESA Quote' },
              { id: 'donorschoose-guide', label: 'DonorsChoose Tool', openWalkthrough: true },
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

      {/* 2. Interactive 2-in-1 Flip-Book Simulator Widget */}
      <section id="flip-simulator" className="scroll-mt-28 border-b border-slate-200 py-16">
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
                One physical book replaces both a lab manual and a daily clarity binder. Flip it over and upside-down to switch immediately between structured CER investigation labs and daily "I Can" mastery tracking.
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
          <div className="mt-6 flex flex-wrap gap-2 rounded-md border border-slate-200 bg-white p-1.5 w-fit">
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
              Side B (Upside-Down): 130 Daily "I Can" Logs &amp; 12 Reference Guides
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
              <span className="font-mono tabular-nums">8.5" × 11" Classroom Edition</span>
            </div>

            {flipSide === 'A' ? (
              <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-y-0 md:divide-x">
                {/* Left Spread Page: CER Lab */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>LAB 14 OF 50 · PHYSICAL SCIENCE</span>
                    <span>AzSCI 8.P4U1.3</span>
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

                {/* Right Spread Page: Greek/Latin Root-Word Flashcards */}
                <div className="p-6 sm:p-8 bg-slate-50/60">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>UNIT VOCABULARY · ROOT-WORD FLASHCARDS</span>
                    <span>CUT OR FOLD PRACTICE</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0F1E3A]">
                    High-Frequency AzSCI Word Roots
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
                {/* Side B Left Page: 130 Daily "I Can" Clarity Logs */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>WEEK 18 · DAILY CLARITY LOG (130 DAYS)</span>
                    <span>STUDENT SELF-CHECK</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0F1E3A]">
                    Daily “I Can” Standards Tracker
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Two-minute bell-ringer and exit-ticket structure that keeps students accountable for every standard without loose worksheet clutter.
                  </p>
                  <div className="mt-5 overflow-hidden rounded border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 text-slate-700">
                        <tr>
                          <th className="px-3 py-2 font-semibold">Day</th>
                          <th className="px-3 py-2 font-semibold">“I Can” Learning Target</th>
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

                {/* Side B Right Page: 12 Graphic Reference Guides */}
                <div className="p-6 sm:p-8 bg-emerald-50/40">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>GRAPHIC REFERENCE GUIDE 07 OF 12</span>
                    <span>QUICK VISUAL REFERENCE</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0F1E3A]">
                    Newton’s Laws &amp; Energy Reference Anchors
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Clean, distraction-free one-page visual summaries students reference all year before quizzes and AzSCI benchmark exams.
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

      {/* 3. Student Editions & Expanded 192-Page Master Teacher's Guides */}
      <section id="student-editions" className="scroll-mt-28 border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#047857]">
                Student Editions · Co-Authored by CJ GREEN &amp; SANDRA GREEN · 8.5" × 11" &amp; 6" × 9"
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                2-in-1 Science &amp; Mathematics Flip-Books
              </h2>
              <p className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                  28+ US STATES &amp; TERRITORIES EXPANDING NATIONWIDE
                </span>
                <span>
                  Includes 12 Graphic Reference Guides + our 4-Language Science Glossary (English · Español · Français · Deutsch) for ELL &amp; Title I classrooms.
                </span>
              </p>
            </div>

            {/* Grade Filter Pills */}
            <div
              role="group"
              aria-label="Filter student flip-books by grade or subject"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  { id: 'all', label: `All (${studentEditions.length})` },
                  { id: '8th', label: '8th Grade' },
                  { id: '7th', label: '7th Grade' },
                  { id: '6th', label: '6th Grade' },
                  { id: 'math', label: 'Math' },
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

          <div className="mt-8 grid grid-cols-1 items-start gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredStudentEditions.map((wb) => (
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
                    <BookCoverArt
                      title={wb.title}
                      subtitle={wb.subtitle}
                      kicker={`${wb.grade} · ${wb.subject}`}
                      author={wb.authors}
                      imageUrl={wb.imageUrl}
                      isFinishedCover={wb.isFinishedCover}
                      variant="workbook-student"
                      compact
                    />
                  </button>

                  {/* Clean non-dangling metadata row */}
                  <div className="mt-4 flex items-start justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#047857] whitespace-nowrap">
                        {wb.grade}
                      </span>
                      <span className="text-xs font-medium leading-snug text-slate-600">
                        {wb.status || (wb.amazonUrl ? 'Available Now' : 'Institutional Edition')}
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
                    label="Details & ISBNs"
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
                    </div>
                  </DisclosurePanel>
                </div>

                {/* Actions matching Fiction structure + PO quote button */}
                <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectedWorkbook(wb)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#0F1E3A]/25 bg-white px-3 py-2 text-xs font-semibold text-[#0F1E3A] whitespace-nowrap hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Look Inside &amp; Specs</span>
                    </button>
                    {wb.amazonUrl && (
                      <a
                        href={wb.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#047857] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#065F46] transition-colors"
                      >
                        <span>Amazon</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddFromCatalog(wb)}
                    className="w-full rounded-md bg-[#0F1E3A] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#192F59] transition-colors cursor-pointer"
                  >
                    Add to School PO / ESA Quote
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Expanded 192-Page Master Teacher's Guides */}
          <div id="teacher-guides" className="scroll-mt-28 mt-14 border-t border-slate-200 pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#047857]">
                  1-for-1 Desk Mirrors · 192 Pages · 8.5" × 11" White 50 Matte
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                  Expanded Master Teacher’s Guides (Grades 6–8)
                </h2>
              </div>
              <p className="text-xs font-medium text-slate-600">
                1 Complimentary Teacher’s Guide ($39.99 value) included free with every 25+ student class set.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
              {teacherGuides.map((tg) => (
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
                      <BookCoverArt
                        title={tg.title}
                        subtitle={tg.subtitle}
                        kicker={`${tg.grade} · Teacher's Guide`}
                        author={tg.authors}
                        imageUrl={tg.imageUrl}
                        isFinishedCover={tg.isFinishedCover}
                        variant="workbook-teacher"
                        aspectClass="aspect-[17/22]"
                        compact
                      />
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#047857]">
                        {tg.grade} · 192 Pages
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
                        ISBN {tg.isbn} · IngramSpark &amp; School PO Ready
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
                      <span>Look Inside &amp; 192-Page Specs</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddFromCatalog(tg)}
                      className="w-full rounded-md bg-[#047857] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#065F46] transition-colors cursor-pointer"
                    >
                      Include Free with 25+ Class PO
                    </button>
                  </div>
                </article>
              ))}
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
                        REAL ROOM C105 SCIENCE
                      </span>
                      <span className="mt-1 block leading-relaxed">
                        Covers exponential growth, sidewalk water meters, strawberry token counting, and hands-on engineering blueprints.
                      </span>
                    </div>
                  </div>
                </DisclosurePanel>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="https://a.co/d/05mTeEYC"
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

      {/* 3.5 Featured Digital Materials: Family-Built Educator Hub (Science by CJ GREEN + Math by Sandra Green) + AZ DonorsChoose */}
      <section id="educator-tpt-hub" className="scroll-mt-24 border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Family Educator Hub Intro Strip */}
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857]">
                Family-Built Middle School Educator Hub · Teachers Pay Teachers
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                Middle School Science by CJ GREEN &amp; Middle School Math by Sandra Green
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-500">
              98+ combined classroom-tested resources across Science &amp; Engage NY / Eureka Math
            </p>
          </div>

          {/* Teachers Pay Teachers Live Storefront — Middle School Science by CJ GREEN */}
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857]">
                  Middle School Science · Teachers Pay Teachers
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
                  Unbroken Learning by CJ GREEN — Live TpT Storefront
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                  Zero-prep middle school science sub plans and standards-aligned Claim-Evidence-Reasoning (CER) toolkits built for busy classrooms—ready for instant PDF download.
                </p>
              </div>
              <a
                href="https://www.teacherspayteachers.com/store/unbroken-learning-by-cj-green"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-md bg-[#047857] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065F46] transition-colors whitespace-nowrap"
              >
                <span>Visit Official TpT Store</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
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
                      href="https://www.teacherspayteachers.com/store/unbroken-learning-by-cj-green"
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
          </div>

          {/* Sandra Green — Cre-8-ed 2 Teach Complete 95-Resource Math Catalog */}
          <SandraTptShowcase />

          {/* Get a Free Class Set via DonorsChoose (Arizona Teachers) */}
          <div className="rounded-lg border-2 border-[#047857]/30 bg-gradient-to-br from-[#F0FDF4] via-white to-[#F8FAFC] p-6 sm:p-8">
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
                      25–74 copies receive 15% off · 75–149 copies receive 20% off · 150+ copies receive 25% off list price ($7.00 CER · $16.88 Full Editions).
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
                    School District PO &amp; W-9 Ready • Arizona ESA / ClassWallet Educational Materials Vendor (Itemized Invoice &amp; DirectPay Ready), with itemized ISBN invoices showing grade and subject alignment.
                  </p>
                </div>

                <div className="border-t border-slate-200 bg-slate-50 -mx-6 -mb-6 rounded-b-md px-6 py-4">
                  <p className="font-mono text-[11px] leading-relaxed text-slate-700">
                    <strong className="font-semibold text-[#0F1E3A]">Vendor Credentials:</strong>{' '}
                    Unbroken Press LLC (Phoenix, AZ) • D-U-N-S®: 15-254-5514 • AZ ACC ID: 25141590 • Bowker ISBN Prefix: 979-8-953160 • Signed W-9 Ready
                  </p>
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

                {/* Quick Class Size Presets */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-slate-500">Quick presets (8th Sci):</span>
                  {[30, 60, 100, 150].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleQuickPreset(preset)}
                      className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono tabular-nums text-slate-700 hover:border-[#0F1E3A] hover:text-[#0F1E3A] cursor-pointer"
                    >
                      {preset} copies
                    </button>
                  ))}
                </div>

                {/* Grade Quantity Inputs */}
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {QUOTE_ITEMS.map((row) => (
                    <div
                      key={row.key}
                      className="rounded border border-slate-200 bg-slate-50 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <label
                          htmlFor={`qty-${row.key}`}
                          className="block text-xs font-semibold text-[#0F1E3A]"
                        >
                          {row.label}
                        </label>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#047857] shrink-0">
                          ${row.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-slate-500">{row.code}</p>
                      <input
                        id={`qty-${row.key}`}
                        type="number"
                        min={0}
                        max={5000}
                        value={counts[row.key]}
                        onChange={(e) => {
                          const val = Math.max(0, parseInt(e.target.value || '0', 10) || 0);
                          setCounts((prev) => ({ ...prev, [row.key]: val }));
                        }}
                        className="mt-2 w-full rounded border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm tabular-nums text-slate-900 focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>

                {/* Optional School & Buyer Inputs */}
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="po-school" className="block text-xs font-medium text-slate-700">
                      School / District / Family Name (optional)
                    </label>
                    <input
                      id="po-school"
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g. Desert Ridge Middle School"
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#047857] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="po-buyer" className="block text-xs font-medium text-slate-700">
                      Your Name &amp; Role (optional)
                    </label>
                    <input
                      id="po-buyer"
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Dr. Elena Morales, Principal"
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
                    href={mailtoHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#047857] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#065F46] transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Quote &amp; PO Request to Unbroken Press</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-800 whitespace-nowrap hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {copiedQuote ? (
                      <>
                        <Check className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                        <span>Copied Summary</span>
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
      <WorkbookDetailModal
        workbook={inspectedWorkbook}
        onClose={() => setInspectedWorkbook(null)}
        onAddToQuote={handleAddFromCatalog}
      />
    </div>
  );
};
