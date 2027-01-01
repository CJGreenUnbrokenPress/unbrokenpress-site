/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { ArrowRight, BookOpen, Download, ExternalLink } from 'lucide-react';
import { COMICS_CATALOG, ComicTitle, ViewId } from '../data/catalogData';
import { BookCoverArt, CoverVariant } from '../components/BookCoverArt';
import { DisclosurePanel } from '../components/DisclosurePanel';
import {
  matchesLanguageFilter,
  useLanguageFilter,
} from '../context/LanguageFilterContext';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface ComicsViewProps {
  onOpenReader: (comic: ComicTitle) => void;
  onNavigate?: (view: ViewId, itemId?: string) => void;
}

export const ComicsView: React.FC<ComicsViewProps> = ({ onOpenReader, onNavigate }) => {
  const { languageFilter, setLanguageFilter, showEnglish, uiCopy } = useLanguageFilter();
  const comics = COMICS_CATALOG.filter((c) => c.category === 'comic');
  const companions = COMICS_CATALOG.filter(
    (c) =>
      c.category === 'companion' &&
      matchesLanguageFilter(c.language || 'en', languageFilter)
  );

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
            {languageFilter === 'es'
              ? 'Cuadernos Oficiales de Colorear en Español'
              : languageFilter === 'de'
                ? 'Offizielle Deutsche Malbücher & Begleitbände'
                : languageFilter === 'fr'
                  ? 'Cahiers de Coloriage Officiels en Français'
                  : 'Sequential Art & Visual Editions'}
          </p>
          <h1 className="mt-3 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">
              {languageFilter === 'es'
                ? 'Cuadernos de Colorear.'
                : languageFilter === 'de'
                  ? 'Offizielle Malbücher.'
                  : languageFilter === 'fr'
                    ? 'Cahiers de Coloriage.'
                    : 'Comics & Graphic Novels.'}
            </span>
            <span className="block text-orange-400">
              {languageFilter === 'es'
                ? 'Todas las 4 Series de Unbroken Press.'
                : languageFilter === 'de'
                  ? 'Alle 4 Welten von Unbroken Press.'
                  : languageFilter === 'fr'
                    ? 'Les 4 Univers d’Unbroken Press.'
                    : 'Story & STEM Companions.'}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
            {languageFilter === 'es'
              ? 'Ediciones oficiales en español de 8.5" × 11" a una sola cara para La Marca Firme, ¡Hey Clanker!, Puerto Eylisia y El Libro Mayor Dorado.'
              : languageFilter === 'de'
                ? 'Offizielle deutsche 8,5" × 11" Großformat-Malbücher zu Das Ungebrochene Mal, Hey Clanker!, Port Eylisia und Das Vergoldete Hauptbuch.'
                : languageFilter === 'fr'
                  ? 'Cahiers de coloriage officiels en français grand format 8,5" × 11" en recto seul pour La Marque Indélébile, La Série Clanker, Port-Eylisia et Le Grand Livre Doré.'
                  : 'Crisp ink linework, interactive 4-page panel previews, and official illustrated coloring companions across English, Español, Deutsch, and Français.'}
          </p>
        </div>
      </section>

      {/* Section 1: Unbroken Comics & Graphic Novels (English) */}
      {showEnglish && (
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
                    className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400"
                    aria-label={`Read 4-page preview of ${item.title}`}
                  >
                    {item.id === 'comic-arch-1' ? (
                      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-sm border border-amber-400/55 bg-[#0B0C10] p-2.5 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.18)] select-none">
                        {/* Blended ink-wash cover study backdrop */}
                        {item.imageUrl && (
                          <img
                            src={resolveAssetUrl(item.imageUrl)}
                            alt=""
                            aria-hidden="true"
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.classList.add('hidden');
                            }}
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 grayscale contrast-125 transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0C10]/85 via-[#0B0C10]/55 to-[#090A0E]/95"
                        />

                        {/* Architectural ink crosshatch border & gold Living Arch drafting geometry */}
                        <svg
                          viewBox="0 0 240 360"
                          fill="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full"
                        >
                          <defs>
                            <pattern
                              id="ink-crosshatch-arch-1"
                              width="8"
                              height="8"
                              patternUnits="userSpaceOnUse"
                              patternTransform="rotate(45)"
                            >
                              <line x1="0" y1="0" x2="0" y2="8" stroke="#F59E0B" strokeOpacity="0.22" strokeWidth="1" />
                              <line x1="0" y1="0" x2="8" y2="0" stroke="#F59E0B" strokeOpacity="0.12" strokeWidth="0.7" />
                            </pattern>
                          </defs>
                          {/* Crosshatch outer margin band */}
                          <rect x="4" y="4" width="232" height="352" fill="none" stroke="url(#ink-crosshatch-arch-1)" strokeWidth="8" />
                          {/* Inner gold drafting frame */}
                          <rect x="13" y="13" width="214" height="334" stroke="#E5A13B" strokeOpacity="0.55" strokeWidth="1" />
                          {/* Mitered gold corner accents */}
                          <path d="M13 28V13H28M212 13H227V28M227 332V347H212M28 347H13V332" stroke="#FBBF24" strokeWidth="2" />
                          {/* Architectural Living Arch & keystone centerline */}
                          <path
                            d="M44 274V162C44 108 78 72 120 72C162 72 196 108 196 162V274"
                            stroke="#E5A13B"
                            strokeOpacity="0.38"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M68 274V166C68 124 91 96 120 96C149 96 172 124 172 166V274"
                            stroke="#F59E0B"
                            strokeOpacity="0.24"
                            strokeDasharray="4 4"
                            strokeWidth="1"
                          />
                          <path d="M110 72L120 96L130 72H110Z" fill="#F59E0B" fillOpacity="0.35" stroke="#FBBF24" strokeOpacity="0.6" strokeWidth="0.9" />
                          <line x1="28" y1="274" x2="212" y2="274" stroke="#E5A13B" strokeOpacity="0.3" strokeWidth="1" />
                        </svg>

                        {/* Foreground Studio Plate Typography */}
                        <div className="relative z-10 flex h-full flex-col justify-between p-3.5">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-1.5 border-b border-amber-400/30 pb-1.5">
                              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-amber-300">
                                In Production · Volume 1 Preview
                              </span>
                            </div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300">
                              {item.issueLabel}
                            </p>
                          </div>

                          <div className="my-auto py-3 text-center">
                            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-amber-400/85">
                              Unbroken Visual Studio
                            </p>
                            <h4 className="mt-1.5 font-display text-lg font-bold leading-[1.12] tracking-tight text-white">
                              {item.title}
                            </h4>
                            <p className="mt-1.5 text-[11px] leading-snug text-zinc-300">
                              {item.subtitle}
                            </p>
                          </div>

                          <div className="space-y-2 border-t border-amber-400/25 pt-2.5 text-center">
                            <span className="inline-flex w-full items-center justify-center rounded-[2px] border border-amber-400/55 bg-amber-500/15 px-2 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-amber-200">
                              100-Page B&amp;W Ink Edition · In Production
                            </span>
                            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-400">
                              Tap to Open 4-Page Panel Preview
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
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
                    )}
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
      )}

      {/* Section 2: Official Illustrated & Coloring Story Companions */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-mono text-amber-400">
                {languageFilter === 'es'
                  ? 'Ediciones en Español · 8.5" × 11" a Una Sola Cara'
                  : languageFilter === 'de'
                    ? 'Deutsche Ausgaben · 8,5" × 11" Einseitig Bedruckt'
                    : '02. English, Español & Deutsch · 8.5" × 11" Print Editions'}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                {languageFilter === 'es'
                  ? 'Cuadernos Oficiales de Colorear (4 Ediciones)'
                  : languageFilter === 'de'
                    ? 'Offizielle Malbücher (4 Ausgaben)'
                    : `Official Illustrated & Coloring Companions (${companions.length})`}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs text-zinc-400">
                {languageFilter === 'es'
                  ? 'Ediciones impresas de alto contraste con ISBN asignado.'
                  : languageFilter === 'de'
                    ? 'Kontrastreiche Großformat-Ausgaben mit zugewiesener ISBN.'
                    : 'High-contrast single-sided print editions for readers, families, and classrooms.'}
              </p>
              {languageFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setLanguageFilter('all')}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/12 px-3 py-1 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{uiCopy.actions.switchToAllLanguages}</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {companions.map((item) => {
              const lang = item.language || 'en';
              const langBadge =
                lang === 'es'
                  ? { label: 'ESPAÑOL', cls: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200' }
                  : lang === 'de'
                    ? { label: 'DEUTSCH', cls: 'border-sky-400/40 bg-sky-500/15 text-sky-200' }
                    : { label: 'ENGLISH', cls: 'border-amber-400/35 bg-amber-500/12 text-amber-200' };
              const useLegacyRatio = item.id === 'comp-living-arch' || item.id === 'comp-clanker';

              return (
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
                      author={item.creators.includes('GEMINI') ? 'CJ GREEN & GEMINI' : 'CJ GREEN'}
                      imageUrl={item.imageUrl}
                      isFinishedCover={item.isFinishedCover}
                      aspectClass={item.isFinishedCover ? (useLegacyRatio ? 'aspect-[17/22]' : 'aspect-[5/8]') : undefined}
                      variant={mapVariant(item)}
                      compact
                    />
                  </button>
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${langBadge.cls}`}>
                        {langBadge.label}
                      </span>
                      <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                        {item.status}
                      </span>
                      {item.price && !item.status.includes('$') && (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 tabular-nums">
                          ${item.price.toFixed(2)} USD
                        </span>
                      )}
                      {item.isbn && (
                        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-200 tabular-nums">
                          ISBN {item.isbn}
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

                    {item.directPrintUrl && (
                      <a
                        href={item.directPrintUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#F5C451] px-3.5 py-2 text-xs font-bold text-[#060709] whitespace-nowrap hover:bg-[#F4B860] transition-colors"
                      >
                        <span>{item.directPrintLabel || 'Order Print Edition Direct'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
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
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
