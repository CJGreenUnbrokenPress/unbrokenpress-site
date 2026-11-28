import React from 'react';
import { ArrowRight, BookOpen, Download, ExternalLink, Play } from 'lucide-react';
import {
  NONFICTION_CATALOG,
  NonFictionTitle,
  STUDIO_INFO,
  ViewId,
  WHITEBOARD_EPISODES,
} from '../data/catalogData';
import {
  CLANKER_COLORING_COVER_URL,
  CLANKER_COLORING_META,
  CLANKER_COLORING_SAMPLE_PDF_URL,
} from '../data/clankerColoringData';
import { BookCoverArt } from '../components/BookCoverArt';

interface NonFictionViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: NonFictionTitle) => void;
}

export const NonFictionView: React.FC<NonFictionViewProps> = ({
  onNavigate,
  onInspectBook,
}) => {
  return (
    <div className="bg-[#0E1014] text-zinc-100">
      {/* Editorial Charcoal & Whiteboard Header */}
      <section className="border-b border-white/10 bg-whiteboard-grid py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-yellow-300">
            The Clanker Series · Pop-Science &amp; Cultural Commentary
          </p>
          <h1 className="mt-4 w-full text-center font-display text-[clamp(2.25rem,5.6vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Brain Science &amp; Kitchen Reality.</span>
            <span className="block text-yellow-300">Zero Academic Snobbery.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-base italic leading-relaxed text-zinc-200 sm:text-lg">
            Written by C.J. Green from the intersection of 25 years on high-volume restaurant lines and a decade teaching middle-school science in Phoenix. Plain English, sharp diagrams, and honest biology about fear, viral crazes, AI, and greed.
          </p>
        </div>
      </section>

      {/* 3-Book Clanker Series Showcase */}
      <section className="border-b border-white/10 py-14">
        <div className="mx-auto max-w-[1240px] space-y-8 px-4 sm:px-6 lg:px-8">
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
                className="grid grid-cols-1 gap-8 rounded-md border border-white/10 bg-[#15181F] p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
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
                </div>

                <div className="flex flex-col justify-between lg:col-span-9">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`font-semibold ${accentText}`}>
                        The Clanker Series · {book.bookNumber}
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="font-medium text-zinc-200">{book.status}</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="text-zinc-400">By {book.author}</span>
                      {book.isbn && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="font-mono tabular-nums text-zinc-400">
                            PB ISBN {book.isbn}
                          </span>
                        </>
                      )}
                      {book.accolade && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="font-semibold text-amber-300">
                            ★ {book.accolade}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {book.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-300">
                      {book.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {book.synopsis}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                      {book.keyTakeaways.map((point, idx) => (
                        <div key={idx} className="text-xs leading-relaxed text-zinc-300">
                          <span className={`font-mono font-semibold ${accentText}`}>
                            0{idx + 1}.{' '}
                          </span>
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="text-xs text-zinc-400">
                      {book.formats.join(' · ')}
                      {book.asin ? ` · ASIN ${book.asin}` : ''}
                    </span>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectBook(book)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-100 whitespace-nowrap hover:border-yellow-300/60 hover:text-yellow-200 transition-colors cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Read Excerpt</span>
                      </button>

                      <a
                        href={book.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-yellow-300 px-4 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-yellow-200 transition-colors"
                      >
                        <span>Order on Amazon</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Featured Official Companion: Hey Clanker! Workshop & Science Coloring Companion */}
          <article className="grid grid-cols-1 gap-8 rounded-md border-2 border-[#FCC224]/50 bg-gradient-to-br from-[#0E224A] via-[#153166] to-[#0E224A] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <button
                type="button"
                onClick={() => onNavigate('clanker-coloring')}
                className="group block w-full overflow-hidden rounded-sm border border-[#FCC224]/50 bg-[#0B1A3A] p-1.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FCC224]"
                aria-label="Open Hey Clanker! The Official Workshop & Science Coloring Companion showcase"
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

            <div className="flex flex-col justify-between lg:col-span-9">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-[#FCC224]">
                    OFFICIAL WORKSHOP &amp; COLORING COMPANION
                  </span>
                  <span aria-hidden="true" className="text-[#C8A987]/50">•</span>
                  <span className="font-medium text-[#FEF5DA]">
                    8.5&quot; x 11&quot; Trade Paperback • 126 Pages • $14.99 USD
                  </span>
                  <span aria-hidden="true" className="text-[#C8A987]/50">•</span>
                  <span className="font-mono tabular-nums text-[#C8A987]">
                    Print ISBN-13: {CLANKER_COLORING_META.isbn13}
                  </span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-bold text-[#FCC224] sm:text-3xl">
                  {CLANKER_COLORING_META.title}
                </h2>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-white">
                  {CLANKER_COLORING_META.subtitle}
                </p>
                <p className="mt-3.5 text-sm leading-relaxed text-[#FEF5DA]/90">
                  {CLANKER_COLORING_META.shortHook}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#C8A987]/25 pt-5 sm:grid-cols-3">
                  <div className="text-xs leading-relaxed text-[#FEF5DA]">
                    <span className="font-mono font-bold text-[#FCC224]">01. </span>
                    60 mirrored story guides and crisp zero-shading coloring plates on 70lb bright white paper.
                  </div>
                  <div className="text-xs leading-relaxed text-[#FEF5DA]">
                    <span className="font-mono font-bold text-[#FCC224]">02. </span>
                    Engineered around a classic 16-color box of crayons with palette chips on every spread.
                  </div>
                  <div className="text-xs leading-relaxed text-[#FEF5DA]">
                    <span className="font-mono font-bold text-[#FCC224]">03. </span>
                    Includes family, homeschool, and single-classroom photocopy permission plus a Master Builder Certificate.
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C8A987]/25 pt-5">
                <span className="text-xs text-[#C8A987]">
                  Ages 8 to 12 • Grades 3 to 8 • By C. J. Green
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  {CLANKER_COLORING_SAMPLE_PDF_URL && (
                    <a
                      href={CLANKER_COLORING_SAMPLE_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#C8A987]/55 bg-[#0B1A3A] px-4 py-2 text-xs font-semibold text-[#FEF5DA] whitespace-nowrap hover:border-[#FCC224] hover:text-white transition-colors"
                    >
                      <Download className="h-3.5 w-3.5 text-[#FCC224]" aria-hidden="true" />
                      <span>Free 10-Page Sample PDF</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onNavigate('clanker-coloring')}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#FCC224] px-4 py-2 text-xs font-bold text-[#0E224A] whitespace-nowrap hover:bg-[#FDE047] transition-colors cursor-pointer"
                  >
                    <span>Explore Showcase &amp; Sample Spreads</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* The Clanker Files — YouTube Whiteboard Series */}
      <section className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-md border border-sky-400/25 bg-[#131922] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-sky-300">
                  Video Companion · YouTube Whiteboard Series
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                  The Clanker Files on YouTube
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Dry-erase markers, real science standards, and straight talk from <strong className="text-white">{STUDIO_INFO.youtubeHandle}</strong>. Every episode unpacks one human quirk, thermodynamic law, or cultural craze right on the classroom board.
                </p>
                <a
                  href={STUDIO_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap hover:bg-sky-300 transition-colors"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Watch on YouTube ({STUDIO_INFO.youtubeHandle})</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-7 divide-y divide-white/10 border-t border-white/10 lg:border-t-0 lg:border-l lg:pl-8">
                {WHITEBOARD_EPISODES.map((ep) => (
                  <a
                    key={ep.number}
                    href={STUDIO_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0 hover:text-sky-200 transition-colors"
                  >
                    <div>
                      <p className="text-xs font-mono text-yellow-300">
                        Episode {ep.number} · {ep.duration}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                        {ep.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {ep.topic}
                      </p>
                    </div>
                    <ExternalLink
                      className="mt-1 h-4 w-4 shrink-0 text-zinc-500 group-hover:text-sky-300"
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
