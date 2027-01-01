/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  Layers,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { COMICS_CATALOG, ComicTitle, ViewId } from '../data/catalogData';
import { BookCoverArt, CoverVariant } from '../components/BookCoverArt';
import { DisclosurePanel } from '../components/DisclosurePanel';
import {
  LanguageFilterMode,
  matchesLanguageFilter,
  useLanguageFilter,
} from '../context/LanguageFilterContext';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface ComicsViewProps {
  onOpenReader: (comic: ComicTitle) => void;
  onNavigate?: (view: ViewId, itemId?: string) => void;
}

type ColoringSeriesKey = 'all' | 'heroes' | 'clanker' | 'eylisia' | 'ledger';

interface SampleColoringPlate {
  id: string;
  seriesKey: Exclude<ColoringSeriesKey, 'all'>;
  seriesLabel: string;
  bookPageSpec: string;
  plateNumber: string;
  title: string;
  caption: string;
  imageUrl: string;
  accentClass: string;
  companionIdPrefix: string;
}

const SAMPLE_COLORING_PLATES: SampleColoringPlate[] = [
  {
    id: 'plate-heroes-01',
    seriesKey: 'heroes',
    seriesLabel: 'Heroes of the Living Arch',
    bookPageSpec: '126 pp · 60 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 01 / 60',
    title: 'Brother Grimslam Goldvain: Holder of the Ceiling',
    caption:
      'Sturdy dwarven builder-priest Brother Grimslam with his five-link star-iron mark, mason’s hammer, chainmail, and anvil — paired with a 16-color guide on the facing page.',
    imageUrl: '/src/assets/images/coloring_sample_heroes_01_grimslam.jpg',
    accentClass: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    companionIdPrefix: 'comp-living-arch',
  },
  {
    id: 'plate-heroes-02',
    seriesKey: 'heroes',
    seriesLabel: 'Heroes of the Living Arch',
    bookPageSpec: '126 pp · 60 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 02 / 60',
    title: 'Grok of Clan Slate & Little Chop',
    caption:
      'Single-tusked baker Grok weighing an honest loaf beside his brass scale and rescued gargoyle-bat friend Chop tucked at his collar.',
    imageUrl: '/src/assets/images/coloring_sample_heroes_02_grok_chop.jpg',
    accentClass: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    companionIdPrefix: 'comp-living-arch',
  },
  {
    id: 'plate-clanker-01',
    seriesKey: 'clanker',
    seriesLabel: 'Hey Clanker! Coloring Companion',
    bookPageSpec: '126 pp · 60 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 01 / 60',
    title: 'Meet Clanker: The Riveted Tin Helper',
    caption:
      'Clanker at the science workbench with wrench, magnifying glass, clockwork chest gears, and the famous giant strawberry — built for a classic 16-color crayon box.',
    imageUrl: '/src/assets/images/coloring_sample_clanker_01_meet_clanker.jpg',
    accentClass: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    companionIdPrefix: 'comp-clanker',
  },
  {
    id: 'plate-clanker-02',
    seriesKey: 'clanker',
    seriesLabel: 'Hey Clanker! Coloring Companion',
    bookPageSpec: '126 pp · 60 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 04 / 60',
    title: 'The Science Workshop Builders',
    caption:
      'Maya and Leo wearing safety goggles as they assemble a wooden pulley-and-gear machine on the workshop table.',
    imageUrl: '/src/assets/images/coloring_sample_clanker_02_workshop_builders.jpg',
    accentClass: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    companionIdPrefix: 'comp-clanker',
  },
  {
    id: 'plate-eylisia-01',
    seriesKey: 'eylisia',
    seriesLabel: 'Voyages of Port Eylisia',
    bookPageSpec: '56 pp · 24 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 01 / 24',
    title: 'Port Eylisia at Dawn',
    caption:
      'Aerial architectural line art of the eight-wing floating mega-resort in the open Atlantic, ringed by exterior cruise piers and its central lagoon.',
    imageUrl: '/src/assets/images/coloring_sample_eylisia_01_dawn.jpg',
    accentClass: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
    companionIdPrefix: 'comp-port-eylisia',
  },
  {
    id: 'plate-eylisia-02',
    seriesKey: 'eylisia',
    seriesLabel: 'Voyages of Port Eylisia',
    bookPageSpec: '56 pp · 24 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 05 / 24',
    title: 'The Grand Atrium & Glass Dome',
    caption:
      'Intricate geodesic glass dome, sweeping twin staircases, hanging maritime lanterns, and Art Deco promenade tilework at crisp 300 DPI.',
    imageUrl: '/src/assets/images/coloring_sample_eylisia_02_grand_atrium.jpg',
    accentClass: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
    companionIdPrefix: 'comp-port-eylisia',
  },
  {
    id: 'plate-ledger-01',
    seriesKey: 'ledger',
    seriesLabel: 'Vaults of the Gilded Ledger',
    bookPageSpec: '56 pp · 24 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 02 / 24',
    title: 'Zevira Caelum, Seamstress of the Lower Ditch',
    caption:
      'Gaslamp fantasy portrait of Zevira Caelum with needle, thread spools, ironbound guild ledger, and glowing wall-mounted gas sconces.',
    imageUrl: '/src/assets/images/coloring_sample_ledger_01_zevira.jpg',
    accentClass: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    companionIdPrefix: 'comp-gilded-ledger',
  },
  {
    id: 'plate-ledger-02',
    seriesKey: 'ledger',
    seriesLabel: 'Vaults of the Gilded Ledger',
    bookPageSpec: '56 pp · 24 Single-Sided Plates · 8.5" × 11"',
    plateNumber: 'Plate 03 / 24',
    title: 'Gaslamp Alley of the Lower Ditch',
    caption:
      'Vertical basalt cliffs, overhead brass steam pipes, wrought-iron balconies, and cobblestone trade lanes of Minu-Grund.',
    imageUrl: '/src/assets/images/coloring_sample_ledger_02_gaslamp_alley.jpg',
    accentClass: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    companionIdPrefix: 'comp-gilded-ledger',
  },
];

