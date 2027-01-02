/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { ArrowRight, BookOpen, Download, ExternalLink, Headphones, Play } from 'lucide-react';
import {
  CLANKER_COMPANION_GUIDES,
  FictionTitle,
  NONFICTION_CATALOG,
  NonFictionTitle,
  STUDIO_INFO,
  ViewId,
  WHITEBOARD_EPISODES,
} from '../data/catalogData';
import {
  CLANKER_COLORING_SAMPLE_PDF_URL,
} from '../data/clankerColoringData';
import { BookCoverArt } from '../components/BookCoverArt';
import { DisclosurePanel } from '../components/DisclosurePanel';
import {
  SeriesColoringCompanionsRow,
  SeriesLanguageRowsSection,
} from '../components/SeriesLanguageRows';
import { useLanguageFilter } from '../context/LanguageFilterContext';
import { getBarnesAndNobleUrl } from '../utils/regionalStore';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface NonFictionViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: NonFictionTitle) => void;
  onInspectFiction?: (book: FictionTitle) => void;
}

export const NonFictionView: React.FC<NonFictionViewProps> = ({
  onNavigate,
  onInspectBook,
  onInspectFiction,
}) => {
  const {
    languageFilter,
    setLanguageFilter,
    showEnglish,
    uiCopy,
    localizeAmazonUrl,
  } = useLanguageFilter();

  return (
    <div className="bg-[#0E1014] text-zinc-100">
      {/* Editorial Charcoal & Whiteboard Header */}
      <section className="border-b border-white/10 bg-whiteboard-grid py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-yellow-300">
            {languageFilter === 'es'
              ? 'Serie ¡Hey Clanker! · Divulgación Científica e IA en Español'
              : languageFilter === 'de'
                ? 'Hey Clanker! Reihe · KI-Sachbuch & Wissenschaft auf Deutsch'
                : languageFilter === 'fr'
                  ? 'La Série Clanker · Essais, Sciences & IA en Français'
                  : 'The Clanker Series · Pop-Science & Cultural Commentary'}
          </p>
          <h1 className="mt-3 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">
              {languageFilter === 'es'
                ? 'Neurociencia y Realidad de Cocina.'
                : languageFilter === 'de'
                  ? 'Hirnforschung & Küchenrealität.'
                  : languageFilter === 'fr'
                    ? 'Science Claire et Bon Sens.'
                    : 'Brain Science & Kitchen Reality.'}
            </span>
            <span className="block text-yellow-300">
              {languageFilter === 'es'
                ? 'Cero Esnobismo Académico.'
                : languageFilter === 'de'
                  ? 'Null akademischer Dünkel.'
                  : languageFilter === 'fr'
                    ? 'Zéro Jargon Creux.'
                    : 'Zero Academic Snobbery.'}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
            {languageFilter === 'es'
              ? 'Biología clara, 25 años de experiencia en cocinas y diálogos socráticos sin filtros con Gemini AI desde Phoenix.'
              : languageFilter === 'de'
                ? 'Klare Biologie, 25 Jahre Küchenerfahrung und ungefilterte sokratische KI-Gespräche mit Gemini AI aus Phoenix.'
                : languageFilter === 'fr'
                  ? 'Vingt-cinq ans d’expérience de terrain et des dialogues socratiques sans filtre sur l’IA, le travail et l’esprit critique par CJ GREEN & GEMINI.'
                  : 'Plain-English biology, restaurant-line perspective, and unfiltered AI cross-examinations from Phoenix’s science bench.'}
          </p>
        </div>
      </section>

      {/* ===================================================================
          ROW 1: ENGLISH — THE CLANKER SERIES (BOOKS 1–3)
      =================================================================== */}
      {showEnglish && (
      <section className="border-b border-white/10 py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-amber-200">
                  ENGLISH
                </span>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-yellow-300">
                  Read in Order · Books 1–3
                </p>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                The Clanker Series — English Editions
              </h2>
            </div>
            <p className="max-w-md text-xs text-zinc-400 sm:text-sm">
              By CJ GREEN &amp; GEMINI · Registered Bowker ISBN-13 editions across Kindle, Paperback, Hardcover, and Audiobook.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {NONFICTION_CATALOG.map((book) => {
            const accentText =
              book.accent === 'yellow'
                ? 'text-yellow-300'
                : book.accent === 'cyan'
                  ? 'text-sky-300'
                  : 'text-amber-300';

            const coverVariant =
              book.accent === 'yellow'
                ? 'clanker-yellow'
                : book.accent === 'cyan'
                  ? 'clanker-cyan'
                  : 'clanker-amber';

            return (
              <article
                key={book.id}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#15181F] p-5 transition-colors hover:border-yellow-300/50"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onInspectBook(book)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-yellow-300"
                    aria-label={`Read excerpt from ${book.title}`}
                  >
                    <BookCoverArt
                      title={book.title}
                      subtitle={book.subtitle}
                      kicker={`The Clanker Series · ${book.bookNumber}`}
                      author={book.author}
                      imageUrl={book.imageUrl}
                      isFinishedCover={book.isFinishedCover}
                      variant={coverVariant}
                    />
                  </button>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold ${accentText}`}>
                      {book.bookNumber}
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                      {book.status}
                    </span>
                    {book.accolade && (
                      <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                        ★ {book.accolade}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                    {book.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 line-clamp-3">
                    {book.subtitle}
                  </p>

                  {/* Progressive Disclosure: Synopsis, Key Takeaways & ISBNs */}
                  <DisclosurePanel
                    label="Synopsis, Takeaways & ISBNs"
                    variant="dark"
                    className="mt-4"
                    triggerClassName="w-full"
                  >
                    <div className="space-y-3 rounded-md border border-white/10 bg-[#0D1016] p-3.5">
                      <p className="text-xs leading-relaxed text-zinc-300">
                        {book.synopsis}
                      </p>
                      <div className="space-y-2 border-t border-white/10 pt-3">
                        {book.keyTakeaways.map((point, idx) => (
                          <div key={idx} className="text-xs leading-relaxed text-zinc-300">
                            <span className={`font-mono font-semibold ${accentText}`}>
                              0{idx + 1}.{' '}
                            </span>
                            {point}
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-white/10 pt-2.5 text-[11px] text-zinc-400">
                        <p>By {book.author} · {book.formats.join(' · ')}</p>
                        {book.isbn && (
                          <p className="mt-1 font-mono tabular-nums text-amber-200">
                            PB ISBN {book.isbn}
                            {book.asin ? ` · ASIN ${book.asin}` : ''}
                          </p>
                        )}
                      </div>
                    </div>
                  </DisclosurePanel>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <a
                    href={localizeAmazonUrl(book.amazonUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md bg-yellow-300 px-3 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-yellow-200 transition-colors"
                  >
                    <span>Amazon</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {(() => {
                    const bnUrl = getBarnesAndNobleUrl(book);
                    if (!bnUrl) return null;
                    return (
                      <a
                        href={bnUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-emerald-400/50 bg-emerald-500/12 px-3 py-2 text-xs font-semibold text-emerald-200 whitespace-nowrap hover:bg-emerald-500/22 transition-colors"
                      >
                        <span>B&amp;N</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    );
                  })()}

                  <button
                    type="button"
                    onClick={() => onInspectBook(book)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-100 whitespace-nowrap hover:border-yellow-300/60 hover:text-yellow-200 transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Excerpt</span>
                  </button>

                  {book.audiobookUrl && (
                    <a
                      href={book.audiobookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-md border border-[#F5C451]/60 bg-[#F5C451]/15 px-3 py-1.5 text-xs font-bold text-[#F5C451] whitespace-nowrap hover:bg-[#F5C451]/25 transition-colors"
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{book.audiobookLabel || '2-Voice Audiobook (ElevenReader)'}</span>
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
      )}

      {/* ===================================================================
          ROWS 2–4: INTERNATIONAL EDITIONS (ESPAÑOL → DEUTSCH → FRANÇAIS)
      =================================================================== */}
      <SeriesLanguageRowsSection
        variant="clanker"
        eyebrow="International Editions · Español → Deutsch → Français"
        heading="Hey Clanker! Around the World (Books 1–4)"
        description="Read Books 1–4 in strict reading order across Spanish, German, and French editions by CJ GREEN & GEMINI with registered Bowker ISBN-13s."
        rows={[
          {
            lang: 'es',
            label: 'Serie ¡Hey Clanker! — Español',
            subLabel: 'Libros 1–4',
            bookIds: [
              'trans-es-clanker-1',
              'trans-es-clanker-2',
              'trans-es-clanker-3',
              'trans-es-clanker-4',
            ],
            columns: 4,
          },
          {
            lang: 'de',
            label: 'Hey Clanker! Reihe — Deutsch',
            subLabel: 'Bände 1–4',
            bookIds: [
              'trans-de-clanker-1',
              'trans-de-clanker-2',
              'trans-de-clanker-3',
              'trans-de-clanker-4',
            ],
            columns: 4,
          },
          {
            lang: 'fr',
            label: 'La Série Clanker — Français',
            subLabel: 'Livres 1–4',
            bookIds: [
              'trans-fr-clanker-1',
              'trans-fr-clanker-2',
              'trans-fr-clanker-3',
              'trans-fr-clanker-4',
            ],
            columns: 4,
          },
        ]}
        onNavigate={onNavigate}
        onInspectBook={(book) =>
          onInspectFiction ? onInspectFiction(book) : onNavigate('fiction', book.id)
        }
      />

      {/* ===================================================================
          ROW 5: OFFICIAL COLORING COMPANIONS (EN → ES → DE → FR)
      =================================================================== */}
      <SeriesColoringCompanionsRow
        variant="clanker"
        eyebrow="Official Coloring Companions · EN → ES → DE → FR"
        heading="Hey Clanker! Official Workshop & Science Coloring Companion — All 4 Languages"
        description="60 hands-on sunlit STEM workshop coloring spreads with 16-color crayon guides, Clanker, Mr. & Mrs. Green, Maya, Leo, and costumed rubber ducks — available in English, Spanish, German, and French."
        companions={[
          { lang: 'en', comicId: 'comp-clanker' },
          { lang: 'es', comicId: 'comp-clanker-es', fictionId: 'trans-es-clanker-coloring' },
          { lang: 'de', comicId: 'comp-clanker-de', fictionId: 'trans-de-clanker-coloring' },
          { lang: 'fr', comicId: 'comp-clanker-fr', fictionId: 'trans-fr-clanker-coloring' },
        ]}
        onNavigate={onNavigate}
        onInspectFiction={(book) =>
          onInspectFiction ? onInspectFiction(book) : onNavigate('fiction', book.id)
        }
        extraAction={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('clanker-coloring')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-yellow-300/50 bg-yellow-300/15 px-3.5 py-1.5 text-xs font-bold text-yellow-200 hover:bg-yellow-300/25 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore Spreads &amp; 15s Reel</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {CLANKER_COLORING_SAMPLE_PDF_URL && (
              <a
                href={CLANKER_COLORING_SAMPLE_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-200 hover:border-yellow-300/60 hover:text-white transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-yellow-300" aria-hidden="true" />
                <span>Free 10-Page PDF</span>
              </a>
            )}
          </div>
        }
      />

      {!showEnglish && (
        <section className="border-b border-white/10 bg-[#121620] py-8">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="max-w-2xl text-sm text-zinc-300">
              {uiCopy.labels.englishSeriesNoticeBody}
            </p>
            <button
              type="button"
              onClick={() => setLanguageFilter('all')}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-md bg-yellow-300 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-yellow-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{uiCopy.actions.switchToAllLanguages}</span>
            </button>
          </div>
        </section>
      )}

      {/* Companion Field Guides — Free Downloadable EPUB Trio (English) */}
      {showEnglish && (
      <section className="border-b border-white/10 py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div id="clanker-field-guides" className="scroll-mt-24 rounded-lg border border-amber-400/25 bg-[#121620] p-5 sm:p-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  Free Downloadable Companion Field Guides ($0.00) · CJ GREEN
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                  The Clanker Series Companion Field Guides
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('vault')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer whitespace-nowrap"
              >
                <span>Open Full 25-Book Free Vault</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CLANKER_COMPANION_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D1017] p-4 transition-colors hover:border-amber-400/45"
                >
                  <div>
                    <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#090B10]">
                      <div className="aspect-[2/3] w-full">
                        <img
                          src={resolveAssetUrl(guide.imageUrl)}
                          alt={`${guide.title} — ${guide.subtitle} by CJ GREEN`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <span className="absolute right-2 top-2 rounded-full border border-emerald-300/70 bg-emerald-400 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E1013] shadow">
                        FREE · $0.00
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                      {guide.numberLabel} · {guide.pairedBook}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {guide.title}
                    </h3>
                    {guide.wordCount && (
                      <p className="mt-0.5 font-mono text-[11px] text-emerald-300">
                        {guide.wordCount}
                      </p>
                    )}
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {guide.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-3">
                    {guide.downloadUrl && (
                      <a
                        href={guide.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md bg-yellow-300 px-3.5 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-yellow-200 whitespace-nowrap"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Get Free Ebook via BookFunnel</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={localizeAmazonUrl(guide.ctaUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
                    >
                      <span>{guide.ctaLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* The Clanker Files — YouTube Whiteboard Series */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-sky-400/25 bg-[#131922] p-5 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Video Companion · YouTube
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl">
                  The Clanker Files Whiteboard Series
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Dry-erase markers, real science standards, and straight talk from <strong className="text-white">{STUDIO_INFO.youtubeHandle}</strong>.
                </p>
                <a
                  href={STUDIO_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap hover:bg-sky-300 transition-colors"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Watch on YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-7 divide-y divide-white/10 border-t border-white/10 pt-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                {WHITEBOARD_EPISODES.map((ep) => (
                  <a
                    key={ep.number}
                    href={STUDIO_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0 hover:text-sky-200 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-yellow-300">
                        Ep. {ep.number} · {ep.duration}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-white group-hover:text-sky-300 transition-colors">
                        {ep.title}
                      </h3>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-sky-300"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
