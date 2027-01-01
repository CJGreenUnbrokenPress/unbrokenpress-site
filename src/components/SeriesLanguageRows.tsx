/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { ArrowRight, BookOpen, ExternalLink, Globe, Palette } from 'lucide-react';
import {
  COMICS_CATALOG,
  ComicTitle,
  FICTION_CATALOG,
  FictionTitle,
  ViewId,
} from '../data/catalogData';
import {
  matchesLanguageFilter,
  useLanguageFilter,
} from '../context/LanguageFilterContext';
import { getBarnesAndNobleUrl } from '../utils/regionalStore';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

export type SeriesRowVariant = 'maritime' | 'ledger' | 'clanker' | 'fantasy';
export type SeriesLanguageCode = 'en' | 'es' | 'de' | 'fr';

export interface SeriesLanguageRowSpec {
  lang: SeriesLanguageCode;
  label: string;
  subLabel: string;
  note?: string;
  bookIds: string[];
  columns?: 3 | 4;
}

interface SeriesLanguageRowsSectionProps {
  variant: SeriesRowVariant;
  eyebrow?: string;
  heading?: string;
  description?: string;
  rows: SeriesLanguageRowSpec[];
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: FictionTitle) => void;
}

const VARIANT_STYLES: Record<
  SeriesRowVariant,
  {
    sectionBorder: string;
    sectionBg: string;
    rowHeaderBorder: string;
    cardBorder: string;
    cardBg: string;
    coverFrameBg: string;
    eyebrowText: string;
    accentButton: string;
    secondaryButton: string;
    isbnText: string;
  }
> = {
  maritime: {
    sectionBorder: 'border-b border-[#22364A]',
    sectionBg: 'bg-[#071019]',
    rowHeaderBorder: 'border-[#22364A]',
    cardBorder: 'border-[#22364A] hover:border-[#E59A38]/75',
    cardBg: 'bg-[#0E1A26]',
    coverFrameBg: 'bg-[#071019] border-[#22364A]',
    eyebrowText: 'text-[#E59A38]',
    accentButton: 'bg-[#E59A38] text-[#071019] hover:bg-[#F5B759]',
    secondaryButton:
      'border-[#2B435B] bg-[#09131D] text-[#D2DFE9] hover:border-[#7FB0D6] hover:text-white',
    isbnText: 'text-[#F5B759]',
  },
  ledger: {
    sectionBorder: 'border-b border-[#2B3440]',
    sectionBg: 'bg-[#0D1117]',
    rowHeaderBorder: 'border-[#2B3440]',
    cardBorder: 'border-[#2B3440] hover:border-[#C99E4C]/75',
    cardBg: 'bg-[#161C24]',
    coverFrameBg: 'bg-[#0D1117] border-[#C99E4C]/30',
    eyebrowText: 'text-[#C99E4C]',
    accentButton: 'bg-[#C99E4C] text-[#0D1117] hover:bg-[#DFB968]',
    secondaryButton:
      'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8] hover:bg-[#38BDF8]/20',
    isbnText: 'text-[#E8C97E]',
  },
  clanker: {
    sectionBorder: 'border-b border-white/10',
    sectionBg: 'bg-[#0E1014]',
    rowHeaderBorder: 'border-white/10',
    cardBorder: 'border-white/12 hover:border-yellow-300/60',
    cardBg: 'bg-[#15181F]',
    coverFrameBg: 'bg-[#0B0D12] border-white/15',
    eyebrowText: 'text-yellow-300',
    accentButton: 'bg-yellow-300 text-zinc-950 hover:bg-yellow-200',
    secondaryButton:
      'border-white/15 bg-white/5 text-zinc-100 hover:border-yellow-300/60 hover:text-yellow-200',
    isbnText: 'text-amber-200',
  },
  fantasy: {
    sectionBorder: 'border-b border-white/10',
    sectionBg: 'bg-[#0C0D10]',
    rowHeaderBorder: 'border-white/10',
    cardBorder: 'border-white/10 hover:border-amber-400/55',
    cardBg: 'bg-[#14161B]',
    coverFrameBg: 'bg-[#0A0B0E] border-white/10',
    eyebrowText: 'text-amber-400',
    accentButton: 'bg-amber-500 text-zinc-950 hover:bg-amber-400',
    secondaryButton:
      'border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20',
    isbnText: 'text-amber-200',
  },
};

const LANG_META: Record<
  SeriesLanguageCode,
  { badge: string; pillClass: string; catalogTab: string; catalogLabel: string }
> = {
  en: {
    badge: 'ENGLISH',
    pillClass: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
    catalogTab: 'all',
    catalogLabel: 'English Catalog',
  },
  es: {
    badge: 'ESPAÑOL',
    pillClass: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    catalogTab: 'tab:es',
    catalogLabel: 'Catálogo Español',
  },
  de: {
    badge: 'DEUTSCH',
    pillClass: 'border-sky-400/45 bg-sky-500/15 text-sky-200',
    catalogTab: 'tab:de',
    catalogLabel: 'Deutscher Katalog',
  },
  fr: {
    badge: 'FRANÇAIS',
    pillClass: 'border-indigo-400/45 bg-indigo-500/15 text-indigo-200',
    catalogTab: 'tab:fr',
    catalogLabel: 'Catalogue Français',
  },
};

