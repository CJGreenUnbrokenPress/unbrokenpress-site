/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export type CurrencyCode = 'USD' | 'EUR' | 'MXN';
export type AmazonDomain = 'amazon.com' | 'amazon.de' | 'amazon.es' | 'amazon.com.mx' | 'amazon.fr';
export type RegionalLanguageMode = 'all' | 'en' | 'es' | 'de' | 'fr';

export interface RegionalStoreConfig {
  defaultLanguage: RegionalLanguageMode;
  currency: CurrencyCode;
  currencySymbol: '$' | '€' | 'MX$';
  amazonDomain: AmazonDomain;
  regionLabel: string;
}

const GERMAN_TIMEZONES = new Set<string>([
  'Europe/Berlin',
  'Europe/Vienna',
  'Europe/Zurich',
  'Europe/Vaduz',
  'Europe/Busingen',
]);

const MEXICO_TIMEZONES = new Set<string>([
  'America/Mexico_City',
  'America/Cancun',
  'America/Monterrey',
  'America/Tijuana',
  'America/Merida',
  'America/Chihuahua',
  'America/Hermosillo',
  'America/Mazatlan',
]);

const SPAIN_TIMEZONES = new Set<string>([
  'Europe/Madrid',
  'Atlantic/Canary',
  'Africa/Ceuta',
]);

const OTHER_SPANISH_TIMEZONES = new Set<string>([
  'America/Bogota',
  'America/Buenos_Aires',
  'America/Argentina/Buenos_Aires',
  'America/Lima',
  'America/Santiago',
  'America/Caracas',
  'America/Guatemala',
  'America/Costa_Rica',
  'America/Santo_Domingo',
  'America/Puerto_Rico',
]);

const FRENCH_TIMEZONES = new Set<string>([
  'Europe/Paris',
  'Europe/Brussels',
  'Europe/Luxembourg',
  'Europe/Monaco',
]);

const SUPPORTED_AMAZON_DOMAINS = new Set<string>([
  'amazon.com',
  'amazon.de',
  'amazon.es',
  'amazon.com.mx',
  'amazon.fr',
]);

const DEFAULT_US_REGION: RegionalStoreConfig = {
  defaultLanguage: 'all',
  currency: 'USD',
  currencySymbol: '$',
  amazonDomain: 'amazon.com',
  regionLabel: 'US',
};

const GERMAN_REGION: RegionalStoreConfig = {
  defaultLanguage: 'de',
  currency: 'EUR',
  currencySymbol: '€',
  amazonDomain: 'amazon.de',
  regionLabel: 'DE',
};

const FRENCH_REGION: RegionalStoreConfig = {
  defaultLanguage: 'fr',
  currency: 'EUR',
  currencySymbol: '€',
  amazonDomain: 'amazon.fr',
  regionLabel: 'FR',
};

const MEXICO_REGION: RegionalStoreConfig = {
  defaultLanguage: 'es',
  currency: 'MXN',
  currencySymbol: 'MX$',
  amazonDomain: 'amazon.com.mx',
  regionLabel: 'MX',
};

const SPAIN_REGION: RegionalStoreConfig = {
  defaultLanguage: 'es',
  currency: 'EUR',
  currencySymbol: '€',
  amazonDomain: 'amazon.es',
  regionLabel: 'ES',
};

const LATAM_USD_REGION: RegionalStoreConfig = {
  defaultLanguage: 'es',
  currency: 'USD',
  currencySymbol: '$',
  amazonDomain: 'amazon.com',
  regionLabel: 'ES-US',
};

function readBrowserLocales(): string[] {
  if (typeof navigator === 'undefined') return [];
  const rawList: string[] = [];
  if (Array.isArray(navigator.languages)) {
    for (const lang of navigator.languages) {
      if (typeof lang === 'string' && lang.trim()) {
        rawList.push(lang.trim().toLowerCase());
      }
    }
  }
  if (typeof navigator.language === 'string' && navigator.language.trim()) {
    const primary = navigator.language.trim().toLowerCase();
    if (!rawList.includes(primary)) {
      rawList.push(primary);
    }
  }
  return rawList;
}

function readBrowserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

