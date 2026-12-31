/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AmazonDomain,
  CurrencyCode,
  detectVisitorRegion,
  formatLocalPrice as formatRegionalPrice,
  localizeAmazonUrl as localizeRegionalAmazonUrl,
  resolveRegionalStoreForMode,
} from '../utils/regionalStore';

export { formatRegionalPrice as formatLocalPrice, localizeRegionalAmazonUrl as localizeAmazonUrl };
export type { AmazonDomain, CurrencyCode };

export type LanguageFilterMode = 'all' | 'en' | 'es' | 'de';
export type UiLocale = 'en' | 'es' | 'de';

const LANGUAGE_FILTER_STORAGE_KEY = 'unbroken_language_filter';

export interface UiCopyDictionary {
  locale: UiLocale;
  langSelectorLabel: string;
  langAllShort: string;
  langAllFull: string;
  langEnFull: string;
  langEsFull: string;
  langDeFull: string;
  nav: {
    home: string;
    fiction: string;
    gildedLedger: string;
    portEylisia: string;
    nonfiction: string;
    learning: string;
    games: string;
    vault: string;
    vaultBadge: string;
    moreWings: string;
    speaking: string;
    comics: string;
    featuredNarrator: string;
    authorGuidance: string;
    about: string;
    sanctum: string;
    search: string;
    active: string;
    current: string;
  };
  actions: {
    viewDetails: string;
    lookInside: string;
    downloadFreeEpub: string;
    exploreSeries: string;
    exploreFiction: string;
    openFreeVault: string;
    viewFullCatalog: string;
    backToCatalog: string;
    switchToAllLanguages: string;
    browseAllSpanish: string;
    browseAllGerman: string;
    barnesAndNoble: string;
  };
  labels: {
    internationalEditions: string;
    spanishEdition: string;
    germanEdition: string;
    noEditionsInLanguage: string;
    englishOnlyMagnetsNoticeTitle: string;
    englishOnlyMagnetsNoticeBody: string;
    englishSeriesNoticeBody: string;
    featuredReleases: string;
    launchSpotlight: string;
    flagshipImprints: string;
    chooseYourWing: string;
    houseOfImprints: string;
    searchPlaceholder: string;
    searchNoMatchesPrefix: string;
    showingResults: string;
  };
  footer: {
    creed: string;
    houseOfImprints: string;
    directDesk: string;
    officialSocialChannels: string;
    zeroAdGames: string;
    allRightsReserved: string;
    cookiePreferences: string;
    speakingKeynotes: string;
    featuredNarrator: string;
    friendlyHandAuthors: string;
    universeWiki: string;
    bricks: Record<string, string>;
  };
}

