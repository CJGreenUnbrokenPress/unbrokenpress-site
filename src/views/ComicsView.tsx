import React from 'react';
import { ArrowRight, BookOpen, Download } from 'lucide-react';
import { COMICS_CATALOG, ComicTitle, ViewId } from '../data/catalogData';
import { BookCoverArt, CoverVariant } from '../components/BookCoverArt';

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
      <section className="border-b-2 border-white/15 py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-orange-400">
            Sequential Art &amp; Illustrated Visual Editions
          </p>
          <h1 className="mt-4 w-full text-center font-display text-[clamp(2.25rem,5.6vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Comics &amp; Graphic Novels.</span>
            <span className="block text-orange-400">Story &amp; STEM Companions.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-base italic leading-relaxed text-zinc-200 sm:text-lg">
            Crisp ink linework, bold subterranean storytelling, and 60-spread illustrated companions with official 16-color guides. Click <strong className="not-italic text-white">Read 4-Page Preview</strong> on any edition to open the interactive panel reader.
          </p>
        </div>
      </section>

      {/* Section 1: Unbroken Comics & Graphic Novels */}
      <section className="border-b-2 border-white/15 py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-mono text-amber-400">01. Sequential Imprint</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Unbroken Comics &amp; Graphic Novels
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              Full-color sequential editions · Interactive 4-page panel previews
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {comics.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-6 border-2 border-zinc-700/80 bg-[#13151B] p-5 sm:grid-cols-12 sm:p-6 transition-colors hover:border-amber-400/70"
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
                    <p className="text-xs font-mono text-amber-400">
                      {item.issueLabel} · {item.status}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">{item.creators}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {item.synopsis}
                    </p>
                    <p className="mt-3 text-xs text-zinc-400">{item.formatSpec}</p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenReader(item)}
                      className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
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
      <section className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-mono text-amber-400">
                02. 60 Spreads + 16-Color Guides
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Official Illustrated &amp; Coloring Story Companions
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              High-contrast print editions for readers, families, and STEM classrooms
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {companions.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-6 border-2 border-zinc-700/80 bg-[#13151B] p-5 sm:grid-cols-12 sm:p-6 transition-colors hover:border-amber-400/70"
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
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="text-amber-300">{item.status}</span>
                      {item.isbn && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="tabular-nums text-zinc-400">
                            ISBN {item.isbn}
                          </span>
                        </>
                      )}
                      {item.price && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="tabular-nums text-zinc-200">
                            ${item.price.toFixed(2)} USD
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-400">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {item.synopsis}
                    </p>
                    <p className="mt-3 text-xs text-zinc-400">{item.formatSpec}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenReader(item)}
                      className="inline-flex items-center gap-2 rounded-md border border-amber-400/50 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold text-amber-200 whitespace-nowrap hover:bg-amber-500/25 transition-colors cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {item.previewPages.length >= 10
                          ? `Read ${item.previewPages.length}-Page Sample`
                          : 'Look Inside & Story Guide'}
                      </span>
                    </button>

                    {item.showcaseView && onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate(item.showcaseView!)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#FCC224] px-3.5 py-2.5 text-xs font-bold text-[#0E224A] whitespace-nowrap hover:bg-[#FDE047] transition-colors cursor-pointer"
                      >
                        <span>Full Interactive Page</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {item.samplePdfUrl && (
                      <a
                        href={item.samplePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 whitespace-nowrap hover:border-amber-400/50 hover:text-white transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Sample PDF</span>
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
