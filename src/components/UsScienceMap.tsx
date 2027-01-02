/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Globe2,
  Mail,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  getJurisdictionRolloutTier,
  STATE_BOWKER_ISBNS,
  US_SCIENCE_JURISDICTIONS,
  UsScienceJurisdiction,
} from '../data/usJurisdictionsData';

const AZ_LIVE_BOOKS = [
  {
    grade: '6th Grade',
    accentDot: 'bg-[#2C6B74]',
    accentBorder: 'border-[#2C6B74]/40',
    title: '6th Grade Science 2-in-1 Flip-Book',
    asin: 'B0HVWZFSNB',
    teIsbn: '979-8-953160-84-1',
    url: 'https://www.amazon.com/dp/B0HVWZFSNB',
  },
  {
    grade: '7th Grade',
    accentDot: 'bg-[#3D528C]',
    accentBorder: 'border-[#3D528C]/40',
    title: '7th Grade Science 2-in-1 Flip-Book',
    asin: 'B0HT9CY41H',
    teIsbn: '979-8-953160-85-8',
    url: 'https://www.amazon.com/dp/B0HT9CY41H',
  },
  {
    grade: '8th Grade',
    accentDot: 'bg-[#D9822B]',
    accentBorder: 'border-[#D9822B]/40',
    title: '8th Grade Science 2-in-1 Flip-Book',
    asin: 'B0HSL3JLVB',
    teIsbn: '979-8-953160-87-2',
    url: 'https://www.amazon.com/dp/B0HSL3JLVB',
  },
] as const;

const ACTIVE_EXAM_BADGE: Record<string, string> = {
  CA: 'CAST',
  TX: 'STAAR',
  FL: 'SSA',
  NY: 'NYSSLS',
  GA: 'GMAS',
  OH: 'OST',
  PA: 'PSSA',
  IL: 'ISA',
  NC: 'NC EOG',
  MI: 'M-STEP',
  NJ: 'NJSLA-S',
  VA: 'VA SOL',
  MA: 'MCAS',
  WA: 'WCAS',
};

interface UsScienceMapProps {
  selectedCode?: string;
  onSelectCode?: (code: string) => void;
}