const UI_COPY_BY_LOCALE: Record<UiLocale, UiCopyDictionary> = {
  en: {
    locale: 'en',
    langSelectorLabel: 'Catalog Language',
    langAllShort: 'All',
    langAllFull: 'All Languages',
    langEnFull: 'English Only',
    langEsFull: 'Español',
    langDeFull: 'Deutsch',
    nav: {
      home: 'Home',
      fiction: 'Fiction',
      gildedLedger: 'The Gilded Ledger',
      portEylisia: 'Port Eylisia',
      nonfiction: 'Non-Fiction',
      learning: 'Learning',
      games: 'Games',
      vault: 'Free Vault',
      vaultBadge: 'FREE',
      moreWings: 'More Wings',
      speaking: 'Speaking & Keynotes',
      comics: 'Comics & Coloring',
      featuredNarrator: 'Featured Narrator: EC Hart',
      authorGuidance: 'For Fellow Authors',
      about: 'About & Wholesale',
      sanctum: 'Three Engines Sanctum',
      search: 'Search',
      active: 'Active',
      current: 'Current',
    },
    actions: {
      viewDetails: 'View Details',
      lookInside: 'Look Inside',
      downloadFreeEpub: 'Download Free EPUB',
      exploreSeries: 'Explore Series',
      exploreFiction: 'Explore Fiction & Thrillers',
      openFreeVault: 'Free Reader Vault',
      viewFullCatalog: 'View Full Catalog',
      backToCatalog: '← Back to Books Catalog',
      switchToAllLanguages: 'Switch to All Languages',
      browseAllSpanish: 'All Español (22)',
      browseAllGerman: 'All Deutsch (22)',
      barnesAndNoble: 'Barnes & Noble',
    },
    labels: {
      internationalEditions: 'International Editions',
      spanishEdition: 'Spanish Edition',
      germanEdition: 'German Edition',
      noEditionsInLanguage: 'No editions in this language yet — switch to All Languages',
      englishOnlyMagnetsNoticeTitle: 'Free Reader Magnets & Prequels Available in English',
      englishOnlyMagnetsNoticeBody:
        'All 25 free standalone prequels and companion field guides are currently available in English ($0.00). Switch to All Languages anytime to browse and download all 25 EPUBs.',
      englishSeriesNoticeBody:
        'Showing editions available in your selected language. Switch to All Languages anytime to view the full English trilogy, bonus prequels, and companion editions.',
      featuredReleases: 'Featured Releases',
      launchSpotlight: 'Current Launch Spotlight',
      flagshipImprints: 'Flagship Imprints & New Editions',
      chooseYourWing: 'Choose Your Wing',
      houseOfImprints: 'House of Imprints',
      searchPlaceholder:
        'Search books, 25 free prequels & guides (0.00–0.16), ISBNs, AzSCI grades, comics, or games...',
      searchNoMatchesPrefix: 'No titles match',
      showingResults: 'Showing',
    },
    footer: {
      creed: '«Lords build thrones. We hold the ceiling. No living being is rubble for another.»',
      houseOfImprints: 'House of Imprints',
      directDesk: 'Direct Desk & Channels',
      officialSocialChannels: 'Official Social Channels',
      zeroAdGames: 'Zero-Ad Browser Games',
      allRightsReserved:
        '© 2026–2027 Unbroken Press LLC · Imprint: Unbroken Press · Phoenix, Arizona · All Rights Reserved.',
      cookiePreferences: 'Cookie Preferences',
      speakingKeynotes: 'Speaking & Keynotes',
      featuredNarrator: 'Featured Narrator: EC Hart',
      friendlyHandAuthors: 'A Friendly Hand for New Authors',
      universeWiki: 'Universe Lore Wiki · Codex',
      bricks: {
        'brick-fiction': 'Fiction & Worlds',
        'brick-nonfiction': 'The Clanker Series',
        'brick-learning': 'Unbroken Learning',
        'brick-speaking': 'Speaking & Keynotes',
        'brick-comics': 'Comics & Visuals',
        'brick-games': 'Unbroken Interactive',
        'brick-author-guidance': 'For Fellow Authors',
        'brick-vault': 'Free Vault & Friends',
        'brick-about': 'About & Wholesale',
        'brick-sanctum': 'The Three Engines Sanctum',
      },
    },
  },
  es: {
    locale: 'es',
    langSelectorLabel: 'Idioma del catálogo',
    langAllShort: 'Todos',
    langAllFull: 'Todos los idiomas',
    langEnFull: 'Solo inglés',
    langEsFull: 'Español',
    langDeFull: 'Deutsch',
    nav: {
      home: 'Inicio',
      fiction: 'Ficción',
      gildedLedger: 'El Libro Mayor Dorado',
      portEylisia: 'Port Eylisia',
      nonfiction: 'No Ficción',
      learning: 'Educación',
      games: 'Juegos',
      vault: 'Bóveda Gratis',
      vaultBadge: 'GRATIS',
      moreWings: 'Más Secciones',
      speaking: 'Conferencias y Charlas',
      comics: 'Cómics y Colorear',
      featuredNarrator: 'Narrador Destacado: EC Hart',
      authorGuidance: 'Para Autores',
      about: 'Nosotros y Ventas',
      sanctum: 'Santuario de los Tres Motores',
      search: 'Buscar',
      active: 'Activo',
      current: 'Actual',
    },
    actions: {
      viewDetails: 'Ver Detalles',
      lookInside: 'Mirar Adentro',
      downloadFreeEpub: 'Descargar EPUB Gratis',
      exploreSeries: 'Explorar Serie',
      exploreFiction: 'Explorar Catálogo en Español',
      openFreeVault: 'Bóveda Gratuita',
      viewFullCatalog: 'Ver Catálogo Completo',
      backToCatalog: '← Volver al Catálogo de Libros',
      switchToAllLanguages: 'Cambiar a Todos los Idiomas',
      browseAllSpanish: 'Todo en Español (22)',
      browseAllGerman: 'Todo en Deutsch (22)',
      barnesAndNoble: 'Barnes & Noble',
    },
    labels: {
      internationalEditions: 'Ediciones en Español',
      spanishEdition: 'Edición en Español',
      germanEdition: 'Edición en Alemán',
      noEditionsInLanguage:
        'Aún no hay ediciones en este idioma — cambia a Todos los idiomas',
      englishOnlyMagnetsNoticeTitle: 'Precuelas y Guías Gratuitas Disponibles en Inglés',
      englishOnlyMagnetsNoticeBody:
        'Las 25 precuelas gratuitas y guías de acompañamiento están disponibles actualmente en inglés ($0.00). Cambia a Todos los idiomas en un clic para explorar y descargar los 25 EPUB gratuitos.',
      englishSeriesNoticeBody:
        'Mostrando exclusivamente las ediciones oficiales en español. Cambia a Todos los idiomas para ver también la trilogía en inglés y las precuelas gratuitas.',
      featuredReleases: 'Lanzamientos en Español',
      launchSpotlight: 'Catálogo Oficial en Español',
      flagshipImprints: 'Series Oficiales en Español',
      chooseYourWing: 'Elige Tu Sección',
      houseOfImprints: 'Casa de Sellos Editoriales',
      searchPlaceholder: 'Buscar libros en español, ISBN, series (La Marca Firme, Port Eylisia)...',
      searchNoMatchesPrefix: 'No hay títulos en español que coincidan con',
      showingResults: 'Mostrando',
    },
    footer: {
      creed:
        '«Los amos tallan tronos. Nosotros sostenemos el techo. Ningún ser vivo es escombro de otro.»',
      houseOfImprints: 'Casa de Sellos Editoriales',
      directDesk: 'Contacto Directo y Canales',
      officialSocialChannels: 'Redes Sociales Oficiales',
      zeroAdGames: 'Juegos de Navegador Sin Anuncios',
      allRightsReserved:
        '© 2026–2027 Unbroken Press LLC · Sello: Unbroken Press · Phoenix, Arizona · Todos los Derechos Reservados.',
      cookiePreferences: 'Preferencias de Cookies',
      speakingKeynotes: 'Conferencias y Charlas',
      featuredNarrator: 'Narrador Destacado: EC Hart',
      friendlyHandAuthors: 'Una Mano Amiga para Nuevos Autores',
      universeWiki: 'Wiki del Universo · Códice',
      bricks: {
        'brick-fiction': 'Ficción y Mundos',
        'brick-nonfiction': 'Serie ¡Hey Clanker!',
        'brick-learning': 'Unbroken Learning',
        'brick-speaking': 'Conferencias y Charlas',
        'brick-comics': 'Cómics y Arte Visual',
        'brick-games': 'Unbroken Interactive',
        'brick-author-guidance': 'Para Autores',
        'brick-vault': 'Bóveda Gratuita',
        'brick-about': 'Nosotros y Mayoreo',
        'brick-sanctum': 'Santuario de los Tres Motores',
      },
    },
  },
  de: {
    locale: 'de',
    langSelectorLabel: 'Katalogsprache',
    langAllShort: 'Alle',
    langAllFull: 'Alle Sprachen',
    langEnFull: 'Nur Englisch',
    langEsFull: 'Español',
    langDeFull: 'Deutsch',
    nav: {
      home: 'Startseite',
      fiction: 'Belletristik',
      gildedLedger: 'Das Vergoldete Hauptbuch',
      portEylisia: 'Port Eylisia',
      nonfiction: 'Sachbuch',
      learning: 'Bildung',
      games: 'Spiele',
      vault: 'Gratis-Tresor',
      vaultBadge: 'GRATIS',
      moreWings: 'Mehr Bereiche',
      speaking: 'Vorträge & Keynotes',
      comics: 'Comics & Malbücher',
      featuredNarrator: 'Sprecher-Porträt: EC Hart',
      authorGuidance: 'Für Autoren',
      about: 'Über Uns & Handel',
      sanctum: 'Sanktum der Drei Maschinen',
      search: 'Suche',
      active: 'Aktiv',
      current: 'Aktuell',
    },
    actions: {
      viewDetails: 'Details ansehen',
      lookInside: 'Blick ins Buch',
      downloadFreeEpub: 'Kostenloses EPUB laden',
      exploreSeries: 'Reihe entdecken',
      exploreFiction: 'Deutschen Katalog entdecken',
      openFreeVault: 'Gratis-Lesertresor',
      viewFullCatalog: 'Gesamten Katalog ansehen',
      backToCatalog: '← Zurück zum Buchkatalog',
      switchToAllLanguages: 'Zu Alle Sprachen wechseln',
      browseAllSpanish: 'Alle Español (22)',
      browseAllGerman: 'Alle Deutsch (22)',
      barnesAndNoble: 'Barnes & Noble',
    },
    labels: {
      internationalEditions: 'Deutsche Ausgaben',
      spanishEdition: 'Spanische Ausgabe',
      germanEdition: 'Deutsche Ausgabe',
      noEditionsInLanguage:
        'Noch keine Ausgaben in dieser Sprache — zu Alle Sprachen wechseln',
      englishOnlyMagnetsNoticeTitle: 'Kostenlose Prequels & Leitfäden derzeit auf Englisch',
      englishOnlyMagnetsNoticeBody:
        'Alle 25 kostenlosen Prequels und Begleit-Leitfäden sind derzeit auf Englisch verfügbar ($0.00). Wechsle mit einem Klick zu Alle Sprachen, um alle 25 kostenlosen EPUBs herunterzuladen.',
      englishSeriesNoticeBody:
        'Es werden ausschließlich die offiziellen deutschen Ausgaben angezeigt. Wechsle jederzeit zu Alle Sprachen, um die englische Trilogie und kostenlose Prequels zu sehen.',
      featuredReleases: 'Deutsche Neuerscheinungen',
      launchSpotlight: 'Offizieller Deutscher Katalog',
      flagshipImprints: 'Offizielle Reihen auf Deutsch',
      chooseYourWing: 'Bereich wählen',
      houseOfImprints: 'Haus der Verlagsmarken',
      searchPlaceholder:
        'Deutsche Bücher, ISBNs oder Reihen suchen (Das Ungebrochene Mal, Port Eylisia)...',
      searchNoMatchesPrefix: 'Keine deutschen Titel gefunden für',
      showingResults: 'Angezeigt',
    },
    footer: {
      creed:
        '«Fürsten bauen Throne. Wir halten die Decke. Kein lebendes Wesen ist Schutt für ein anderes.»',
      houseOfImprints: 'Haus der Verlagsmarken',
      directDesk: 'Direktkontakt & Kanäle',
      officialSocialChannels: 'Offizielle Social-Media-Kanäle',
      zeroAdGames: 'Werbefreie Browserspiele',
      allRightsReserved:
        '© 2026–2027 Unbroken Press LLC · Imprint: Unbroken Press · Phoenix, Arizona · Alle Rechte vorbehalten.',
      cookiePreferences: 'Cookie-Einstellungen',
      speakingKeynotes: 'Vorträge & Keynotes',
      featuredNarrator: 'Sprecher-Porträt: EC Hart',
      friendlyHandAuthors: 'Hilfreiche Hand für neue Autoren',
      universeWiki: 'Universums-Wiki · Kodex',
      bricks: {
        'brick-fiction': 'Belletristik & Welten',
        'brick-nonfiction': 'Hey Clanker! Reihe',
        'brick-learning': 'Unbroken Learning',
        'brick-speaking': 'Vorträge & Keynotes',
        'brick-comics': 'Comics & Illustration',
        'brick-games': 'Unbroken Interactive',
        'brick-author-guidance': 'Für Autoren',
        'brick-vault': 'Gratis-Tresor & Freunde',
        'brick-about': 'Über Uns & Großhandel',
        'brick-sanctum': 'Sanktum der Drei Maschinen',
      },
    },
  },
};

