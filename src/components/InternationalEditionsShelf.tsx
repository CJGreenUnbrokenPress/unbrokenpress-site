/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { ArrowRight, BookOpen, Globe } from 'lucide-react';
import { FICTION_CATALOG, FictionTitle, ViewId } from '../data/catalogData';
import {
  getBookLanguage,
  matchesLanguageFilter,
  useLanguageFilter,
} from '../context/LanguageFilterContext';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

export type InternationalShelfVariant = 'ledger' | 'maritime' | 'clanker';

interface InternationalEditionsShelfProps {
  variant: InternationalShelfVariant;
  bookIds: string[];
  eyebrow: string;
  heading: string;
  description: string;
  esHeading?: string;
  esDescription?: string;
  deHeading?: string;
  deDescription?: string;
  frHeading?: string;
  frDescription?: string;
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: FictionTitle) => void;
}

const VARIANT_STYLES: Record<
  InternationalShelfVariant,
  {
    sectionBorder: string;
    sectionBg: string;
    cardBorder: string;
    cardBg: string;
    eyebrowText: string;
    accentButton: string;
    secondaryButton: string;
    coverBg: string;
    isbnText: string;
  }
> = {
  ledger: {
    sectionBorder: 'border-b border-[#2B3440]',
    sectionBg: 'bg-[#0D1117]',
    cardBorder: 'border-[#2B3440] hover:border-[#C99E4C]/70',
    cardBg: 'bg-[#161C24]',
    eyebrowText: 'text-[#C99E4C]',
    accentButton: 'bg-[#C99E4C] text-[#0D1117] hover:bg-[#DFB968]',
    secondaryButton:
      'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8] hover:bg-[#38BDF8]/20',
    coverBg: 'bg-[#0D1117] border-[#C99E4C]/30',
    isbnText: 'text-[#E8C97E]',
  },
  maritime: {
    sectionBorder: 'border-b border-[#22364A]',
    sectionBg: 'bg-[#071019]',
    cardBorder: 'border-[#22364A] hover:border-[#E59A38]/70',
    cardBg: 'bg-[#0E1A26]',
    eyebrowText: 'text-[#E59A38]',
    accentButton: 'bg-[#E59A38] text-[#071019] hover:bg-[#F5B759]',
    secondaryButton:
      'border-[#2B435B] bg-[#09131D] text-[#D2DFE9] hover:border-[#7FB0D6] hover:text-white',
    coverBg: 'bg-[#071019] border-[#22364A]',
    isbnText: 'text-[#F5B759]',
  },
  clanker: {
    sectionBorder: 'border-b border-white/10',
    sectionBg: 'bg-[#0E1014]',
    cardBorder: 'border-white/12 hover:border-yellow-300/55',
    cardBg: 'bg-[#15181F]',
    eyebrowText: 'text-yellow-300',
    accentButton: 'bg-yellow-300 text-zinc-950 hover:bg-yellow-200',
    secondaryButton:
      'border-white/15 bg-white/5 text-zinc-100 hover:border-yellow-300/60 hover:text-yellow-200',
    coverBg: 'bg-[#0B0D12] border-white/15',
    isbnText: 'text-amber-200',
  },
};