function isGermanLocale(locale: string): boolean {
  return (
    locale === 'de' ||
    locale === 'de-de' ||
    locale === 'de-at' ||
    locale === 'de-ch' ||
    locale === 'de-li' ||
    locale.startsWith('de-')
  );
}

function isSpanishLocale(locale: string): boolean {
  return locale === 'es' || locale.startsWith('es-');
}

function isFrenchLocale(locale: string): boolean {
  return locale === 'fr' || locale.startsWith('fr-');
}

/**
 * Inspects browser locales (`navigator.languages` / `navigator.language`) and
 * `Intl.DateTimeFormat().resolvedOptions().timeZone` to determine the visitor's
 * native default language, local currency, and regional Amazon storefront.
 */
export function detectVisitorRegion(): RegionalStoreConfig {
  if (typeof window === 'undefined') return DEFAULT_US_REGION;

  const locales = readBrowserLocales();
  const primaryLocale = locales[0] || '';
  const timeZone = readBrowserTimeZone();

  if (isGermanLocale(primaryLocale) || GERMAN_TIMEZONES.has(timeZone)) {
    return GERMAN_REGION;
  }

  if (isFrenchLocale(primaryLocale) || FRENCH_TIMEZONES.has(timeZone)) {
    return FRENCH_REGION;
  }

  const isSpanishByLocale = isSpanishLocale(primaryLocale);
  const isMexicoZone = MEXICO_TIMEZONES.has(timeZone);
  const isSpainZone = SPAIN_TIMEZONES.has(timeZone);
  const isOtherSpanishZone = OTHER_SPANISH_TIMEZONES.has(timeZone);

  if (isSpanishByLocale || isMexicoZone || isSpainZone || isOtherSpanishZone) {
    if (isMexicoZone || primaryLocale === 'es-mx' || locales.includes('es-mx')) {
      return MEXICO_REGION;
    }
    if (isSpainZone || primaryLocale === 'es-es' || locales.includes('es-es')) {
      return SPAIN_REGION;
    }
    return LATAM_USD_REGION;
  }

  return DEFAULT_US_REGION;
}

/**
 * Resolves the active regional storefront and currency for a selected language
 * mode (`all` | `en` | `es` | `de`), honoring detected Mexico/Spain locales when
 * browsing in Spanish mode and switching cleanly whenever the visitor clicks
 * any option in TopNav.
 */
export function resolveRegionalStoreForMode(
  mode: RegionalLanguageMode,
  detected?: RegionalStoreConfig
): RegionalStoreConfig {
  if (mode === 'de') {
    return GERMAN_REGION;
  }
  if (mode === 'fr') {
    return FRENCH_REGION;
  }
  if (mode === 'es') {
    if (detected?.amazonDomain === 'amazon.com.mx') {
      return MEXICO_REGION;
    }
    if (detected?.amazonDomain === 'amazon.es') {
      return SPAIN_REGION;
    }
    if (detected?.defaultLanguage === 'es' && detected.amazonDomain === 'amazon.com') {
      return LATAM_USD_REGION;
    }
    const timeZone = typeof window !== 'undefined' ? readBrowserTimeZone() : '';
    if (MEXICO_TIMEZONES.has(timeZone)) {
      return MEXICO_REGION;
    }
    if (timeZone.startsWith('Europe/') || SPAIN_TIMEZONES.has(timeZone)) {
      return SPAIN_REGION;
    }
    return LATAM_USD_REGION;
  }
  return {
    ...DEFAULT_US_REGION,
    defaultLanguage: mode,
  };
}

/**
 * Rewrites `https://www.amazon.com/dp/<ASIN>` URLs to the visitor's active
 * regional Amazon storefront (`amazon.de`, `amazon.es`, or `amazon.com.mx`),
 * while leaving all non-Amazon URLs untouched.
 */
export function localizeAmazonUrl(url: string, regionDomain: string): string {
  if (!url) return url;
  const normalizedDomain = regionDomain.replace(/^www\./i, '').trim().toLowerCase();
  if (!SUPPORTED_AMAZON_DOMAINS.has(normalizedDomain) || normalizedDomain === 'amazon.com') {
    return url;
  }
  return url.replace(
    /^(https?:\/\/)(?:www\.)?amazon\.com(?=\/|$)/i,
    `$1www.${normalizedDomain}`
  );
}

