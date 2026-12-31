/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, CreditCard, ExternalLink, Headphones, Link2, Moon, Sun, X } from 'lucide-react';
import { FictionTitle, NonFictionTitle } from '../data/catalogData';
import { SITE_ORIGIN } from '../data/routeMeta';
import { BookCoverArt, CoverVariant } from './BookCoverArt';
import { AudioSamplePlayer } from './AudioSamplePlayer';
import { renderTextWithEcHartLinks } from './EcHartLink';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import { useLanguageFilter } from '../context/LanguageFilterContext';
import { getBarnesAndNobleUrl } from '../utils/regionalStore';

export type InspectableBook =
  | { kind: 'fiction'; item: FictionTitle }
  | { kind: 'nonfiction'; item: NonFictionTitle };

type ReaderTheme = 'dark' | 'sepia' | 'light';
type ReaderFontScale = 'sm' | 'md' | 'lg';

const READER_THEME_STORAGE_KEY = 'unbroken_reader_theme';
const READER_FONT_STORAGE_KEY = 'unbroken_reader_font_scale';

interface BookDetailModalProps {
  book: InspectableBook | null;
  onClose: () => void;
  onPreOrderBook?: (book: FictionTitle) => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  onClose,
  onPreOrderBook,
}) => {
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>(() => {
    try {
      const saved = window.localStorage.getItem(READER_THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'sepia' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });
  const [fontScale, setFontScale] = useState<ReaderFontScale>(() => {
    try {
      const saved = window.localStorage.getItem(READER_FONT_STORAGE_KEY);
      if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    } catch {
      // ignore storage errors
    }
    return 'md';
  });
  const [activeOmnibusTabId, setActiveOmnibusTabId] = useState<string>('');
  const [linkCopied, setLinkCopied] = useState(false);

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const { localizeAmazonUrl, formatLocalPrice, uiCopy } = useLanguageFilter();

  useEffect(() => {
    try {
      window.localStorage.setItem(READER_THEME_STORAGE_KEY, readerTheme);
    } catch {
      // ignore storage errors
    }
  }, [readerTheme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(READER_FONT_STORAGE_KEY, fontScale);
    } catch {
      // ignore storage errors
    }
  }, [fontScale]);

  useEffect(() => {
    if (!book) return;
    setLinkCopied(false);
    if (book.kind === 'fiction' && book.item.omnibusTabs && book.item.omnibusTabs.length > 0) {
      setActiveOmnibusTabId(book.item.omnibusTabs[0].id);
    } else {
      setActiveOmnibusTabId('');
    }
  }, [book]);

  useEffect(() => {
    if (!book) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input:not([disabled]), select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      window.requestAnimationFrame(() => {
        lastFocusedRef.current?.focus();
      });
    };
  }, [book, onClose]);

  if (!book) return null;

  const isFiction = book.kind === 'fiction';
  const title = book.item.title;
  const subtitle = book.item.subtitle;
  const kicker = isFiction
    ? `${book.item.seriesLabel} · ${book.item.bookNumber}`
    : `The Clanker Series · ${book.item.bookNumber}`;
  const statusLabel = book.item.status;
  const isbns = book.item.isbns;
  const isbn = book.item.isbn;
  const asin = book.item.asin;
  const formats = book.item.formats;
  const amazonUrl = book.item.amazonUrl;
  const localizedAmazonUrl = amazonUrl ? localizeAmazonUrl(amazonUrl) : undefined;
  const bnUrl = getBarnesAndNobleUrl(book.item);
  const audibleUrl = isFiction ? book.item.audibleUrl : undefined;
  const narrator = isFiction ? book.item.narrator : undefined;
  const synopsis = book.item.synopsis;
  const imageUrl = resolveAssetUrl(book.item.imageUrl);

  const omnibusTabs = isFiction ? book.item.omnibusTabs : undefined;
  const activeOmnibusTab =
    omnibusTabs && omnibusTabs.length > 0
      ? omnibusTabs.find((t) => t.id === activeOmnibusTabId) || omnibusTabs[0]
      : null;

  const activeExcerptTitle = activeOmnibusTab
    ? `${activeOmnibusTab.bookTitle} — ${activeOmnibusTab.chapterHeading}`
    : book.item.excerptTitle || 'Opening Excerpt';
  const activeExcerptParagraphs = activeOmnibusTab
    ? activeOmnibusTab.paragraphs
    : book.item.excerpt;

  const variant: CoverVariant = isFiction
    ? book.item.coverStyle
    : book.item.accent === 'yellow'
      ? 'clanker-yellow'
      : book.item.accent === 'cyan'
        ? 'clanker-cyan'
        : 'clanker-amber';

  const bookshopSearchUrl = `https://bookshop.org/beta-search?keywords=${encodeURIComponent(
    `${title} CJ Green`
  )}`;

  const readerSurfaceClasses: Record<ReaderTheme, string> = {
    dark: 'border-white/10 bg-[#0A0B0F] text-zinc-200',
    sepia: 'border-[#D6C3A3] bg-[#F5ECD9] text-[#2D2418]',
    light: 'border-slate-200 bg-white text-slate-900',
  };

  const readerHeadingClasses: Record<ReaderTheme, string> = {
    dark: 'text-amber-300 border-white/10',
    sepia: 'text-[#6B421B] border-[#D6C3A3]',
    light: 'text-[#0F1E3A] border-slate-200',
  };

  // Group non-fiction paragraphs into CJ GREEN / GEMINI Socratic turns
  const socraticTurns: { speaker: 'CJ GREEN' | 'GEMINI' | null; paragraphs: string[] }[] = [];
  if (!isFiction) {
    let currentTurn: { speaker: 'CJ GREEN' | 'GEMINI' | null; paragraphs: string[] } | null = null;
    for (const line of activeExcerptParagraphs) {
      if (line === 'CJ GREEN:' || line === 'GEMINI:') {
        if (currentTurn) socraticTurns.push(currentTurn);
        currentTurn = {
          speaker: line === 'CJ GREEN:' ? 'CJ GREEN' : 'GEMINI',
          paragraphs: [],
        };
      } else {
        if (!currentTurn) {
          currentTurn = { speaker: null, paragraphs: [] };
        }
        currentTurn.paragraphs.push(line);
      }
    }
    if (currentTurn) socraticTurns.push(currentTurn);
  }

  const shareUrl = `${SITE_ORIGIN}/${isFiction ? 'fiction' : 'nonfiction'}?book=${encodeURIComponent(
    book.item.id
  )}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard unavailable
    }
  };

  const fictionFontClass: Record<ReaderFontScale, string> = {
    sm: 'text-[14px] leading-[1.78]',
    md: 'text-[15.5px] leading-[1.85]',
    lg: 'text-[17.5px] leading-[1.9]',
  };

  const nonfictionFontClass: Record<ReaderFontScale, string> = {
    sm: 'text-[13.5px] leading-[1.72]',
    md: 'text-[15px] leading-[1.78]',
    lg: 'text-[17px] leading-[1.85]',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Look inside ${title}`}
      onClick={onClose}
    >
      <div
        ref={drawerRef}
        className="relative flex h-full w-full max-w-3xl flex-col overflow-hidden border-l border-white/10 bg-[#111318] text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#111318]/95 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="text-xs font-medium text-amber-400">
              {isFiction
                ? `Look Inside · ${statusLabel}`
                : `Look Inside · Socratic Nonfiction · ${statusLabel}`}
            </p>
            <h2 className="truncate font-display text-lg font-semibold text-white">
              {title}
            </h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShareLink}
              aria-label={`Copy direct share link for ${title}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 hover:border-amber-400/50 hover:text-amber-200 cursor-pointer transition-colors"
            >
              {linkCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Copy Link</span>
                </>
              )}
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close look inside modal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto space-y-8 p-6 sm:p-8">
          {/* Top Cover + Meta Split */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
            <div className="sm:col-span-5">
              {(() => {
                const isGildedLedgerBook = isFiction && book.item.series === 'sister-sagas';
                const isPortEylisiaBook = isFiction && book.item.series === 'port-eylisia';
                return (
                  <BookCoverArt
                    key={book.item.id}
                    title={title}
                    subtitle={subtitle}
                    kicker={kicker}
                    author={
                      isFiction ? 'CJ Green' : book.item.author
                    }
                    imageUrl={imageUrl}
                    webpUrl={isGildedLedgerBook ? book.item.coverWebpUrl : undefined}
                    altText={
                      isGildedLedgerBook || isPortEylisiaBook ? book.item.coverAlt : undefined
                    }
                    isFinishedCover={book.item.isFinishedCover}
                    aspectClass={
                      isGildedLedgerBook || isPortEylisiaBook ? 'aspect-[2/3]' : undefined
                    }
                    useCoverTopFit={isGildedLedgerBook}
                    variant={variant}
                    compact
                  />
                );
              })()}
            </div>

            <div className="flex flex-col justify-between gap-4 sm:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-amber-400">{kicker}</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="text-zinc-300">{statusLabel}</span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                  {title}
                </h3>
                {subtitle && (
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {subtitle}
                  </p>
                )}
                {!isFiction && book.item.accolade && (
                  <p className="mt-2 text-xs font-semibold text-amber-300">
                    ★ {book.item.accolade}
                  </p>
                )}
                {isFiction && book.item.tagline && (
                  <p className="mt-2.5 text-xs italic text-amber-200/90">
                    {book.item.tagline}
                  </p>
                )}

                <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-zinc-500">Formats</dt>
                    <dd className="text-right text-zinc-200">{formats.join(' · ')}</dd>
                  </div>
                  {narrator && (
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-zinc-500">Audiobook Narrator</dt>
                      <dd className="text-right text-zinc-200">
                        {renderTextWithEcHartLinks(narrator)} (Unabridged)
                      </dd>
                    </div>
                  )}
                  {isbns && isbns.length > 0 ? (
                    isbns.map((entry) => (
                      <div
                        key={`${entry.label}-${entry.value}`}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-zinc-500">
                          {renderTextWithEcHartLinks(entry.label)}
                        </dt>
                        <dd className="font-mono tabular-nums text-right text-zinc-200">
                          {entry.value}
                        </dd>
                      </div>
                    ))
                  ) : (
                    <>
                      {isbn && (
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-zinc-500">Bowker ISBN-13</dt>
                          <dd className="font-mono tabular-nums text-zinc-200">{isbn}</dd>
                        </div>
                      )}
                      {asin && (
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-zinc-500">Amazon ASIN</dt>
                          <dd className="font-mono tabular-nums text-zinc-200">{asin}</dd>
                        </div>
                      )}
                    </>
                  )}
                </dl>
              </div>

              {/* Retail & Wholesale Links */}
              <div className="space-y-2.5 pt-2">
                <div className="flex flex-wrap gap-2">
                  {!isFiction && book.item.formatLinks && book.item.formatLinks.length > 0 ? (
                    book.item.formatLinks.map((fl, idx) => (
                      <a
                        key={fl.label}
                        href={localizeAmazonUrl(fl.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          idx === 0
                            ? 'inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors'
                            : 'inline-flex items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/12 px-3.5 py-2.5 text-xs font-semibold text-amber-200 whitespace-nowrap hover:bg-amber-500/22 transition-colors'
                        }
                      >
                        <span>{fl.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))
                  ) : localizedAmazonUrl ? (
                    <a
                      href={localizedAmazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors"
                    >
                      <span>
                        {isFiction && book.item.series === 'port-eylisia'
                          ? 'Read on Amazon'
                          : 'Order on Amazon'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : isFiction && book.item.directPreOrder && onPreOrderBook ? (
                    <button
                      type="button"
                      onClick={() => {
                        const target = book.item;
                        onClose();
                        onPreOrderBook(target);
                      }}
                      className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        Pre-Order Direct ({formatLocalPrice(book.item.directPreOrder.paperbackPrice)} PB / {formatLocalPrice(book.item.directPreOrder.hardbackPrice)} HB)
                      </span>
                    </button>
                  ) : null}
                  {bnUrl && (
                    <a
                      href={bnUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-emerald-500/12 px-3.5 py-2.5 text-xs font-semibold text-emerald-200 whitespace-nowrap hover:bg-emerald-500/22 transition-colors"
                    >
                      <span>{uiCopy.actions.barnesAndNoble}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {audibleUrl && (
                    <a
                      href={audibleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-zinc-100 whitespace-nowrap hover:border-amber-400/50 transition-colors"
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Audible</span>
                    </a>
                  )}
                  {isFiction && book.item.directPrintUrl && (
                    <a
                      href={book.item.directPrintUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#F5C451]/55 bg-[#F5C451]/12 px-3.5 py-2.5 text-xs font-semibold text-[#F5C451] whitespace-nowrap hover:bg-[#F5C451]/22 transition-colors"
                    >
                      <span>{book.item.directPrintLabel || "Order Collector's Hardcover Direct"}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {!isFiction && book.item.audiobookUrl && (
                    <a
                      href={book.item.audiobookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#F5C451]/55 bg-[#F5C451]/15 px-3.5 py-2.5 text-xs font-semibold text-[#F5C451] whitespace-nowrap hover:bg-[#F5C451]/25 transition-colors"
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{book.item.audiobookLabel || 'Stream 2-Voice Audiobook on ElevenReader'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {!isFiction && book.item.universalUrl && (
                    <a
                      href={book.item.universalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-zinc-100 whitespace-nowrap hover:border-amber-400/50 transition-colors"
                    >
                      <span>All Stores (Universal Link)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {bnUrl ? (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
                    <a
                      href={bookshopSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-zinc-600 underline-offset-4 hover:text-amber-300"
                    >
                      Bookshop.org (Ingram)
                    </a>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-400">
                    {isFiction ? book.item.ingramNote : 'Available via Amazon & Ingram Content Group.'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Epigraph for Clanker Book 1 (or any nonfiction with epigraph) */}
          {!isFiction && book.item.epigraph && (
            <blockquote className="rounded-md border border-yellow-300/25 bg-yellow-300/[0.04] px-5 py-4 font-display text-sm italic leading-relaxed text-yellow-100">
              “{book.item.epigraph}”
            </blockquote>
          )}

          {/* Synopsis */}
          <section className="border-t border-white/10 pt-6">
            <h4 className="text-xs font-semibold tracking-wide text-zinc-400">
              Book Overview
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
              {synopsis}
            </p>
          </section>

          {/* World Engine or Key Takeaways */}
          <section className="rounded-md border border-amber-500/20 bg-amber-500/[0.04] p-5">
            {isFiction ? (
              <>
                <h4 className="text-xs font-semibold tracking-wide text-amber-300">
                  World Engine &amp; Edition Notes
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                  {book.item.worldEngineNote}
                </p>
                <p className="mt-3 text-xs text-zinc-400">
                  {book.item.ingramNote}
                </p>
              </>
            ) : (
              <>
                <h4 className="text-xs font-semibold tracking-wide text-yellow-300">
                  Inside This Volume
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-200">
                  {book.item.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <span className="font-mono text-xs text-yellow-300 mr-2">
                        0{idx + 1}.
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          {/* Official Compilation Disclosure for Omnibus One */}
          {isFiction && book.item.compilationDisclosure && (
            <section className="rounded-md border border-amber-400/30 bg-[#171922] p-5">
              <h4 className="text-xs font-semibold tracking-wide text-amber-300">
                Official 3-Book Omnibus Compilation Disclosure
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                {book.item.compilationDisclosure}
              </p>
            </section>
          )}

          {/* Interactive Audiobook Preview Player */}
          {book.item.audioSample && (
            <section className="border-t border-white/10 pt-6">
              <AudioSamplePlayer
                key={`${book.item.id}-audio`}
                variant="embedded"
                sample={{
                  ...book.item.audioSample,
                  bookTitle: title,
                  bookId: book.item.id,
                  narrator: narrator || (isFiction ? 'EC Hart' : undefined),
                  coverUrl: book.item.imageUrl,
                  externalUrl:
                    audibleUrl ||
                    (!isFiction ? book.item.audiobookUrl : undefined) ||
                    'https://www.audible.com/pd/Unbroken-Uncrowned-Book-One-of-THE-UNBROKEN-MARK-Audiobook/B0HT4HZW13',
                  externalLabel:
                    !isFiction && book.item.audiobookLabel
                      ? book.item.audiobookLabel
                      : 'Full Audiobook on Audible',
                }}
              />
            </section>
          )}

          {/* Verbatim Look Inside / Excerpt Reader */}
          <section className="border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-amber-400">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Verbatim Look Inside Sample</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="font-mono text-[11px] font-medium text-zinc-400 tabular-nums">
                  ~{Math.max(
                    1,
                    Math.round(
                      activeExcerptParagraphs
                        .join(' ')
                        .trim()
                        .split(/\s+/)
                        .filter(Boolean).length / 220
                    )
                  )}{' '}
                  min read
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Text Size Controls */}
                <div
                  className="inline-flex items-center gap-0.5 rounded-md border border-white/10 bg-[#0B0C10] p-1 text-[11px]"
                  role="group"
                  aria-label="Reading text size"
                >
                  <button
                    type="button"
                    onClick={() => setFontScale((prev) => (prev === 'lg' ? 'md' : 'sm'))}
                    disabled={fontScale === 'sm'}
                    aria-label="Decrease reading text size"
                    className="rounded px-2 py-1 font-mono font-semibold text-zinc-300 hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    A−
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontScale((prev) => (prev === 'sm' ? 'md' : 'lg'))}
                    disabled={fontScale === 'lg'}
                    aria-label="Increase reading text size"
                    className="rounded px-2 py-1 font-mono font-semibold text-zinc-300 hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    A+
                  </button>
                </div>

                {/* Dark / Sepia / Light Reading Theme Toggle */}
                <div
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0B0C10] p-1 text-[11px]"
                  role="group"
                  aria-label="Reading theme"
                >
                  <button
                    type="button"
                    onClick={() => setReaderTheme('dark')}
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      readerTheme === 'dark'
                        ? 'bg-zinc-700 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Moon className="h-3 w-3" aria-hidden="true" />
                    <span>Dark</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderTheme('sepia')}
                    className={`rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      readerTheme === 'sepia'
                        ? 'bg-[#E5D3B3] text-[#2D2418]'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Sepia
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderTheme('light')}
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      readerTheme === 'light'
                        ? 'bg-white text-slate-900'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Sun className="h-3 w-3" aria-hidden="true" />
                    <span>Light</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 3-Button Interactive Omnibus Tab Switcher for The Living Arch */}
            {omnibusTabs && omnibusTabs.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Sample included books">
                {omnibusTabs.map((tab) => {
                  const isActive = activeOmnibusTab?.id === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveOmnibusTabId(tab.id)}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-zinc-950'
                          : 'border border-white/15 bg-[#161821] text-zinc-300 hover:border-amber-400/50 hover:text-white'
                      }`}
                    >
                      {tab.tabLabel}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Reader Paper Container */}
            <div
              className={`mt-4 rounded-md border p-6 sm:p-8 transition-colors ${readerSurfaceClasses[readerTheme]}`}
            >
              <div className={`border-b pb-4 text-center ${readerHeadingClasses[readerTheme]}`}>
                <p className="font-mono text-[11px] uppercase tracking-widest opacity-80">
                  {title} · {isFiction ? 'CJ Green' : book.item.author}
                </p>
                <h5 className="mt-1.5 font-display text-lg font-bold sm:text-xl">
                  {activeExcerptTitle}
                </h5>
              </div>

              {isFiction ? (
                <div className={`mt-6 space-y-4 font-display ${fictionFontClass[fontScale]}`}>
                  {activeExcerptParagraphs.map((paragraph, index) => {
                    const isPartOrCreed =
                      paragraph.startsWith('PART ') ||
                      (paragraph.startsWith('«') && paragraph.endsWith('»'));
                    const isSystemInterface = paragraph.startsWith('[ PRE-COLLAPSE');

                    if (isPartOrCreed) {
                      return (
                        <p
                          key={index}
                          className={`text-center font-semibold tracking-wide ${
                            paragraph.startsWith('«') ? 'italic text-base pb-2' : 'font-mono text-xs uppercase opacity-80'
                          }`}
                        >
                          {paragraph}
                        </p>
                      );
                    }

                    if (isSystemInterface) {
                      return (
                        <pre
                          key={index}
                          className={`my-5 overflow-x-auto whitespace-pre-wrap rounded-md border p-4 font-mono text-xs leading-relaxed ${
                            readerTheme === 'dark'
                              ? 'border-sky-400/40 bg-[#0B1522] text-sky-200'
                              : readerTheme === 'sepia'
                                ? 'border-[#8D6F4B] bg-[#EADBC1] text-[#1E293B]'
                                : 'border-sky-300 bg-sky-50 text-slate-900'
                          }`}
                        >
                          {paragraph}
                        </pre>
                      );
                    }

                    return (
                      <p key={index} className="indent-6 first:indent-0">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              ) : (
                /* Two-Voice Socratic Dialogue Formatting for Clanker Series */
                <div className="mt-6 space-y-6">
                  {socraticTurns.map((turn, turnIdx) => {
                    const isCJ = turn.speaker === 'CJ GREEN';
                    const speakerBoxStyle =
                      turn.speaker === null
                        ? ''
                        : isCJ
                          ? readerTheme === 'dark'
                            ? 'rounded-md border border-yellow-300/25 bg-yellow-300/[0.04] p-5'
                            : readerTheme === 'sepia'
                              ? 'rounded-md border border-[#C7A66B] bg-[#EFE2C6] p-5'
                              : 'rounded-md border border-amber-200 bg-amber-50/70 p-5'
                          : readerTheme === 'dark'
                            ? 'rounded-md border border-sky-400/25 bg-sky-400/[0.04] p-5'
                            : readerTheme === 'sepia'
                              ? 'rounded-md border border-[#A8B4AE] bg-[#E8E3D5] p-5'
                              : 'rounded-md border border-sky-200 bg-sky-50/70 p-5';

                    const speakerLabelColor = isCJ
                      ? readerTheme === 'dark'
                        ? 'text-yellow-300'
                        : 'text-amber-800'
                      : readerTheme === 'dark'
                        ? 'text-sky-300'
                        : 'text-sky-800';

                    return (
                      <div key={turnIdx} className={speakerBoxStyle}>
                        {turn.speaker && (
                          <p className={`mb-3 font-mono text-xs font-bold tracking-wider ${speakerLabelColor}`}>
                            {turn.speaker}:
                          </p>
                        )}
                        <div className={`space-y-3.5 ${nonfictionFontClass[fontScale]}`}>
                          {turn.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sticky Bottom CTA Footer */}
        <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0E1015] px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            {localizedAmazonUrl ? (
              <a
                href={localizedAmazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors"
              >
                <span>
                  {isFiction && book.item.series === 'port-eylisia'
                    ? 'Read on Amazon'
                    : 'Order Full Edition on Amazon'}
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : isFiction && book.item.directPreOrder && onPreOrderBook ? (
              <button
                type="button"
                onClick={() => {
                  const target = book.item;
                  onClose();
                  onPreOrderBook(target);
                }}
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
              >
                <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pre-Order Direct</span>
              </button>
            ) : null}
            {bnUrl && (
              <a
                href={bnUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-emerald-500/12 px-3.5 py-2 text-xs font-semibold text-emerald-200 whitespace-nowrap hover:bg-emerald-500/22 transition-colors"
              >
                <span>{uiCopy.actions.barnesAndNoble}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            Close Sample
          </button>
        </div>
      </div>
    </div>
  );
};