export const InternationalEditionsShelf: React.FC<InternationalEditionsShelfProps> = ({
  variant,
  bookIds,
  eyebrow,
  heading,
  description,
  esHeading,
  esDescription,
  deHeading,
  deDescription,
  frHeading,
  frDescription,
  onNavigate,
  onInspectBook,
}) => {
  const { languageFilter, setLanguageFilter, showSpanish, showGerman, showFrench, uiCopy } =
    useLanguageFilter();

  if (languageFilter === 'en') return null;

  const editions = bookIds
    .map((id) => FICTION_CATALOG.find((b) => b.id === id))
    .filter((b): b is FictionTitle => Boolean(b))
    .filter((b) => matchesLanguageFilter(getBookLanguage(b), languageFilter));

  if (editions.length === 0) return null;

  const styles = VARIANT_STYLES[variant];
  const activeEyebrow =
    languageFilter === 'es'
      ? uiCopy.labels.spanishEdition
      : languageFilter === 'de'
        ? uiCopy.labels.germanEdition
        : languageFilter === 'fr'
          ? uiCopy.labels.frenchEdition
          : eyebrow;
  const activeHeading =
    languageFilter === 'es'
      ? esHeading || heading
      : languageFilter === 'de'
        ? deHeading || heading
        : languageFilter === 'fr'
          ? frHeading || heading
          : heading;
  const activeDescription =
    languageFilter === 'es'
      ? esDescription || description
      : languageFilter === 'de'
        ? deDescription || description
        : languageFilter === 'fr'
          ? frDescription || description
          : description;

  return (
    <section
      aria-label={activeHeading}
      className={`${styles.sectionBorder} ${styles.sectionBg} py-12 sm:py-16`}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] ${styles.eyebrowText}`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeEyebrow}</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              {activeHeading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
              {activeDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {showSpanish && (
              <button
                type="button"
                onClick={() => onNavigate('fiction', 'tab:es')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20 cursor-pointer whitespace-nowrap"
              >
                <span>{uiCopy.actions.browseAllSpanish}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            {showGerman && (
              <button
                type="button"
                onClick={() => onNavigate('fiction', 'tab:de')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-sky-400/40 bg-sky-500/12 px-3 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/20 cursor-pointer whitespace-nowrap"
              >
                <span>{uiCopy.actions.browseAllGerman}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            {showFrench && (
              <button
                type="button"
                onClick={() => onNavigate('fiction', 'tab:fr')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-indigo-400/40 bg-indigo-500/12 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/20 cursor-pointer whitespace-nowrap"
              >
                <span>{uiCopy.actions.browseAllFrench}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            {(languageFilter === 'es' || languageFilter === 'de' || languageFilter === 'fr') && (
              <button
                type="button"
                onClick={() => setLanguageFilter('all')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/60 hover:text-white cursor-pointer whitespace-nowrap"
              >
                <span>{uiCopy.actions.switchToAllLanguages}</span>
              </button>
            )}
          </div>
        </div>

        <div
          className={`mt-8 grid grid-cols-1 gap-6 ${
            editions.length === 1 ? 'max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {editions.map((book) => {
            const isSpanish = book.id.startsWith('trans-es-');
            const isFrench = book.id.startsWith('trans-fr-');
            const langLabel = isSpanish ? 'ESPAÑOL' : isFrench ? 'FRANÇAIS' : 'DEUTSCH';
            const langBadgeClass = isSpanish
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
              : isFrench
                ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200'
                : 'border-sky-400/40 bg-sky-500/15 text-sky-200';
            const targetTab = isSpanish ? 'tab:es' : isFrench ? 'tab:fr' : 'tab:de';

            return (
              <article
                key={book.id}
                className={`grid grid-cols-1 gap-5 rounded-lg border p-5 transition-colors sm:grid-cols-12 sm:items-center ${styles.cardBorder} ${styles.cardBg}`}
              >
                <div className="mx-auto w-full max-w-[180px] sm:col-span-4 sm:mx-0 sm:max-w-none">
                  <button
                    type="button"
                    onClick={() => onInspectBook(book)}
                    aria-label={`${uiCopy.actions.lookInside}: ${book.title}`}
                    className={`group block w-full overflow-hidden rounded-[2px] border p-1 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer ${styles.coverBg}`}
                  >
                    <div className="aspect-[2/3] w-full overflow-hidden">
                      <img
                        src={resolveAssetUrl(book.imageUrl)}
                        alt={book.coverAlt || `${book.title} — ${book.subtitle || book.seriesLabel}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                </div>

                <div className="flex flex-col justify-between gap-4 sm:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider ${langBadgeClass}`}
                      >
                        {langLabel}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        {book.bookNumber}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-300">
                        · {book.status}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {book.title}
                    </h3>
                    {book.subtitle && (
                      <p className="mt-1 text-xs font-medium text-zinc-300">
                        {book.subtitle}
                      </p>
                    )}

                    <p className="mt-2.5 text-xs italic leading-relaxed text-zinc-200/90">
                      {book.tagline}
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 line-clamp-3">
                      {book.synopsis}
                    </p>

                    {book.isbns && book.isbns.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums">
                        {book.isbns.map((entry) => (
                          <span key={entry.value} className={styles.isbnText}>
                            {entry.label}: {entry.value}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onInspectBook(book)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${styles.accentButton}`}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{uiCopy.actions.lookInside}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('fiction', targetTab)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${styles.secondaryButton}`}
                    >
                      <span>
                        {isSpanish
                          ? 'Catálogo Español'
                          : isFrench
                            ? 'Catalogue Français'
                            : 'Deutscher Katalog'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
