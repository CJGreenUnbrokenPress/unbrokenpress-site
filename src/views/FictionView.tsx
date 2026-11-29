import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CreditCard, ExternalLink, Headphones } from 'lucide-react';
import {
  FICTION_CATALOG,
  FictionTitle,
  PREQUEL_CHRONICLES,
  STUDIO_INFO,
  UNBROKEN_ROADMAP,
  ViewId,
} from '../data/catalogData';
import { GILDED_LEDGER_BOOKS } from '../data/gildedLedgerData';
import { BookCoverArt } from '../components/BookCoverArt';
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';

interface SavedFictionPrefs {
  seriesFilter?: SeriesFilter;
  selectedRoadmapNum?: number;
}

interface FictionViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: FictionTitle) => void;
  onPreOrderBook: (book: FictionTitle) => void;
}

type SeriesFilter = 'all' | 'unbroken-mark' | 'sister-sagas' | 'translations';

const SERIES_TABS: { id: SeriesFilter; label: string }[] = [
  { id: 'all', label: 'All Fiction Worlds' },
  { id: 'unbroken-mark', label: 'The Unbroken Mark' },
  { id: 'sister-sagas', label: 'The Gilded Ledger' },
  { id: 'translations', label: 'Edición en Español' },
];

export const FictionView: React.FC<FictionViewProps> = ({
  onNavigate,
  onInspectBook,
  onPreOrderBook,
}) => {
  const savedFiction = getJsonCookie<SavedFictionPrefs>(COOKIE_NAMES.fictionPrefs, {});
  const [seriesFilter, setSeriesFilter] = useState<SeriesFilter>(
    savedFiction.seriesFilter === 'unbroken-mark' ||
      savedFiction.seriesFilter === 'sister-sagas' ||
      savedFiction.seriesFilter === 'translations'
      ? savedFiction.seriesFilter
      : 'all'
  );
  const [selectedRoadmapNum, setSelectedRoadmapNum] = useState<number>(
    typeof savedFiction.selectedRoadmapNum === 'number' &&
      savedFiction.selectedRoadmapNum >= 1 &&
      savedFiction.selectedRoadmapNum <= UNBROKEN_ROADMAP.length
      ? savedFiction.selectedRoadmapNum
      : 4
  );
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    setJsonCookie(
      COOKIE_NAMES.fictionPrefs,
      { seriesFilter, selectedRoadmapNum },
      90
    );
  }, [seriesFilter, selectedRoadmapNum]);

  const filteredBooks = useMemo(() => {
    if (seriesFilter === 'all') return FICTION_CATALOG;
    return FICTION_CATALOG.filter((b) => b.series === seriesFilter);
  }, [seriesFilter]);

  const activeRoadmap =
    UNBROKEN_ROADMAP.find((r) => r.number === selectedRoadmapNum) ||
    UNBROKEN_ROADMAP[3];

  const handleRoadmapInspect = (bookId?: string) => {
    if (!bookId) return;
    const found = FICTION_CATALOG.find((b) => b.id === bookId);
    if (found) onInspectBook(found);
  };

  return (
    <div className="bg-[#0C0D10] text-zinc-100">
      {/* Header */}
      <section className="border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-amber-400">
            Unbroken Press Flagship Imprint
          </p>
          <h1 className="mt-4 w-full text-center font-display text-[clamp(2.25rem,5.6vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Fiction &amp; Worlds Where</span>
            <span className="block text-amber-400">Magic Obeys Thermodynamics.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-base italic leading-relaxed text-zinc-200 sm:text-lg">
            Working-class dark fantasy (<strong className="not-italic text-white">The Unbroken Mark</strong>), gaslamp industrial LitRPG (<strong className="not-italic text-white">The Gilded Ledger</strong>), and Spanish editions (<strong className="not-italic text-white">La Marca Firme</strong>)—built on real structural tension, conserved energy, and solidarity under load.
          </p>

          {/* Interactive Series Filter Tabs */}
          <div className="mx-auto mt-8 flex w-fit flex-wrap items-center justify-center gap-1.5 rounded-md border border-white/10 bg-[#13151B] p-1.5">
            {SERIES_TABS.map((tab) => {
              const active = seriesFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSeriesFilter(tab.id)}
                  className={`rounded px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-zinc-950'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="border-b border-white/10 py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Dedicated 2027 Trilogy Showcase Feature Strip for The Gilded Ledger */}
          {(seriesFilter === 'all' || seriesFilter === 'sister-sagas') && (
            <div className="mb-10 overflow-hidden rounded-sm border border-[#C99E4C]/45 bg-gradient-to-br from-[#161C24] via-[#0D1117] to-[#161C24] p-6 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#C99E4C]">
                    NORTHERN CAPITALIST ARC · TRILOGY LAUNCHING SPRING–FALL 2027
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-wide text-[#F4F1EA] sm:text-3xl">
                    THE GILDED LEDGER — Complete Series Showcase
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F4F1EA]/80">
                    Explore all three 100,000-word volumes (<em className="text-[#E8C97E]">Velvet and Iron</em>, <em className="text-[#E8C97E]">The Siphon War</em>, and <em className="text-[#E8C97E]">The Sovereign Ledger</em>), registered Bowker ISBN-13s, hard-physics LitRPG progression to Level 7, Minu-Grund vertical strata, Cinder Syndicate dossiers, and the cross-series convergence with <em className="text-[#E8C97E]">The Unbroken Mark</em>.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('gilded-ledger')}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#C99E4C] px-5 py-2.5 text-xs font-bold text-[#0D1117] transition-colors hover:bg-[#DFB968] cursor-pointer whitespace-nowrap"
                    >
                      <span>Enter The Gilded Ledger Showcase</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-[11px] text-[#38BDF8] tabular-nums">
                      Mar 26 · Jun 21 · Sep 3, 2027
                    </span>
                  </div>
                </div>

                {/* Uncropped 3-Cover Preview Strip */}
                <div className="grid grid-cols-3 gap-3 lg:col-span-5">
                  {GILDED_LEDGER_BOOKS.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onNavigate('gilded-ledger', book.id)}
                      aria-label={`Open ${book.title} in The Gilded Ledger showcase`}
                      className="group overflow-hidden rounded-[2px] border border-[#C99E4C]/35 bg-[#0D1117] p-1 transition-transform duration-200 hover:-translate-y-1 hover:border-[#C99E4C] cursor-pointer"
                    >
                      <div className="aspect-[3/4] w-full bg-[#0D1117]">
                        <img
                          src={book.coverUrl}
                          alt={book.coverAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="group flex flex-col justify-between rounded-md border border-white/10 bg-[#14161B] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/40"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onInspectBook(book)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
                    aria-label={`Look inside ${book.title}`}
                  >
                    <BookCoverArt
                      title={book.title}
                      subtitle={book.subtitle}
                      kicker={`${book.seriesLabel} · ${book.bookNumber}`}
                      author="C.J. Green"
                      imageUrl={book.imageUrl}
                      isFinishedCover={book.isFinishedCover}
                      variant={book.coverStyle}
                    />
                  </button>

                  {/* Clean unboxed metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-amber-400">
                    <span>{book.seriesLabel}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="text-zinc-300">{book.status}</span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-semibold text-white">
                    {book.title}
                  </h2>
                  <p className="mt-1 text-xs italic text-zinc-400">
                    {book.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 line-clamp-3">
                    {book.synopsis}
                  </p>

                  <p className="mt-3 text-xs text-zinc-400">
                    {book.formats.join(' · ')}
                    {book.narrator ? ` (Narrated by ${book.narrator})` : ''}
                  </p>
                  {book.isbn && (
                    <p className="mt-1 font-mono text-[11px] tabular-nums text-zinc-500">
                      ISBN {book.isbn}
                      {book.asin ? ` · ASIN ${book.asin}` : ''}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onInspectBook(book)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-300 whitespace-nowrap hover:bg-amber-500/20 transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Look Inside &amp; Excerpt</span>
                  </button>

                  {book.amazonUrl ? (
                    <a
                      href={book.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors"
                    >
                      <span>Amazon</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : book.directPreOrder ? (
                    <button
                      type="button"
                      onClick={() => onPreOrderBook(book)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pre-Order (${book.directPreOrder.paperbackPrice.toFixed(2)}+)</span>
                    </button>
                  ) : null}

                  {book.audibleUrl && (
                    <a
                      href={book.audibleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Listen to ${book.title} on Audible`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-zinc-300 hover:border-amber-400/50 hover:text-amber-300 transition-colors"
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 10-Book Rapid-Release Timeline Roadmap */}
      <section className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-amber-400">
                The Unbroken Mark · 10-Book Rapid-Release Architecture
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Complete Release Roadmap Through September 2027
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Select any installment below to inspect its structural arc.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-5 lg:grid-cols-10">
            {UNBROKEN_ROADMAP.map((entry) => {
              const selected = entry.number === selectedRoadmapNum;
              return (
                <button
                  key={entry.number}
                  type="button"
                  onClick={() => setSelectedRoadmapNum(entry.number)}
                  className={`flex flex-col items-start rounded-md border p-3 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-amber-400 bg-amber-500/15 text-white'
                      : 'border-white/10 bg-[#14161B] text-zinc-300 hover:border-white/25'
                  }`}
                >
                  <span className="font-mono text-xs tabular-nums text-amber-400">
                    #{String(entry.number).padStart(2, '0')}
                  </span>
                  <span className="mt-1.5 line-clamp-2 text-xs font-semibold leading-snug">
                    {entry.title}
                  </span>
                  <span className="mt-2 font-mono text-[10px] text-zinc-400">
                    {entry.releaseWindow}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Roadmap Inspector Panel */}
          <div className="mt-5 flex flex-col gap-5 rounded-md border border-white/10 bg-[#14161B] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono tabular-nums text-amber-400">
                  Book {activeRoadmap.number} of 10
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-200">{activeRoadmap.status}</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="font-mono text-zinc-400">{activeRoadmap.releaseWindow}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {activeRoadmap.title}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-300">
                Core Arc: {activeRoadmap.focus}
              </p>
              {activeRoadmap.isbns && (
                <p className="mt-2 font-mono text-xs tabular-nums text-zinc-400">
                  Registered Bowker ISBNs: {activeRoadmap.isbns}
                </p>
              )}
            </div>

            {activeRoadmap.bookId ? (
              <button
                type="button"
                onClick={() => handleRoadmapInspect(activeRoadmap.bookId)}
                className="inline-flex items-center gap-2 self-start rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer sm:self-center"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Open Excerpt &amp; Retail Links</span>
              </button>
            ) : (
              <span className="text-xs text-zinc-400">
                Manuscript locked in rapid-release production schedule.
              </span>
            )}
          </div>

          {/* Free Founding Crew Prequel Chronicles (Reader Magnet at unbrokenpress.com/spill) */}
          <div className="mt-12 rounded-md border border-amber-500/25 bg-[#14161B] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-amber-400">
                  Free Reader Circle Archive · {STUDIO_INFO.readerMagnetDisplay}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                  Free Founding Crew Prequel Chronicles
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
                  Download all six standalone prequel chronicles from the Chainbreak Archive free through the Unbroken Reader Circle—or unlock them by winning campaigns in <em className="text-amber-200">The Living Arch™: War for the World Engines</em>.
                </p>
              </div>
              <a
                href={STUDIO_INFO.readerMagnetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-md bg-amber-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors sm:self-auto"
              >
                <span>Claim Free Prequels at {STUDIO_INFO.readerMagnetDisplay}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-3">
              {PREQUEL_CHRONICLES.map((story, idx) => (
                <div
                  key={story.title}
                  className="rounded border border-white/10 bg-[#0E1015] p-4"
                >
                  <p className="font-mono text-[11px] text-amber-400">
                    PREQUEL 0{idx + 1}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    {story.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{story.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