interface LanguageFilterContextValue {
  languageFilter: LanguageFilterMode;
  uiLocale: UiLocale;
  uiCopy: UiCopyDictionary;
  currency: CurrencyCode;
  amazonDomain: AmazonDomain;
  regionLabel: string;
  isAutoDetectedRegion: boolean;
  localizeAmazonUrl: (url: string) => string;
  formatLocalPrice: (usdPrice: string | number) => string;
  showEnglish: boolean;
  showSpanish: boolean;
  showGerman: boolean;
  englishOnly: boolean;
  isFiltered: boolean;
  setLanguageFilter: (mode: LanguageFilterMode) => void;
  toggleEnglishOnly: () => void;
}

const LanguageFilterContext = createContext<LanguageFilterContextValue>({
  languageFilter: 'all',
  uiLocale: 'en',
  uiCopy: UI_COPY_BY_LOCALE.en,
  currency: 'USD',
  amazonDomain: 'amazon.com',
  regionLabel: 'US',
  isAutoDetectedRegion: false,
  localizeAmazonUrl: (url: string) => url,
  formatLocalPrice: (usdPrice: string | number) => formatRegionalPrice(usdPrice, 'USD'),
  showEnglish: true,
  showSpanish: true,
  showGerman: true,
  englishOnly: false,
  isFiltered: false,
  setLanguageFilter: () => {},
  toggleEnglishOnly: () => {},
});