/**
 * Formats a USD list price (e.g. "$15.99" or 15.99) into the visitor's active
 * regional currency (`USD`, `EUR`, or `MXN`).
 */
export function formatLocalPrice(
  usdPrice: string | number,
  currency: CurrencyCode
): string {
  const rawStr = typeof usdPrice === 'number' ? String(usdPrice) : usdPrice.trim();
  const hasPlus = rawStr.endsWith('+');
  const numericMatch = rawStr.replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  if (!numericMatch) return rawStr;
  const amount = Number.parseFloat(numericMatch[0]);
  if (!Number.isFinite(amount)) return rawStr;

  const suffix = hasPlus ? '+' : '';
  if (currency === 'EUR') {
    const eur = amount === 0 ? 0 : Math.round(amount * 0.92 * 100) / 100;
    return `€${eur.toFixed(2)}${suffix}`;
  }
  if (currency === 'MXN') {
    const mxn = amount === 0 ? 0 : Math.round(amount * 18.5);
    return `MX$${mxn.toLocaleString('en-US')}${suffix}`;
  }
  return `$${amount.toFixed(2)}${suffix}`;
}

const UNRELEASED_STATUS_PATTERN =
  /coming\s*soon|pr[oó]ximamente|pr[oó]ximo\s*lanzamiento|demn[aä]chst|in\s*vorbereitung|bient[oô]t\s*disponible|upcoming|direct\s*pre-order\s*open/i;

export interface BarnesAndNobleLookupInput {
  status?: string;
  releaseStatus?: string;
  amazonUrl?: string;
  liveUrl?: string;
  directPrintUrl?: string;
  isbn?: string;
  isbns?: { label: string; value: string }[];
  formats?: (string | { format: string; detail: string; isIsbn?: boolean })[];
  paperbackIsbn?: string;
  hardbackIsbn?: string;
}

/**
 * Extracts the first valid published print ISBN-13 (`9798...`, 13 digits,
 * hyphens stripped) from a book metadata object. Excludes eBook, digital,
 * Kindle, ASIN, and Audiobook entries.
 */
export function extractValidPrintIsbn13(input: BarnesAndNobleLookupInput): string | null {
  const candidates: string[] = [];

  if (input.paperbackIsbn) candidates.push(input.paperbackIsbn);
  if (input.hardbackIsbn) candidates.push(input.hardbackIsbn);
  if (input.isbn) candidates.push(input.isbn);

  if (input.isbns) {
    for (const entry of input.isbns) {
      if (!/ebook|digital|audio|kindle|asin/i.test(entry.label)) {
        candidates.push(entry.value);
      }
    }
  }

  if (input.formats) {
    for (const entry of input.formats) {
      if (
        typeof entry === 'object' &&
        entry !== null &&
        entry.isIsbn &&
        !/ebook|digital|audio|kindle|asin/i.test(entry.format)
      ) {
        candidates.push(entry.detail);
      }
    }
  }

  for (const raw of candidates) {
    const stripped = raw.replace(/[^0-9]/g, '');
    if (/^9798\d{9}$/.test(stripped)) {
      return stripped;
    }
  }

  return null;
}

/**
 * Returns a direct Barnes & Noble wide-distribution search URL
 * (`https://www.barnesandnoble.com/s/<ISBN_13_NO_HYPHENS>`) ONLY for print
 * editions that already have a valid `979-8-...` ISBN published/submitted to
 * IngramSpark (never for eBook-only or unreleased placeholder titles).
 */
export function getBarnesAndNobleUrl(book: BarnesAndNobleLookupInput): string | null {
  if (book.releaseStatus && book.releaseStatus !== 'available') {
    return null;
  }
  if (book.status && UNRELEASED_STATUS_PATTERN.test(book.status)) {
    return null;
  }
  if (!book.amazonUrl && !book.liveUrl && !book.directPrintUrl) {
    return null;
  }
  const isbn13 = extractValidPrintIsbn13(book);
  if (!isbn13) return null;
  return `https://www.barnesandnoble.com/s/${isbn13}`;
}