/**
 * Renders language-grouped book rows in strict EN -> ES -> DE -> FR order.
 * Respects the global languageFilter (All shows every supplied row; single language shows only that row).
 */
export const SeriesLanguageRowsSection: React.FC<SeriesLanguageRowsSectionProps> = ({
  variant,
  eyebrow,
  heading,
  description,
  rows,
  onNavigate,
  onInspectBook,
}) => {
  const { languageFilter, setLanguageFilter, uiCopy, localizeAmazonUrl } = useLanguageFilter();
  const styles = VARIANT_STYLES[variant];

  const visibleRows = rows
    .filter((row) => matchesLanguageFilter(row.lang, languageFilter))
    .map((row) => ({
      ...row,
      books: row.bookIds
        .map((id) => FICTION_CATALOG.find((b) => b.id === id))
        .filter((b): b is FictionTitle => Boolean(b)),
    }))
    .filter((row) => row.books.length > 0);

  if (visibleRows.length === 0) return null;

  return (
    <section
      aria-label={heading || 'International Editions'}
      className={`${styles.sectionBorder} ${styles.sectionBg} py-12 sm:py-14`}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {(heading || eyebrow) && (
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              {eyebrow && (
                <p
                  className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] ${styles.eyebrowText}`}
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </p>
              )}
              {heading && (
                <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                  {heading}
                </h2>
              )}
              {description && (
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
                  {description}
                </p>
              )}
            </div>
            {languageFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setLanguageFilter('all')}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/60 hover:text-white cursor-pointer whitespace-nowrap"
              >
                <span>{uiCopy.actions.switchToAllLanguages}</span>
              </button>
            )}
          </div>
        )}

        <div className="space-y-10">
          {visibleRows.map((row) => {
            const meta = LANG_META[row.lang];
            const gridColsClass =
              row.columns === 4
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

            return (
              <div key={`${row.lang}-${row.label}`}>
                {/* Row Language Header */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${styles.rowHeaderBorder}`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider ${meta.pillClass}`}
                    >
                      {meta.badge}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {row.label}
                    </h3>
                    <span className="text-xs text-zinc-400">
                      · {row.subLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {row.note && (
                      <span className="font-mono text-[11px] text-zinc-400">
                        {row.note}
                      </span>
                    )}
                    {row.lang !== 'en' && (
                      <button
                        type="button"
                        onClick={() => onNavigate('fiction', meta.catalogTab)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{meta.catalogLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Uniform Cover-First Book Grid */}
                <div className={`mt-5 grid gap-6 ${gridColsClass}`}>
                  {row.books.map((book) => {
                    const bnUrl = getBarnesAndNobleUrl(book);
                    return (
                      <article
                        key={book.id}
                        className={`flex flex-col justify-between rounded-lg border p-4 transition-all duration-200 hover:-translate-y-0.5 ${styles.cardBorder} ${styles.cardBg}`}
                      >
                        <div>
                          {/* Full Uncropped 2:3 Portrait Cover */}
                          <button
                            type="button"
                            onClick={() => onInspectBook(book)}
                            aria-label={`${uiCopy.actions.lookInside}: ${book.title}`}
                            className={`group block w-full overflow-hidden rounded-[2px] border p-2 transition-colors cursor-pointer ${styles.coverFrameBg}`}
                          >
                            <div className="aspect-[2/3] w-full overflow-hidden">
                              <img
                                src={resolveAssetUrl(book.imageUrl)}
                                alt={book.coverAlt || `${book.title} — ${book.subtitle || book.seriesLabel}`}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                            </div>
                          </button>

                          <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                            <span
                              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${meta.pillClass}`}
                            >
                              {meta.badge}
                            </span>
                            <span className="font-mono text-zinc-300">
                              {book.bookNumber}
                            </span>
                          </div>

                          <h4 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                            {book.title}
                          </h4>
                          {book.subtitle && (
                            <p className="mt-1 text-xs text-zinc-300 line-clamp-2">
                              {book.subtitle}
                            </p>
                          )}
                          {book.isbn && (
                            <p className={`mt-2 font-mono text-[11px] tabular-nums ${styles.isbnText}`}>
                              ISBN {book.isbn}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                          <button
                            type="button"
                            onClick={() => onInspectBook(book)}
                            className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${styles.accentButton}`}
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{uiCopy.actions.lookInside}</span>
                          </button>
                          {book.amazonUrl && (
                            <a
                              href={localizeAmazonUrl(book.amazonUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex min-h-[38px] items-center justify-center gap-1 rounded-md border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${styles.secondaryButton}`}
                            >
                              <span>Amazon</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                          {bnUrl && (
                            <a
                              href={bnUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-md border border-emerald-400/45 bg-emerald-500/12 px-2.5 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/22 transition-colors whitespace-nowrap"
                            >
                              <span>B&amp;N</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface ColoringCompanionSpec {
  lang: SeriesLanguageCode;
  comicId: string;
  fictionId?: string;
}

interface SeriesColoringCompanionsRowProps {
  variant: SeriesRowVariant;
  eyebrow?: string;
  heading: string;
  description: string;
  companions: [
    ColoringCompanionSpec,
    ColoringCompanionSpec,
    ColoringCompanionSpec,
    ColoringCompanionSpec,
  ];
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectFiction?: (book: FictionTitle) => void;
  extraAction?: React.ReactNode;
}

/**
 * Renders all 4 Official Coloring Companions side-by-side in strict EN -> ES -> DE -> FR order.
 * Respects global languageFilter (All shows all 4 in a 4-column row; single language shows that language).
 */
export const SeriesColoringCompanionsRow: React.FC<SeriesColoringCompanionsRowProps> = ({
  variant,
  eyebrow = 'Official Coloring Companions · EN → ES → DE → FR',
  heading,
  description,
  companions,
  onNavigate,
  onInspectFiction,
  extraAction,
}) => {
  const { languageFilter, uiCopy, localizeAmazonUrl, formatLocalPrice } = useLanguageFilter();
  const styles = VARIANT_STYLES[variant];

  const items = companions
    .filter((c) => matchesLanguageFilter(c.lang, languageFilter))
    .map((c) => ({
      ...c,
      comic: COMICS_CATALOG.find((item) => item.id === c.comicId),
      fiction: c.fictionId
        ? FICTION_CATALOG.find((item) => item.id === c.fictionId)
        : undefined,
    }))
    .filter((c): c is typeof c & { comic: ComicTitle } => Boolean(c.comic));

  if (items.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className={`${styles.sectionBorder} ${styles.sectionBg} py-12 sm:py-14`}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] ${styles.eyebrowText}`}
            >
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
              {description}
            </p>
          </div>
          {extraAction && <div className="shrink-0">{extraAction}</div>}
        </div>

        <div
          className={`mt-7 grid gap-5 ${
            items.length === 1
              ? 'max-w-sm grid-cols-1'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {items.map(({ lang, comic, fiction }) => {
            const meta = LANG_META[lang];
            const buyUrl = comic.amazonUrl || comic.directPrintUrl || fiction?.amazonUrl;
            const bnUrl = getBarnesAndNobleUrl({
              amazonUrl: buyUrl,
              isbn: comic.isbn || fiction?.isbn,
            });
            const canInspect = Boolean(fiction && onInspectFiction);

            return (
              <article
                key={comic.id}
                className={`flex flex-col justify-between rounded-lg border p-4 transition-all duration-200 hover:-translate-y-0.5 ${styles.cardBorder} ${styles.cardBg}`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      if (comic.showcaseView) {
                        onNavigate(comic.showcaseView);
                      } else if (canInspect && fiction && onInspectFiction) {
                        onInspectFiction(fiction);
                      } else if (buyUrl) {
                        window.open(localizeAmazonUrl(buyUrl), '_blank', 'noopener,noreferrer');
                      }
                    }}
                    aria-label={`View ${comic.title}`}
                    className={`group block w-full overflow-hidden rounded-[2px] border p-2 transition-colors cursor-pointer ${styles.coverFrameBg}`}
                  >
                    <div className="aspect-[17/22] w-full overflow-hidden">
                      <img
                        src={resolveAssetUrl(comic.imageUrl)}
                        alt={`${comic.title} — ${meta.badge} Official Coloring Companion Cover`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${meta.pillClass}`}
                    >
                      {meta.badge}
                    </span>
                    {comic.price && (
                      <span className="font-mono text-[11px] font-semibold text-zinc-300 tabular-nums">
                        {formatLocalPrice(`$${comic.price.toFixed(2)}`)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-white">
                    {comic.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
                    {comic.subtitle}
                  </p>
                  {comic.isbn && (
                    <p className={`mt-2 font-mono text-[11px] tabular-nums ${styles.isbnText}`}>
                      ISBN {comic.isbn}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                  {buyUrl ? (
                    <a
                      href={localizeAmazonUrl(buyUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${styles.accentButton}`}
                    >
                      <span>Amazon</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : canInspect && fiction && onInspectFiction ? (
                    <button
                      type="button"
                      onClick={() => onInspectFiction(fiction)}
                      className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${styles.accentButton}`}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{uiCopy.actions.lookInside}</span>
                    </button>
                  ) : null}

                  {comic.showcaseView && (
                    <button
                      type="button"
                      onClick={() => onNavigate(comic.showcaseView!)}
                      className={`inline-flex min-h-[36px] items-center justify-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${styles.secondaryButton}`}
                    >
                      <span>Spreads</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}

                  {!comic.showcaseView && buyUrl && canInspect && fiction && onInspectFiction && (
                    <button
                      type="button"
                      onClick={() => onInspectFiction(fiction)}
                      className={`inline-flex min-h-[36px] items-center justify-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${styles.secondaryButton}`}
                    >
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  )}

                  {bnUrl && (
                    <a
                      href={bnUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-md border border-emerald-400/45 bg-emerald-500/12 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/22 transition-colors whitespace-nowrap"
                    >
                      <span>B&amp;N</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
