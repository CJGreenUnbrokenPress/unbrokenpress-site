/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Maximize2,
  Palette,
  Pause,
  Play,
  Printer,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  CLANKER_COLORING_BLUEPRINT_IMG_URL,
  CLANKER_COLORING_BUY_URL,
  CLANKER_COLORING_COVER_URL,
  CLANKER_COLORING_META,
  CLANKER_COLORING_PROMO_VIDEO_URL,
  CLANKER_COLORING_SAMPLE_PDF_URL,
  CLANKER_SAMPLE_PDF_PAGES,
  CLASSIC_16_CRAYON_COLORS,
  COLOR_HEX_BY_CHIP_NAME,
  SAMPLE_SPREAD_TABS,
  THREE_WORKSHOP_CREEDS,
} from '../data/clankerColoringData';
import { STUDIO_INFO, ViewId } from '../data/catalogData';
import { DisclosurePanel } from '../components/DisclosurePanel';
import {
  COOKIE_CHANGE_EVENT,
  COOKIE_NAMES,
  getJsonCookie,
  setJsonCookie,
} from '../utils/cookies';

interface SavedColoringState {
  activeSpreadId?: 'scene-16' | 'scene-26' | 'scene-47';
  selectedCrayon?: string | null;
  checkedChips?: Record<string, boolean>;
}

function loadSavedColoringState(): SavedColoringState {
  return getJsonCookie<SavedColoringState>(COOKIE_NAMES.coloringState, {});
}

interface ClankerColoringViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

