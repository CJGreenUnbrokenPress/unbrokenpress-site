/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CreditCard, ExternalLink, Headphones } from 'lucide-react';
import {
  FICTION_CATALOG,
  FictionTitle,
  NONFICTION_CATALOG,
  NonFictionTitle,
  UNBROKEN_ROADMAP,
  ViewId,
} from '../data/catalogData';
import { GILDED_LEDGER_BOOKS } from '../data/gildedLedgerData';
import {
  PORT_EYLISIA_BOOK1_AMAZON_URL,
  PORT_EYLISIA_BOOKS,
  PORT_EYLISIA_HERO,
} from '../data/portEylisiaData';
import {
  getColdIronRoadBadge,
  getColdIronRoadCtaLabel,
  isColdIronRoadReleased,
  isHonestMarkFreeKindleWindow,
} from '../data/freeBookVaults';
import { BookCoverArt } from '../components/BookCoverArt';
import { AudioSamplePlayer } from '../components/AudioSamplePlayer';
import { EcHartLink, renderTextWithEcHartLinks } from '../components/EcHartLink';
import { DisclosurePanel } from '../components/DisclosurePanel';
import { PrequelChroniclesVault } from '../components/PrequelChroniclesVault';
import { SeriesColoringCompanionsRow } from '../components/SeriesLanguageRows';
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import { getBarnesAndNobleUrl } from '../utils/regionalStore';
import { useLanguageFilter } from '../context/LanguageFilterContext';

export type GenreFilter =
  | 'all'
  | 'techno-thriller'
  | 'dark-fantasy'
  | 'nonfiction'
  | 'es'
  | 'de'
  | 'fr';
type FantasySubFilter =
  | 'all'
  | 'unbroken-mark'
  | 'translations-es'
  | 'translations-de'
  | 'translations-fr'
  | 'sister-sagas';
type AvailabilityFilter = 'all' | 'available' | 'upcoming';

interface SavedFictionPrefs {
  genreFilter?: GenreFilter;
  seriesFilter?: FantasySubFilter;
  selectedRoadmapNum?: number;
}

interface FictionViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: FictionTitle) => void;
  onInspectNonFiction?: (book: NonFictionTitle) => void;
  onPreOrderBook: (book: FictionTitle) => void;
  scrollToPrequelVault?: boolean;
  initialPrequelId?: string;
  onClearInitialPrequel?: () => void;
  initialGenreFilter?: GenreFilter | '';
  onClearInitialGenre?: () => void;
}

const isBookAvailableNow = (book: FictionTitle, now: Date): boolean => {
  if (book.id === 'um-book-4' && isColdIronRoadReleased(now)) {
    return true;
  }
  const lower = book.status.toLowerCase();
  return (
    lower.includes('available now') ||
    lower.includes('live now') ||
    lower.includes('out now')
  );
};

const GENRE_TABS: { id: GenreFilter; label: string; subLabel: string }[] = [
  { id: 'all', label: 'All Books', subLabel: 'Complete Catalog' },
  { id: 'techno-thriller', label: 'Techno-Thriller', subLabel: 'The Port Eylisia Trilogy' },
  { id: 'dark-fantasy', label: 'Dark Fantasy & LitRPG', subLabel: 'Unbroken Mark + Gilded Ledger' },
  { id: 'nonfiction', label: 'Nonfiction', subLabel: 'Hey Clanker + Companions' },
  { id: 'es', label: 'Español (27)', subLabel: '4 Series + Colorear' },
  { id: 'de', label: 'Deutsch (27)', subLabel: '4 Reihen + Malbücher' },
  { id: 'fr', label: 'Français (22)', subLabel: '4 Séries + Coloriage' },
];

const FANTASY_SUB_TABS: { id: FantasySubFilter; label: string }[] = [
  { id: 'all', label: 'All Fantasy & Editions' },
  { id: 'unbroken-mark', label: 'The Unbroken Mark (EN)' },
  { id: 'translations-es', label: 'La Marca Firme (Español)' },
  { id: 'translations-de', label: 'Das Ungebrochene Mal (Deutsch)' },
  { id: 'translations-fr', label: 'La Marque Indélébile (Français)' },
  { id: 'sister-sagas', label: 'The Gilded Ledger' },
];

const PORT_EYLISIA_ANCHOR_BY_ID: Record<string, string> = {
  'pe-book-1': 'first-class-treatment',
  'pe-book-2': 'complimentary-upgrade',
  'pe-book-3': 'sovereign-class',
};

/**
 * Strict reading-order ID sequences for every series & language in EN -> ES -> DE -> FR order.
 */
const UNBROKEN_MARK_ORDER_BY_LANG = {
  en: [
    'um-book-1',
    'um-book-2',
    'um-book-3',
    'um-book-4',
    'um-book-5',
    'um-book-6',
    'um-book-7',
    'um-book-8',
    'um-book-9',
    'um-book-10',
    'um-omnibus-1',
    'um-omnibus-2',
    'um-omnibus-3',
    'um-foundation-stones-1',
    'um-foundation-stones-2',
  ],
  es: [
    'trans-es-1',
    'trans-es-2',
    'trans-es-3',
    'trans-es-4',
    'trans-es-5',
    'trans-es-6',
    'trans-es-7',
    'trans-es-8',
    'trans-es-9',
    'trans-es-10',
    'trans-es-omnibus-1',
    'trans-es-piedras-1',
    'trans-es-piedras-2',
  ],
  de: [
    'trans-de-1',
    'trans-de-2',
    'trans-de-3',
    'trans-de-4',
    'trans-de-5',
    'trans-de-6',
    'trans-de-7',
    'trans-de-8',
    'trans-de-9',
    'trans-de-10',
    'trans-de-omnibus-1',
    'trans-de-grundsteine-1',
    'trans-de-grundsteine-2',
  ],
  fr: [
    'trans-fr-1',
    'trans-fr-2',
    'trans-fr-3',
    'trans-fr-4',
    'trans-fr-5',
    'trans-fr-6',
    'trans-fr-omnibus-1',
    'trans-fr-omnibus-2',
    'trans-fr-fs-1',
    'trans-fr-fs-2',
  ],
} as const;

const PORT_EYLISIA_ORDER_BY_LANG = {
  en: ['pe-book-1', 'pe-book-2', 'pe-book-3'],
  es: ['trans-es-pe-1', 'trans-es-pe-2', 'trans-es-pe-3'],
  de: ['trans-de-pe-1', 'trans-de-pe-2', 'trans-de-pe-3'],
  fr: ['trans-fr-pe-1', 'trans-fr-pe-2', 'trans-fr-pe-3'],
} as const;

const GILDED_LEDGER_ORDER_BY_LANG = {
  en: ['gl-book-1', 'gl-book-2', 'gl-book-3'],
  es: ['trans-es-gl-1', 'trans-es-gl-2', 'trans-es-gl-3'],
  de: ['trans-de-gl-1', 'trans-de-gl-2', 'trans-de-gl-3'],
  fr: ['trans-fr-gl-1'],
} as const;

const CLANKER_ORDER_BY_LANG = {
  es: ['trans-es-clanker-1', 'trans-es-clanker-2', 'trans-es-clanker-3', 'trans-es-clanker-4'],
  de: ['trans-de-clanker-1', 'trans-de-clanker-2', 'trans-de-clanker-3', 'trans-de-clanker-4'],
  fr: ['trans-fr-clanker-1', 'trans-fr-clanker-2', 'trans-fr-clanker-3', 'trans-fr-clanker-4'],
} as const;

const COLORING_ORDER_BY_LANG = {
  es: ['trans-es-um-coloring', 'trans-es-pe-coloring', 'trans-es-gl-coloring', 'trans-es-clanker-coloring'],
  de: ['trans-de-um-coloring', 'trans-de-pe-coloring', 'trans-de-gl-coloring', 'trans-de-clanker-coloring'],
  fr: ['trans-fr-um-coloring', 'trans-fr-pe-coloring', 'trans-fr-gl-coloring', 'trans-fr-clanker-coloring'],
} as const;