const SERIES_FILTERS: { key: ColoringSeriesKey; label: string; shortSpec: string }[] = [
  { key: 'all', label: 'All 4 Series', shortSpec: '16 Editions' },
  { key: 'heroes', label: 'Heroes of the Living Arch', shortSpec: '126 pp · 60 Plates' },
  { key: 'clanker', label: 'Hey Clanker!', shortSpec: '126 pp · 60 Plates' },
  { key: 'eylisia', label: 'Voyages of Port Eylisia', shortSpec: '56 pp · 24 Plates' },
  { key: 'ledger', label: 'Vaults of the Gilded Ledger', shortSpec: '56 pp · 24 Plates' },
];

const LANGUAGE_PILLS: { id: LanguageFilterMode; label: string }[] = [
  { id: 'all', label: 'All (EN · ES · DE · FR)' },
  { id: 'en', label: 'English (EN)' },
  { id: 'es', label: 'Español (ES)' },
  { id: 'de', label: 'Deutsch (DE)' },
  { id: 'fr', label: 'Français (FR)' },
];

function getCompanionSeriesKey(id: string): Exclude<ColoringSeriesKey, 'all'> {
  if (id.startsWith('comp-living-arch')) return 'heroes';
  if (id.startsWith('comp-clanker')) return 'clanker';
  if (id.startsWith('comp-port-eylisia')) return 'eylisia';
  return 'ledger';
}

function getCompanionPageSpec(id: string): { pages: string; plates: string } {
  if (id.startsWith('comp-living-arch') || id.startsWith('comp-clanker')) {
    return { pages: '126 pp', plates: '60 Single-Sided Plates' };
  }
  return { pages: '56 pp', plates: '24 Single-Sided Plates' };
}

