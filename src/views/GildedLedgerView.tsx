/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Mail,
  Maximize2,
  Scale,
  Users,
  X,
} from 'lucide-react';
import {
  CAST_FACTION_TABS,
  CastFactionGroup,
  CINDER_SYNDICATE_FIGURES,
  GILDED_LEDGER_BOOKS,
  GILDED_LEDGER_HERO,
  GildedLedgerBook,
  LITRPG_MECHANICS,
  MINU_GRUND_STRATA,
  SHARED_UNIVERSE_ANCHORS,
  SyndicateFigure,
} from '../data/gildedLedgerData';
import { FICTION_CATALOG, FictionTitle, STUDIO_INFO, ViewId } from '../data/catalogData';
import { SERIES_READER_MAGNETS } from '../data/prequelVaultData';
import { DisclosurePanel } from '../components/DisclosurePanel';
import {
  SeriesColoringCompanionsRow,
  SeriesLanguageRowsSection,
} from '../components/SeriesLanguageRows';
import { useLanguageFilter } from '../context/LanguageFilterContext';
import { getBarnesAndNobleUrl } from '../utils/regionalStore';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

const CharacterPortraitFrame: React.FC<{
  figure: SyndicateFigure;
  onInspectPortrait?: (figure: SyndicateFigure) => void;
}> = ({ figure, onInspectPortrait }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const webpSrc = resolveAssetUrl(figure.portraitWebpUrl);
  const jpgSrc = resolveAssetUrl(figure.portraitJpgUrl);
  const isVanceFaction = figure.factionGroup === 'vance-bank-watch';

  return (
    <div className="group/portrait relative aspect-[3/4] w-full overflow-hidden border-b border-[#2B3440] bg-[#0D1117]">
      {/* Graceful Obsidian & Brass Silhouette Fallback (Zero Broken-Image Icons) */}
      <div
        aria-hidden={imgLoaded}
        className={`absolute inset-0 flex flex-col items-center justify-between p-5 transition-opacity duration-300 ${
          imgLoaded ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          backgroundImage: isVanceFaction
            ? 'radial-gradient(ellipse at 50% 28%, rgba(56, 189, 248, 0.14), rgba(13, 17, 23, 0.96) 70%)'
            : 'radial-gradient(ellipse at 50% 28%, rgba(201, 158, 76, 0.18), rgba(13, 17, 23, 0.96) 70%)',
        }}
      >
        <div className="flex w-full items-center justify-between text-[10px] font-mono tracking-[0.14em] text-[#C99E4C]/75">
          <span>MINU-GRUND DOSSIER</span>
          <span className="text-[#38BDF8]/80">{figure.monogram}</span>
        </div>

        <svg
          viewBox="0 0 200 220"
          fill="none"
          aria-hidden="true"
          className="h-48 w-48 max-w-[74%]"
        >
          {/* Architectural Vault Arch */}
          <path
            d="M28 210V92C28 48 60 18 100 18C140 18 172 48 172 92V210"
            stroke="#C99E4C"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M44 210V96C44 60 69 34 100 34C131 34 156 60 156 96V210"
            stroke={isVanceFaction ? '#38BDF8' : '#C99E4C'}
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          {/* Subtle Brass Keystone */}
          <path d="M92 18L100 32L108 18H92Z" fill="#C99E4C" fillOpacity="0.55" />
          {/* Candid Bust Silhouette */}
          <circle
            cx="100"
            cy="88"
            r="26"
            fill="#161C24"
            stroke="#C99E4C"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M46 208C48 156 68 130 100 130C132 130 152 156 154 208H46Z"
            fill="#161C24"
            stroke="#C99E4C"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          {/* Collar / Lapel Seam Detail */}
          <path
            d="M84 132L100 158L116 132"
            stroke={isVanceFaction ? '#38BDF8' : '#C99E4C'}
            strokeOpacity="0.5"
            strokeWidth="1.4"
          />
        </svg>

        <div className="w-full border-t border-[#2B3440]/80 pt-2.5 text-center">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#F4F1EA]/55 uppercase">
            Portrait Slot Reserved
          </p>
        </div>
      </div>

      {/* Candid 3:4 (864×1152) Portrait Image — Reveals Smoothly Only When Asset Exists */}
      {!imgFailed && (
        <picture className="relative z-10 block h-full w-full">
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={jpgSrc}
            alt={figure.portraitAlt}
            width={864}
            height={1152}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={(e) => {
              if (e.currentTarget.naturalWidth > 0) {
                setImgLoaded(true);
              } else {
                setImgFailed(true);
              }
            }}
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover object-top transition-all duration-300 group-hover/portrait:scale-[1.02] ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </picture>
      )}

      {/* Subtle Race + Faction Plate & Full-Res Portrait Zoom when Loaded */}
      {imgLoaded && onInspectPortrait && (
        <button
          type="button"
          onClick={() => onInspectPortrait(figure)}
          aria-label={`Inspect full portrait of ${figure.name}`}
          className="absolute inset-0 z-20 flex items-start justify-end p-2.5 focus-visible:outline-2 focus-visible:outline-[#C99E4C] cursor-pointer"
        >
          <span className="inline-flex items-center gap-1 rounded-sm border border-[#2B3440] bg-[#0D1117]/85 px-2 py-1 text-[10px] font-medium text-[#F4F1EA]/90 opacity-0 transition-opacity duration-200 group-hover/portrait:opacity-100">
            <Maximize2 className="h-3 w-3 text-[#C99E4C]" aria-hidden="true" />
            <span>Full Portrait</span>
          </span>
        </button>
      )}
    </div>
  );
};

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
  'Complete Trilogy Set',
] as const;

export const GildedLedgerView: React.FC<GildedLedgerViewProps> = ({
  initialSectionId,
  onNavigate,
  onInspectBook,
}) => {
  const { languageFilter, setLanguageFilter, showEnglish, uiCopy, localizeAmazonUrl } =
    useLanguageFilter();
  const [pillarFilter, setPillarFilter] = useState<PillarFilter>('all');
  const [castTab, setCastTab] = useState<CastFactionGroup>('caelum-allies');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [lightboxBook, setLightboxBook] = useState<GildedLedgerBook | null>(null);
  const [lightboxPortrait, setLightboxPortrait] = useState<SyndicateFigure | null>(null);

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
        setLightboxPortrait(null);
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
      target === 'trilogy' ? 'Complete Trilogy Set' : FORMAT_OPTIONS[0]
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
      ? 'The Gilded Ledger — Complete Trilogy (Books 1–3)'
      : alertBook
        ? `${alertBook.title} (${alertBook.subtitle} · ${alertBook.releaseDate})`
        : '';

  const dispatchSubject = encodeURIComponent(
    `Launch Alert & Pre-Order Request: ${activeAlertLabel}`
  );
  const dispatchBody = encodeURIComponent(
    `Hello Unbroken Press LLC,\n\nPlease add me to the official launch alert & pre-order list for:\n- Release: ${activeAlertLabel}\n- Preferred Format: ${alertFormat}\n- Reader Name: ${alertName.trim() || 'Reader'}\n- Email: ${alertEmail.trim()}\n\nThank you!`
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
              {languageFilter === 'es'
                ? 'EL LIBRO MAYOR DORADO · EDICIÓN EN ESPAÑOL · UNBROKEN PRESS'
                : languageFilter === 'de'
                  ? 'DAS VERGOLDETE HAUPTBUCH · DEUTSCHE AUSGABE · UNBROKEN PRESS'
                  : languageFilter === 'fr'
                    ? 'LE GRAND LIVRE DORÉ · ÉDITIONS FRANÇAISES · UNBROKEN PRESS'
                    : GILDED_LEDGER_HERO.eyebrow}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('fiction')}
              className="text-xs font-medium text-[#F4F1EA]/75 hover:text-[#C99E4C] transition-colors cursor-pointer whitespace-nowrap"
            >
              {uiCopy.actions.backToCatalog}
            </button>
          </div>

          {/* Centered Display Header & Quick Actions */}
          <div className="mt-8 text-center">
            <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.25rem,5.6vw,4.6rem)] font-bold leading-[1.02] tracking-[0.04em] text-transparent bg-clip-text bg-gradient-to-b from-[#F5DDA0] via-[#C99E4C] to-[#8C6826] drop-shadow-[0_4px_24px_rgba(201,158,76,0.22)]">
              {languageFilter === 'es'
                ? 'EL LIBRO MAYOR DORADO'
                : languageFilter === 'de'
                  ? 'DAS VERGOLDETE HAUPTBUCH'
                  : languageFilter === 'fr'
                    ? 'LE GRAND LIVRE DORÉ'
                    : GILDED_LEDGER_HERO.title}
            </h1>

            <p className="mx-auto mt-3 font-display text-lg italic text-[#38BDF8] sm:text-xl">
              {languageFilter === 'es'
                ? '«Los señores visten el terciopelo. Nosotros sostenemos las costuras.»'
                : languageFilter === 'de'
                  ? '«Die Fürsten tragen den Samt. Wir halten die Nähte.»'
                  : languageFilter === 'fr'
                    ? '« Les seigneurs portent le velours. Nous tenons les coutures. »'
                    : GILDED_LEDGER_HERO.seriesTagline}
            </p>

            <p className="mx-auto mt-3.5 max-w-3xl text-balance text-sm leading-relaxed text-[#F4F1EA]/90 sm:text-base">
              By <strong className="font-semibold text-[#C99E4C]">{GILDED_LEDGER_HERO.authorDisplay}</strong> &mdash;{' '}
              {languageFilter === 'es'
                ? 'Una saga gaslamp industrial LitRPG en Minu-Grund donde el hilo de hierro estelar y la contabilidad catastral deciden quién sobrevive.'
                : languageFilter === 'de'
                  ? 'Eine Gaslamp-Industrial-LitRPG-Saga in Minu-Grund, in der Sterneneisengarn und uralte Kataster-Bücher über das Überleben entscheiden.'
                  : languageFilter === 'fr'
                    ? 'Une saga de dark fantasy industrielle gaslamp à Minu-Grund, où le fil de fer-étoile et les grands livres cadastraux décident qui survit.'
                    : GILDED_LEDGER_HERO.elevatorPitchLead}
            </p>

            {/* Quick Book Jump & Launch Alert Bar */}
            {showEnglish && (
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
            )}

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
                      Set in the vertical multi-race basalt mesa-metropolis of <strong className="text-white">Minu-Grund</strong>, <em className="text-[#E8C97E]">The Gilded Ledger</em> by <strong className="text-white">CJ Green</strong> follows <strong className="text-white">Zevira Caelum</strong>—saddled with a fraudulent foreclosure warrant of <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">52,418.82 Gold Sovereign Marks</span> after her surveyor father vanishes in the deep flues.
                    </p>
                    <p>
                      Awakening an ancient Pre-Collapse cadastral auditing System that tracks every Silver Mark and Gold Sovereign Mark, Zevira trades silk shears for a glowing bone needle and star-iron thread—pulled between <strong className="text-white">Landon Iron-Clad</strong> and <strong className="text-white">Lord Nolan Vance</strong> as she climbs from the soot-choked Lower Ditch toward the High Assembly.
                    </p>
                  </div>
                </div>
              </DisclosurePanel>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2 (ROW 1): ENGLISH TRILOGY SHOWCASE (BOOKS 1–3)
      =================================================================== */}
      {showEnglish && (
      <section className="border-b border-[#2B3440] py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-amber-200">
                  ENGLISH
                </span>
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
                  COMPLETE TRILOGY SHOWCASE · BOOKS 1–3
                </p>
              </div>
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
                    {/* Release Status Strip */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#2B3440] bg-[#0D1117]/80 px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider tabular-nums ${
                          book.releaseStatus === 'available'
                            ? 'text-emerald-300'
                            : book.releaseStatus === 'target_launch'
                              ? 'text-[#38BDF8]'
                              : 'text-[#C99E4C]'
                        }`}
                      >
                        {book.releaseStatus === 'available'
                          ? 'AVAILABLE NOW'
                          : book.releaseBadge}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#C99E4C] tabular-nums whitespace-nowrap">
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
                            {book.coverWebpUrl && (
                              <source
                                srcSet={resolveAssetUrl(book.coverWebpUrl)}
                                type="image/webp"
                              />
                            )}
                            <img
                              src={resolveAssetUrl(book.coverUrl)}
                              alt={book.coverAlt}
                              width={832}
                              height={1248}
                              loading={book.coverLoading}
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
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#C99E4C]">
                        {book.releaseStatus === 'available'
                          ? `${book.bookNumberLabel} • Available Now`
                          : book.releaseMeta}
                      </p>

                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                        {book.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#F4F1EA]/65">{book.authorLine}</p>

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
                      <p className="mt-3 font-display text-sm italic leading-relaxed text-[#38BDF8]">
                        {book.tagline}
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

                      {/* Expandable "Read Teaser Excerpt" Drawer */}
                      <div id={book.excerptAnchor} className="scroll-mt-24 mt-2.5">
                        <DisclosurePanel
                          label="Read Teaser Excerpt"
                          variant="ledger"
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
                  </div>

                  {/* Card Footer Actions */}
                  <div className="border-t border-[#2B3440] bg-[#0D1117]/60 p-5 sm:px-6 space-y-2.5">
                    {book.releaseStatus === 'available' && book.liveUrl ? (() => {
                      const bnUrl = getBarnesAndNobleUrl(book);
                      return (
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={localizeAmazonUrl(book.liveUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#C99E4C] px-3.5 py-3 text-xs font-bold tracking-wide text-[#0D1117] transition-colors hover:bg-[#DFB968] whitespace-nowrap"
                          >
                            <span>Buy on Amazon</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                          {bnUrl && (
                            <a
                              href={bnUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-emerald-400/50 bg-emerald-500/12 px-3.5 py-3 text-xs font-bold tracking-wide text-emerald-200 transition-colors hover:bg-emerald-500/22 whitespace-nowrap"
                            >
                              <span>{uiCopy.actions.barnesAndNoble}</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      );
                    })() : (
                      <button
                        type="button"
                        onClick={() => openAlertModal(book)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C99E4C] px-4 py-3 text-xs font-bold tracking-wide text-[#0D1117] transition-colors hover:bg-[#DFB968] cursor-pointer"
                      >
                        <Bell className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{book.ctaLabel}</span>
                      </button>
                    )}

                    {book.hasExcerptPreview && (
                      <button
                        type="button"
                        onClick={() => handleOpenExcerpt(book.catalogId)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20 cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Read Full Chapter One (&ldquo;The Cold Cellar&rdquo;)</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* ===================================================================
          ROWS 2–4: INTERNATIONAL EDITIONS (ESPAÑOL → DEUTSCH → FRANÇAIS)
      =================================================================== */}
      <SeriesLanguageRowsSection
        variant="ledger"
        eyebrow="International Editions · Español → Deutsch → Français"
        heading="The Gilded Ledger Around the World"
        description="Read The Gilded Ledger in strict reading order across Spanish, German, and French editions with official registered Bowker ISBN-13s."
        rows={[
          {
            lang: 'es',
            label: 'El Libro Mayor Dorado — Español',
            subLabel: 'Libros 1–3',
            bookIds: ['trans-es-gl-1', 'trans-es-gl-2', 'trans-es-gl-3'],
            columns: 3,
          },
          {
            lang: 'de',
            label: 'Das Vergoldete Hauptbuch — Deutsch',
            subLabel: 'Bände 1–3',
            bookIds: ['trans-de-gl-1', 'trans-de-gl-2', 'trans-de-gl-3'],
            columns: 3,
          },
          {
            lang: 'fr',
            label: 'Le Grand Livre Doré — Français',
            subLabel: 'Livre 1 disponible · Livres 2–3 en préparation',
            bookIds: ['trans-fr-gl-1'],
            columns: 3,
          },
        ]}
        onNavigate={onNavigate}
        onInspectBook={onInspectBook}
      />

      {/* ===================================================================
          ROW 5: OFFICIAL COLORING COMPANIONS (EN → ES → DE → FR)
      =================================================================== */}
      <SeriesColoringCompanionsRow
        variant="ledger"
        eyebrow="Official Coloring Companions · EN → ES → DE → FR"
        heading="Vaults of the Gilded Ledger — All 4 Language Editions"
        description="24 single-sided 300-DPI gaslamp fantasy and clockwork vault coloring plates spanning all three novels, available in English, Spanish, German, and French."
        companions={[
          { lang: 'en', comicId: 'comp-gilded-ledger' },
          { lang: 'es', comicId: 'comp-gilded-ledger-es', fictionId: 'trans-es-gl-coloring' },
          { lang: 'de', comicId: 'comp-gilded-ledger-de', fictionId: 'trans-de-gl-coloring' },
          { lang: 'fr', comicId: 'comp-gilded-ledger-fr', fictionId: 'trans-fr-gl-coloring' },
        ]}
        onNavigate={onNavigate}
        onInspectFiction={onInspectBook}
      />

      {!showEnglish && (
        <section className="border-b border-[#2B3440] bg-[#10151D] py-8">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="max-w-2xl text-sm text-[#F4F1EA]/85">
              {uiCopy.labels.englishSeriesNoticeBody}
            </p>
            <button
              type="button"
              onClick={() => setLanguageFilter('all')}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-sm bg-[#C99E4C] px-4 py-2 text-xs font-bold text-[#0D1117] hover:bg-[#DFB968] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{uiCopy.actions.switchToAllLanguages}</span>
            </button>
          </div>
        </section>
      )}

      {/* ===================================================================
          SECTION 2B: FREE STANDALONE PREQUEL (BOOK 0.01 — IRON ON THE DITCH ROAD)
      =================================================================== */}
      {showEnglish && (() => {
        const glPrequel = SERIES_READER_MAGNETS.find((m) => m.id === 'gilded-ledger-0.01');
        if (!glPrequel) return null;
        return (
          <section
            id="gilded-ledger-0.01"
            className="scroll-mt-24 border-b border-[#2B3440] bg-[#10151D] py-12 lg:py-14"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <article className="grid grid-cols-1 gap-6 rounded-sm border border-[#C99E4C]/45 bg-gradient-to-br from-[#161C24] via-[#0D1117] to-[#161C24] p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
                <div className="mx-auto w-full max-w-[210px] lg:col-span-3 lg:mx-0 lg:max-w-none">
                  <div className="overflow-hidden rounded-[2px] border border-[#C99E4C]/40 bg-[#0D1117] p-1.5 shadow-[0_14px_32px_rgba(0,0,0,0.65)]">
                    <div className="aspect-[2/3] w-full overflow-hidden bg-[#0D1117]">
                      <img
                        src={resolveAssetUrl(glPrequel.coverImage)}
                        alt={glPrequel.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 lg:col-span-9">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-sm bg-emerald-400 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D1117]">
                        FREE READER MAGNET · $0.00
                      </span>
                      <span className="font-mono text-[#C99E4C]">
                        {glPrequel.orderLabel} · {glPrequel.pairing}
                      </span>
                      {glPrequel.wordCount && (
                        <span className="font-mono text-[#38BDF8] tabular-nums">
                          · {glPrequel.wordCount.toLocaleString()} Words
                        </span>
                      )}
                    </div>

                    <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:text-3xl">
                      {glPrequel.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#E8C97E]">
                      {glPrequel.subtitle} · By CJ GREEN
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#F4F1EA]/85">
                      {glPrequel.blurb}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#2B3440] pt-4">
                    <a
                      href={glPrequel.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#C99E4C] px-5 py-2.5 text-xs font-bold tracking-wide text-[#0D1117] transition-colors hover:bg-[#DFB968] whitespace-nowrap"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{glPrequel.ctaLabel || 'Get Free Ebook via BookFunnel'}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('vault')}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20 cursor-pointer whitespace-nowrap"
                    >
                      <span>Browse All 25 Free Reader Magnets</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </section>
        );
      })()}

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
                  { id: 'syndicate', label: 'C. Cast & Syndicate Profiles' },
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
                      COMPLETE THREE-BOOK ARC · ZERO OVERPOWERED SHORTCUTS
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

            {/* PILLAR C: Cast & Syndicate Profiles (Two-Tab 4:5 Candid Portrait Grid) */}
            {(pillarFilter === 'all' || pillarFilter === 'syndicate') && (
              <div id="cast-profiles" className="scroll-mt-24">
                <div className="flex flex-col gap-4 border-b border-[#2B3440] pb-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Users className="h-5 w-5 text-[#C99E4C]" aria-hidden="true" />
                      <h3 className="font-display text-2xl font-semibold text-white">
                        C. Cast &amp; Syndicate Profiles
                      </h3>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm text-[#F4F1EA]/75">
                      {CAST_FACTION_TABS.find((t) => t.id === castTab)?.description}
                    </p>
                  </div>

                  {/* Two Clean Faction Tabs */}
                  <div
                    role="tablist"
                    aria-label="Filter Cast and Syndicate Profiles by Faction"
                    className="flex flex-wrap items-center gap-1.5 rounded-sm border border-[#2B3440] bg-[#161C24] p-1"
                  >
                    {CAST_FACTION_TABS.map((tab) => {
                      const active = castTab === tab.id;
                      const count = CINDER_SYNDICATE_FIGURES.filter(
                        (f) => f.factionGroup === tab.id
                      ).length;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setCastTab(tab.id)}
                          className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#C99E4C] text-[#0D1117]'
                              : 'text-[#F4F1EA]/80 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span
                            className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                              active ? 'text-[#0D1117]/80' : 'text-[#38BDF8]'
                            }`}
                          >
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Responsive 3:4 (864×1152) Portrait Card Grid */}
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {CINDER_SYNDICATE_FIGURES.filter(
                    (figure) => figure.factionGroup === castTab
                  ).map((figure, idx, filteredList) => (
                    <article
                      key={figure.id}
                      className="flex flex-col overflow-hidden rounded-sm border border-[#2B3440] bg-[#161C24] transition-colors hover:border-[#C99E4C]/55"
                    >
                      <CharacterPortraitFrame
                        figure={figure}
                        onInspectPortrait={setLightboxPortrait}
                      />

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono font-semibold text-[#C99E4C]">
                              {figure.epithet}
                            </span>
                            <span className="font-mono text-[11px] text-[#F4F1EA]/45 tabular-nums">
                              {String(idx + 1).padStart(2, '0')} / {String(filteredList.length).padStart(2, '0')}
                            </span>
                          </div>
                          <h4 className="mt-2 font-display text-2xl font-bold text-white">
                            {figure.name}
                          </h4>
                          <p className="mt-1 font-mono text-[11px] text-[#38BDF8]">
                            {figure.race} · {figure.factionLabel}
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#E8C97E]/90">
                            {figure.factionRole}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#F4F1EA]/85">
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
          SECTION 4: STANDALONE ENTRY POINT & TRILOGY PROMISE BANNER
      =================================================================== */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.09),transparent_65%)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#C99E4C]/40 bg-[#161C24] p-6 sm:p-10">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#38BDF8]">
                STANDALONE TRILOGY · ZERO PRIOR READING REQUIRED
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                A Standalone Trilogy &mdash; Part of a Wider World
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F1EA]/80 sm:text-base">
                <em className="text-[#E8C97E]">The Gilded Ledger</em> is a complete three-book
                story set high in the vertical city of Minu-Grund. New readers can start with{' '}
                <em className="text-[#E8C97E]">Velvet and Iron</em> (
                <strong className="text-white">128,620 words</strong>,{' '}
                <strong className="text-white">available now on Amazon</strong>) with no prior
                reading required. Deeper connections across the Unbroken Press LLC catalog await
                readers who explore the full universe&mdash;kept spoiler-free here until you turn
                the pages yourself.
              </p>
            </div>

            {/* 3 Standalone Trilogy Highlights */}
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
                <span>Browse All Unbroken Press Fiction Worlds</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('vault')}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-6 py-3.5 text-sm font-semibold text-[#F4F1EA] transition-colors hover:bg-[#38BDF8]/20 hover:text-white cursor-pointer"
              >
                <span>Join the Unbroken Press Reader Circle for Free Bonus Stories</span>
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
                {lightboxBook.coverWebpUrl && (
                  <source
                    srcSet={resolveAssetUrl(lightboxBook.coverWebpUrl)}
                    type="image/webp"
                  />
                )}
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
          CHARACTER PORTRAIT LIGHTBOX MODAL (FULL-RES INSPECTION)
      =================================================================== */}
      {lightboxPortrait && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full portrait view: ${lightboxPortrait.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPortrait(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-xl rounded-sm border border-[#C99E4C]/50 bg-[#0D1117] p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#C99E4C]">
                  {lightboxPortrait.race} · {lightboxPortrait.factionLabel}
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {lightboxPortrait.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPortrait(null)}
                aria-label="Close character portrait preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#2B3440] text-[#F4F1EA] hover:border-[#C99E4C] hover:text-[#C99E4C] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center overflow-hidden bg-[#0D1117]">
              <picture className="flex items-center justify-center">
                <source
                  srcSet={resolveAssetUrl(lightboxPortrait.portraitWebpUrl)}
                  type="image/webp"
                />
                <img
                  src={resolveAssetUrl(lightboxPortrait.portraitJpgUrl)}
                  alt={lightboxPortrait.portraitAlt}
                  width={864}
                  height={1152}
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
                  UNBROKEN PRESS LLC · LAUNCH DESK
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
                    Want a direct confirmation from CJ Green&rsquo;s Phoenix desk or signed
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
