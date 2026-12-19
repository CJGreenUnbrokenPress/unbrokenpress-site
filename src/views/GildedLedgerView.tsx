/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  Copy,
  Layers,
  Mail,
  Maximize2,
  Scale,
  Users,
  X,
} from 'lucide-react';
import {
  CINDER_SYNDICATE_FIGURES,
  GILDED_LEDGER_BOOKS,
  GILDED_LEDGER_HERO,
  GildedLedgerBook,
  LITRPG_MECHANICS,
  MINU_GRUND_STRATA,
  SHARED_UNIVERSE_ANCHORS,
} from '../data/gildedLedgerData';
import { FICTION_CATALOG, FictionTitle, STUDIO_INFO, ViewId } from '../data/catalogData';
import { DisclosurePanel } from '../components/DisclosurePanel';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface GildedLedgerViewProps {
  initialSectionId?: string;
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: FictionTitle) => void;
}

type PillarFilter = 'all' | 'mechanics' | 'geography' | 'syndicate';

const FORMAT_OPTIONS = [
  'Kindle eBook',
  'Trade Paperback (6" × 9")',
  'Deluxe Hardcover (6" × 9")',
  'Unabridged Audiobook',
  'Complete 2027 Trilogy Set',
] as const;

export const GildedLedgerView: React.FC<GildedLedgerViewProps> = ({
  initialSectionId,
  onNavigate,
  onInspectBook,
}) => {
  const [pillarFilter, setPillarFilter] = useState<PillarFilter>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [lightboxBook, setLightboxBook] = useState<GildedLedgerBook | null>(null);

  // Interactive Launch Alert / Pre-Order Modal state
  const [alertBook, setAlertBook] = useState<GildedLedgerBook | 'trilogy' | null>(null);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertName, setAlertName] = useState('');
  const [alertFormat, setAlertFormat] = useState<string>(FORMAT_OPTIONS[0]);
  const [alertError, setAlertError] = useState('');
  const [alertSubmitted, setAlertSubmitted] = useState(false);

  // Smooth-scroll to deep-linked book anchor (#velvet-and-iron, #the-siphon-war, #the-sovereign-ledger)
  useEffect(() => {
    if (!initialSectionId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(initialSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialSectionId]);

  // Escape key closes active modal or cover lightbox
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxBook(null);
        setAlertBook(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const openAlertModal = (target: GildedLedgerBook | 'trilogy') => {
    setAlertBook(target);
    setAlertError('');
    setAlertSubmitted(false);
    setAlertFormat(
      target === 'trilogy' ? 'Complete 2027 Trilogy Set' : FORMAT_OPTIONS[0]
    );
  };

  const handleOpenExcerpt = (catalogId: string) => {
    const found = FICTION_CATALOG.find((b) => b.id === catalogId);
    if (found) {
      onInspectBook(found);
    }
  };

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = alertEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setAlertError('Please enter a valid email address for your launch alert.');
      return;
    }
    setAlertError('');
    setAlertSubmitted(true);
  };

  const scrollToBook = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeAlertLabel =
    alertBook === 'trilogy'
      ? 'The Gilded Ledger — Complete 2027 Trilogy (Books 1–3)'
      : alertBook
        ? `${alertBook.title} (${alertBook.subtitle} · ${alertBook.releaseDate})`
        : '';

  const dispatchSubject = encodeURIComponent(
    `Launch Alert & Pre-Order Request: ${activeAlertLabel}`
  );
  const dispatchBody = encodeURIComponent(
    `Hello Unbroken Press,\n\nPlease add me to the official launch alert & pre-order list for:\n- Release: ${activeAlertLabel}\n- Preferred Format: ${alertFormat}\n- Reader Name: ${alertName.trim() || 'Reader'}\n- Email: ${alertEmail.trim()}\n\nThank you!`
  );
  const gmailDispatchUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${dispatchSubject}&body=${dispatchBody}`;
  const mailtoDispatchUrl = `mailto:${STUDIO_INFO.email}?subject=${dispatchSubject}&body=${dispatchBody}`;

  return (
    <div id="gilded-ledger" className="scroll-mt-20 bg-[#0D1117] text-[#F4F1EA]">
      {/* ===================================================================
          SECTION 1: SERIES HERO & HIGH-CONCEPT OVERVIEW
      =================================================================== */}
      <section className="relative overflow-hidden border-b border-[#2B3440] bg-[radial-gradient(ellipse_at_top,rgba(201,158,76,0.14),transparent_58%),radial-gradient(ellipse_at_bottom_right,rgba(56,189,248,0.08),transparent_50%)]">
        {/* Subtle Pre-Collapse Architectural Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #C99E4C 1px, transparent 1px), linear-gradient(to bottom, #2B3440 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          {/* Breadcrumb & Imprint Eyebrow */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2B3440]/80 pb-4 text-xs">
            <p className="font-semibold tracking-[0.14em] text-[#C99E4C]">
              {GILDED_LEDGER_HERO.eyebrow}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('fiction')}
              className="text-xs font-medium text-[#F4F1EA]/75 hover:text-[#C99E4C] transition-colors cursor-pointer whitespace-nowrap"
            >
              ← Back to All Fiction &amp; Worlds
            </button>
          </div>

          {/* Centered Display Header & Quick Actions */}
          <div className="mt-8 text-center">
            <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.25rem,5.6vw,4.6rem)] font-bold leading-[1.02] tracking-[0.04em] text-transparent bg-clip-text bg-gradient-to-b from-[#F5DDA0] via-[#C99E4C] to-[#8C6826] drop-shadow-[0_4px_24px_rgba(201,158,76,0.22)]">
              {GILDED_LEDGER_HERO.title}
            </h1>

            <p className="mx-auto mt-3 font-display text-lg italic text-[#E8C97E] sm:text-xl">
              &ldquo;{GILDED_LEDGER_HERO.seriesTagline}&rdquo;
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-balance text-sm font-medium leading-relaxed text-[#F4F1EA]/90 sm:text-base">
              {GILDED_LEDGER_HERO.subtitle}{' '}
              <span className="font-mono text-xs font-semibold tracking-wider text-[#C99E4C]">
                · BY {GILDED_LEDGER_HERO.authorDisplay}
              </span>
            </p>

            {/* Quick Book Jump & Launch Alert Bar */}
            <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {GILDED_LEDGER_BOOKS.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => scrollToBook(book.id)}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#2B3440] bg-[#161C24] px-3.5 py-2 text-xs font-semibold text-[#F4F1EA] transition-colors hover:border-[#C99E4C] cursor-pointer"
                >
                  <span>{book.bookNumberLabel}: {book.title}</span>
                  <span className="font-mono text-[10px] text-[#C99E4C] tabular-nums">{book.releaseDate}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => openAlertModal('trilogy')}
                className="inline-flex items-center gap-2 rounded-sm bg-[#C99E4C] px-4 py-2 text-xs font-bold tracking-wide text-[#0D1117] transition-colors hover:bg-[#DFB968] cursor-pointer whitespace-nowrap"
              >
                <Bell className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Get All 3 Launch Alerts</span>
              </button>
            </div>

            {/* Progressive Disclosure: Dual Epigraphs & Series Overview */}
            <div className="mx-auto mt-6 max-w-4xl text-left">
              <DisclosurePanel
                label="More About This Wing, Epigraphs & Minu-Grund Premise"
                variant="ledger"
                triggerClassName="mx-auto flex"
              >
                <div className="space-y-4 rounded-sm border border-[#2B3440] bg-[#161C24]/95 p-5">
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <figure className="rounded-sm border border-[#C99E4C]/35 bg-[#0D1117]/80 p-4">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#C99E4C]">
                        {GILDED_LEDGER_HERO.primaryEpigraph.label.toUpperCase()}
                      </p>
                      <blockquote className="mt-2 font-display text-base italic leading-relaxed text-[#F4F1EA]">
                        &ldquo;{GILDED_LEDGER_HERO.primaryEpigraph.quote}&rdquo;
                      </blockquote>
                    </figure>
                    <figure className="rounded-sm border border-[#38BDF8]/35 bg-[#0D1117]/80 p-4">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#38BDF8]">
                        {GILDED_LEDGER_HERO.secondaryEpigraph.label.toUpperCase()}
                      </p>
                      <blockquote className="mt-2 font-display text-base italic leading-relaxed text-[#F4F1EA]">
                        &ldquo;{GILDED_LEDGER_HERO.secondaryEpigraph.quote}&rdquo;
                      </blockquote>
                    </figure>
                  </div>

                  <div className="space-y-3 border-t border-[#2B3440] pt-4 text-sm leading-relaxed text-[#F4F1EA]/85">
                    <p>
                      Set in the vertical multi-race basalt mesa-metropolis of <strong className="text-white">Minu-Grund</strong> in the shared world of <strong className="text-white">Tormor</strong>, <em className="text-[#E8C97E]">The Gilded Ledger</em> by <strong className="text-white">CJ GREEN</strong> follows <strong className="text-white">Zevira Caelum</strong>—saddled with a fraudulent foreclosure warrant of <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">52,418.82 Gold Sovereign Marks</span> after her surveyor father vanishes in the deep flues.
                    </p>
                    <p>
                      Awakening an ancient Pre-Collapse cadastral auditing System that tracks every Silver Mark and Gold Sovereign Mark, Zevira trades silk shears for a glowing bone needle and star-iron thread—pulled between <strong className="text-white">Landon Iron-Clad</strong> and <strong className="text-white">Lord Nolan Vance</strong> as she climbs from the soot-choked Lower Ditch toward the High Assembly and <strong className="text-white">Mount Caldera</strong>.
                    </p>
                  </div>
                </div>
              </DisclosurePanel>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: THE 2027 TRILOGY SHOWCASE (3-CARD BOOK GRID)
      =================================================================== */}
      <section className="border-b border-[#2B3440] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
                THE 2027 TRILOGY SHOWCASE
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-[#F4F1EA] sm:text-4xl">
                Three Volumes of Velvet, Iron &amp; Sovereign Debt
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#F4F1EA]/70">
              Official registered Bowker ISBN-13 editions across Kindle eBook, 6&Prime; × 9&Prime;
              Trade Paperback, Deluxe Case-Laminate Hardcover, and Unabridged Audiobook.
            </p>
          </div>

          {/* 3-Column Uniform Trilogy Grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {GILDED_LEDGER_BOOKS.map((book) => {
              const isHighlighted = initialSectionId === book.id;
              return (
                <article
                  key={book.id}
                  id={book.id}
                  className={`scroll-mt-24 flex flex-col justify-between rounded-sm border bg-[#161C24] transition-colors duration-200 ${
                    isHighlighted
                      ? 'border-[#C99E4C] shadow-[0_0_0_1px_rgba(201,158,76,0.45)]'
                      : 'border-[#2B3440] hover:border-[#C99E4C]/65'
                  }`}
                >
                  <div>
                    {/* Release Date Strip */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#2B3440] bg-[#0D1117]/80 px-5 py-3">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#C99E4C] tabular-nums">
                        {book.releaseBadge}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#38BDF8] tabular-nums whitespace-nowrap">
                        {book.levelRange}
                      </span>
                    </div>

                    {/* Full-Bleed Uncropped 2:3 Portrait Cover Frame (Zero Top Title or Bottom Arch Cropping) */}
                    <div className="relative bg-[#0D1117] p-4 sm:p-5">
                      <button
                        type="button"
                        onClick={() => setLightboxBook(book)}
                        className="group relative block w-full overflow-hidden rounded-[2px] border border-[#C99E4C]/30 bg-[#0D1117] focus-visible:outline-2 focus-visible:outline-[#C99E4C] cursor-pointer"
                        aria-label={`Inspect full cover artwork for ${book.title}`}
                      >
                        <div className="aspect-[2/3] w-full overflow-hidden bg-[#0D1117]">
                          <picture className="block h-full w-full">
                            <source
                              srcSet={resolveAssetUrl(book.coverWebpUrl)}
                              type="image/webp"
                            />
                            <img
                              src={resolveAssetUrl(book.coverUrl)}
                              alt={book.coverAlt}
                              width={832}
                              height={1248}
                              loading="eager"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                            />
                          </picture>
                        </div>
                        <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-sm border border-[#2B3440] bg-[#0D1117]/90 px-2 py-1 text-[10px] font-medium text-[#F4F1EA]/85 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Maximize2 className="h-3 w-3 text-[#C99E4C]" aria-hidden="true" />
                          <span>Full Cover</span>
                        </span>
                      </button>
                    </div>

                    {/* Book Copy & Specs */}
                    <div className="px-5 pb-5 sm:px-6">
                      <p className="text-xs text-[#F4F1EA]/65">
                        <span>{book.subtitle}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#C99E4C]/60">·</span>
                        <span>{book.authorLine}</span>
                      </p>

                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                        {book.title}
                      </h3>

                      {/* Progression Tier & Word Count Readout */}
                      <div className="mt-3 rounded-sm border border-[#38BDF8]/25 bg-[#0D1117] px-3.5 py-2.5 font-mono text-[11px] leading-relaxed">
                        <div className="flex flex-wrap items-center gap-x-2 text-[#C99E4C] tabular-nums">
                          <span className="font-semibold">{book.wordCount}</span>
                          <span aria-hidden="true" className="text-[#2B3440]">|</span>
                          <span className="text-[#38BDF8]">Progression Tier</span>
                        </div>
                        <p className="mt-0.5 text-[#F4F1EA]/90">{book.progressionTier}</p>
                      </div>

                      {/* Hook / Tagline */}
                      <p className="mt-3 font-display text-sm italic leading-relaxed text-[#E8C97E]">
                        &ldquo;{book.tagline}&rdquo;
                      </p>

                      {/* Trope Tags */}
                      <div
                        className="mt-3 flex flex-wrap gap-1.5"
                        aria-label={`${book.title} story tropes`}
                      >
                        {book.tropeTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-[#2B3440] bg-[#0D1117] px-2 py-0.5 font-mono text-[10px] font-medium text-[#F4F1EA]/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Progressive Disclosure: Retail Synopsis & Bowker ISBN-13s */}
                      <DisclosurePanel
                        label="Retail Synopsis & Bowker ISBNs"
                        variant="ledger"
                        className="mt-4"
                        triggerClassName="w-full"
                      >
                        <div className="space-y-4 rounded-sm border border-[#2B3440] bg-[#0D1117] p-4">
                          <div className="space-y-2.5 text-xs leading-relaxed text-[#F4F1EA]/85 sm:text-sm">
                            {book.synopsis.map((para, idx) => (
                              <p key={idx}>{para}</p>
                            ))}
                          </div>

                          <div className="border-t border-[#2B3440] pt-3.5">
                            <p className="font-mono text-[10px] font-semibold tracking-wider text-[#C99E4C]">
                              FORMATS &amp; REGISTERED BOWKER ISBN-13s
                            </p>
                            <dl className="mt-2 space-y-2 text-xs">
                              {book.formats.map((fmt) => {
                                const copyId = `${book.id}-${fmt.format}`;
                                const isCopied = copiedKey === copyId;
                                return (
                                  <div
                                    key={fmt.format}
                                    className="flex items-start justify-between gap-2 border-b border-[#2B3440]/60 pb-1.5 last:border-b-0 last:pb-0"
                                  >
                                    <dt className="text-[#F4F1EA]/70">{fmt.format}</dt>
                                    <dd className="flex items-center gap-1.5 text-right font-mono text-[11px] text-[#F4F1EA] tabular-nums">
                                      <span>{fmt.detail}</span>
                                      {fmt.isIsbn && (
                                        <button
                                          type="button"
                                          onClick={() => handleCopyText(copyId, fmt.detail)}
                                          aria-label={`Copy ISBN ${fmt.detail}`}
                                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-[#2B3440] text-[#C99E4C] hover:border-[#C99E4C] hover:bg-[#C99E4C]/10 transition-colors cursor-pointer"
                                        >
                                          {isCopied ? (
                                            <Check className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
                                          ) : (
                                            <Copy className="h-3 w-3" aria-hidden="true" />
                                          )}
                                        </button>
                                      )}
                                    </dd>
                                  </div>
                                );
                              })}
                            </dl>
                          </div>
                        </div>
                      </DisclosurePanel>

                      {/* Expandable "Read a Sample" Teaser Excerpt */}
                      <DisclosurePanel
                        label="Read a Sample"
                        variant="ledger"
                        className="mt-2.5"
                        triggerClassName="w-full"
                      >
                        <div className="space-y-2.5 rounded-sm border border-[#C99E4C]/30 bg-[#0D1117] p-4">
                          <p className="font-mono text-[10px] font-semibold tracking-wider text-[#C99E4C]">
                            {book.sampleTitle.toUpperCase()}
                          </p>
                          <div className="space-y-2.5 text-xs leading-relaxed text-[#F4F1EA]/90 sm:text-sm">
                            {book.sampleExcerpt.map((para, idx) => (
                              <p key={idx}>{para}</p>
                            ))}
                          </div>
                        </div>
                      </DisclosurePanel>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="border-t border-[#2B3440] bg-[#0D1117]/60 p-5 sm:px-6 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => openAlertModal(book)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C99E4C] px-4 py-3 text-xs font-bold tracking-wide text-[#0D1117] transition-colors hover:bg-[#DFB968] cursor-pointer"
                    >
                      <Bell className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{book.ctaLabel}</span>
                    </button>

                    {book.hasExcerptPreview && (
                      <button
                        type="button"
                        onClick={() => handleOpenExcerpt(book.catalogId)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20 cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Read Chapter One Preview (&ldquo;The Cold Cellar&rdquo;)</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 3: SERIES PILLARS — WORLD, MECHANICS & THE CINDER SYNDICATE
      =================================================================== */}
      <section className="border-b border-[#2B3440] bg-[#0D1117] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
                SERIES ARCHITECTURE &amp; LORE DOSSIER
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-[#F4F1EA] sm:text-4xl">
                World, Mechanics &amp; The Cinder Syndicate
              </h2>
            </div>

            {/* Interactive Segmented Pillar Selector */}
            <div
              role="tablist"
              aria-label="Filter Series Pillars"
              className="flex flex-wrap items-center gap-1 rounded-sm border border-[#2B3440] bg-[#161C24] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All Three Pillars' },
                  { id: 'mechanics', label: 'A. LitRPG Physics' },
                  { id: 'geography', label: 'B. Minu-Grund Strata' },
                  { id: 'syndicate', label: 'C. Cinder Syndicate' },
                ] as const
              ).map((tab) => {
                const active = pillarFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPillarFilter(tab.id)}
                    className={`rounded-sm px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C99E4C] text-[#0D1117]'
                        : 'text-[#F4F1EA]/75 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-14">
            {/* PILLAR A: Hard-Physics LitRPG & Economic Progression */}
            {(pillarFilter === 'all' || pillarFilter === 'mechanics') && (
              <div>
                <div className="flex flex-wrap items-center gap-3 border-b border-[#2B3440] pb-3.5">
                  <Scale className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-white">
                    A. Hard-Physics LitRPG &amp; Economic Progression (No &ldquo;Mana&rdquo; Handouts)
                  </h3>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {LITRPG_MECHANICS.map((mech) => (
                    <div
                      key={mech.id}
                      className="flex flex-col justify-between rounded-sm border border-[#2B3440] bg-[#161C24] p-6"
                    >
                      <div>
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-[#38BDF8]">
                          {mech.systemTag}
                        </p>
                        <h4 className="mt-2 font-display text-xl font-semibold text-white">
                          {mech.title}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-[#C99E4C]">
                          {mech.subtitle}
                        </p>
                        <p className="mt-3.5 text-sm leading-relaxed text-[#F4F1EA]/85">
                          {mech.description}
                        </p>
                      </div>

                      {mech.skills && (
                        <div className="mt-5 border-t border-[#2B3440] pt-4">
                          <p className="font-mono text-[10px] tracking-wider text-[#F4F1EA]/60">
                            SIGNATURE AUDITING SKILLS
                          </p>
                          <p className="mt-1.5 font-mono text-xs text-[#38BDF8]">
                            {mech.skills.join(' · ')}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Mortal Ceiling Progression Track Bar */}
                <div className="mt-6 rounded-sm border border-[#38BDF8]/30 bg-[#161C24]/90 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#38BDF8]">
                      CADASTRAL PROGRESSION LADDER — LEVEL 7 MORTAL ZENITH
                    </span>
                    <span className="text-[#C99E4C] tabular-nums">
                      300,000 WORDS · ZERO OVERPOWERED SHORTCUTS
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        lvl: 'LEVEL 1',
                        rank: 'Debt-Bound Weaver',
                        book: 'Book 1 Start · Lower Ditch',
                      },
                      {
                        lvl: 'LEVEL 3',
                        rank: 'Cadastral Architect',
                        book: 'Book 1 Climax · Caelum Enterprises',
                      },
                      {
                        lvl: 'LEVEL 5',
                        rank: 'Tectonic Vector Master',
                        book: 'Book 2 Climax · The Siphon War',
                      },
                      {
                        lvl: 'LEVEL 7 (CAP)',
                        rank: 'Grand Cadastral Sovereign',
                        book: 'Book 3 Zenith · Mortal Ceiling',
                      },
                    ].map((tier) => (
                      <div
                        key={tier.lvl}
                        className="rounded-sm border border-[#2B3440] bg-[#0D1117] px-4 py-3"
                      >
                        <p className="font-mono text-[11px] font-bold text-[#38BDF8] tabular-nums">
                          {tier.lvl}
                        </p>
                        <p className="mt-1 font-display text-base font-semibold text-white">
                          {tier.rank}
                        </p>
                        <p className="mt-0.5 text-xs text-[#F4F1EA]/65">{tier.book}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PILLAR B: Vertical Geography of Minu-Grund */}
            {(pillarFilter === 'all' || pillarFilter === 'geography') && (
              <div>
                <div className="flex flex-wrap items-center gap-3 border-b border-[#2B3440] pb-3.5">
                  <Layers className="h-5 w-5 text-[#C99E4C]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-white">
                    B. Vertical Geography of Minu-Grund
                  </h3>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#F4F1EA]/80">
                  Carved vertically into a basalt volcanic mesa, social rank in Minu-Grund is
                  measured in vertical feet of altitude and clean air—from the sunlit probate
                  spires at the crest down 1,100 feet to the roaring Pre-Collapse turbines in
                  the mountain&rsquo;s roots.
                </p>

                <div className="mt-6 space-y-3">
                  {MINU_GRUND_STRATA.map((stratum, idx) => (
                    <div
                      key={stratum.id}
                      className="grid grid-cols-1 gap-4 rounded-sm border border-[#2B3440] bg-[#161C24] p-5 md:grid-cols-12 md:items-center"
                    >
                      <div className="md:col-span-3">
                        <p className="font-mono text-xs font-bold text-[#C99E4C] tabular-nums">
                          STRATUM 0{idx + 1} · {stratum.elevation}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-semibold text-white">
                          {stratum.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#38BDF8]">{stratum.classLabel}</p>
                      </div>

                      <div className="md:col-span-6">
                        <p className="text-sm leading-relaxed text-[#F4F1EA]/85">
                          {stratum.summary}
                        </p>
                      </div>

                      <div className="border-t border-[#2B3440] pt-3 md:col-span-3 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                        <p className="font-mono text-[10px] tracking-wider text-[#F4F1EA]/55">
                          KEY LANDMARKS
                        </p>
                        <p className="mt-1 text-xs font-medium leading-relaxed text-[#E8C97E]">
                          {stratum.keyLandmarks}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PILLAR C: Key Figures of the Cinder Syndicate */}
            {(pillarFilter === 'all' || pillarFilter === 'syndicate') && (
              <div>
                <div className="flex flex-wrap items-center gap-3 border-b border-[#2B3440] pb-3.5">
                  <Users className="h-5 w-5 text-[#C99E4C]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-white">
                    C. Key Figures of the Cinder Syndicate
                  </h3>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {CINDER_SYNDICATE_FIGURES.map((figure, idx) => (
                    <article
                      key={figure.id}
                      className={`flex flex-col justify-between rounded-sm border border-[#2B3440] bg-[#161C24] p-6 ${
                        idx === 0 ? 'md:col-span-2 lg:col-span-1 border-[#C99E4C]/50' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold text-[#C99E4C]">
                            {figure.epithet}
                          </span>
                          <span className="font-mono text-[11px] text-[#F4F1EA]/45 tabular-nums">
                            0{idx + 1} / 05
                          </span>
                        </div>
                        <h4 className="mt-2 font-display text-2xl font-bold text-white">
                          {figure.name}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-[#38BDF8]">
                          {figure.factionRole}
                        </p>
                        <p className="mt-3.5 text-sm leading-relaxed text-[#F4F1EA]/85">
                          {figure.bio}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#2B3440] pt-3.5">
                        <p className="font-mono text-[10px] tracking-wider text-[#F4F1EA]/55">
                          SIGNATURE ASSET &amp; LEVERAGE
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#E8C97E]">
                          {figure.signatureAsset}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 4: SHARED UNIVERSE CONNECTION BANNER (CROSS-SERIES TIMELINE)
      =================================================================== */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.09),transparent_65%)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#C99E4C]/40 bg-[#161C24] p-6 sm:p-10">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#38BDF8]">
                SHARED UNIVERSE CONNECTION · CROSS-SERIES TIMELINE ANCHOR
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                One Planet. Two Ideologies. One Shared Second in the Stone.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F1EA]/80 sm:text-base">
                <em className="text-[#E8C97E]">The Gilded Ledger</em> and{' '}
                <em className="text-[#E8C97E]">The Unbroken Mark</em> stand completely on
                their own—yet share the exact same planetary physics, financial predators,
                and calendar down to the single second the deep bedrock rings across Tormor.
              </p>
            </div>

            {/* 3 Canon Cross-Series Timeline Milestones */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {SHARED_UNIVERSE_ANCHORS.map((anchor, idx) => (
                <div
                  key={anchor.id}
                  className="flex flex-col justify-between rounded-sm border border-[#2B3440] bg-[#0D1117] p-6"
                >
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#C99E4C] tabular-nums">
                      0{idx + 1}. {anchor.marker}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {anchor.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[#38BDF8]">
                      {anchor.booksReferenced}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#F4F1EA]/85">
                      {anchor.description}
                    </p>
                  </div>

                  {anchor.systemReadout && (
                    <div className="mt-5 rounded-sm border border-[#38BDF8]/40 bg-[#161C24] p-3.5 font-mono text-[11px] leading-relaxed text-[#38BDF8] tabular-nums">
                      {anchor.systemReadout}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer Navigation CTAs */}
            <div className="mt-10 flex flex-col gap-4 border-t border-[#2B3440] pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => onNavigate('fiction')}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C99E4C] px-6 py-3.5 text-sm font-bold text-[#0D1117] transition-colors hover:bg-[#DFB968] cursor-pointer"
              >
                <span>Explore The Unbroken Mark 10-Book Saga</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('vault')}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-6 py-3.5 text-sm font-semibold text-[#F4F1EA] transition-colors hover:bg-[#38BDF8]/20 hover:text-white cursor-pointer"
              >
                <span>Join the Unbroken Press Reader Circle for Free Prequel Chronicles</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          COVER LIGHTBOX MODAL (FULL-RES UNCROPPED INSPECTION)
      =================================================================== */}
      {lightboxBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full cover view: ${lightboxBook.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxBook(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-xl rounded-sm border border-[#C99E4C]/50 bg-[#0D1117] p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#C99E4C]">
                  {lightboxBook.subtitle} · {lightboxBook.releaseDate}
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {lightboxBook.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxBook(null)}
                aria-label="Close cover preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#2B3440] text-[#F4F1EA] hover:border-[#C99E4C] hover:text-[#C99E4C] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center overflow-hidden bg-[#0D1117]">
              <picture className="flex items-center justify-center">
                <source
                  srcSet={resolveAssetUrl(lightboxBook.coverWebpUrl)}
                  type="image/webp"
                />
                <img
                  src={resolveAssetUrl(lightboxBook.coverUrl)}
                  alt={lightboxBook.coverAlt}
                  width={832}
                  height={1248}
                  referrerPolicy="no-referrer"
                  className="max-h-[74vh] w-auto object-contain"
                />
              </picture>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          PRE-ORDER / LAUNCH ALERT INTERACTIVE MODAL
      =================================================================== */}
      {alertBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pre-Order and Launch Alert Registration"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setAlertBook(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-sm border border-[#C99E4C]/50 bg-[#161C24] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#2B3440] pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#38BDF8]">
                  UNBROKEN PRESS · 2027 LAUNCH DESK
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Pre-Order &amp; Launch Alert
                </h3>
                <p className="mt-1 text-xs text-[#E8C97E]">{activeAlertLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setAlertBook(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#2B3440] text-[#F4F1EA]/80 hover:border-[#C99E4C] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {alertSubmitted ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-sm border border-[#38BDF8]/40 bg-[#0D1117] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#38BDF8]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Launch Alert Recorded for {alertEmail.trim()}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F1EA]/85">
                    We&rsquo;ve logged your interest in{' '}
                    <strong className="text-white">{activeAlertLabel}</strong> ({alertFormat}).
                    Want a direct confirmation from CJ GREEN&rsquo;s Phoenix desk or signed
                    first-edition hardcover reservation? Send your entry straight to{' '}
                    <span className="font-mono text-[#E8C97E]">{STUDIO_INFO.email}</span> below:
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={gmailDispatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#C99E4C] px-4 py-2.5 text-xs font-bold text-[#0D1117] hover:bg-[#DFB968] transition-colors whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via Gmail Web</span>
                  </a>
                  <a
                    href={mailtoDispatchUrl}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#2B3440] bg-[#0D1117] px-4 py-2.5 text-xs font-semibold text-[#F4F1EA] hover:border-[#C99E4C] transition-colors whitespace-nowrap"
                  >
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        'alert-summary',
                        `Launch Alert Request — ${activeAlertLabel} | Format: ${alertFormat} | Email: ${alertEmail.trim()}`
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#2B3440] bg-[#0D1117] px-3.5 py-2.5 text-xs font-medium text-[#38BDF8] hover:border-[#38BDF8] cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'alert-summary' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setAlertBook(null)}
                  className="w-full rounded-sm border border-[#2B3440] py-2.5 text-xs font-semibold text-[#F4F1EA]/75 hover:text-white cursor-pointer"
                >
                  Return to The Gilded Ledger Showcase
                </button>
              </div>
            ) : (
              <form onSubmit={handleAlertSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="gilded-alert-name"
                    className="block text-xs font-semibold text-[#F4F1EA]/80"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="gilded-alert-name"
                    type="text"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    placeholder="Reader or bookseller name"
                    className="mt-1.5 w-full rounded-sm border border-[#2B3440] bg-[#0D1117] px-3.5 py-2.5 text-sm text-white placeholder:text-[#F4F1EA]/40 focus:border-[#C99E4C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gilded-alert-email"
                    className="block text-xs font-semibold text-[#F4F1EA]/80"
                  >
                    Email Address <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="gilded-alert-email"
                    type="email"
                    required
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-sm border border-[#2B3440] bg-[#0D1117] px-3.5 py-2.5 text-sm text-white placeholder:text-[#F4F1EA]/40 focus:border-[#C99E4C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gilded-alert-format"
                    className="block text-xs font-semibold text-[#F4F1EA]/80"
                  >
                    Preferred Edition
                  </label>
                  <select
                    id="gilded-alert-format"
                    value={alertFormat}
                    onChange={(e) => setAlertFormat(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#2B3440] bg-[#0D1117] px-3.5 py-2.5 text-sm text-white focus:border-[#C99E4C] focus:outline-none"
                  >
                    {FORMAT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {alertError && (
                  <p className="text-xs text-rose-400" role="alert">
                    {alertError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 border-t border-[#2B3440] pt-4">
                  <button
                    type="button"
                    onClick={() => setAlertBook(null)}
                    className="rounded-sm border border-[#2B3440] px-4 py-2.5 text-xs font-semibold text-[#F4F1EA]/75 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C99E4C] px-5 py-2.5 text-xs font-bold text-[#0D1117] hover:bg-[#DFB968] transition-colors cursor-pointer"
                  >
                    <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reserve Launch Alert</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