interface BookRowGroup {
  key: string;
  lang: 'en' | 'es' | 'de' | 'fr';
  badge: string;
  pillClass: string;
  heading: string;
  subLabel: string;
  books: FictionTitle[];
}

export const FictionView: React.FC<FictionViewProps> = ({
  onNavigate,
  onInspectBook,
  onInspectNonFiction,
  onPreOrderBook,
  scrollToPrequelVault,
  initialPrequelId,
  onClearInitialPrequel,
  initialGenreFilter,
  onClearInitialGenre,
}) => {
  const savedFiction = getJsonCookie<SavedFictionPrefs>(COOKIE_NAMES.fictionPrefs, {});
  const {
    languageFilter,
    setLanguageFilter,
    showEnglish,
    showSpanish,
    showGerman,
    showFrench,
    uiCopy,
    localizeAmazonUrl,
    formatLocalPrice,
  } = useLanguageFilter();
  const [genreFilter, setGenreFilter] = useState<GenreFilter>(() => {
    if (languageFilter === 'es') return 'es';
    if (languageFilter === 'de') return 'de';
    if (languageFilter === 'fr') return 'fr';
    if (initialGenreFilter) {
      if (
        languageFilter === 'en' &&
        (initialGenreFilter === 'es' || initialGenreFilter === 'de' || initialGenreFilter === 'fr')
      ) {
        return 'all';
      }
      return initialGenreFilter;
    }
    if (
      savedFiction.genreFilter === 'techno-thriller' ||
      savedFiction.genreFilter === 'dark-fantasy' ||
      savedFiction.genreFilter === 'nonfiction' ||
      (savedFiction.genreFilter === 'es' && languageFilter !== 'en') ||
      (savedFiction.genreFilter === 'de' && languageFilter !== 'en') ||
      (savedFiction.genreFilter === 'fr' && languageFilter !== 'en')
    ) {
      return savedFiction.genreFilter;
    }
    return 'all';
  });
  const [seriesFilter, setSeriesFilter] = useState<FantasySubFilter>(
    savedFiction.seriesFilter === 'unbroken-mark' ||
      savedFiction.seriesFilter === 'translations-es' ||
      savedFiction.seriesFilter === 'translations-de' ||
      savedFiction.seriesFilter === 'translations-fr' ||
      savedFiction.seriesFilter === 'sister-sagas'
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
      { genreFilter, seriesFilter, selectedRoadmapNum },
      90
    );
  }, [genreFilter, seriesFilter, selectedRoadmapNum]);

  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>('all');
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (languageFilter === 'es') {
      if (genreFilter !== 'es') setGenreFilter('es');
      if (seriesFilter !== 'all') setSeriesFilter('all');
      return;
    }
    if (languageFilter === 'de') {
      if (genreFilter !== 'de') setGenreFilter('de');
      if (seriesFilter !== 'all') setSeriesFilter('all');
      return;
    }
    if (languageFilter === 'fr') {
      if (genreFilter !== 'fr') setGenreFilter('fr');
      if (seriesFilter !== 'all') setSeriesFilter('all');
      return;
    }
    if (languageFilter === 'en') {
      if (genreFilter === 'es' || genreFilter === 'de' || genreFilter === 'fr') {
        setGenreFilter('all');
      }
      if (
        seriesFilter === 'translations-es' ||
        seriesFilter === 'translations-de' ||
        seriesFilter === 'translations-fr'
      ) {
        setSeriesFilter('all');
      }
    }
  }, [languageFilter, genreFilter, seriesFilter]);

  useEffect(() => {
    if (!initialGenreFilter) return;
    if (languageFilter === 'es') {
      setGenreFilter('es');
    } else if (languageFilter === 'de') {
      setGenreFilter('de');
    } else if (languageFilter === 'fr') {
      setGenreFilter('fr');
    } else if (
      languageFilter === 'en' &&
      (initialGenreFilter === 'es' || initialGenreFilter === 'de' || initialGenreFilter === 'fr')
    ) {
      setGenreFilter('all');
    } else {
      setGenreFilter(initialGenreFilter);
    }
    setSeriesFilter('all');
    setAvailabilityFilter('all');
    onClearInitialGenre?.();
  }, [initialGenreFilter, onClearInitialGenre, languageFilter]);

  useEffect(() => {
    if (!scrollToPrequelVault && !initialPrequelId) return;
    if (showEnglish) {
      setGenreFilter('dark-fantasy');
    }
    const timer = window.setTimeout(() => {
      const target = document.getElementById('vault');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [scrollToPrequelVault, initialPrequelId, showEnglish]);

  const honestMarkFreeActive = isHonestMarkFreeKindleWindow(now);
  const coldIronReleased = isColdIronRoadReleased(now);

  const visibleGenreTabs = useMemo(() => {
    if (languageFilter === 'es') return GENRE_TABS.filter((tab) => tab.id === 'es');
    if (languageFilter === 'de') return GENRE_TABS.filter((tab) => tab.id === 'de');
    if (languageFilter === 'fr') return GENRE_TABS.filter((tab) => tab.id === 'fr');
    if (languageFilter === 'en') {
      return GENRE_TABS.filter((tab) => tab.id !== 'es' && tab.id !== 'de' && tab.id !== 'fr');
    }
    return GENRE_TABS;
  }, [languageFilter]);

  const visibleFantasySubTabs = useMemo(
    () =>
      FANTASY_SUB_TABS.filter((tab) => {
        if (tab.id === 'translations-es') return showSpanish;
        if (tab.id === 'translations-de') return showGerman;
        if (tab.id === 'translations-fr') return showFrench;
        if (tab.id === 'unbroken-mark' || tab.id === 'sister-sagas') return showEnglish;
        return true;
      }),
    [showEnglish, showSpanish, showGerman, showFrench]
  );

  const seriesScopedBooks = useMemo(() => {
    const baseCatalog =
      languageFilter === 'en'
        ? FICTION_CATALOG.filter((b) => b.series !== 'translations')
        : languageFilter === 'es'
          ? FICTION_CATALOG.filter((b) => b.series === 'translations' && b.id.startsWith('trans-es-'))
          : languageFilter === 'de'
            ? FICTION_CATALOG.filter((b) => b.series === 'translations' && b.id.startsWith('trans-de-'))
            : languageFilter === 'fr'
              ? FICTION_CATALOG.filter((b) => b.series === 'translations' && b.id.startsWith('trans-fr-'))
              : FICTION_CATALOG;

    if (genreFilter === 'nonfiction') return [];
    if (genreFilter === 'es') {
      return baseCatalog.filter((b) => b.series === 'translations' && b.id.startsWith('trans-es-'));
    }
    if (genreFilter === 'de') {
      return baseCatalog.filter((b) => b.series === 'translations' && b.id.startsWith('trans-de-'));
    }
    if (genreFilter === 'fr') {
      return baseCatalog.filter((b) => b.series === 'translations' && b.id.startsWith('trans-fr-'));
    }
    if (genreFilter === 'techno-thriller') {
      return baseCatalog.filter(
        (b) =>
          b.series === 'port-eylisia' ||
          (b.series === 'translations' && b.id.includes('-pe-') && !b.id.endsWith('-coloring'))
      );
    }
    if (genreFilter === 'dark-fantasy') {
      const fantasyBooks = baseCatalog.filter(
        (b) =>
          b.series !== 'port-eylisia' &&
          !b.id.includes('-pe-') &&
          !b.id.includes('-clanker-') &&
          !b.id.endsWith('-coloring')
      );
      if (seriesFilter === 'all') return fantasyBooks;
      if (seriesFilter === 'translations-es') {
        return fantasyBooks.filter((b) => b.series === 'translations' && b.id.startsWith('trans-es-'));
      }
      if (seriesFilter === 'translations-de') {
        return fantasyBooks.filter((b) => b.series === 'translations' && b.id.startsWith('trans-de-'));
      }
      if (seriesFilter === 'translations-fr') {
        return fantasyBooks.filter((b) => b.series === 'translations' && b.id.startsWith('trans-fr-'));
      }
      if (seriesFilter === 'sister-sagas') {
        return fantasyBooks.filter((b) => b.series === 'sister-sagas' || b.id.includes('-gl-'));
      }
      return fantasyBooks.filter((b) => b.series === seriesFilter);
    }
    return baseCatalog.filter((b) => !b.id.endsWith('-coloring') && !b.id.includes('-clanker-'));
  }, [genreFilter, seriesFilter, languageFilter]);

  const availabilityCounts = useMemo(() => {
    const available = seriesScopedBooks.filter((b) => isBookAvailableNow(b, now)).length;
    const upcoming = seriesScopedBooks.length - available;
    return { all: seriesScopedBooks.length, available, upcoming };
  }, [seriesScopedBooks, now]);

  const filteredBooks = useMemo(() => {
    if (availabilityFilter === 'available') {
      return seriesScopedBooks.filter((b) => isBookAvailableNow(b, now));
    }
    if (availabilityFilter === 'upcoming') {
      return seriesScopedBooks.filter((b) => !isBookAvailableNow(b, now));
    }
    return seriesScopedBooks;
  }, [seriesScopedBooks, availabilityFilter, now]);

  const orderedRowGroups = useMemo<BookRowGroup[]>(() => {
    const byId = new Map(filteredBooks.map((b) => [b.id, b]));
    const pick = (ids: readonly string[]) =>
      ids.map((id) => byId.get(id)).filter((b): b is FictionTitle => Boolean(b));

    const langPill: Record<'en' | 'es' | 'de' | 'fr', { badge: string; pillClass: string }> = {
      en: { badge: 'ENGLISH', pillClass: 'border-amber-400/45 bg-amber-500/15 text-amber-200' },
      es: { badge: 'ESPAÑOL', pillClass: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200' },
      de: { badge: 'DEUTSCH', pillClass: 'border-sky-400/45 bg-sky-500/15 text-sky-200' },
      fr: { badge: 'FRANÇAIS', pillClass: 'border-indigo-400/45 bg-indigo-500/15 text-indigo-200' },
    };

    const groups: BookRowGroup[] = [];
    const pushGroup = (
      key: string,
      lang: 'en' | 'es' | 'de' | 'fr',
      heading: string,
      subLabel: string,
      ids: readonly string[]
    ) => {
      const books = pick(ids);
      if (books.length > 0) {
        groups.push({ key, lang, ...langPill[lang], heading, subLabel, books });
      }
    };

    // Single-language catalog tabs (ES / DE / FR): organized by series in strict reading order
    if (genreFilter === 'es' || genreFilter === 'de' || genreFilter === 'fr') {
      const lang = genreFilter;
      const umLabel =
        lang === 'es'
          ? 'La Marca Firme y Piedras Angulares'
          : lang === 'de'
            ? 'Das Ungebrochene Mal & Grundsteine'
            : "La Marque Indélébile & Les Pierres d'Assise";
      const peLabel =
        lang === 'es'
          ? 'La Trilogía de Port Eylisia'
          : lang === 'de'
            ? 'Die Port-Eylisia-Trilogie'
            : 'La Trilogie de Port-Eylisia';
      const glLabel =
        lang === 'es'
          ? 'El Libro Mayor Dorado'
          : lang === 'de'
            ? 'Das Vergoldete Hauptbuch'
            : 'Le Grand Livre Doré';
      const clankerLabel =
        lang === 'es'
          ? 'Serie ¡Hey Clanker!'
          : lang === 'de'
            ? 'Hey Clanker! Reihe'
            : 'La Série Clanker';
      const coloringLabel =
        lang === 'es'
          ? 'Cuadernos Oficiales de Colorear'
          : lang === 'de'
            ? 'Offizielle Malbücher'
            : 'Cahiers de Coloriage Officiels';

      pushGroup(`${lang}-um`, lang, umLabel, 'Reading Order', UNBROKEN_MARK_ORDER_BY_LANG[lang]);
      pushGroup(`${lang}-pe`, lang, peLabel, 'Books 1–3', PORT_EYLISIA_ORDER_BY_LANG[lang]);
      pushGroup(`${lang}-gl`, lang, glLabel, lang === 'fr' ? 'Livre 1' : 'Books 1–3', GILDED_LEDGER_ORDER_BY_LANG[lang]);
      pushGroup(`${lang}-clanker`, lang, clankerLabel, 'Books 1–4', CLANKER_ORDER_BY_LANG[lang]);
      pushGroup(`${lang}-coloring`, lang, coloringLabel, '4 Series', COLORING_ORDER_BY_LANG[lang]);
      return groups;
    }

    // Techno-Thriller tab: Port Eylisia in strict EN -> ES -> DE -> FR rows
    if (genreFilter === 'techno-thriller') {
      pushGroup('pe-en', 'en', 'The Port Eylisia Trilogy — English', 'Books 1–3', PORT_EYLISIA_ORDER_BY_LANG.en);
      pushGroup('pe-es', 'es', 'La Trilogía de Port Eylisia — Español', 'Libros 1–3', PORT_EYLISIA_ORDER_BY_LANG.es);
      pushGroup('pe-de', 'de', 'Die Port-Eylisia-Trilogie — Deutsch', 'Bände 1–3', PORT_EYLISIA_ORDER_BY_LANG.de);
      pushGroup('pe-fr', 'fr', 'La Trilogie de Port-Eylisia — Français', 'Livres 1–3', PORT_EYLISIA_ORDER_BY_LANG.fr);
      return groups;
    }

    // Gilded Ledger sub-tab: strict EN -> ES -> DE -> FR rows
    if (genreFilter === 'dark-fantasy' && seriesFilter === 'sister-sagas') {
      pushGroup('gl-en', 'en', 'The Gilded Ledger — English', 'Books 1–3', GILDED_LEDGER_ORDER_BY_LANG.en);
      pushGroup('gl-es', 'es', 'El Libro Mayor Dorado — Español', 'Libros 1–3', GILDED_LEDGER_ORDER_BY_LANG.es);
      pushGroup('gl-de', 'de', 'Das Vergoldete Hauptbuch — Deutsch', 'Bände 1–3', GILDED_LEDGER_ORDER_BY_LANG.de);
      pushGroup('gl-fr', 'fr', 'Le Grand Livre Doré — Français', 'Livre 1', GILDED_LEDGER_ORDER_BY_LANG.fr);
      return groups;
    }

    // Default (All Books & Dark Fantasy): The Unbroken Mark & Foundation Stones in strict EN -> ES -> DE -> FR rows,
    // followed by Port Eylisia (EN -> ES -> DE -> FR) and Gilded Ledger (EN -> ES -> DE -> FR) when included.
    pushGroup('um-en', 'en', 'The Unbroken Mark & Foundation Stones — English', 'Books 1–10 · Omnibuses · Foundation Stones', UNBROKEN_MARK_ORDER_BY_LANG.en);
    pushGroup('um-es', 'es', 'La Marca Firme y Piedras Angulares — Español', 'Libros 1–10 · Ómnibus · Piedras Angulares', UNBROKEN_MARK_ORDER_BY_LANG.es);
    pushGroup('um-de', 'de', 'Das Ungebrochene Mal & Grundsteine — Deutsch', 'Bücher 1–10 · Sammelband · Grundsteine', UNBROKEN_MARK_ORDER_BY_LANG.de);
    pushGroup('um-fr', 'fr', "La Marque Indélébile & Les Pierres d'Assise — Français", 'Livres 1–6 · Intégrales 1–2 · Tomes 1–2', UNBROKEN_MARK_ORDER_BY_LANG.fr);

    if (genreFilter === 'all') {
      pushGroup('pe-en', 'en', 'The Port Eylisia Trilogy — English', 'Books 1–3', PORT_EYLISIA_ORDER_BY_LANG.en);
      pushGroup('pe-es', 'es', 'La Trilogía de Port Eylisia — Español', 'Libros 1–3', PORT_EYLISIA_ORDER_BY_LANG.es);
      pushGroup('pe-de', 'de', 'Die Port-Eylisia-Trilogie — Deutsch', 'Bände 1–3', PORT_EYLISIA_ORDER_BY_LANG.de);
      pushGroup('pe-fr', 'fr', 'La Trilogie de Port-Eylisia — Français', 'Livres 1–3', PORT_EYLISIA_ORDER_BY_LANG.fr);
    }

    if (genreFilter === 'all' || (genreFilter === 'dark-fantasy' && seriesFilter === 'all')) {
      pushGroup('gl-en', 'en', 'The Gilded Ledger — English', 'Books 1–3', GILDED_LEDGER_ORDER_BY_LANG.en);
      pushGroup('gl-es', 'es', 'El Libro Mayor Dorado — Español', 'Libros 1–3', GILDED_LEDGER_ORDER_BY_LANG.es);
      pushGroup('gl-de', 'de', 'Das Vergoldete Hauptbuch — Deutsch', 'Bände 1–3', GILDED_LEDGER_ORDER_BY_LANG.de);
      pushGroup('gl-fr', 'fr', 'Le Grand Livre Doré — Français', 'Livre 1', GILDED_LEDGER_ORDER_BY_LANG.fr);
    }

    return groups;
  }, [filteredBooks, genreFilter, seriesFilter]);

  const activeRoadmap =
    UNBROKEN_ROADMAP.find((r) => r.number === selectedRoadmapNum) ||
    UNBROKEN_ROADMAP[3];

  const handleRoadmapInspect = (bookId?: string) => {
    if (!bookId) return;
    const found = FICTION_CATALOG.find((b) => b.id === bookId);
    if (found) onInspectBook(found);
  };

  const bookOneAudioTitle = useMemo(
    () => FICTION_CATALOG.find((b) => b.id === 'um-book-1'),
    []
  );

  const scrollToAudioPreview = () => {
    const el = document.getElementById('audiobook-preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="bg-[#0C0D10] text-zinc-100">
      {/* Header */}
      <section className="border-b border-white/10 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-amber-400">
            {languageFilter === 'es'
              ? 'Catálogo Oficial de Libros · Unbroken Press'
              : languageFilter === 'de'
                ? 'Offizieller Buchkatalog · Unbroken Press'
                : languageFilter === 'fr'
                  ? 'Catalogue Officiel de Livres · Unbroken Press'
                  : 'Unbroken Press Books Catalog'}
          </p>
          <h1 className="mt-3 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">
              {languageFilter === 'es'
                ? 'Historias Bajo Presión.'
                : languageFilter === 'de'
                  ? 'Geschichten unter Druck.'
                  : languageFilter === 'fr'
                    ? 'Des Histoires Sous Pression.'
                    : 'Stories Under Pressure.'}
            </span>
            <span className="block text-amber-400">
              {languageFilter === 'es'
                ? 'Ediciones Oficiales en Español.'
                : languageFilter === 'de'
                  ? 'Offizielle Deutsche Ausgaben.'
                  : languageFilter === 'fr'
                    ? 'Éditions Françaises Officielles.'
                    : 'Built Across Every Genre.'}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
            {languageFilter === 'es'
              ? 'Explora las 27 ediciones oficiales en español de CJ GREEN y Unbroken Press LLC: fantasía oscura, tecno-thriller marítimo, LitRPG industrial, divulgación de IA y cuadernos de colorear.'
              : languageFilter === 'de'
                ? 'Entdecke alle 27 offiziellen deutschen Ausgaben von CJ GREEN & Unbroken Press LLC: Dark Fantasy, maritimer Techno-Thriller, Gaslamp-LitRPG, KI-Sachbuch und offizielle Malbücher.'
                : languageFilter === 'fr'
                  ? 'Découvrez les 22 éditions françaises officielles de CJ GREEN et Unbroken Press LLC : dark fantasy ouvrière, techno-thriller maritime, dark fantasy industrielle, essais sur l’IA et cahiers de coloriage officiels.'
                  : 'Explore contemporary maritime techno-thrillers, working-class dark fantasy & LitRPG, pop-science nonfiction, and K–12 classroom companions from CJ GREEN & Unbroken Press LLC.'}
          </p>

          {/* Primary Genre Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter books catalog by genre"
            className="mx-auto mt-6 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-md border border-white/10 bg-[#13151B] p-1.5"
          >
            {visibleGenreTabs.map((tab) => {
              const active = genreFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setGenreFilter(tab.id);
                    if (tab.id === 'all') {
                      setSeriesFilter('all');
                    }
                    setAvailabilityFilter('all');
                  }}
                  className={`min-h-[40px] rounded px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer sm:text-sm ${
                    active
                      ? tab.id === 'techno-thriller'
                        ? 'bg-[#E59A38] text-[#071019]'
                        : 'bg-amber-500 text-zinc-950'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Sub-Series Filter (Shown when browsing Dark Fantasy & LitRPG) */}
          {genreFilter === 'dark-fantasy' && (
            <div
              role="group"
              aria-label="Filter dark fantasy series"
              className="mx-auto mt-3 flex flex-wrap items-center justify-center gap-2"
            >
              {visibleFantasySubTabs.map((tab) => {
                const active = seriesFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSeriesFilter(tab.id);
                      setAvailabilityFilter('all');
                    }}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'border-amber-400/75 bg-amber-500/20 text-amber-200'
                        : 'border-white/12 bg-[#13151B]/80 text-zinc-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Secondary Availability Toggle (Shown for Fiction & Thriller tabs) */}
          {genreFilter !== 'nonfiction' && (
            <div
              role="group"
              aria-label="Filter by availability"
              className="mx-auto mt-3 flex flex-wrap items-center justify-center gap-2"
            >
              {(
                [
                  { id: 'all', label: `All Titles (${availabilityCounts.all})` },
                  { id: 'available', label: `Available Now (${availabilityCounts.available})` },
                  { id: 'upcoming', label: `Pre-Orders & Coming Soon (${availabilityCounts.upcoming})` },
                ] as const
              ).map((pill) => {
                const active = availabilityFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setAvailabilityFilter(pill.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'border-amber-400/75 bg-amber-500/15 text-amber-200'
                        : 'border-white/10 bg-transparent text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Catalog Grid */}
      <section id="books" className="scroll-mt-24 border-b border-white/10 py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Featured Techno-Thriller Series Strip: The Port Eylisia Trilogy */}
          {showEnglish && (genreFilter === 'all' || genreFilter === 'techno-thriller') && (
            <div
              id="port-eylisia-spotlight"
              className="scroll-mt-24 mb-8 overflow-hidden rounded-lg border border-[#2B435B] bg-gradient-to-br from-[#0E1A26] via-[#071019] to-[#0E1A26] p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-sm bg-[#E59A38] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#071019]">
                      Out Now on Amazon KDP
                    </span>
                    <span className="font-mono font-semibold text-[#E59A38]">
                      Techno-Thriller
                    </span>
                    <span aria-hidden="true" className="text-[#3B556E]">·</span>
                    <span className="text-[#9DB7CE]">New Contemporary Trilogy · CJ GREEN</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F1F6FA]">
                    {PORT_EYLISIA_HERO.title} — Complete Series Showcase
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D2DFE9]">
                    {PORT_EYLISIA_HERO.hook}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={localizeAmazonUrl(PORT_EYLISIA_BOOK1_AMAZON_URL)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#E59A38] px-4 py-2.5 text-xs font-bold text-[#071019] transition-colors hover:bg-[#F5B759] whitespace-nowrap"
                    >
                      <span>Read on Amazon</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {(() => {
                      const pe1BnUrl = getBarnesAndNobleUrl(PORT_EYLISIA_BOOKS[0]);
                      if (!pe1BnUrl) return null;
                      return (
                        <a
                          href={pe1BnUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-emerald-400/50 bg-emerald-500/12 px-3.5 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/22 whitespace-nowrap"
                        >
                          <span>{uiCopy.actions.barnesAndNoble}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      );
                    })()}
                    <button
                      type="button"
                      onClick={() => onNavigate('port-eylisia')}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#3B556E] bg-[#0B1622] px-4 py-2.5 text-xs font-semibold text-[#E6EEF5] transition-colors hover:border-[#E59A38] hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <span>Explore All 3 Books</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Uncropped 2:3 3-Cover Preview Strip */}
                <div className="grid grid-cols-3 gap-3 lg:col-span-5">
                  {PORT_EYLISIA_BOOKS.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onNavigate('port-eylisia', book.id)}
                      aria-label={`Open ${book.title} in The Port Eylisia Trilogy showcase`}
                      className="group overflow-hidden rounded-[2px] border border-[#2B435B] bg-[#071019] p-1 transition-transform duration-200 hover:-translate-y-1 hover:border-[#E59A38] cursor-pointer"
                    >
                      <div className="aspect-[2/3] w-full overflow-hidden bg-[#071019]">
                        <img
                          src={resolveAssetUrl(book.coverUrl)}
                          alt={book.coverAlt}
                          loading="eager"
                          decoding="async"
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

          {/* Compact 2027 Trilogy Feature Strip for The Gilded Ledger */}
          {showEnglish &&
            (genreFilter === 'all' ||
              (genreFilter === 'dark-fantasy' &&
                (seriesFilter === 'all' || seriesFilter === 'sister-sagas'))) && (
            <div
              id="gilded-ledger"
              className="scroll-mt-24 mb-8 overflow-hidden rounded-lg border border-[#C99E4C]/45 bg-gradient-to-br from-[#161C24] via-[#0D1117] to-[#161C24] p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#C99E4C]">
                      Dark Fantasy &amp; LitRPG
                    </span>
                    <span aria-hidden="true" className="text-[#2B3440]">·</span>
                    <span className="text-[#E8C97E]">Standalone Trilogy · CJ Green</span>
                    <span aria-hidden="true" className="text-[#2B3440]">·</span>
                    <span className="text-[#38BDF8]">Working-Class Ledger LitRPG</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-wide text-[#F4F1EA]">
                    THE GILDED LEDGER — Complete Series Showcase
                  </h2>
                  <p className="mt-1 font-display text-sm italic text-[#E8C97E]">
                    &ldquo;Lords wear the velvet. We hold the seams.&rdquo;
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F4F1EA]/80">
                    A complete standalone gaslamp industrial fantasy trilogy set in multi-race Minu-Grund — launching with <em>Velvet and Iron</em> (128,620 words), followed by <em>The Siphon War</em> and <em>The Sovereign Ledger</em>.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={localizeAmazonUrl('https://www.amazon.com/dp/B0HX19J3DY')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#C99E4C] px-4 py-2.5 text-xs font-bold text-[#0D1117] transition-colors hover:bg-[#DFB968] whitespace-nowrap"
                    >
                      <span>Book 1: Velvet and Iron on Amazon</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {(() => {
                      const gl1BnUrl = getBarnesAndNobleUrl(GILDED_LEDGER_BOOKS[0]);
                      if (!gl1BnUrl) return null;
                      return (
                        <a
                          href={gl1BnUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-400/50 bg-emerald-500/12 px-3.5 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/22 whitespace-nowrap"
                        >
                          <span>{uiCopy.actions.barnesAndNoble}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      );
                    })()}
                    <button
                      type="button"
                      onClick={() => onNavigate('gilded-ledger')}
                      className="inline-flex items-center gap-2 rounded-sm border border-[#C99E4C]/55 bg-[#0D1117] px-4 py-2.5 text-xs font-semibold text-[#E8C97E] transition-colors hover:border-[#C99E4C] hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <span>Enter The Gilded Ledger Showcase</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-[11px] text-[#38BDF8]">
                      Book 1 Live Now · Books 2 &amp; 3 Coming Soon
                    </span>
                  </div>
                </div>

                {/* Uncropped 2:3 3-Cover Preview Strip */}
                <div className="grid grid-cols-3 gap-3 lg:col-span-5">
                  {GILDED_LEDGER_BOOKS.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onNavigate('gilded-ledger', book.id)}
                      aria-label={`Open ${book.title} in The Gilded Ledger showcase`}
                      className="group overflow-hidden rounded-[2px] border border-[#C99E4C]/35 bg-[#0D1117] transition-transform duration-200 hover:-translate-y-1 hover:border-[#C99E4C] cursor-pointer"
                    >
                      <div className="aspect-[2/3] w-full overflow-hidden bg-[#0D1117]">
                        <picture className="block h-full w-full">
                          {book.coverWebpUrl && (
                            <source
                              srcSet={resolveAssetUrl(book.coverWebpUrl)}
                              type="image/webp"
                            />
                          )}
                          <img
                            src={resolveAssetUrl(book.coverUrl)}
                            alt={book.coverAlt}
                            width={832}
                            height={1248}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top"
                          />
                        </picture>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Multilingual Parity Spotlight Header (Shown on Español / Deutsch / Français tabs) */}
          {((showSpanish && genreFilter === 'es') ||
            (showGerman && genreFilter === 'de') ||
            (showFrench && genreFilter === 'fr')) && (
            <div className="mb-8 rounded-lg border border-amber-400/35 bg-gradient-to-r from-[#17130C] via-[#12141B] to-[#0D131D] p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
                    {genreFilter === 'es'
                      ? 'Catálogo Oficial en Español · 27 Ediciones · 4 Series + Colorear'
                      : genreFilter === 'de'
                        ? 'Offizieller Deutscher Katalog · 27 Ausgaben · 4 Reihen + Malbücher'
                        : 'Catalogue Officiel en Français · 22 Éditions · 4 Séries + Coloriage'}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    {genreFilter === 'es'
                      ? 'Unbroken Press en Español — Paridad Completa (27 Ediciones)'
                      : genreFilter === 'de'
                        ? 'Unbroken Press auf Deutsch — Volle Parität (27 Ausgaben)'
                        : 'Unbroken Press en Français — Catalogue Officiel (22 Éditions)'}
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-sm text-zinc-300">
                    {genreFilter === 'es'
                      ? 'Explora las 27 ediciones oficiales en español: La Marca Firme (Libros 1–10 + El Arco Vivo + Piedras Angulares Vols. 1–2), La Trilogía de Port Eylisia completa (Libros 1–3), El Libro Mayor Dorado completo (Libros 1–3), ¡Hey Clanker! (Libros 1–4 por CJ GREEN & GEMINI) y los 4 Cuadernos Oficiales de Colorear.'
                      : genreFilter === 'de'
                        ? 'Entdecke alle 27 offiziellen deutschen Ausgaben: Das Ungebrochene Mal (Bücher 1–10 + Der Lebende Bogen + Grundsteine Bde. 1–2), die komplette Port-Eylisia-Trilogie (Bände 1–3), Das Vergoldete Hauptbuch (Bände 1–3), Hey Clanker! (Bände 1–4 von CJ GREEN & GEMINI) sowie alle 4 offiziellen Malbücher.'
                        : 'Découvrez les 22 éditions françaises officielles : La Marque Indélébile (Livres 1–6, Intégrales 1 & 2, Les Pierres d’Assise Tomes 1–2), La Trilogie de Port-Eylisia (Livres 1–3), Le Grand Livre Doré (Velours et Fer), La Série Clanker (Livres 1–4 par CJ GREEN & GEMINI) et les 4 Cahiers de Coloriage Officiels.'}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-200">
                    Bowker ISBNs Verified
                  </span>
                  {(languageFilter === 'es' || languageFilter === 'de' || languageFilter === 'fr') && (
                    <button
                      type="button"
                      onClick={() => setLanguageFilter('all')}
                      className="rounded-full border border-amber-400/45 bg-amber-500/15 px-3 py-1 font-sans text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {uiCopy.actions.switchToAllLanguages}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Fiction & Techno-Thriller Book Rows (Strict EN → ES → DE → FR Reading Order) */}
          {genreFilter !== 'nonfiction' && (
          <div className="space-y-12">
            {orderedRowGroups.map((group) => (
              <div key={group.key}>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider ${group.pillClass}`}
                    >
                      {group.badge}
                    </span>
                    <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {group.heading}
                    </h2>
                    <span className="text-xs text-zinc-400">· {group.subLabel}</span>
                  </div>
                  <span className="font-mono text-xs text-zinc-400 tabular-nums">
                    {group.books.length} {group.books.length === 1 ? 'title' : 'titles'}
                  </span>
                </div>

                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.books.map((book, index) => {
              const isGildedLedgerBook = book.series === 'sister-sagas';
              const isPortEylisiaBook = book.series === 'port-eylisia';
              const langSuffix = book.id.startsWith('trans-de-')
                ? 'Deutsch'
                : book.id.startsWith('trans-fr-')
                  ? 'Français'
                  : 'Español';
              const genreLabel = isPortEylisiaBook
                ? 'Techno-Thriller'
                : book.series === 'translations'
                  ? book.id.includes('-pe-')
                    ? `Techno-Thriller · ${langSuffix}`
                    : book.id.includes('-gl-')
                      ? `Dark Fantasy · ${langSuffix}`
                      : book.id.includes('-clanker-')
                        ? book.id.startsWith('trans-de-')
                          ? 'Sachbuch · Deutsch'
                          : book.id.startsWith('trans-fr-')
                            ? 'Essai & IA · Français'
                            : 'Pop-Science · Español'
                        : `Dark Fantasy · ${langSuffix}`
                  : 'Dark Fantasy & LitRPG';
              return (
              <article
                key={book.id}
                className={`group flex flex-col justify-between rounded-lg border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                  isPortEylisiaBook
                    ? 'border-[#2B435B] bg-[#0D1824] hover:border-[#E59A38]/70'
                    : 'border-white/10 bg-[#14161B] hover:border-amber-400/40'
                }`}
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
                      author={book.id.includes('-clanker-') ? 'CJ GREEN & GEMINI' : 'CJ GREEN'}
                      imageUrl={book.imageUrl}
                      webpUrl={isGildedLedgerBook ? book.coverWebpUrl : undefined}
                      altText={book.coverAlt}
                      isFinishedCover={book.isFinishedCover}
                      aspectClass={
                        isGildedLedgerBook ||
                        isPortEylisiaBook ||
                        book.id === 'trans-es-2' ||
                        book.id.includes('-gl-') ||
                        book.id.includes('-pe-')
                          ? 'aspect-[2/3]'
                          : undefined
                      }
                      useCoverTopFit={isGildedLedgerBook}
                      priority={index < 3}
                      variant={book.coverStyle}
                    />
                  </button>

                  {/* Clean Metadata Row with Subtle Genre Label */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    <span
                      className={`font-semibold ${
                        isPortEylisiaBook ? 'text-[#E59A38]' : 'text-amber-400'
                      }`}
                    >
                      {genreLabel}
                    </span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="font-mono text-[11px] text-zinc-300 tabular-nums">
                      {book.bookNumber}
                    </span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    {book.id === 'um-book-4' ? (
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          coldIronReleased ? 'text-[#F5C451]' : 'text-sky-300'
                        }`}
                      >
                        {getColdIronRoadBadge(now)}
                      </span>
                    ) : (
                      <span
                        className={`text-[11px] font-medium ${
                          isBookAvailableNow(book, now)
                            ? 'text-emerald-300'
                            : 'text-zinc-300'
                        }`}
                      >
                        {book.status}
                      </span>
                    )}
                    {book.id === 'um-book-3' && honestMarkFreeActive && (
                      <span className="font-mono text-[11px] font-bold text-[#F5C451]">
                        · $0.00 Free on Kindle (Dec 17–19)
                      </span>
                    )}
                    {book.directPreOrder && (
                      <span className="font-mono text-[11px] font-semibold text-emerald-300 tabular-nums">
                        · {formatLocalPrice(`${book.directPreOrder.paperbackPrice.toFixed(2)}+`)}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-display text-xl font-semibold text-white">
                    {book.title}
                  </h2>

                  {/* Single-sentence Hook */}
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300 line-clamp-2">
                    {book.tagline}
                  </p>

                  {/* Progressive Disclosure: Full Synopsis, Formats & ISBNs */}
                  <DisclosurePanel
                    label="Synopsis & Specs"
                    variant="dark"
                    className="mt-3.5"
                    triggerClassName="w-full"
                  >
                    <div className="rounded-md border border-white/10 bg-[#0D0F15] p-3.5 text-xs space-y-2.5">
                      <p className="leading-relaxed text-zinc-300">{book.synopsis}</p>
                      <p className="text-zinc-400">
                        <strong className="text-zinc-200">Formats:</strong>{' '}
                        {book.formats.join(' · ')}
                        {book.narrator && (
                          <>
                            {' '}
                            (Narrated by{' '}
                            {renderTextWithEcHartLinks(book.narrator, { onNavigate })})
                          </>
                        )}
                      </p>
                      {book.isbn && (
                        <p className="font-mono text-[11px] tabular-nums text-amber-200/90">
                          ISBN {book.isbn}
                          {book.asin ? ` · ASIN ${book.asin}` : ''}
                        </p>
                      )}
                    </div>
                  </DisclosurePanel>
                </div>

                {/* Primary Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
                  <button
                    type="button"
                    onClick={() => onInspectBook(book)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-300 whitespace-nowrap hover:bg-amber-500/20 transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{uiCopy.actions.lookInside}</span>
                  </button>

                  {isPortEylisiaBook && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          'port-eylisia',
                          PORT_EYLISIA_ANCHOR_BY_ID[book.id] || undefined
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#E59A38] px-3.5 py-2 text-xs font-bold text-[#071019] whitespace-nowrap hover:bg-[#F5B759] transition-colors cursor-pointer"
                    >
                      <span>Series Page</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}

                  {book.amazonUrl ? (
                    <a
                      href={localizeAmazonUrl(book.amazonUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors"
                    >
                      <span>
                        {book.id === 'pe-book-1'
                          ? 'Read on Amazon'
                          : book.id === 'um-book-4'
                            ? getColdIronRoadCtaLabel(now)
                            : book.id === 'um-book-3' && honestMarkFreeActive
                              ? '$0.00 Kindle Freebie'
                              : 'Amazon / Kindle+'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : book.directPreOrder ? (
                    <button
                      type="button"
                      onClick={() => onPreOrderBook(book)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pre-Order</span>
                    </button>
                  ) : null}

                  {(() => {
                    const bnUrl = getBarnesAndNobleUrl(book);
                    if (!bnUrl) return null;
                    return (
                      <a
                        href={bnUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-emerald-500/12 px-3 py-2 text-xs font-semibold text-emerald-200 whitespace-nowrap hover:bg-emerald-500/22 transition-colors"
                      >
                        <span>{uiCopy.actions.barnesAndNoble}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    );
                  })()}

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

                  {book.audioSample && (
                    <button
                      type="button"
                      onClick={scrollToAudioPreview}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/12 px-3.5 py-2 text-xs font-semibold text-[#F5C451] whitespace-nowrap hover:bg-amber-500/22 transition-colors cursor-pointer"
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Listen: {book.audioSample.title}</span>
                    </button>
                  )}

                  {book.directPrintUrl && (
                    <a
                      href={book.directPrintUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#F5C451]/45 bg-[#F5C451]/10 px-3.5 py-2 text-xs font-semibold text-[#F5C451] whitespace-nowrap hover:bg-[#F5C451]/20 transition-colors"
                    >
                      <span>{book.directPrintLabel || "Order Collector's Hardcover Direct"}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
              );
                  })}
                </div>
              </div>
            ))}
          </div>
          )}

          {/* Official Coloring Companions Row (Strict EN → ES → DE → FR) */}
          {(genreFilter === 'all' || genreFilter === 'dark-fantasy') && seriesFilter !== 'sister-sagas' && (
            <div className="mt-12 -mx-4 sm:-mx-6 lg:-mx-8">
              <SeriesColoringCompanionsRow
                variant="fantasy"
                eyebrow="Official Coloring Companions · EN → ES → DE → FR"
                heading="Heroes of the Living Arch — All 4 Language Editions"
                description="60 mirrored story guides and crisp single-sided coloring plates from The Unbroken Mark, available in English, Spanish, German, and French."
                companions={[
                  { lang: 'en', comicId: 'comp-living-arch' },
                  { lang: 'es', comicId: 'comp-living-arch-es', fictionId: 'trans-es-um-coloring' },
                  { lang: 'de', comicId: 'comp-living-arch-de', fictionId: 'trans-de-um-coloring' },
                  { lang: 'fr', comicId: 'comp-living-arch-fr', fictionId: 'trans-fr-um-coloring' },
                ]}
                onNavigate={onNavigate}
                onInspectFiction={onInspectBook}
              />
            </div>
          )}

          {genreFilter === 'techno-thriller' && (
            <div className="mt-12 -mx-4 sm:-mx-6 lg:-mx-8">
              <SeriesColoringCompanionsRow
                variant="maritime"
                eyebrow="Official Coloring Companions · EN → ES → DE → FR"
                heading="Voyages of Port Eylisia — All 4 Language Editions"
                description="24 single-sided 300-DPI maritime and architectural coloring plates from The Port Eylisia Trilogy in English, Spanish, German, and French."
                companions={[
                  { lang: 'en', comicId: 'comp-port-eylisia' },
                  { lang: 'es', comicId: 'comp-port-eylisia-es', fictionId: 'trans-es-pe-coloring' },
                  { lang: 'de', comicId: 'comp-port-eylisia-de', fictionId: 'trans-de-pe-coloring' },
                  { lang: 'fr', comicId: 'comp-port-eylisia-fr', fictionId: 'trans-fr-pe-coloring' },
                ]}
                onNavigate={onNavigate}
                onInspectFiction={onInspectBook}
              />
            </div>
          )}

          {genreFilter === 'dark-fantasy' && seriesFilter === 'sister-sagas' && (
            <div className="mt-12 -mx-4 sm:-mx-6 lg:-mx-8">
              <SeriesColoringCompanionsRow
                variant="ledger"
                eyebrow="Official Coloring Companions · EN → ES → DE → FR"
                heading="Vaults of the Gilded Ledger — All 4 Language Editions"
                description="24 single-sided 300-DPI gaslamp fantasy and clockwork vault coloring plates from The Gilded Ledger Trilogy in English, Spanish, German, and French."
                companions={[
                  { lang: 'en', comicId: 'comp-gilded-ledger' },
                  { lang: 'es', comicId: 'comp-gilded-ledger-es', fictionId: 'trans-es-gl-coloring' },
                  { lang: 'de', comicId: 'comp-gilded-ledger-de', fictionId: 'trans-de-gl-coloring' },
                  { lang: 'fr', comicId: 'comp-gilded-ledger-fr', fictionId: 'trans-fr-gl-coloring' },
                ]}
                onNavigate={onNavigate}
                onInspectFiction={onInspectBook}
              />
            </div>
          )}

          {/* Nonfiction & Companions Catalog Block (Shown under All and Nonfiction tabs) */}
          {showEnglish && (genreFilter === 'all' || genreFilter === 'nonfiction') && (
            <div className={genreFilter === 'all' ? 'mt-12 border-t border-white/10 pt-10' : ''}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-yellow-400">
                    Nonfiction · Hey Clanker Series &amp; Companions
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                    Pop-Science Nonfiction, Coloring &amp; Classroom Companions
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('nonfiction')}
                  className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer sm:self-auto"
                >
                  <span>Open Full Nonfiction Wing</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {NONFICTION_CATALOG.map((nf) => (
                  <article
                    key={nf.id}
                    className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-yellow-400/45"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          onInspectNonFiction ? onInspectNonFiction(nf) : onNavigate('nonfiction')
                        }
                        className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
                        aria-label={`Look inside ${nf.title}`}
                      >
                        <BookCoverArt
                          title={nf.title}
                          subtitle={nf.subtitle}
                          kicker={nf.bookNumber}
                          author="CJ Green"
                          imageUrl={nf.imageUrl}
                          isFinishedCover={nf.isFinishedCover}
                          variant={
                            nf.accent === 'yellow'
                              ? 'clanker-yellow'
                              : nf.accent === 'cyan'
                                ? 'clanker-cyan'
                                : 'clanker-amber'
                          }
                          compact
                        />
                      </button>

                      <div className="mt-3.5 flex flex-wrap items-center gap-x-2 text-xs">
                        <span className="font-semibold text-yellow-300">Nonfiction</span>
                        <span aria-hidden="true" className="text-zinc-600">·</span>
                        <span className="text-zinc-400">{nf.bookNumber}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                        {nf.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300 line-clamp-3">
                        {nf.synopsis}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-white/8 pt-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          onInspectNonFiction ? onInspectNonFiction(nf) : onNavigate('nonfiction')
                        }
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-yellow-400/35 bg-yellow-500/10 px-3 py-2 text-xs font-semibold text-yellow-200 hover:bg-yellow-500/20 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Look Inside</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('nonfiction')}
                        className="inline-flex items-center gap-1 rounded-md bg-amber-500 px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}

                {/* Coloring Companion Card */}
                <article className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-cyan-400/45">
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('clanker-coloring')}
                      className="block w-full text-left cursor-pointer"
                      aria-label="Open Hey Clanker Official Workshop and Science Coloring Companion"
                    >
                      <BookCoverArt
                        title="Hey Clanker! Coloring Companion"
                        subtitle="60 Hands-On Scenes & 16-Color Guides"
                        kicker="Coloring Companion"
                        author="CJ GREEN & GEMINI"
                        imageUrl="/src/assets/images/cover_en_hey_clanker_coloring.jpg"
                        isFinishedCover
                        variant="companion-cyan"
                        compact
                      />
                    </button>
                    <div className="mt-3.5 flex flex-wrap items-center gap-x-2 text-xs">
                      <span className="font-semibold text-cyan-300">Nonfiction · Coloring</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="text-emerald-300">Ages 4–17</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      Hey Clanker! Official Workshop &amp; Science Coloring Companion
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300 line-clamp-3">
                      126-page hands-on science coloring companion with 60 invention plates, 16-color guides, and Room C105 rubber duck builds.
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-white/8 pt-3.5">
                    <a
                      href={localizeAmazonUrl('https://www.amazon.com/dp/B0HVZGKSJ1')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-amber-500 px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
                    >
                      <span>Amazon ({formatLocalPrice('$15.99')})</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.barnesandnoble.com/s/9798953160582"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-md border border-emerald-400/45 bg-emerald-500/12 px-2.5 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/22 transition-colors whitespace-nowrap"
                    >
                      <span>{uiCopy.actions.barnesAndNoble}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('clanker-coloring')}
                      className="inline-flex items-center justify-center gap-1 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>

                {/* Education Companions Card */}
                <article className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-emerald-400/45">
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('learning')}
                      className="block w-full text-left cursor-pointer"
                      aria-label="Open Unbroken Learning Education Companions"
                    >
                      <BookCoverArt
                        title="Unbroken Learning Flip-Books"
                        subtitle="K–12 Arizona Science & Math Companions"
                        kicker="Education Companions"
                        author="CJ Green & Sandra Green"
                        variant="workbook-student"
                        compact
                      />
                    </button>
                    <div className="mt-3.5 flex flex-wrap items-center gap-x-2 text-xs">
                      <span className="font-semibold text-emerald-300">Nonfiction · Education</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="text-zinc-400">Grades 6–8</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      Arizona Science &amp; Math 2-in-1 Flip-Books &amp; Teacher Guides
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300 line-clamp-3">
                      AzSCI-aligned student desk references, 192-page Master Teacher&rsquo;s Guides, Arizona ESA / ClassWallet items, and school PO quotes.
                    </p>
                  </div>
                  <div className="mt-4 border-t border-white/8 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('learning')}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400 transition-colors cursor-pointer"
                    >
                      <span>Open Unbroken Learning</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </div>
            </div>
          )}

          {/* Accessible Formats, Omnibus & Companion Print Editions Strip */}
          {showEnglish && (genreFilter === 'all' || genreFilter === 'dark-fantasy') && (
          <div className="mt-10 rounded-xl border border-amber-500/25 bg-[#12151C] p-5 sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5C451]">
                  Accessible Formats &amp; Collector Editions
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-white">
                  Read, Listen, or Color The Unbroken Mark Your Way
                </h2>
              </div>
              <p className="text-xs text-zinc-400">
                {!showSpanish && !showGerman && !showFrench
                  ? 'Available in Kindle+, Audible Unabridged Audio, EasyReader (Hi-Lo) & Direct Print.'
                  : 'Available in Kindle+, Audible Unabridged Audio, EasyReader (Hi-Lo), Español, Deutsch, Français & Direct Print.'}
              </p>
            </div>

            {/* Featured Interactive Audiobook Preview Player */}
            {bookOneAudioTitle?.audioSample && (
              <div id="audiobook-preview" className="mt-5 scroll-mt-24">
                <AudioSamplePlayer
                  variant="featured"
                  sample={{
                    ...bookOneAudioTitle.audioSample,
                    title: `${bookOneAudioTitle.title} — ${bookOneAudioTitle.audioSample.title}`,
                    bookTitle: bookOneAudioTitle.title,
                    bookId: bookOneAudioTitle.id,
                    narrator: bookOneAudioTitle.narrator,
                    coverUrl: bookOneAudioTitle.imageUrl,
                    externalUrl: bookOneAudioTitle.audibleUrl,
                    externalLabel: 'Full Audiobook on Audible',
                  }}
                  onInspectBook={() => onInspectBook(bookOneAudioTitle)}
                  inspectLabel="Look Inside Book 1"
                />
              </div>
            )}

            {/* Featured Narrator Editorial Spotlight Card (EC Hart) */}
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-[#C99E4C]/45 bg-gradient-to-r from-[#1A150E] via-[#13161E] to-[#10131B] p-5 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                  Featured Narrator: <EcHartLink onNavigate={onNavigate} /> · Voice of The Unbroken Mark
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#FAF6EE]">
                  Meet the Voice Behind the Iron Ridge
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Go behind the mic with audiobook narrator &amp; voice actor{' '}
                  <EcHartLink onNavigate={onNavigate} />—his origin story, spoiler-free booth highlights from <em>Unbroken, Uncrowned</em> &amp; <em>Chainbreak</em>, two golden rules for voice actors, and booking links.
                </p>
              </div>
              <a
                href="/narrator/ec-hart"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('narrator-ec-hart');
                }}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold text-[#090A0D] whitespace-nowrap transition-colors hover:bg-[#FAD67A]"
              >
                <span>Read the Editorial Profile →</span>
              </a>
            </div>

            <div className={`mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 ${!showSpanish ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D1016] p-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                    Audible Unabridged Audio
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">
                    Unbroken, Uncrowned &amp; Chainbreak
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Narrated by <EcHartLink onNavigate={onNavigate} /> · Book 1 (ISBN 979-8-953160-20-9 · B0HT4HZW13) &amp; Book 2 (ISBN 979-8-953160-21-6 · 6h 25m · B0HYL54M27).
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <a
                    href="https://www.audible.com/pd/Unbroken-Uncrowned-Book-One-of-THE-UNBROKEN-MARK-Audiobook/B0HT4HZW13"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C451] hover:text-[#F4B860]"
                  >
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book 1 on Audible</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.audible.com/pd/B0HYL54M27"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C451] hover:text-[#F4B860]"
                  >
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Chainbreak on Audible</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="/narrator/ec-hart"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate('narrator-ec-hart');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-amber-300"
                  >
                    <span>Narrator Profile →</span>
                  </a>
                </div>
              </div>

              {showSpanish && (
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D1016] p-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    EasyReader (Hi-Lo) &amp; Español
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">
                    High-Interest / Low-Readability &amp; La Marca Firme
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Accessible Hi-Lo editions alongside <em className="text-zinc-200">Inquebrantable, Sin Corona</em> (PB ISBN 979-8-953160-04-9).
                  </p>
                </div>
                <a
                  href={localizeAmazonUrl('https://www.amazon.com/dp/B0HKHR8ZQW')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  <span>Spanish Edition on Amazon</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              )}

              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D1016] p-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                    Complete Books 1–3 Omnibus
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">
                    The Living Arch Omnibus
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Wide Print ISBN 979-8-953160-41-4 · Kindle+, Paperback &amp; Hardcover.
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <a
                    href={localizeAmazonUrl('https://www.amazon.com/dp/B0HQWKXH84')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200"
                  >
                    <span>Order on Amazon</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.barnesandnoble.com/s/9798953160414"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                  >
                    <span>{uiCopy.actions.barnesAndNoble}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D1016] p-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F5C451]">
                    Direct Print Companion
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">
                    Heroes of the Living Arch
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Official Coloring &amp; Story Companion · ISBN 979-8-953160-52-0.
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <a
                    href={localizeAmazonUrl('https://www.amazon.com/dp/B0HTYNL5XG')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                  >
                    <span>Amazon Paperback</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.barnesandnoble.com/s/9798953160520"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                  >
                    <span>{uiCopy.actions.barnesAndNoble}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://shop.ingramspark.com/b/084?params=uG0FDfaj96uHytptBEU3dWlo1z33WKE7re4NWE8wwpu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C451] hover:text-[#F4B860]"
                  >
                    <span>IngramSpark Direct</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* Interactive 10-Book Rapid-Release Timeline Roadmap & Prequels (Dark Fantasy) */}
      {showEnglish && (genreFilter === 'all' || genreFilter === 'dark-fantasy') && (
      <>
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                10-Book Release Architecture
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                The Unbroken Mark 10-Book Roadmap
              </h2>
            </div>
            <p className="text-xs text-zinc-400 sm:text-sm">
              Select any book below to inspect its arc and ISBNs.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10">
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
                  <span className="mt-1 line-clamp-2 text-xs font-semibold leading-snug">
                    {entry.title}
                  </span>
                  <span className="mt-1.5 font-mono text-[10px] text-zinc-400">
                    {entry.releaseWindow}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Roadmap Inspector Panel */}
          <div className="mt-4 flex flex-col gap-4 rounded-lg border border-white/10 bg-[#14161B] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono tabular-nums text-amber-400">
                  Book {activeRoadmap.number} of 10
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-200">{activeRoadmap.status}</span>
                {activeRoadmap.releaseWindow &&
                  activeRoadmap.releaseWindow.toLowerCase() !== activeRoadmap.status.toLowerCase() &&
                  !activeRoadmap.status.includes(activeRoadmap.releaseWindow) && (
                    <>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="font-mono text-zinc-400">{activeRoadmap.releaseWindow}</span>
                    </>
                  )}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                {activeRoadmap.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                Core Arc: {activeRoadmap.focus}
              </p>
              {activeRoadmap.isbns && (
                <p className="mt-1.5 font-mono text-[11px] tabular-nums text-zinc-400">
                  ISBNs: {activeRoadmap.isbns}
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
                Locked in rapid-release production schedule.
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 16 Standalone Prequel Chronicles (Relocated from Free Vault) */}
      <PrequelChroniclesVault
        onNavigate={onNavigate}
        initialChronicleId={initialPrequelId}
        onClearInitialChronicle={onClearInitialPrequel}
      />
      </>
      )}
    </div>
  );
};