function isValidMode(val: string | null): val is LanguageFilterMode {
  return val === 'all' || val === 'en' || val === 'es' || val === 'de';
}

function readStoredLanguageFilter(): LanguageFilterMode | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(LANGUAGE_FILTER_STORAGE_KEY);
    if (isValidMode(saved)) return saved;
  } catch {
    // Ignore storage access errors in private browsing modes
  }
  return null;
}

export function getBookLanguage(book: { id: string; series?: string }): 'en' | 'es' | 'de' {
  if (book.id.startsWith('trans-es-')) return 'es';
  if (book.id.startsWith('trans-de-')) return 'de';
  return 'en';
}

export function matchesLanguageFilter(
  lang: 'en' | 'es' | 'de',
  filter: LanguageFilterMode
): boolean {
  if (filter === 'all') return true;
  return lang === filter;
}

export function isNonEnglishBookId(id: string): boolean {
  return id.startsWith('trans-es-') || id.startsWith('trans-de-');
}

export function isNonEnglishTitle(book: { id: string; series?: string }): boolean {
  return book.series === 'translations' || isNonEnglishBookId(book.id);
}

export const LanguageFilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const detectedRegion = useMemo(() => detectVisitorRegion(), []);
  const initialStored = useMemo(() => readStoredLanguageFilter(), []);

  const [languageFilter, setLanguageFilterState] = useState<LanguageFilterMode>(
    () => initialStored ?? detectedRegion.defaultLanguage
  );
  const [isAutoDetectedRegion, setIsAutoDetectedRegion] = useState<boolean>(
    () => initialStored === null
  );

  const setLanguageFilter = useCallback((mode: LanguageFilterMode) => {
    setLanguageFilterState(mode);
    setIsAutoDetectedRegion(false);
    try {
      window.localStorage.setItem(LANGUAGE_FILTER_STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleEnglishOnly = useCallback(() => {
    setIsAutoDetectedRegion(false);
    setLanguageFilterState((prev) => {
      const next: LanguageFilterMode = prev === 'en' ? 'all' : 'en';
      try {
        window.localStorage.setItem(LANGUAGE_FILTER_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== LANGUAGE_FILTER_STORAGE_KEY) return;
      if (isValidMode(e.newValue)) {
        setLanguageFilterState(e.newValue);
        setIsAutoDetectedRegion(false);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const value = useMemo<LanguageFilterContextValue>(() => {
    const uiLocale: UiLocale =
      languageFilter === 'es' ? 'es' : languageFilter === 'de' ? 'de' : 'en';
    const regionalStore = resolveRegionalStoreForMode(languageFilter, detectedRegion);
    return {
      languageFilter,
      uiLocale,
      uiCopy: UI_COPY_BY_LOCALE[uiLocale],
      currency: regionalStore.currency,
      amazonDomain: regionalStore.amazonDomain,
      regionLabel: regionalStore.regionLabel,
      isAutoDetectedRegion,
      localizeAmazonUrl: (url: string) =>
        localizeRegionalAmazonUrl(url, regionalStore.amazonDomain),
      formatLocalPrice: (usdPrice: string | number) =>
        formatRegionalPrice(usdPrice, regionalStore.currency),
      showEnglish: languageFilter === 'all' || languageFilter === 'en',
      showSpanish: languageFilter === 'all' || languageFilter === 'es',
      showGerman: languageFilter === 'all' || languageFilter === 'de',
      englishOnly: languageFilter === 'en',
      isFiltered: languageFilter !== 'all',
      setLanguageFilter,
      toggleEnglishOnly,
    };
  }, [languageFilter, detectedRegion, isAutoDetectedRegion, setLanguageFilter, toggleEnglishOnly]);

  return (
    <LanguageFilterContext.Provider value={value}>
      {children}
    </LanguageFilterContext.Provider>
  );
};

export function useLanguageFilter(): LanguageFilterContextValue {
  return useContext(LanguageFilterContext);
}