export const UsScienceMap: React.FC<UsScienceMapProps> = ({
  selectedCode: controlledCode,
  onSelectCode,
}) => {
  const [internalCode, setInternalCode] = useState<string>('AZ');
  const selectedCode = controlledCode ?? internalCode;
  const setSelectedCode = (code: string) => {
    setInternalCode(code);
    onSelectCode?.(code);
  };
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [searchText, setSearchText] = useState<string>('');

  const byCode = useMemo(() => {
    const map = new Map<string, UsScienceJurisdiction>();
    for (const j of US_SCIENCE_JURISDICTIONS) {
      map.set(j.code, j);
    }
    return map;
  }, []);

  const statePaths = useMemo(
    () => US_SCIENCE_JURISDICTIONS.filter((j) => j.kind === 'state' && Boolean(j.svgPath)),
    []
  );

  const nonStateJurisdictions = useMemo(
    () => US_SCIENCE_JURISDICTIONS.filter((j) => j.kind !== 'state'),
    []
  );

  const selected = byCode.get(selectedCode) || US_SCIENCE_JURISDICTIONS[2];
  const selectedTier = getJurisdictionRolloutTier(selected);
  const hovered = hoveredCode ? byCode.get(hoveredCode) || null : null;
  const activeTooltip = hovered || selected;

  const filteredMatches = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return [];
    return US_SCIENCE_JURISDICTIONS.filter(
      (j) =>
        j.name.toLowerCase().includes(q) ||
        j.code.toLowerCase() === q ||
        j.examName.toLowerCase().includes(q) ||
        j.standardsName.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchText]);

  const [copiedMapEmail, setCopiedMapEmail] = useState(false);

  const bulkInquirySubject = `${selected.name} (${selected.examName}) — 2-in-1 Science Flip-Books Quote / Pre-Order`;
  const bulkInquiryBody = `Hello Unbroken Learning / Unbroken Press LLC,\n\nI would like a school PO quote, ESA invoice info, or release alert for your Grades 6–8 Science 2-in-1 Flip-Books ($16.99 Student / $39.99 Teacher's Edition) aligned to ${selected.name} (${selected.examName} · ${selected.standardsName}).\n\nName & Role:\nSchool / District / Family:\nGrade Levels & Estimated Copies:\n`;

  const bulkInquiryHref = `mailto:cjgreen@unbrokenpress.com?subject=${encodeURIComponent(
    bulkInquirySubject
  )}&body=${encodeURIComponent(bulkInquiryBody)}`;

  const bulkInquiryGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    'cjgreen@unbrokenpress.com'
  )}&su=${encodeURIComponent(bulkInquirySubject)}&body=${encodeURIComponent(bulkInquiryBody)}`;

  const handleCopyMapEmail = async () => {
    try {
      await navigator.clipboard.writeText('cjgreen@unbrokenpress.com');
      setCopiedMapEmail(true);
      window.setTimeout(() => setCopiedMapEmail(false), 2200);
    } catch {
      setCopiedMapEmail(false);
    }
  };

  const scrollToQuoteDesk = () => {
    document.getElementById('quote-generator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="nationwide-science-map"
      className="scroll-mt-28 border-b border-slate-200 bg-[#0B1220] py-14 text-slate-100"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Quick Jurisdiction Search/Selector */}
        <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
              <Globe2 className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              <span>336 Nationwide Flip-Books · All 56 U.S. Jurisdictions Built</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Find Your State or Territory Science Edition
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Click any of all 50 U.S. states, Washington, D.C., or the 5 U.S. territories to inspect its official state exam alignment, Grades 6–8 <strong className="text-white">$16.99</strong> Student Flip-Books, and <strong className="text-white">$39.99</strong> Teacher&rsquo;s Editions by <strong className="text-[#F5C451]">CJ GREEN &amp; SANDRA GREEN</strong>.
            </p>
          </div>

          {/* Accessible Search + Native Dropdown */}
          <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search state, exam (STAAR, CAST)..."
                aria-label="Search U.S. state or territory science exam"
                className="min-h-[42px] w-full rounded-md border border-white/15 bg-[#121D33] pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-teal-400 focus:outline-none"
              />
              {filteredMatches.length > 0 && (
                <ul
                  role="listbox"
                  aria-label="Matching jurisdictions"
                  className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-md border border-teal-400/40 bg-[#0F182B] shadow-2xl"
                >
                  {filteredMatches.map((match) => (
                    <li key={match.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCode(match.code);
                          setSearchText('');
                        }}
                        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs text-slate-100 hover:bg-teal-500/20 cursor-pointer"
                      >
                        <span className="font-semibold">
                          {match.name} ({match.code})
                        </span>
                        <span className="truncate font-mono text-[10px] text-teal-300">
                          {match.examName}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <select
              aria-label="Select a U.S. state or territory"
              value={selectedCode}
              onChange={(e) => setSelectedCode(e.target.value)}
              className="min-h-[42px] rounded-md border border-white/15 bg-[#121D33] px-3 py-2 text-xs font-semibold text-white focus:border-[#F5C451] focus:outline-none cursor-pointer"
            >
              <optgroup label="50 U.S. States">
                {statePaths.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name} ({s.code}) — {s.examName}
                  </option>
                ))}
              </optgroup>
              <optgroup label="District & 5 U.S. Territories">
                {nonStateJurisdictions.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.name} ({t.code}) — {t.examName}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* Main 12-Column Interactive Map + State Detail Card */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Columns: Real Geographic Albers USA SVG Map + DC & 5 Territory Badges */}
          <div className="rounded-xl border border-white/12 bg-[#0F182B] p-4 sm:p-5 shadow-xl lg:col-span-7">
            {/* Live Hover / Active Pill Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/35 bg-teal-500/12 px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                <span className="font-semibold text-white">{activeTooltip.name}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="font-mono text-[11px] text-teal-300">
                  {activeTooltip.examName}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span>Live on Amazon &amp; ESA (AZ)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
                  <span>Active Catalog · 56/56 Jurisdictions Ready</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F5C451]" />
                  <span>Selected</span>
                </span>
              </div>
            </div>

            {/* Real Albers USA 50-State Geographic SVG */}
            <div className="relative w-full overflow-hidden rounded-lg border border-white/8 bg-[#09101E] p-2 sm:p-3">
              <svg
                viewBox="0 0 959 593"
                role="img"
                aria-label="Interactive map of all 50 U.S. states for Unbroken Learning 2-in-1 Science Flip-Books"
                className="h-auto w-full select-none"
              >
                <g>
                  {statePaths.map((st) => {
                    const isSelected = st.code === selectedCode;
                    const isHovered = st.code === hoveredCode;
                    const tier = getJurisdictionRolloutTier(st);

                    let fill = '#1B3152';
                    let stroke = '#3B5B87';
                    let strokeWidth = 1;

                    if (tier === 'wave1') {
                      fill = '#2563EB';
                      stroke = '#93C5FD';
                      strokeWidth = 1.25;
                    }
                    if (tier === 'live') {
                      fill = '#0D9488';
                      stroke = '#5EEAD4';
                      strokeWidth = 1.5;
                    }
                    if (isHovered) {
                      fill = '#14B8A6';
                      stroke = '#F5C451';
                      strokeWidth = 1.8;
                    }
                    if (isSelected) {
                      fill = '#F5C451';
                      stroke = '#FFFFFF';
                      strokeWidth = 2;
                    }

                    return (
                      <path
                        key={st.code}
                        d={st.svgPath}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        strokeLinejoin="round"
                        tabIndex={0}
                        role="button"
                        aria-pressed={isSelected}
                        aria-label={`${st.name}: ${st.examName}`}
                        onMouseEnter={() => setHoveredCode(st.code)}
                        onMouseLeave={() => setHoveredCode((prev) => (prev === st.code ? null : prev))}
                        onFocus={() => setHoveredCode(st.code)}
                        onBlur={() => setHoveredCode((prev) => (prev === st.code ? null : prev))}
                        onClick={() => setSelectedCode(st.code)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedCode(st.code);
                          }
                        }}
                        className="cursor-pointer transition-colors duration-150 focus:outline-none"
                      >
                        <title>
                          {st.name} · {st.examName} ({st.standardsName})
                        </title>
                      </path>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* District & 5 U.S. Territories Clickable Inset Strip (56/56 Complete!) */}
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Washington, D.C. &amp; All 5 U.S. Territories (Click to Inspect)
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {nonStateJurisdictions.map((terr) => {
                  const isSelected = terr.code === selectedCode;
                  return (
                    <button
                      key={terr.code}
                      type="button"
                      onMouseEnter={() => setHoveredCode(terr.code)}
                      onMouseLeave={() => setHoveredCode((prev) => (prev === terr.code ? null : prev))}
                      onClick={() => setSelectedCode(terr.code)}
                      className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#F5C451] bg-[#F5C451]/20 text-white'
                          : 'border-sky-400/45 bg-sky-500/15 text-slate-100 hover:border-teal-400/70 hover:bg-sky-500/25'
                      }`}
                    >
                      <span className="truncate font-semibold">{terr.name}</span>
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          isSelected
                            ? 'bg-[#F5C451] text-slate-950'
                            : 'bg-white/10 text-teal-300'
                        }`}
                      >
                        {terr.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Selected State / Territory Science Resource Card */}
          <div className="rounded-xl border border-[#F5C451]/35 bg-[#101A2F] p-5 sm:p-6 shadow-xl lg:col-span-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#F5C451] px-2 py-0.5 font-mono text-xs font-extrabold text-slate-950">
                    {selected.code}
                  </span>
                  {selectedTier === 'live' && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Live on Amazon &amp; ClassWallet ESA</span>
                    </span>
                  )}
                  {selectedTier === 'wave1' && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/50 bg-sky-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-200">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>Bowker ISBNs Assigned · Global Distribution</span>
                    </span>
                  )}
                  {selectedTier === 'rollout' && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-teal-400/40 bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-teal-200">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>Print-Ready (56/56 Built) · School PO Ready</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                  {selected.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-teal-300">
                  Official Exam:{' '}
                  <strong className="text-white">{selected.examName}</strong>
                  {ACTIVE_EXAM_BADGE[selected.code] && (
                    <span className="ml-2 rounded bg-sky-500/25 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                      {ACTIVE_EXAM_BADGE[selected.code]}
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Standards: {selected.standardsName}
                </p>
              </div>
            </div>

            {/* Grades 6, 7 & 8 Student Flip-Books ($16.99) */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#F5C451]">
                  Grades 6–8 Student 2-in-1 Flip-Books
                </p>
                <span className="font-mono text-xs font-bold text-white">$16.99 each</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                8.5&quot; × 11&quot; Grade Color-Coded Reversible Editions · 12 Graphic Reference Guides · 4-Language Science Glossary (EN/ES/FR/DE) · By <strong className="text-white">CJ GREEN &amp; SANDRA GREEN</strong>.
              </p>

              {selectedTier === 'live' ? (
                <div className="mt-3.5 space-y-2">
                  {AZ_LIVE_BOOKS.map((book) => (
                    <a
                      key={book.asin}
                      href={book.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between gap-3 rounded-lg border ${book.accentBorder} bg-[#0B1220] px-3.5 py-2.5 text-xs transition-colors hover:border-[#F5C451]`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${book.accentDot}`} />
                        <div className="min-w-0">
                          <p className="font-semibold text-white truncate">{book.title}</p>
                          <p className="font-mono text-[10px] text-slate-400">
                            {book.grade} · ASIN {book.asin} · $16.99
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-300">
                        <span>Amazon</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
                  {(
                    [
                      { num: 6 as const, grade: '6th Grade', tone: 'border-[#2C6B74]/60 bg-[#2C6B74]/20 text-teal-200', color: 'Emerald Teal' },
                      { num: 7 as const, grade: '7th Grade', tone: 'border-[#3D528C]/60 bg-[#3D528C]/20 text-sky-200', color: 'Cobalt Blue' },
                      { num: 8 as const, grade: '8th Grade', tone: 'border-[#D9822B]/60 bg-[#D9822B]/20 text-amber-200', color: 'Amber-Gold' },
                    ]
                  ).map((g) => {
                    const studentIsbn = STATE_BOWKER_ISBNS[selected.code]?.student[g.num];
                    return (
                      <div
                        key={g.grade}
                        className={`rounded-md border px-2 py-2.5 ${g.tone}`}
                      >
                        <p className="text-xs font-bold text-white">{g.grade}</p>
                        <p className="mt-0.5 text-[10px] opacity-90">{g.color}</p>
                        <p className="mt-1 font-mono text-[10px] font-bold text-[#F5C451]">$16.99</p>
                        {studentIsbn && (
                          <p className="mt-1 font-mono text-[9px] text-slate-200/90 break-all">
                            {studentIsbn}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Grades 6, 7 & 8 Teacher's Editions ($39.99) */}
            <div className="mt-5 rounded-lg border border-emerald-400/25 bg-emerald-950/35 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Teacher&rsquo;s Editions (Grades 6–8)</span>
                </p>
                <span className="font-mono text-xs font-bold text-white">$39.99</span>
              </div>
              {selectedTier === 'live' ? (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Official Bowker ISBNs assigned (<span className="font-mono text-emerald-200">979-8-953160-84-1</span> · <span className="font-mono text-emerald-200">85-8</span> · <span className="font-mono text-emerald-200">87-2</span>) — actively entering IngramSpark global distribution! <strong className="text-emerald-200">1 free with every 25+ class set PO.</strong>
                </p>
              ) : selectedTier === 'wave1' ? (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Bowker ISBNs assigned &amp; print-ready for {selected.name} ({selected.examName})
                  {STATE_BOWKER_ISBNS[selected.code] && (
                    <>
                      {' '}
                      (<span className="font-mono text-emerald-200">G6: {STATE_BOWKER_ISBNS[selected.code].teacher[6]}</span> ·{' '}
                      <span className="font-mono text-emerald-200">G7: {STATE_BOWKER_ISBNS[selected.code].teacher[7]}</span> ·{' '}
                      <span className="font-mono text-emerald-200">G8: {STATE_BOWKER_ISBNS[selected.code].teacher[8]}</span>)
                    </>
                  )}
                  {' '}— Complete CER Answer Keys, Exemplar Rubrics &amp; 4-Language ELL Teaching Guide. <strong className="text-emerald-200">1 free per 25+ class set PO.</strong>
                </p>
              ) : (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Print-ready 192-page desk mirrors built for {selected.name} ({selected.examName}) — scheduled nationwide rollout &amp; immediately available for school/district bulk POs. <strong className="text-emerald-200">1 free per 25+ class set PO.</strong>
                </p>
              )}
            </div>

            {/* Action CTAs — Zero Dead or Third-Party Hijacked Links! */}
            <div className="mt-5 flex flex-col gap-2.5">
              {selectedTier === 'live' ? (
                <>
                  <a
                    href="#student-editions"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('student-editions')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors"
                  >
                    <span>Inspect All 3 Arizona Editions &amp; Look Inside</span>
                  </a>
                  <button
                    type="button"
                    onClick={scrollToQuoteDesk}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-teal-400 hover:text-teal-200 transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Instant School PO / ClassWallet ESA Quote</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={scrollToQuoteDesk}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Request {selected.name} School PO / ESA Quote</span>
                  </button>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <a
                      href={bulkInquiryGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-teal-400/40 bg-teal-500/15 px-3 py-2 text-xs font-semibold text-teal-100 hover:border-teal-300 hover:bg-teal-500/25 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Gmail</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMapEmail}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:border-teal-400 hover:text-teal-200 transition-colors cursor-pointer"
                    >
                      {copiedMapEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-300">Copied Email!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={bulkInquiryHref}
                    className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-slate-300 hover:border-white/30 hover:text-white transition-colors"
                  >
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    <span>Default Mail App (cjgreen@unbrokenpress.com)</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