export const ClankerColoringView: React.FC<ClankerColoringViewProps> = ({
  onNavigate,
}) => {
  const initialSavedColoring = loadSavedColoringState();
  const [activeSpreadId, setActiveSpreadId] = useState<'scene-16' | 'scene-26' | 'scene-47'>(
    initialSavedColoring.activeSpreadId === 'scene-26' ||
      initialSavedColoring.activeSpreadId === 'scene-47'
      ? initialSavedColoring.activeSpreadId
      : 'scene-16'
  );
  const [selectedCrayon, setSelectedCrayon] = useState<string | null>(
    typeof initialSavedColoring.selectedCrayon === 'string'
      ? initialSavedColoring.selectedCrayon
      : null
  );
  const [checkedChips, setCheckedChips] = useState<Record<string, boolean>>(
    initialSavedColoring.checkedChips &&
      typeof initialSavedColoring.checkedChips === 'object'
      ? initialSavedColoring.checkedChips
      : {}
  );
  const [copiedSpecKey, setCopiedSpecKey] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const saved = loadSavedColoringState();
      if (!saved.checkedChips) setCheckedChips({});
      if (!saved.selectedCrayon) setSelectedCrayon(null);
    };
    window.addEventListener(COOKIE_CHANGE_EVENT, sync);
    return () => window.removeEventListener(COOKIE_CHANGE_EVENT, sync);
  }, []);

  const persistColoring = (next: SavedColoringState) => {
    setJsonCookie(COOKIE_NAMES.coloringState, next, 180);
  };
  const [zoomImage, setZoomImage] = useState<{
    src: string;
    alt: string;
    caption: string;
    sampleIndex?: number;
  } | null>(null);

  const openSamplePageAt = (index: number) => {
    const safeIdx =
      ((index % CLANKER_SAMPLE_PDF_PAGES.length) + CLANKER_SAMPLE_PDF_PAGES.length) %
      CLANKER_SAMPLE_PDF_PAGES.length;
    const page = CLANKER_SAMPLE_PDF_PAGES[safeIdx];
    setZoomImage({
      src: page.imageUrl,
      alt: page.caption,
      caption: `${page.label} - ${page.caption}`,
      sampleIndex: safeIdx,
    });
  };

  // Print Edition / Classroom Bulk Order Modal (used whenever CLANKER_COLORING_BUY_URL is "#")
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderQty, setOrderQty] = useState(1);
  const [orderBuyer, setOrderBuyer] = useState('');
  const [orderEmail, setOrderEmail] = useState('');
  const [orderError, setOrderError] = useState('');
  const [orderRecorded, setOrderRecorded] = useState(false);
  const [copiedOrderText, setCopiedOrderText] = useState(false);

  const activeSpread =
    SAMPLE_SPREAD_TABS.find((s) => s.id === activeSpreadId) || SAMPLE_SPREAD_TABS[0];

  const hasLiveBuyUrl =
    Boolean(CLANKER_COLORING_BUY_URL) && CLANKER_COLORING_BUY_URL !== '#';

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomImage(null);
        setOrderModalOpen(false);
      } else if (e.key === 'ArrowRight' && zoomImage?.sampleIndex !== undefined) {
        e.preventDefault();
        openSamplePageAt(zoomImage.sampleIndex + 1);
      } else if (e.key === 'ArrowLeft' && zoomImage?.sampleIndex !== undefined) {
        e.preventDefault();
        openSamplePageAt(zoomImage.sampleIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomImage]);

  const handleCopySpec = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedSpecKey(label);
      window.setTimeout(() => setCopiedSpecKey(null), 2000);
    } catch {
      setCopiedSpecKey(label);
      window.setTimeout(() => setCopiedSpecKey(null), 2000);
    }
  };

  const handleToggleChip = (spreadId: string, chip: string) => {
    const key = `${spreadId}:${chip}`;
    setCheckedChips((prev) => {
      const nextChips = { ...prev, [key]: !prev[key] };
      if (!nextChips[key]) delete nextChips[key];
      persistColoring({ activeSpreadId, selectedCrayon, checkedChips: nextChips });
      return nextChips;
    });
  };

  const handleClearSpreadChips = (spreadId: string) => {
    setCheckedChips((prev) => {
      const nextChips: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(`${spreadId}:`) && v) nextChips[k] = true;
      }
      persistColoring({ activeSpreadId, selectedCrayon, checkedChips: nextChips });
      return nextChips;
    });
  };

  const promoVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isPromoPlaying, setIsPromoPlaying] = useState(false);

  const scrollToPeek = () => {
    document.getElementById('workshop-peek')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleWatchPromoReel = () => {
    document.getElementById('clanker-promo-reel')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
    const videoEl = promoVideoRef.current;
    if (videoEl) {
      window.dispatchEvent(new CustomEvent('unbroken:pause-audio'));
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // User can tap native play control if autoplay with sound is blocked
        });
      }
    }
  };

  const handleTogglePromoPlayback = () => {
    const videoEl = promoVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused || videoEl.ended) {
      window.dispatchEvent(new CustomEvent('unbroken:pause-audio'));
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      videoEl.pause();
    }
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = orderEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setOrderError('Please enter a valid email address so we can send your print order link.');
      return;
    }
    setOrderError('');
    setOrderRecorded(true);
  };

  const orderSummaryText = [
    'UNBROKEN PRESS PRINT ORDER / LAUNCH LINK REQUEST',
    `Title: ${CLANKER_COLORING_META.title}`,
    `ISBN-13: ${CLANKER_COLORING_META.isbn13}`,
    `Edition: 8.5" x 11" Trade Paperback (126 Pages, $15.99 USD list)`,
    `Quantity Requested: ${orderQty} ${orderQty === 1 ? 'copy' : 'copies'}`,
    `Name / School: ${orderBuyer.trim() || 'Reader / Educator'}`,
    `Email: ${orderEmail.trim()}`,
  ].join('\n');

  const gmailOrderUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${encodeURIComponent(
    `Print Edition Order Inquiry: Hey Clanker! Coloring Companion (${orderQty}x)`
  )}&body=${encodeURIComponent(orderSummaryText)}`;

  const mailtoOrderUrl = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Print Edition Order Inquiry: Hey Clanker! Coloring Companion (${orderQty}x)`
  )}&body=${encodeURIComponent(orderSummaryText)}`;

  const blueprintGridStyle: React.CSSProperties = {
    backgroundImage:
      'linear-gradient(to right, rgba(254, 245, 218, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(254, 245, 218, 0.06) 1px, transparent 1px)',
    backgroundSize: '36px 36px',
  };

  const activePaletteSet = new Set(
    activeSpread.paletteChips.map((c) => c.toLowerCase())
  );

  return (
    <div className="bg-[#0E224A] text-white">
      {/* ===================================================================
          SECTION 1: HERO SHOWCASE, DESCRIPTION & SPECIFICATIONS SIDEBAR
      =================================================================== */}
      <section
        className="relative overflow-hidden border-b border-[#C8A987]/35 bg-gradient-to-b from-[#0E224A] via-[#153166] to-[#0E224A]"
        style={blueprintGridStyle}
      >
        <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Top Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C8A987]/25 pb-5 text-xs">
            <p className="font-mono font-semibold tracking-[0.12em] text-[#FCC224]">
              {CLANKER_COLORING_META.eyebrow}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('nonfiction')}
                className="font-medium text-[#FEF5DA]/80 hover:text-[#FCC224] transition-colors cursor-pointer whitespace-nowrap"
              >
                ← All Clanker Series Titles
              </button>
              <span aria-hidden="true" className="text-[#C8A987]/40">|</span>
              <button
                type="button"
                onClick={() => onNavigate('learning')}
                className="font-medium text-[#FEF5DA]/80 hover:text-[#FCC224] transition-colors cursor-pointer whitespace-nowrap"
              >
                Unbroken Learning (K-12) →
              </button>
            </div>
          </div>

          {/* Main Hero Split: Left Cover + Specs Sidebar, Right Editorial Details & CTAs */}
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* LEFT COLUMN: Uncropped 8.5x11 Cover Frame + Specifications Card */}
            <div className="space-y-6 lg:col-span-5 xl:col-span-4">
              <div className="rounded-md border-2 border-[#FCC224]/60 bg-[#0B1A3A] p-3 shadow-[0_18px_42px_rgba(0,0,0,0.45)]">
                <button
                  type="button"
                  onClick={() =>
                    setZoomImage({
                      src: CLANKER_COLORING_COVER_URL,
                      alt: `${CLANKER_COLORING_META.title} Front Cover`,
                      caption: `${CLANKER_COLORING_META.title} (8.5" x 11" Trade Paperback)`,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-sm bg-[#0E224A] focus-visible:outline-2 focus-visible:outline-[#FCC224] cursor-pointer"
                  aria-label="Inspect full front cover artwork"
                >
                  <div className="aspect-[17/22] w-full bg-[#0E224A]">
                    <img
                      src={CLANKER_COLORING_COVER_URL}
                      alt="Hey Clanker! The Official Workshop & Science Coloring Companion by C. J. Green Front Cover"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </div>
                  <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-sm border border-[#FCC224]/40 bg-[#0E224A]/90 px-2.5 py-1 text-[11px] font-semibold text-[#FEF5DA] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-[#FCC224]" aria-hidden="true" />
                    <span>Zoom Cover</span>
                  </span>
                </button>
              </div>

              {/* Collapsible Product Specifications Card */}
              <DisclosurePanel
                label="Edition Specifications & ISBN-13"
                variant="blueprint"
                triggerClassName="w-full"
              >
                <aside className="rounded-md border border-[#C8A987]/35 bg-[#122A5A]/90 p-5">
                  <dl className="divide-y divide-[#C8A987]/20 text-xs">
                    {CLANKER_COLORING_META.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex flex-col gap-1 py-2.5 first:pt-0 last:pb-0"
                      >
                        <dt className="font-medium text-[#C8A987]">{spec.label}</dt>
                        <dd className="flex items-center justify-between gap-2 font-medium text-[#FFFFFF]">
                          <span className={spec.isIsbn ? 'font-mono tabular-nums text-[#FCC224]' : ''}>
                            {spec.value}
                          </span>
                          {spec.isIsbn && (
                            <button
                              type="button"
                              onClick={() => handleCopySpec(spec.label, spec.value)}
                              aria-label={`Copy ${spec.label} ${spec.value}`}
                              className="inline-flex items-center gap-1 rounded-sm border border-[#C8A987]/40 bg-[#0E224A] px-2 py-1 text-[10px] font-semibold text-[#FEF5DA] hover:border-[#FCC224] hover:text-[#FCC224] transition-colors cursor-pointer"
                            >
                              {copiedSpecKey === spec.label ? (
                                <>
                                  <Check className="h-3 w-3 text-[#FCC224]" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </DisclosurePanel>
            </div>

            {/* RIGHT COLUMN: Title, Action Buttons, Verbatim Description & 5 Inside Bullets */}
            <div className="space-y-7 lg:col-span-7 xl:col-span-8">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#FEF5DA] tabular-nums">
                  {CLANKER_COLORING_META.statusLine}
                </p>

                <h1 className="mt-3 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.06] tracking-tight text-[#FCC224] text-balance">
                  {CLANKER_COLORING_META.title}
                </h1>

                <p className="mt-3 text-lg font-semibold leading-snug text-white sm:text-xl">
                  {CLANKER_COLORING_META.subtitle}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#FEF5DA]/85">
                  <span className="font-semibold text-[#FEF5DA]">
                    {CLANKER_COLORING_META.authorImprint}
                  </span>
                  <span aria-hidden="true" className="text-[#C8A987]/50">•</span>
                  <span className="font-mono tabular-nums text-[#FCC224]">
                    Print ISBN-13: {CLANKER_COLORING_META.isbn13}
                  </span>
                  <span aria-hidden="true" className="text-[#C8A987]/50">•</span>
                  <span className="font-mono tabular-nums text-[#FEF5DA]">
                    ASIN: {CLANKER_COLORING_META.asin}
                  </span>
                </div>
              </div>

              {/* 3 Hero Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 border-y border-[#C8A987]/25 py-5">
                {hasLiveBuyUrl ? (
                  <a
                    href={CLANKER_COLORING_BUY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#FCC224] px-5 py-3 text-sm font-bold text-[#0E224A] shadow-sm hover:bg-[#FDE047] transition-colors whitespace-nowrap"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Order on Amazon - $15.99</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setOrderRecorded(false);
                      setOrderError('');
                      setOrderModalOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#FCC224] px-5 py-3 text-sm font-bold text-[#0E224A] shadow-sm hover:bg-[#FDE047] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Order Print Edition - $15.99</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleWatchPromoReel}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#FCC224]/60 bg-[#1E427E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#26529A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="h-4 w-4 shrink-0 fill-current text-[#FCC224]" aria-hidden="true" />
                  <span>Watch 15s Promo Reel</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToPeek}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C8A987]/60 bg-[#122A5A] px-5 py-3 text-sm font-semibold text-white hover:border-[#FCC224] hover:bg-[#1E427E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-[#FCC224]" aria-hidden="true" />
                  <span>Peek Inside: Read Sample Spreads</span>
                </button>

                {CLANKER_COLORING_SAMPLE_PDF_URL ? (
                  <a
                    href={CLANKER_COLORING_SAMPLE_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C8A987]/60 bg-[#0B1A3A] px-5 py-3 text-sm font-semibold text-[#FEF5DA] hover:border-[#FCC224] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 shrink-0 text-[#FCC224]" aria-hidden="true" />
                    <span>Download Free 10-Page Sample PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={scrollToPeek}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C8A987]/60 bg-[#0B1A3A] px-5 py-3 text-sm font-semibold text-[#FEF5DA] hover:border-[#FCC224] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 shrink-0 text-[#FCC224]" aria-hidden="true" />
                    <span>Download Free 10-Page Sample PDF</span>
                  </button>
                )}
              </div>

              {/* Lead Callout + Collapsible Full Description & 126-Page Feature Breakdown */}
              <div className="space-y-3 rounded-md border border-[#C8A987]/35 bg-[#122A5A]/80 p-5 sm:p-6">
                <p className="font-display text-lg font-bold text-[#FCC224] sm:text-xl">
                  {CLANKER_COLORING_META.leadCallout}
                </p>
                <p className="text-sm leading-relaxed text-[#FEF5DA]">
                  {CLANKER_COLORING_META.shortHook}
                </p>

                <div className="flex flex-wrap items-start gap-3 pt-2">
                  <DisclosurePanel
                    label="Full Book Description"
                    variant="blueprint"
                    className="flex-1 min-w-[200px]"
                    triggerClassName="w-full"
                  >
                    <div className="space-y-3 rounded-sm border border-[#C8A987]/25 bg-[#0B1A3A]/85 p-4 text-sm leading-relaxed text-[#FEF5DA]">
                      {CLANKER_COLORING_META.descriptionParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </DisclosurePanel>

                  <DisclosurePanel
                    label="What's Inside All 126 Pages"
                    badge="60 Spreads"
                    variant="blueprint"
                    className="flex-1 min-w-[220px]"
                    triggerClassName="w-full"
                  >
                    <ol className="space-y-2.5 rounded-sm border border-[#C8A987]/25 bg-[#0B1A3A]/85 p-4">
                      {CLANKER_COLORING_META.insideFeatures.map((feat, idx) => (
                        <li key={feat.heading} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#FEF5DA]">
                          <span className="font-mono font-bold text-[#FCC224] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>
                            <strong className="font-semibold text-white">{feat.heading}:</strong>{' '}
                            {feat.body}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </DisclosurePanel>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 1.5: 15-SECOND WORKSHOP VIDEO PREVIEW REEL (9:16)
      =================================================================== */}
      <section
        id="clanker-promo-reel"
        className="scroll-mt-24 border-b border-[#C8A987]/35 bg-[#0B1A3A] py-14 lg:py-16"
        style={blueprintGridStyle}
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-md border border-[#FCC224]/40 bg-[#0E224A]/95 p-6 shadow-[0_18px_42px_rgba(0,0,0,0.4)] sm:p-8 lg:grid-cols-12">
            {/* Vertical 9:16 Video Frame */}
            <div className="mx-auto w-full max-w-[290px] sm:max-w-[310px] lg:col-span-4">
              <div className="overflow-hidden rounded-md border-2 border-[#FCC224]/60 bg-[#07132B] p-2 shadow-[0_16px_36px_rgba(0,0,0,0.5)]">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-sm bg-[#07132B]">
                  <video
                    ref={promoVideoRef}
                    src={CLANKER_COLORING_PROMO_VIDEO_URL}
                    poster={CLANKER_COLORING_COVER_URL}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label="Hey Clanker! Workshop and Science Coloring Companion 15-second video preview"
                    onPlay={() => {
                      setIsPromoPlaying(true);
                      window.dispatchEvent(new CustomEvent('unbroken:pause-audio'));
                    }}
                    onPause={() => setIsPromoPlaying(false)}
                    onEnded={() => setIsPromoPlaying(false)}
                    className="h-full w-full object-contain bg-[#07132B]"
                  />
                </div>
              </div>
            </div>

            {/* Editorial Breakdown & Controls */}
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FCC224]">
                ROOM C105 · 15-SECOND OFFICIAL VIDEO REEL
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Not Your Average Coloring Book — See Inside in 15 Seconds
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FEF5DA]/90 sm:text-base">
                Take a quick look through the mirrored Room C105 spreads: story and real-world
                science guides on the left, bold zero-shading coloring plates on the right, and a
                classic 16-color crayon box built for kids, parents, and classrooms.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Hands-On Scenes', value: '60 Spreads' },
                  { label: 'Big 8.5" × 11"', value: '126 Pages' },
                  { label: 'Crayon System', value: '16-Color Box' },
                  { label: 'Zero-Shading Art', value: 'Clean Linework' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-sm border border-[#C8A987]/30 bg-[#122A5A]/85 px-3.5 py-3"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C8A987]">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#FCC224] sm:text-base">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleTogglePromoPlayback}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#FCC224] px-5 py-3 text-xs font-bold text-[#0E224A] hover:bg-[#FDE047] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPromoPlaying ? (
                    <>
                      <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Pause 15s Reel</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
                      <span>Play 15s Workshop Reel</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={scrollToPeek}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C8A987]/55 bg-[#1E427E] px-5 py-3 text-xs font-semibold text-white hover:bg-[#26529A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Test Interactive Spreads Below</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#FCC224]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: INTERACTIVE "PEEK INSIDE THE WORKSHOP" EXCERPT & 16-COLOR VIEWER
      =================================================================== */}
      <section
        id="workshop-peek"
        className="scroll-mt-20 border-b border-[#C8A987]/35 bg-[#122B5B] py-16 lg:py-20"
        style={blueprintGridStyle}
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FCC224]">
              INTERACTIVE EXCERPT &amp; 16-COLOR SAMPLE VIEWER
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Peek Inside the Room C105 Workshop
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FEF5DA]/90 sm:text-base">
              Inspect the Three Workshop Creeds from Page 3, test the classic 16-color crayon box strip, and flip through three full mirrored spreads straight from the print edition.
            </p>
          </div>

          {/* A. The Three Workshop Creeds Banner (From Interior Page 3) */}
          <div className="mt-8 rounded-md border border-[#FCC224]/45 bg-[#0E224A] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-bold tracking-[0.14em] text-[#FCC224]">
                THE THREE WORKSHOP CREEDS OF UNBROKEN PRESS (INTERIOR PAGE 3)
              </h3>
              <span className="font-mono text-[11px] text-[#C8A987]">
                ROOM C105 SHOP WALL
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {THREE_WORKSHOP_CREEDS.map((creed) => (
                <div
                  key={creed}
                  className="flex items-center rounded-sm border border-dashed border-[#FCC224]/50 bg-[#183770]/75 px-4 py-4 font-display text-sm font-bold leading-snug tracking-wide text-[#FEF5DA] sm:text-base"
                >
                  {creed}
                </div>
              ))}
            </div>
          </div>

          {/* B. Visual 16-Color Crayon Box Strip */}
          <div className="mt-8 rounded-md border border-[#C8A987]/35 bg-[#0E224A] p-6 sm:p-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#FCC224]">
                  <Palette className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-bold tracking-[0.12em]">
                    CLASSIC 16-COLOR CRAYON BOX STRIP (ZERO MYSTERY SHADES)
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#FEF5DA]/80">
                  Click any workshop crayon to inspect whether it appears in the currently selected spread below.
                </p>
              </div>
              {selectedCrayon && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCrayon(null);
                    persistColoring({
                      activeSpreadId,
                      selectedCrayon: null,
                      checkedChips,
                    });
                  }}
                  className="self-start text-xs font-semibold text-[#FCC224] underline hover:text-white cursor-pointer sm:self-auto"
                >
                  Clear highlight ({selectedCrayon})
                </button>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
              {CLASSIC_16_CRAYON_COLORS.map((crayon) => {
                const isSelected = selectedCrayon === crayon.name;
                const usedInCurrentSpread =
                  activePaletteSet.has(crayon.shortLabel.toLowerCase()) ||
                  activePaletteSet.has(crayon.name.toLowerCase());
                return (
                  <button
                    key={crayon.id}
                    type="button"
                    onClick={() => {
                      const nextCrayon = selectedCrayon === crayon.name ? null : crayon.name;
                      setSelectedCrayon(nextCrayon);
                      persistColoring({
                        activeSpreadId,
                        selectedCrayon: nextCrayon,
                        checkedChips,
                      });
                    }}
                    className={`flex flex-col items-start rounded-sm border p-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#FCC224] bg-[#1E427E] ring-2 ring-[#FCC224]/45'
                        : usedInCurrentSpread
                          ? 'border-[#C8A987]/45 bg-[#153166]/90 hover:border-[#FCC224]'
                          : 'border-white/10 bg-[#0B1A3A]/80 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <span
                      className="block h-5 w-full rounded-[2px] border border-black/25 shadow-inner"
                      style={{ backgroundColor: crayon.hex }}
                      aria-hidden="true"
                    />
                    <span className="mt-2 block text-xs font-semibold leading-tight text-white">
                      {crayon.name}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] text-[#FEF5DA]/70">
                      {usedInCurrentSpread ? 'In active scene' : 'Workshop box'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* C. 3 Interactive Sample Spread Tabs */}
          <div className="mt-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label="Sample spreads from Hey Clanker Coloring Companion"
                className="flex flex-wrap items-center gap-1.5 rounded-md border border-[#C8A987]/35 bg-[#0E224A] p-1.5"
              >
                {SAMPLE_SPREAD_TABS.map((spread) => {
                  const active = spread.id === activeSpreadId;
                  return (
                    <button
                      key={spread.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveSpreadId(spread.id);
                        persistColoring({
                          activeSpreadId: spread.id,
                          selectedCrayon,
                          checkedChips,
                        });
                      }}
                      className={`rounded-sm px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FCC224] text-[#0E224A]'
                          : 'text-[#FEF5DA] hover:bg-[#1E427E] hover:text-white'
                      }`}
                    >
                      {spread.tabLabel}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs font-semibold text-[#FCC224] tabular-nums">
                OPEN PRINT SPREAD • {activeSpread.pagesLabel.toUpperCase()}
              </span>
            </div>

            {/* Mirrored 2-Page Open Book Spread */}
            <div className="mt-5 overflow-hidden rounded-md border-2 border-[#C8A987]/50 bg-[#FEFDF9] text-[#0E224A] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <div className="grid grid-cols-1 divide-y divide-slate-300 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                {/* LEFT PAGE: Story Guide & Coloring Chips */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-9">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0E224A] pb-2.5">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-[#1E427E]">
                        {activeSpread.sceneHeader}
                      </p>
                      <span className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                        {activeSpread.pagesLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0E224A] sm:text-3xl">
                      {activeSpread.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      <strong className="font-bold text-[#0E224A]">
                        Where It Appears in the Books:
                      </strong>{' '}
                      <em className="text-[#1E427E]">{activeSpread.whereItAppears}</em>
                    </p>

                    <div className="mt-5 border-t border-slate-200 pt-4">
                      <h4 className="font-mono text-xs font-bold tracking-wider text-[#0E224A]">
                        WHAT IS HAPPENING IN THIS SCENE
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-800">
                        {activeSpread.whatIsHappening}
                      </p>
                    </div>

                    <div className="mt-5">
                      <h4 className="font-mono text-xs font-bold tracking-wider text-[#0E224A]">
                        SUGGESTED COLORING GUIDE
                      </h4>
                      <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-800">
                        {activeSpread.coloringGuide.map((step) => (
                          <li key={step.element} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E427E]"
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="font-bold text-[#0E224A]">
                                {step.element}:
                              </strong>{' '}
                              {step.guidance}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Interactive Bottom 16-Color Palette Checklist Box */}
                  <div className="mt-7 rounded-sm border border-slate-300 bg-slate-100/90 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-[#0E224A]">
                        16-COLOR PALETTE CHIPS FOR THIS SPREAD (CLICK TO CHECK OFF):
                      </p>
                      {activeSpread.paletteChips.some(
                        (c) => checkedChips[`${activeSpread.id}:${c}`]
                      ) && (
                        <button
                          type="button"
                          onClick={() => handleClearSpreadChips(activeSpread.id)}
                          className="text-[11px] font-semibold text-[#1E427E] underline hover:text-[#0E224A] cursor-pointer"
                        >
                          Reset checks
                        </button>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeSpread.paletteChips.map((chip) => {
                        const chipKey = `${activeSpread.id}:${chip}`;
                        const checked = Boolean(checkedChips[chipKey]);
                        const hex = COLOR_HEX_BY_CHIP_NAME[chip] || '#1E427E';
                        const matchesHighlight =
                          selectedCrayon &&
                          (selectedCrayon.toLowerCase() === chip.toLowerCase() ||
                            selectedCrayon.toLowerCase().startsWith(chip.toLowerCase()));
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => handleToggleChip(activeSpread.id, chip)}
                            className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                              matchesHighlight
                                ? 'border-[#0E224A] bg-[#FCC224]/30 text-[#0E224A] ring-2 ring-[#FCC224]'
                                : checked
                                  ? 'border-[#1E427E] bg-[#1E427E] text-white'
                                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#1E427E]'
                            }`}
                          >
                            <span
                              className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border border-black/30"
                              style={{ backgroundColor: hex }}
                              aria-hidden="true"
                            >
                              {checked && (
                                <Check
                                  className={`h-2.5 w-2.5 ${
                                    chip === 'White' || chip === 'Yellow' || chip === 'Peach'
                                      ? 'text-slate-900'
                                      : 'text-white'
                                  }`}
                                />
                              )}
                            </span>
                            <span>{chip}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* RIGHT PAGE: Authentic Black-and-White Zero-Shading Coloring Plate */}
                <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:p-9">
                  <div className="flex items-center justify-between gap-2 pb-3">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-slate-500">
                      RIGHT-PAGE COLORING PLATE (70LB BRIGHT WHITE PAPER)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomImage({
                          src: activeSpread.plateImageUrl,
                          alt: activeSpread.plateImageAlt,
                          caption: `${activeSpread.title} (${activeSpread.pagesLabel})`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#0E224A] hover:border-[#1E427E] hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zoom Plate</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setZoomImage({
                        src: activeSpread.plateImageUrl,
                        alt: activeSpread.plateImageAlt,
                        caption: `${activeSpread.title} (${activeSpread.pagesLabel})`,
                      })
                    }
                    className="group relative block w-full overflow-hidden rounded-sm border border-slate-200 bg-white p-2 focus-visible:outline-2 focus-visible:outline-[#1E427E] cursor-pointer"
                    aria-label={`Zoom coloring plate for ${activeSpread.title}`}
                  >
                    <div className="aspect-[17/22] w-full bg-white">
                      <img
                        src={activeSpread.plateImageUrl}
                        alt={activeSpread.plateImageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    </div>
                  </button>

                  <p className="mt-3 text-center text-xs text-slate-500">
                    Bold black-and-white line art with zero gray shading so crayons and colored pencils pop cleanly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* D. Complete 10-Page Free Sample PDF Page-by-Page Gallery */}
          <div className="mt-10 rounded-md border border-[#C8A987]/35 bg-[#0E224A] p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.12em] text-[#FCC224]">
                  COMPLETE 10-PAGE FREE SAMPLE EXCERPT (DIRECT FROM PRINT PDF)
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                  Flip Through Every Page of the Sample Packet
                </h3>
                <p className="mt-1 text-xs text-[#FEF5DA]/85 sm:text-sm">
                  Click any page below to zoom in full screen and step through all 10 sample pages using the Previous / Next controls or keyboard arrows.
                </p>
              </div>

              {CLANKER_COLORING_SAMPLE_PDF_URL && (
                <a
                  href={CLANKER_COLORING_SAMPLE_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#FCC224]/60 bg-[#1E427E] px-4 py-2 text-xs font-bold text-white hover:bg-[#26529A] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-[#FCC224]" aria-hidden="true" />
                  <span>Open Full 10-Page PDF</span>
                </a>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
              {CLANKER_SAMPLE_PDF_PAGES.map((page, idx) => (
                <button
                  key={page.pageNumber}
                  type="button"
                  onClick={() => openSamplePageAt(idx)}
                  className="group flex flex-col overflow-hidden rounded-sm border border-[#C8A987]/35 bg-[#0B1A3A] text-left transition-all hover:border-[#FCC224] hover:shadow-[0_10px_24px_rgba(0,0,0,0.4)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FCC224]"
                  aria-label={`Inspect ${page.label}: ${page.caption}`}
                >
                  <div className="relative aspect-[17/22] w-full overflow-hidden bg-white p-1">
                    <img
                      src={page.imageUrl}
                      alt={page.caption}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute right-1.5 top-1.5 rounded-sm bg-[#0E224A]/90 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FCC224] tabular-nums">
                      {String(page.pageNumber).padStart(2, '0')}/10
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-1 border-t border-[#C8A987]/25 px-2.5 py-2">
                    <span className="text-[11px] font-bold leading-snug text-white group-hover:text-[#FCC224] transition-colors">
                      {page.label}
                    </span>
                    <span className="line-clamp-2 text-[10px] leading-tight text-[#FEF5DA]/70">
                      {page.caption}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Bonus Maker Back-Matter Blueprint & Classroom Photocopy Notice */}
          <div className="mt-10 grid grid-cols-1 items-center gap-6 rounded-md border border-[#FCC224]/40 bg-[#0E224A] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <button
                type="button"
                onClick={() =>
                  setZoomImage({
                    src: CLANKER_COLORING_BLUEPRINT_IMG_URL,
                    alt: 'Bonus Maker Blueprint Page 125: Design Your Own Clanker Helper',
                    caption: 'Bonus Maker Blueprint (Page 125): Design Your Own Clanker Helper!',
                  })
                }
                className="group block w-full overflow-hidden rounded-sm border border-[#C8A987]/50 bg-white p-1.5 cursor-pointer"
                aria-label="Inspect Design Your Own Clanker Helper blueprint page"
              >
                <div className="aspect-[17/22] w-full bg-white">
                  <img
                    src={CLANKER_COLORING_BLUEPRINT_IMG_URL}
                    alt="Design Your Own Clanker Helper! Bonus Maker Blueprint Page 125"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
              </button>
            </div>

            <div className="lg:col-span-9">
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#FCC224]">
                BONUS MAKER BACK MATTER &amp; CLASSROOM PHOTOCOPY PERMISSION
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Includes the Official Master Builder Certificate &amp; Clanker Blueprint Page
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FEF5DA]/90 sm:text-base">
                Every print copy includes explicit permission for families, homeschoolers, and classroom teachers to photocopy individual coloring plates for non-commercial personal or single-classroom activities. Download the free 10-page Sample PDF right now to print and test three full spreads plus the Page 125 blueprint page at your kitchen table or science bench!
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {CLANKER_COLORING_SAMPLE_PDF_URL && (
                  <a
                    href={CLANKER_COLORING_SAMPLE_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#FCC224] px-5 py-3 text-xs font-bold text-[#0E224A] hover:bg-[#FDE047] transition-colors whitespace-nowrap"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Open &amp; Print Free 10-Page Sample PDF</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onNavigate('learning')}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C8A987]/55 bg-[#1E427E] px-5 py-3 text-xs font-semibold text-white hover:bg-[#26529A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Unbroken Learning K-12 Storefront</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#FCC224]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          IMAGE ZOOM LIGHTBOX MODAL
      =================================================================== */}
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomImage.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="relative max-h-[94vh] w-full max-w-3xl rounded-md border border-[#FCC224]/50 bg-[#0E224A] p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <div className="min-w-0">
                {zoomImage.sampleIndex !== undefined && (
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#C8A987] tabular-nums">
                    FREE SAMPLE PACKET • PAGE{' '}
                    {String(zoomImage.sampleIndex + 1).padStart(2, '0')} OF{' '}
                    {CLANKER_SAMPLE_PDF_PAGES.length}
                  </p>
                )}
                <p className="truncate font-display text-base font-bold text-[#FCC224]">
                  {zoomImage.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#C8A987]/40 text-white hover:border-[#FCC224] hover:text-[#FCC224] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[72vh] items-center justify-center overflow-hidden rounded-sm bg-white p-2">
              <img
                src={zoomImage.src}
                alt={zoomImage.alt}
                referrerPolicy="no-referrer"
                className="max-h-[69vh] w-auto object-contain"
              />
            </div>
            {zoomImage.sampleIndex !== undefined && (
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8A987]/25 pt-3">
                <button
                  type="button"
                  onClick={() => openSamplePageAt(zoomImage.sampleIndex! - 1)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#C8A987]/50 bg-[#122A5A] px-3.5 py-2 text-xs font-bold text-white hover:border-[#FCC224] hover:text-[#FCC224] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous Page</span>
                </button>

                {CLANKER_COLORING_SAMPLE_PDF_URL && (
                  <a
                    href={CLANKER_COLORING_SAMPLE_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#FCC224] px-3.5 py-2 text-xs font-bold text-[#0E224A] hover:bg-[#FDE047] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download 10-Page PDF</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => openSamplePageAt(zoomImage.sampleIndex! + 1)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#C8A987]/50 bg-[#122A5A] px-3.5 py-2 text-xs font-bold text-white hover:border-[#FCC224] hover:text-[#FCC224] transition-colors cursor-pointer"
                >
                  <span>Next Page</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================
          PRINT EDITION ORDER / CLASSROOM INQUIRY MODAL
      =================================================================== */}
      {orderModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Order Hey Clanker Coloring Companion Print Edition"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOrderModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-md border border-[#FCC224]/55 bg-[#0E224A] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#C8A987]/25 pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#FCC224]">
                  UNBROKEN PRESS • DIRECT &amp; CLASSROOM PRINT DESK
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Order Print Edition ($15.99 USD)
                </h3>
                <p className="mt-1 font-mono text-xs text-[#FEF5DA]/80 tabular-nums">
                  ISBN-13: {CLANKER_COLORING_META.isbn13} • 8.5&quot; x 11&quot; • 126 Pages
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOrderModalOpen(false)}
                aria-label="Close order dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#C8A987]/40 text-white hover:border-[#FCC224] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orderRecorded ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-sm border border-[#FCC224]/45 bg-[#122A5A] p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FCC224]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Print Order Request Ready</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#FEF5DA]">
                    Send your request for <strong className="text-white">{orderQty} {orderQty === 1 ? 'copy' : 'copies'}</strong> directly to C. J. Green at <span className="font-mono text-[#FCC224]">{STUDIO_INFO.email}</span> for an immediate retail checkout link, signed copy invoice, or School PO / Arizona ESA quote.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={gmailOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#FCC224] px-4 py-2.5 text-xs font-bold text-[#0E224A] hover:bg-[#FDE047] transition-colors whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via Gmail Web</span>
                  </a>
                  <a
                    href={mailtoOrderUrl}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#C8A987]/50 bg-[#1E427E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#26529A] transition-colors whitespace-nowrap"
                  >
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(orderSummaryText);
                      } catch {
                        // ignore
                      }
                      setCopiedOrderText(true);
                      window.setTimeout(() => setCopiedOrderText(false), 2000);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#C8A987]/50 bg-[#0B1A3A] px-3.5 py-2.5 text-xs font-semibold text-[#FEF5DA] hover:border-[#FCC224] cursor-pointer whitespace-nowrap"
                  >
                    {copiedOrderText ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FCC224]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setOrderModalOpen(false)}
                  className="w-full rounded-sm border border-[#C8A987]/35 py-2.5 text-xs font-semibold text-[#FEF5DA]/80 hover:text-white cursor-pointer"
                >
                  Return to Coloring Companion Showcase
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} noValidate className="mt-5 space-y-4">
                <p className="text-xs leading-relaxed text-[#FEF5DA]/90">
                  Retail listing links are finalizing for the 8.5&quot; x 11&quot; trade paperback ($15.99 USD). Enter your email below for an instant direct-order link or classroom set quote!
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cc-buyer"
                      className="block text-xs font-semibold text-[#FEF5DA]"
                    >
                      Name or School (Optional)
                    </label>
                    <input
                      id="cc-buyer"
                      type="text"
                      value={orderBuyer}
                      onChange={(e) => setOrderBuyer(e.target.value)}
                      placeholder="Parent, teacher, or school name"
                      className="mt-1.5 w-full rounded-sm border border-[#C8A987]/40 bg-[#0B1A3A] px-3 py-2 text-sm text-white placeholder:text-[#FEF5DA]/40 focus:border-[#FCC224] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cc-qty"
                      className="block text-xs font-semibold text-[#FEF5DA]"
                    >
                      Copies
                    </label>
                    <input
                      id="cc-qty"
                      type="number"
                      min={1}
                      max={500}
                      value={orderQty}
                      onChange={(e) =>
                        setOrderQty(Math.max(1, parseInt(e.target.value || '1', 10) || 1))
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#C8A987]/40 bg-[#0B1A3A] px-3 py-2 font-mono text-sm tabular-nums text-white focus:border-[#FCC224] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cc-email"
                    className="block text-xs font-semibold text-[#FEF5DA]"
                  >
                    Email Address <span className="text-[#FCC224]">*</span>
                  </label>
                  <input
                    id="cc-email"
                    type="email"
                    required
                    value={orderEmail}
                    onChange={(e) => setOrderEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-sm border border-[#C8A987]/40 bg-[#0B1A3A] px-3 py-2 text-sm text-white placeholder:text-[#FEF5DA]/40 focus:border-[#FCC224] focus:outline-none"
                  />
                </div>

                {orderError && (
                  <p className="text-xs text-rose-300" role="alert">
                    {orderError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 border-t border-[#C8A987]/25 pt-4">
                  <button
                    type="button"
                    onClick={() => setOrderModalOpen(false)}
                    className="rounded-sm border border-[#C8A987]/35 px-4 py-2.5 text-xs font-semibold text-[#FEF5DA] hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#FCC224] px-5 py-2.5 text-xs font-bold text-[#0E224A] hover:bg-[#FDE047] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Continue to Order Desk</span>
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