export const ComicsView: React.FC<ComicsViewProps> = ({ onOpenReader, onNavigate }) => {
  const { languageFilter, setLanguageFilter, showEnglish } = useLanguageFilter();
  const [seriesFilter, setSeriesFilter] = useState<ColoringSeriesKey>('all');
  const [gallerySeriesFilter, setGallerySeriesFilter] = useState<ColoringSeriesKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);

  const comics = useMemo(
    () => COMICS_CATALOG.filter((c) => c.category === 'comic'),
    []
  );

  const allCompanions = useMemo(
    () => COMICS_CATALOG.filter((c) => c.category === 'companion'),
    []
  );

  const companions = useMemo(
    () =>
      allCompanions.filter((c) => {
        const matchesLang = matchesLanguageFilter(c.language || 'en', languageFilter);
        const matchesSeries =
          seriesFilter === 'all' || getCompanionSeriesKey(c.id) === seriesFilter;
        return matchesLang && matchesSeries;
      }),
    [allCompanions, languageFilter, seriesFilter]
  );

  const visiblePlates = useMemo(
    () =>
      gallerySeriesFilter === 'all'
        ? SAMPLE_COLORING_PLATES
        : SAMPLE_COLORING_PLATES.filter((p) => p.seriesKey === gallerySeriesFilter),
    [gallerySeriesFilter]
  );

  const activeLightboxPlate =
    lightboxIndex !== null && visiblePlates[lightboxIndex]
      ? visiblePlates[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setLightboxZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePlates.length
        );
        setLightboxZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePlates.length) % visiblePlates.length
        );
        setLightboxZoomed(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePlates.length]);

  const mapVariant = (item: ComicTitle): CoverVariant => {
    if (item.category === 'comic') {
      return item.accent === 'crimson' ? 'comic-crimson' : 'comic-ember';
    }
    return item.accent === 'cyan' ? 'companion-cyan' : 'companion-gold';
  };

  const openBookForPlate = (plate: SampleColoringPlate) => {
    const langSuffix =
      languageFilter === 'es'
        ? '-es'
        : languageFilter === 'de'
          ? '-de'
          : languageFilter === 'fr'
            ? '-fr'
            : '';
    const targetId = `${plate.companionIdPrefix}${langSuffix}`;
    const match =
      allCompanions.find((c) => c.id === targetId) ||
      allCompanions.find((c) => c.id === plate.companionIdPrefix);
    if (match) {
      setLightboxIndex(null);
      setLightboxZoomed(false);
      onOpenReader(match);
    }
  };

  return (
    <div className="bg-[#0C0D10] bg-halftone-dark text-zinc-100">
      {/* Header */}
      <section className="border-b-2 border-white/15 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-orange-400">
            {languageFilter === 'es'
              ? 'Cuadernos Oficiales de Colorear en Español · 4 Series'
              : languageFilter === 'de'
                ? 'Offizielle Deutsche Malbücher & Begleitbände · 4 Reihen'
                : languageFilter === 'fr'
                  ? 'Cahiers de Coloriage Officiels en Français · 4 Séries'
                  : 'Official Coloring Books & Sequential Art · Unbroken Press LLC'}
          </p>
          <h1 className="mt-3 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">
              {languageFilter === 'es'
                ? 'Cuadernos de Colorear.'
                : languageFilter === 'de'
                  ? 'Offizielle Malbücher.'
                  : languageFilter === 'fr'
                    ? 'Cahiers de Coloriage.'
                    : 'Official Coloring Books.'}
            </span>
            <span className="block text-orange-400">
              {languageFilter === 'es'
                ? 'Las 4 Series de Unbroken Press.'
                : languageFilter === 'de'
                  ? 'Alle 4 Welten von Unbroken Press.'
                  : languageFilter === 'fr'
                    ? 'Les 4 Univers d’Unbroken Press.'
                    : '4 Worlds · EN / ES / DE / FR.'}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
            {languageFilter === 'es'
              ? 'Ediciones oficiales en gran formato 8.5" × 11" a una sola cara con protección contra traspaso para La Marca Firme, ¡Oye, Clanker!, Puerto Eylisia y El Libro Mayor Dorado.'
              : languageFilter === 'de'
                ? 'Offizielle 8,5" × 11" Großformat-Malbücher mit einseitig bedruckten Tafeln und Durchdruckschutz für Das Ungebrochene Mal, Hey Clanker!, Port Eylisia und Das Vergoldete Hauptbuch.'
                : languageFilter === 'fr'
                  ? 'Cahiers de coloriage officiels grand format 8,5" × 11" en recto seul avec protection anti-bavures pour La Marque Indélébile, La Série Clanker, Port-Eylisia et Le Grand Livre Doré.'
                  : 'Browse all 4 official 8.5" × 11" single-sided, bleed-protected Coloring Book series across English, Español, Deutsch, and Français — plus real interior Look Inside line-art previews before you buy.'}
          </p>

          {/* Key Print Specs Strip */}
          <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono font-semibold text-amber-200">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              4 Series · 16 Editions (EN / ES / DE / FR)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-zinc-200">
              8.5&quot; × 11&quot; Large Format · 126 pp &amp; 56 pp
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-mono text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Single-Sided Bleed-Protected Pages · 300 DPI
            </span>
            <a
              href="#look-inside-gallery"
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/55 bg-orange-500/15 px-3.5 py-1 font-semibold text-orange-200 hover:bg-orange-500/25 transition-colors"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Jump to Look Inside Gallery (8 Plates)
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: Look Inside — Sample Interior Coloring Plates Gallery */}
      <section
        id="look-inside-gallery"
        className="border-b-2 border-white/15 bg-[#0F1117] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-amber-400">
                01. Real Print-Ready Interior Art · 300 DPI Linework
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                {languageFilter === 'es'
                  ? 'Echa un Vistazo — Láminas Interiores de Muestra'
                  : languageFilter === 'de'
                    ? 'Blick ins Buch — Echte Ausmaltafeln in der Vorschau'
                    : languageFilter === 'fr'
                      ? 'Feuilleter — Planches de Coloriage Intérieures'
                      : 'Look Inside — Sample Coloring Plates'}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-zinc-300">
                {languageFilter === 'es'
                  ? 'Haz clic en cualquier lámina para ampliarla en pantalla completa y comprobar la nitidez del trazo antes de comprar.'
                  : languageFilter === 'de'
                    ? 'Klicke auf eine beliebige Ausmaltafel für die hochauflösende Zoom-Ansicht, um die klare Linienkunst vor dem Kauf zu prüfen.'
                    : languageFilter === 'fr'
                      ? 'Cliquez sur n’importe quelle planche pour l’agrandir en plein écran et admirer la finesse du trait noir avant d’acheter.'
                      : 'Click any plate below to open the full-resolution zoom lightbox and inspect the crisp, zero-shading black-and-white line art directly from our print-ready interiors.'}
              </p>
            </div>

            {/* Gallery Series Filter Pills */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sample coloring plates by series">
              {SERIES_FILTERS.map((sf) => {
                const active = gallerySeriesFilter === sf.key;
                return (
                  <button
                    key={sf.key}
                    type="button"
                    onClick={() => {
                      setGallerySeriesFilter(sf.key);
                      setLightboxIndex(null);
                    }}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-amber-400 bg-amber-400 text-zinc-950'
                        : 'border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/50 hover:text-white'
                    }`}
                  >
                    {sf.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePlates.map((plate, idx) => (
              <article
                key={plate.id}
                className="group flex flex-col overflow-hidden rounded-lg border-2 border-zinc-700/80 bg-[#141720] transition-all hover:border-amber-400/80 hover:shadow-[0_12px_32px_rgba(245,158,11,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(idx);
                    setLightboxZoomed(false);
                  }}
                  className="relative block w-full bg-white p-3 text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-amber-400"
                  aria-label={`Zoom sample coloring plate: ${plate.title} from ${plate.seriesLabel}`}
                >
                  <div className="relative aspect-[8.5/11] w-full overflow-hidden rounded-xs border border-zinc-200 bg-white">
                    <img
                      src={resolveAssetUrl(plate.imageUrl)}
                      alt={`${plate.title} — ${plate.seriesLabel} interior coloring plate`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full bg-zinc-950/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-300 shadow-md backdrop-blur-xs transition-colors group-hover:bg-amber-400 group-hover:text-zinc-950">
                    <ZoomIn className="h-3 w-3" aria-hidden="true" />
                    Zoom Plate
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${plate.accentClass}`}
                      >
                        {plate.seriesLabel}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400">
                        {plate.plateNumber}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-white">
                      {plate.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400 line-clamp-2">
                      {plate.caption}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px]">
                    <span className="font-mono text-zinc-400">{plate.bookPageSpec.split(' · ')[0]} · 8.5&quot;×11&quot;</span>
                    <button
                      type="button"
                      onClick={() => {
                        setLightboxIndex(idx);
                        setLightboxZoomed(false);
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                    >
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      Inspect
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: All 4 Coloring Book Series Across EN / ES / DE / FR */}
      <section className="border-b-2 border-white/15 py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-mono text-amber-400">
                {languageFilter === 'es'
                  ? '02. Ediciones en Español · 8.5" × 11" a Una Sola Cara'
                  : languageFilter === 'de'
                    ? '02. Deutsche Ausgaben · 8,5" × 11" Einseitig Bedruckt'
                    : languageFilter === 'fr'
                      ? '02. Éditions Françaises · 8,5" × 11" Recto Seul'
                      : '02. English, Español, Deutsch & Français · 8.5" × 11" Print Editions'}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                {languageFilter === 'es'
                  ? `Cuadernos Oficiales de Colorear (${companions.length})`
                  : languageFilter === 'de'
                    ? `Offizielle Malbücher (${companions.length})`
                    : languageFilter === 'fr'
                      ? `Cahiers de Coloriage Officiels (${companions.length})`
                      : `Official Coloring Book Companions (${companions.length})`}
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              {languageFilter === 'es'
                ? 'Ediciones impresas de alto contraste con ISBN de Bowker verificado.'
                : languageFilter === 'de'
                  ? 'Kontrastreiche Großformat-Ausgaben mit verifizierter Bowker-ISBN.'
                  : languageFilter === 'fr'
                    ? 'Éditions imprimées grand format avec ISBN Bowker vérifiés.'
                    : 'Every edition features verified Bowker ISBNs, 8.5" × 11" single-sided bleed-protected pages, and crisp 300 DPI linework.'}
            </p>
          </div>

          {/* Interactive Language + Series Filter Bar */}
          <div className="mt-6 flex flex-col gap-3 rounded-lg border border-white/10 bg-[#12141B] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Language:
              </span>
              {LANGUAGE_PILLS.map((pill) => {
                const active = languageFilter === pill.id;
                const activeCls =
                  pill.id === 'es'
                    ? 'border-emerald-400 bg-emerald-400 text-zinc-950 font-bold'
                    : pill.id === 'de'
                      ? 'border-sky-400 bg-sky-400 text-zinc-950 font-bold'
                      : pill.id === 'fr'
                        ? 'border-indigo-400 bg-indigo-400 text-zinc-950 font-bold'
                        : 'border-amber-400 bg-amber-400 text-zinc-950 font-bold';
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setLanguageFilter(pill.id)}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors cursor-pointer ${
                      active
                        ? activeCls
                        : 'border-white/15 bg-white/5 text-zinc-200 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Series:
              </span>
              {SERIES_FILTERS.map((sf) => {
                const active = seriesFilter === sf.key;
                return (
                  <button
                    key={sf.key}
                    type="button"
                    onClick={() => setSeriesFilter(sf.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-orange-400 bg-orange-500/20 font-semibold text-orange-200'
                        : 'border-white/12 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span>{sf.label}</span>
                    <span className="font-mono text-[10px] opacity-75">· {sf.shortSpec}</span>
                  </button>
                );
              })}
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
                    : lang === 'fr'
                      ? { label: 'FRANÇAIS', cls: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200' }
                      : { label: 'ENGLISH', cls: 'border-amber-400/35 bg-amber-500/12 text-amber-200' };
              const useLegacyRatio = item.id === 'comp-living-arch' || item.id === 'comp-clanker';
              const pageSpec = getCompanionPageSpec(item.id);
              const interiorPreviewCount = item.previewPages.filter((p) => Boolean(p.pageImageUrl)).length;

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
                      aria-label={`Look inside ${item.title}`}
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
                        <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-200">
                          8.5&quot; × 11&quot; · {pageSpec.pages}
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

                      {/* Verified Print Specs Row */}
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {item.isbn && (
                          <span className="rounded-md border border-amber-400/25 bg-amber-500/8 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-200 tabular-nums">
                            ISBN {item.isbn}
                          </span>
                        )}
                        <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                          {pageSpec.plates} · Bleed-Protected
                        </span>
                      </div>

                      <DisclosurePanel
                        label="Details, Specs & ISBN"
                        variant="dark"
                        className="mt-3.5"
                        triggerClassName="w-full"
                      >
                        <div className="space-y-2 rounded-md border border-white/10 bg-[#0D0F15] p-3 text-xs text-zinc-300">
                          <p className="leading-relaxed">{item.synopsis}</p>
                          <p className="text-zinc-400">{item.creators}</p>
                          <p className="text-zinc-400">{item.formatSpec}</p>
                          {item.isbn && (
                            <p className="font-mono text-[11px] tabular-nums text-amber-200">
                              Verified Bowker ISBN-13: {item.isbn}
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
                          {interiorPreviewCount >= 10
                            ? `${interiorPreviewCount}-Page Sample`
                            : interiorPreviewCount > 1
                              ? `Look Inside (${interiorPreviewCount} Pages)`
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

      {/* Section 3: Unbroken Comics & Graphic Novels (English) */}
      {showEnglish && (
        <section className="py-12 sm:py-14">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-mono text-amber-400">03. Sequential Imprint</p>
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
                            <rect x="4" y="4" width="232" height="352" fill="none" stroke="url(#ink-crosshatch-arch-1)" strokeWidth="8" />
                            <rect x="13" y="13" width="214" height="334" stroke="#E5A13B" strokeOpacity="0.55" strokeWidth="1" />
                            <path d="M13 28V13H28M212 13H227V28M227 332V347H212M28 347H13V332" stroke="#FBBF24" strokeWidth="2" />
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

      {/* Lightbox / Zoom Modal for Sample Coloring Plates */}
      {activeLightboxPlate && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Coloring plate preview: ${activeLightboxPlate.title}`}
          onClick={() => {
            setLightboxIndex(null);
            setLightboxZoomed(false);
          }}
        >
          <div
            className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border-2 border-amber-400/45 bg-[#101218] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0B0D12] px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${activeLightboxPlate.accentClass}`}
                >
                  {activeLightboxPlate.seriesLabel}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {activeLightboxPlate.plateNumber} · {lightboxIndex + 1} / {visiblePlates.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setLightboxZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-zinc-200 hover:border-amber-400/60 hover:text-white transition-colors cursor-pointer"
                >
                  {lightboxZoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fit</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zoom 165%</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    setLightboxZoomed(false);
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-300 hover:border-amber-400/60 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close plate lightbox"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Plate Art Canvas */}
            <div className="relative flex-1 overflow-auto bg-[#090B10] p-4 sm:p-6">
              <div className="mx-auto flex min-h-full items-center justify-center">
                <div
                  className={`rounded-sm bg-white p-3 shadow-2xl transition-all ${
                    lightboxZoomed ? 'w-[165%] max-w-none' : 'max-w-[540px] w-full'
                  }`}
                >
                  <img
                    src={resolveAssetUrl(activeLightboxPlate.imageUrl)}
                    alt={`${activeLightboxPlate.title} — ${activeLightboxPlate.seriesLabel}`}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer with Prev/Next & Open Book Preview */}
            <div className="flex flex-col gap-3 border-t border-white/10 bg-[#0B0D12] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold text-white sm:text-base">
                  {activeLightboxPlate.title}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-300">
                  {activeLightboxPlate.caption}
                </p>
                <p className="mt-1 font-mono text-[10px] text-amber-300/90">
                  {activeLightboxPlate.bookPageSpec} · Bleed-Protected · Unbroken Press LLC
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePlates.length) % visiblePlates.length
                    );
                    setLightboxZoomed(false);
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/60 hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous coloring plate"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex((lightboxIndex + 1) % visiblePlates.length);
                    setLightboxZoomed(false);
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/60 hover:text-white transition-colors cursor-pointer"
                  aria-label="Next coloring plate"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openBookForPlate(activeLightboxPlate)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-amber-400 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Book Preview</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
