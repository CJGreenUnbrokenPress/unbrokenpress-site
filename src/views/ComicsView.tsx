/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { ArrowRight, BookOpen, Download } from 'lucide-react';
import { COMICS_CATALOG, ComicTitle, ViewId } from '../data/catalogData';
import { BookCoverArt, CoverVariant } from '../components/BookCoverArt';
import { DisclosurePanel } from '../components/DisclosurePanel';

interface ComicsViewProps {
  onOpenReader: (comic: ComicTitle) => void;
  onNavigate?: (view: ViewId, itemId?: string) => void;
}

export const ComicsView: React.FC<ComicsViewProps> = ({ onOpenReader, onNavigate }) => {
  const comics = COMICS_CATALOG.filter((c) => c.category === 'comic');
  const companions = COMICS_CATALOG.filter((c) => c.category === 'companion');

  const mapVariant = (item: ComicTitle): CoverVariant => {
    if (item.category === 'comic') {
      return item.accent === 'crimson' ? 'comic-crimson' : 'comic-ember';
    }
    return item.accent === 'cyan' ? 'companion-cyan' : 'companion-gold';
  };

  return (
    <div className="bg-[#0C0D10] bg-halftone-dark text-zinc-100">
      {/* Header */}
      <section className="border-b-2 border-white/15 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-orange-400">
            Sequential Art &amp; Visual Editions
          </p>
          <h1 className="mt-3 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Comics &amp; Graphic Novels.</span>
            <span className="block text-orange-400">Story &amp; STEM Companions.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
            Crisp ink linework, interactive 4-page panel previews, and 60-spread illustrated coloring companions.
          </p>
        </div>
      </section>

      {/* Section 1: Unbroken Comics & Graphic Novels */}
      <section className="border-b-2 border-white/15 py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-mono text-amber-400">01. Sequential Imprint</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Unbroken Comics &amp; Graphic Novels
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              Click any cover or preview button to launch the interactive panel reader.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {comics.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-5 rounded-lg border-2 border-zinc-700/80 bg-[#13151B] p-5 sm:grid-cols-12 transition-colors hover:border-amber-400/70"
              >
                <div className="sm:col-span-5">
                  <button
                    type="button"
                    onClick={() => onOpenReader(item)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400"
                    aria-label={`Read 4-page preview of ${item.title}`}
                  >
                    <BookCoverArt
                      title={item.title}
                      subtitle={item.subtitle}
                      kicker={item.issueLabel}
                      author="Unbroken Comics"
                      imageUrl={item.imageUrl}
                      isFinishedCover={item.isFinishedCover}
                      aspectClass={item.isFinishedCover ? 'aspect-[2/3]' : undefined}
                      variant={mapVariant(item)}
                      compact
                    />
                  </button>
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                        {item.issueLabel}
                      </span>
                      <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-zinc-200">
                        {item.status}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300 line-clamp-2">
                      {item.subtitle || item.synopsis}
                    </p>

                    <DisclosurePanel
                      label="Synopsis & Specs"
                      variant="dark"
                      className="mt-3.5"
                      triggerClassName="w-full"
                    >
                      <div className="space-y-2 rounded-md border border-white/10 bg-[#0D0F15] p-3 text-xs text-zinc-300">
                        <p className="leading-relaxed">{item.synopsis}</p>
                        <p className="text-zinc-400">{item.creators}</p>
                        <p className="font-mono text-[11px] text-amber-200/85">{item.formatSpec}</p>
                      </div>
                    </DisclosurePanel>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenReader(item)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Read 4-Page Preview</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Official Illustrated & Coloring Story Companions */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-mono text-amber-400">
                02. 60 Spreads + 16-Color Guides
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Official Illustrated &amp; Coloring Companions
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              High-contrast print editions for readers, families, and STEM classrooms.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {companions.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-5 rounded-lg border-2 border-zinc-700/80 bg-[#13151B] p-5 sm:grid-cols-12 transition-colors hover:border-amber-400/70"
              >
                <div className="sm:col-span-5">
                  <button
                    type="button"
                    onClick={() => onOpenReader(item)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400"
                    aria-label={`Read preview of ${item.title}`}
                  >
                    <BookCoverArt
                      title={item.title}
                      subtitle={item.subtitle}
                      kicker={item.issueLabel}
                      author="C.J. Green"
                      imageUrl={item.imageUrl}
                      isFinishedCover={item.isFinishedCover}
                      aspectClass={item.isFinishedCover ? 'aspect-[17/22]' : undefined}
                      variant={mapVariant(item)}
                      compact
                    />
                  </button>
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                        {item.status}
                      </span>
                      {item.price && !item.status.includes('$') && (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 tabular-nums">
                          ${item.price.toFixed(2)} USD
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                      {item.subtitle}
                    </p>

                    <DisclosurePanel
                      label="Details, Specs & ISBN"
                      variant="dark"
                      className="mt-3.5"
                      triggerClassName="w-full"
                    >
                      <div className="space-y-2 rounded-md border border-white/10 bg-[#0D0F15] p-3 text-xs text-zinc-300">
                        <p className="leading-relaxed">{item.synopsis}</p>
                        <p className="text-zinc-400">{item.formatSpec}</p>
                        {item.isbn && (
                          <p className="font-mono text-[11px] tabular-nums text-amber-200">
                            ISBN {item.isbn}
                          </p>
                        )}
                      </div>
                    </DisclosurePanel>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenReader(item)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-amber-400/50 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-200 whitespace-nowrap hover:bg-amber-500/25 transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {item.previewPages.length >= 10
                          ? `${item.previewPages.length}-Page Sample`
                          : 'Look Inside'}
                      </span>
                    </button>

                    {item.showcaseView && onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate(item.showcaseView!)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#FCC224] px-3.5 py-2 text-xs font-bold text-[#0E224A] whitespace-nowrap hover:bg-[#FDE047] transition-colors cursor-pointer"
                      >
                        <span>Full Page</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {item.samplePdfUrl && (
                      <a
                        href={item.samplePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap hover:border-amber-400/50 hover:text-white transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
