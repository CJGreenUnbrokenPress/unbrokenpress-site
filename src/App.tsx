/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  COMICS_CATALOG,
  ComicTitle,
  FICTION_CATALOG,
  FictionTitle,
  NONFICTION_CATALOG,
  ViewId,
} from './data/catalogData';
import { UNBROKEN_GAMES, UnbrokenGame } from './data/gamesData';
import { DEFAULT_OG_IMAGE, ROUTE_SEO_MAP, SITE_ORIGIN } from './data/routeMeta';
import { TopNav } from './components/TopNav';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { ViewErrorBoundary } from './components/ViewErrorBoundary';
import { AudioPreviewProvider } from './context/AudioPreviewContext';
import { LanguageFilterProvider } from './context/LanguageFilterContext';
import { FloatingAudioMiniPlayer } from './components/FloatingAudioMiniPlayer';
import { EC_HART_NAVIGATE_EVENT } from './components/EcHartLink';
import { BackToTopButton } from './components/BackToTopButton';
import type { InspectableBook } from './components/BookDetailModal';
import type { GenreFilter } from './views/FictionView';
import {
  COOKIE_CHANGE_EVENT,
  ColorMode,
  getDefaultColorMode,
  loadColorMode,
  saveColorMode,
} from './utils/cookies';
import {
  resolveInternalChamberView,
  verifyUnbrokenPhrase,
} from './data/unbrokenHuntConfig';

import { HomeView } from './views/HomeView';

function isChunkLoadError(err: unknown): boolean {
  const message =
    err instanceof Error ? `${err.name} ${err.message}` : String(err ?? '');
  return (
    /ChunkLoadError/i.test(message) ||
    /Failed to fetch dynamically imported module/i.test(message) ||
    /Importing a module script failed/i.test(message) ||
    /error loading dynamically imported module/i.test(message)
  );
}

function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      const mod = await factory();
      try {
        window.sessionStorage.removeItem('unbroken_chunk_reload');
      } catch {
        // Ignore storage restrictions
      }
      return mod;
    } catch (err) {
      if (typeof window !== 'undefined' && isChunkLoadError(err)) {
        try {
          const lastReload = Number(
            window.sessionStorage.getItem('unbroken_chunk_reload') || '0'
          );
          if (Date.now() - lastReload > 15_000) {
            window.sessionStorage.setItem(
              'unbroken_chunk_reload',
              String(Date.now())
            );
            window.location.reload();
            return new Promise<{ default: T }>(() => {});
          }
        } catch {
          // Ignore storage restrictions and fall through to boundary
        }
      }
      throw err;
    }
  });
}

// Lazy-loaded secondary route views (HomeView is eagerly bundled for instant, resilient root render)
const FictionView = lazyWithRetry(() => import('./views/FictionView').then((m) => ({ default: m.FictionView })));
const GildedLedgerView = lazyWithRetry(() =>
  import('./views/GildedLedgerView').then((m) => ({ default: m.GildedLedgerView }))
);
const PortEylisiaView = lazyWithRetry(() =>
  import('./views/PortEylisiaView').then((m) => ({ default: m.PortEylisiaView }))
);
const NonFictionView = lazyWithRetry(() =>
  import('./views/NonFictionView').then((m) => ({ default: m.NonFictionView }))
);
const ClankerColoringView = lazyWithRetry(() =>
  import('./views/ClankerColoringView').then((m) => ({ default: m.ClankerColoringView }))
);
const ComicsView = lazyWithRetry(() => import('./views/ComicsView').then((m) => ({ default: m.ComicsView })));
const GamesView = lazyWithRetry(() => import('./views/GamesView').then((m) => ({ default: m.GamesView })));
const LearningView = lazyWithRetry(() => import('./views/LearningView').then((m) => ({ default: m.LearningView })));
const EsaStorefrontView = lazyWithRetry(() => import('./views/EsaStorefrontView').then((m) => ({ default: m.EsaStorefrontView })));
const VaultView = lazyWithRetry(() => import('./views/VaultView').then((m) => ({ default: m.VaultView })));
const WikiView = lazyWithRetry(() => import('./views/WikiView').then((m) => ({ default: m.WikiView })));
const ChamberView = lazyWithRetry(() => import('./views/ChamberView').then((m) => ({ default: m.ChamberView })));
const AboutView = lazyWithRetry(() => import('./views/AboutView').then((m) => ({ default: m.AboutView })));
const AuthorGuidanceView = lazyWithRetry(() =>
  import('./views/AuthorGuidanceView').then((m) => ({ default: m.AuthorGuidanceView }))
);
const PartnerPressView = lazyWithRetry(() =>
  import('./views/PartnerPressView').then((m) => ({ default: m.PartnerPressView }))
);
const NarratorEcHartView = lazyWithRetry(() =>
  import('./views/NarratorEcHartView').then((m) => ({ default: m.NarratorEcHartView }))
);
const SpotlightScottEllisView = lazyWithRetry(() =>
  import('./views/SpotlightScottEllisView').then((m) => ({
    default: m.SpotlightScottEllisView,
  }))
);
const SpeakingView = lazyWithRetry(() => import('./views/SpeakingView').then((m) => ({ default: m.SpeakingView })));
const DuckHouseView = lazyWithRetry(() => import('./views/DuckHouseView').then((m) => ({ default: m.DuckHouseView })));
const DuckPondView = lazyWithRetry(() => import('./views/DuckPondView').then((m) => ({ default: m.DuckPondView })));

// Lazy-loaded on-demand modals and theme overlays (all guarded with chunk-retry recovery)
const GlobalSearchModal = lazyWithRetry(() =>
  import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);
const BookDetailModal = lazyWithRetry(() =>
  import('./components/BookDetailModal').then((m) => ({ default: m.BookDetailModal }))
);
const PreOrderModal = lazyWithRetry(() =>
  import('./components/PreOrderModal').then((m) => ({ default: m.PreOrderModal }))
);
const ComicReaderModal = lazyWithRetry(() =>
  import('./components/ComicReaderModal').then((m) => ({ default: m.ComicReaderModal }))
);
const GameLaunchModal = lazyWithRetry(() =>
  import('./components/GameLaunchModal').then((m) => ({ default: m.GameLaunchModal }))
);
const SanctumModal = lazyWithRetry(() =>
  import('./components/SanctumModal').then((m) => ({ default: m.SanctumModal }))
);
const SillyModeOverlay = lazyWithRetry(() =>
  import('./components/SillyModeOverlay').then((m) => ({ default: m.SillyModeOverlay }))
);
const DustWindOverlay = lazyWithRetry(() =>
  import('./components/DustWindOverlay').then((m) => ({ default: m.DustWindOverlay }))
);
const UnbrokenMineOverlay = lazyWithRetry(() =>
  import('./components/UnbrokenMineOverlay').then((m) => ({ default: m.UnbrokenMineOverlay }))
);
const ChristmasModeOverlay = lazyWithRetry(() =>
  import('./components/ChristmasModeOverlay').then((m) => ({ default: m.ChristmasModeOverlay }))
);

const VALID_VIEWS: ViewId[] = [
  'home',
  'fiction',
  'gilded-ledger',
  'port-eylisia',
  'nonfiction',
  'clanker-coloring',
  'comics',
  'games',
  'speaking',
  'learning',
  'esa',
  'vault',
  'wiki',
  'chamber-heart',
  'chamber-hand',
  'chamber-brain',
  'author-guidance',
  'partners',
  'narrator-ec-hart',
  'spotlight-scott-ellis',
  'about',
  'ducks',
  'duck-pond',
];

const GILDED_BOOK_ANCHORS = new Set([
  'velvet-and-iron',
  'the-siphon-war',
  'the-sovereign-ledger',
]);

const PORT_EYLISIA_BOOK_ANCHORS = new Set([
  'first-class-treatment',
  'complimentary-upgrade',
  'sovereign-class',
]);

interface ParsedRouteState {
  view: ViewId;
  code: string;
  sectionId: string;
  partnerSlug: string;
  canonicalPath: string;
  fromLegacyHash: boolean;
}

function buildCanonicalPath(view: ViewId, sectionId = '', partnerSlug = ''): string {
  if (view === 'home') return '/';
  if (view === 'duck-pond') return '/ducks/pond/';
  if (view === 'narrator-ec-hart') return '/narrator/ec-hart';
  if (view === 'spotlight-scott-ellis') return '/spotlight/scott-ellis';
  if (view === 'gilded-ledger' && sectionId && GILDED_BOOK_ANCHORS.has(sectionId)) {
    return `/${sectionId}`;
  }
  if (view === 'port-eylisia' && sectionId && PORT_EYLISIA_BOOK_ANCHORS.has(sectionId)) {
    return `/${sectionId}`;
  }
  if (view === 'partners' && partnerSlug) {
    return `/partners/${encodeURIComponent(partnerSlug)}`;
  }
  return `/${view}`;
}

function resolveRouteString(
  rawRoute: string,
  code: string,
  fromLegacyHash: boolean
): ParsedRouteState {
  const trimmedRoute = rawRoute.replace(/^\/+|\/+$/g, '');
  const normalizedRoute = trimmedRoute.toLowerCase();

  if (!normalizedRoute || normalizedRoute === 'index.html' || normalizedRoute === 'home') {
    return {
      view: 'home',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/',
      fromLegacyHash,
    };
  }

  // Alias /spill, /vault, /#spill, or /#vault -> Free BookFunnel Vault
  if (normalizedRoute === 'spill' || normalizedRoute === 'vault') {
    return {
      view: 'vault',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: normalizedRoute === 'spill' ? '/spill' : '/vault',
      fromLegacyHash,
    };
  }
  // Official Universe Lore Wiki (/wiki) with /lore and /codex aliases
  if (normalizedRoute === 'wiki' || normalizedRoute === 'lore' || normalizedRoute === 'codex') {
    return {
      view: 'wiki',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/wiki',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'three-doors' || normalizedRoute === 'unbroken-key-portal') {
    return {
      view: 'games',
      code,
      sectionId: 'unbroken-key-portal',
      partnerSlug: '',
      canonicalPath: '/three-doors',
      fromLegacyHash,
    };
  }

  // Dedicated Series Showcase routes for The Gilded Ledger & individual book anchors
  if (normalizedRoute === 'gilded-ledger' || normalizedRoute === 'the-gilded-ledger') {
    return {
      view: 'gilded-ledger',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/gilded-ledger',
      fromLegacyHash,
    };
  }
  if (GILDED_BOOK_ANCHORS.has(normalizedRoute)) {
    return {
      view: 'gilded-ledger',
      code,
      sectionId: normalizedRoute,
      partnerSlug: '',
      canonicalPath: `/${normalizedRoute}`,
      fromLegacyHash,
    };
  }
  // Dedicated Series Showcase routes for The Port Eylisia Trilogy & individual book anchors
  if (normalizedRoute === 'port-eylisia' || normalizedRoute === 'the-port-eylisia-trilogy') {
    return {
      view: 'port-eylisia',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/port-eylisia',
      fromLegacyHash,
    };
  }
  if (PORT_EYLISIA_BOOK_ANCHORS.has(normalizedRoute)) {
    return {
      view: 'port-eylisia',
      code,
      sectionId: normalizedRoute,
      partnerSlug: '',
      canonicalPath: `/${normalizedRoute}`,
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'the-unbroken-mark' || normalizedRoute === 'books') {
    return {
      view: 'fiction',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/fiction',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'coloring' || normalizedRoute === 'coloring-books') {
    return {
      view: 'comics',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/comics',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'clanker-coloring') {
    return {
      view: 'clanker-coloring',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/clanker-coloring',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'speaking' || normalizedRoute === 'keynotes') {
    return {
      view: 'speaking',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/speaking',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'author-guidance' || normalizedRoute === 'for-fellow-authors') {
    return {
      view: 'author-guidance',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/author-guidance',
      fromLegacyHash,
    };
  }
  if (
    normalizedRoute === 'narrator/ec-hart' ||
    normalizedRoute === 'narrator-ec-hart' ||
    normalizedRoute === 'ec-hart' ||
    normalizedRoute === 'narrator'
  ) {
    return {
      view: 'narrator-ec-hart',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/narrator/ec-hart',
      fromLegacyHash,
    };
  }
  if (
    normalizedRoute === 'spotlight/scott-ellis' ||
    normalizedRoute === 'spotlight-scott-ellis' ||
    normalizedRoute === 'scott-ellis'
  ) {
    return {
      view: 'spotlight-scott-ellis',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/spotlight/scott-ellis',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'ducks/pond' || normalizedRoute === 'duck-pond') {
    return {
      view: 'duck-pond',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/ducks/pond/',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'ducks') {
    return {
      view: 'ducks',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/ducks',
      fromLegacyHash,
    };
  }
  if (normalizedRoute === 'partners' || normalizedRoute.startsWith('partners/')) {
    const slugPart = trimmedRoute.slice('partners'.length).replace(/^\/+/, '');
    const decodedSlug = decodeURIComponent(slugPart || '');
    return {
      view: 'partners',
      code,
      sectionId: '',
      partnerSlug: decodedSlug,
      canonicalPath: buildCanonicalPath('partners', '', decodedSlug),
      fromLegacyHash,
    };
  }

  const candidate = normalizedRoute as ViewId;
  if (VALID_VIEWS.includes(candidate)) {
    return {
      view: candidate,
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: buildCanonicalPath(candidate),
      fromLegacyHash,
    };
  }

  return {
    view: 'home',
    code,
    sectionId: '',
    partnerSlug: '',
    canonicalPath: '/',
    fromLegacyHash: false,
  };
}

function isSanctumHash(rawHash: string): boolean {
  const normalized = rawHash.trim().toLowerCase().replace(/^#\/?/, '#').split('?')[0];
  return (
    normalized === '#sanctum' ||
    normalized === '#three-engines' ||
    normalized === '#waystation' ||
    normalized === '#sanctum-waystation'
  );
}

function isWaystationSeerLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return (
    params.get('room') === 'waystation' ||
    window.location.hash.trim().toLowerCase().split('?')[0] === '#waystation'
  );
}

function parseLocationState(): ParsedRouteState {
  let code = '';
  if (window.location.search) {
    const searchParams = new URLSearchParams(window.location.search);
    code = searchParams.get('code') || '';
  }

  // Always honor explicit /#gilded-ledger and /#port-eylisia hash redirects even from sub-routes
  const normalizedHashRoute = window.location.hash
    .replace(/^#\/?/, '')
    .split('?')[0]
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();
  if (
    normalizedHashRoute === 'gilded-ledger' ||
    normalizedHashRoute === 'the-gilded-ledger' ||
    normalizedHashRoute === 'port-eylisia' ||
    normalizedHashRoute === 'the-port-eylisia-trilogy'
  ) {
    return resolveRouteString(normalizedHashRoute, code, true);
  }

  const cleanPathname = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (cleanPathname && cleanPathname.toLowerCase() !== 'index.html') {
    const resolved = resolveRouteString(cleanPathname, code, false);
    // Preserve legacy /vault?chronicle=... share links by routing directly to Fiction's Prequel Chronicles
    if (resolved.view === 'vault' && window.location.search) {
      const sp = new URLSearchParams(window.location.search);
      if (sp.get('chronicle')) {
        return {
          ...resolved,
          view: 'fiction',
          sectionId: 'vault',
          canonicalPath: '/fiction',
        };
      }
    }
    return resolved;
  }

  // Zero-collision guardrail: #sanctum and #three-engines open only the Sanctum modal overlay
  if (isSanctumHash(window.location.hash)) {
    return {
      view: 'home',
      code,
      sectionId: '',
      partnerSlug: '',
      canonicalPath: '/',
      fromLegacyHash: false,
    };
  }

  // Backward compatibility for existing QR codes, emails & bookmarks using /#learning, /#vault, /#spill, etc.
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  if (rawHash) {
    const [routePart, queryPart] = rawHash.split('?');
    if (!code && queryPart) {
      const hashParams = new URLSearchParams(queryPart);
      code = hashParams.get('code') || '';
    }
    const resolved = resolveRouteString(routePart || '', code, true);
    if (resolved.view !== 'home' || (routePart || '').toLowerCase() === 'home') {
      return resolved;
    }
  }

  return {
    view: 'home',
    code,
    sectionId: '',
    partnerSlug: '',
    canonicalPath: '/',
    fromLegacyHash: false,
  };
}

const DUCK_APPLE_TOUCH_ICON_DATA_URI =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">' +
      '<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#FFF4CC"/><stop offset="68%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#0F766E"/>' +
      '</linearGradient></defs>' +
      '<rect width="180" height="180" rx="40" fill="url(#bg)"/>' +
      '<path d="M0 128 Q45 116 90 128 T180 128 L180 180 L0 180 Z" fill="#0F766E"/>' +
      '<path d="M0 144 Q45 135 90 144 T180 144 L180 180 L0 180 Z" fill="#0E4B52" opacity="0.55"/>' +
      '<ellipse cx="86" cy="118" rx="48" ry="30" fill="#FACC15" stroke="#B45309" stroke-width="4"/>' +
      '<circle cx="114" cy="74" r="28" fill="#FACC15" stroke="#B45309" stroke-width="4"/>' +
      '<path d="M138 72 Q158 75 154 84 Q146 90 134 84 Z" fill="#F97316" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="122" cy="68" r="5" fill="#143036"/>' +
      '<circle cx="123.5" cy="66.5" r="1.8" fill="#FFFFFF"/>' +
      '<path d="M62 114 Q86 104 102 120 Q84 130 62 124 Z" fill="#FDE047" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M108 48 Q112 36 118 46 Q124 38 124 49" fill="none" stroke="#B45309" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>'
  );

function syncHeadSeoMeta(view: ViewId, partnerSlug: string): void {
  const entry = ROUTE_SEO_MAP[view] || ROUTE_SEO_MAP.home;
  const isDuckView = view === 'ducks' || view === 'duck-pond';
  const canonicalPath =
    view === 'partners' && partnerSlug
      ? `/partners/${encodeURIComponent(partnerSlug)}`
      : entry.path;
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

  document.title = isDuckView ? "Sandra's Duck Pond & Trading Post" : entry.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  const rawOgImage = entry.ogImage || DEFAULT_OG_IMAGE;
  const fullOgImage = rawOgImage.startsWith('http')
    ? rawOgImage
    : `${SITE_ORIGIN}${rawOgImage}`;

  setMetaContent('meta[name="description"]', entry.description);
  setMetaContent('meta[property="og:site_name"]', entry.ogSiteName || 'Unbroken Press');
  setMetaContent('meta[property="og:title"]', entry.title);
  setMetaContent('meta[property="og:description"]', entry.description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:image"]', fullOgImage);
  setMetaContent('meta[name="twitter:title"]', entry.title);
  setMetaContent('meta[name="twitter:description"]', entry.description);
  setMetaContent('meta[name="twitter:image"]', fullOgImage);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }

  // Enforce robots meta tag for non-indexable wings (e.g. /ducks, /partners, secret Hunt chambers)
  const robotsContent = entry.indexable === false ? 'noindex, nofollow' : 'index, follow';
  let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!robotsMeta) {
    robotsMeta = document.createElement('meta');
    robotsMeta.name = 'robots';
    document.head.appendChild(robotsMeta);
  }
  robotsMeta.setAttribute('content', robotsContent);

  // Dynamic 1-tap phone home-screen title & sunny duck icon on /ducks and /ducks/pond/
  const existingAppleTitle = document.querySelector<HTMLMetaElement>(
    'meta[name="apple-mobile-web-app-title"][data-duck-shortcut="true"]'
  );
  const existingAppleIcon = document.querySelector<HTMLLinkElement>(
    'link[rel="apple-touch-icon"][data-duck-shortcut="true"]'
  );

  if (isDuckView) {
    if (existingAppleTitle) {
      existingAppleTitle.setAttribute('content', "Sandra's Duck Pond");
    } else {
      const meta = document.createElement('meta');
      meta.name = 'apple-mobile-web-app-title';
      meta.content = "Sandra's Duck Pond";
      meta.dataset.duckShortcut = 'true';
      document.head.appendChild(meta);
    }

    if (existingAppleIcon) {
      existingAppleIcon.setAttribute('href', DUCK_APPLE_TOUCH_ICON_DATA_URI);
    } else {
      const link = document.createElement('link');
      link.rel = 'apple-touch-icon';
      link.href = DUCK_APPLE_TOUCH_ICON_DATA_URI;
      link.dataset.duckShortcut = 'true';
      document.head.appendChild(link);
    }
  } else {
    existingAppleTitle?.remove();
    existingAppleIcon?.remove();
  }
}

export default function App() {
  const initialRoute = parseLocationState();
  const [activeView, setActiveView] = useState<ViewId>(initialRoute.view);
  const [vaultCode, setVaultCode] = useState<string>(initialRoute.code);
  const [gildedSection, setGildedSection] = useState<string>(initialRoute.sectionId);
  const [gamesScrollToPortal, setGamesScrollToPortal] = useState<boolean>(
    initialRoute.sectionId === 'unbroken-key-portal'
  );
  const [fictionScrollToPrequels, setFictionScrollToPrequels] = useState<boolean>(() => {
    if (typeof window === 'undefined' || initialRoute.view !== 'fiction') return false;
    const params = new URLSearchParams(window.location.search);
    return (
      initialRoute.sectionId === 'vault' ||
      window.location.hash.toLowerCase() === '#vault' ||
      Boolean(params.get('chronicle'))
    );
  });
  const [fictionInitialPrequelId, setFictionInitialPrequelId] = useState<string>(() => {
    if (typeof window === 'undefined' || initialRoute.view !== 'fiction') return '';
    return new URLSearchParams(window.location.search).get('chronicle') || '';
  });
  const [fictionInitialGenre, setFictionInitialGenre] = useState<GenreFilter | ''>('');
  const [portalFeedback, setPortalFeedback] = useState<string>('');
  const [partnerSlug, setPartnerSlug] = useState<string>(initialRoute.partnerSlug);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inspectedBook, setInspectedBook] = useState<InspectableBook | null>(() => {
    if (typeof window === 'undefined') return null;
    const bookParam = new URLSearchParams(window.location.search).get('book');
    if (!bookParam) return null;
    const fictionMatch = FICTION_CATALOG.find((b) => b.id === bookParam);
    if (fictionMatch) return { kind: 'fiction', item: fictionMatch };
    const nonfictionMatch = NONFICTION_CATALOG.find((b) => b.id === bookParam);
    if (nonfictionMatch) return { kind: 'nonfiction', item: nonfictionMatch };
    return null;
  });
  const [preOrderBook, setPreOrderBook] = useState<FictionTitle | null>(null);
  const [activeComic, setActiveComic] = useState<ComicTitle | null>(null);
  const [activeGameModal, setActiveGameModal] = useState<UnbrokenGame | null>(null);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);
  const [sanctumOpen, setSanctumOpen] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? isSanctumHash(window.location.hash) || isWaystationSeerLocation()
      : false
  );
  const [sanctumExpandSeer, setSanctumExpandSeer] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isWaystationSeerLocation() : false
  );
  const [colorMode, setColorMode] = useState<ColorMode>(() => {
    if (initialRoute.view === 'learning') {
      const saved = loadColorMode('dark');
      return saved === 'light' ? 'light' : 'dark';
    }
    return loadColorMode(getDefaultColorMode());
  });

  const openSanctum = useCallback(() => {
    document.body.setAttribute('data-sanctum-active', 'true');
    document.body.setAttribute('data-sanctum-open', 'true');
    setSanctumOpen(true);
    if (!isSanctumHash(window.location.hash)) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#sanctum`
      );
    }
    window.dispatchEvent(new CustomEvent('unbroken:sanctumStateChange'));
  }, []);

  const openSanctumToSeer = useCallback(() => {
    document.body.setAttribute('data-sanctum-active', 'true');
    document.body.setAttribute('data-sanctum-open', 'true');
    setSanctumOpen(true);
    setSanctumExpandSeer(true);
    if (!isSanctumHash(window.location.hash)) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#sanctum`
      );
    }
    window.dispatchEvent(new CustomEvent('unbroken:sanctumStateChange'));
  }, []);

  const closeSanctum = useCallback(() => {
    document.body.removeAttribute('data-sanctum-active');
    document.body.removeAttribute('data-sanctum-open');
    document.body.style.overflow = '';
    setSanctumOpen(false);
    setSanctumExpandSeer(false);

    const params = new URLSearchParams(window.location.search);
    const hadWaystationParam = params.get('room') === 'waystation';
    if (hadWaystationParam) {
      params.delete('room');
    }
    const nextSearch = params.toString() ? `?${params.toString()}` : '';
    const hadSanctumHash = isSanctumHash(window.location.hash);
    if (hadSanctumHash || hadWaystationParam) {
      const nextUrl = `${window.location.pathname || '/'}${nextSearch}`;
      window.history.replaceState(null, '', nextUrl);
    }
    try {
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    } catch {
      window.dispatchEvent(new Event('hashchange'));
    }
    window.dispatchEvent(new CustomEvent('unbroken:sanctumStateChange'));
  }, []);

  useEffect(() => {
    window.addEventListener('unbroken:openSanctumSeer', openSanctumToSeer);
    (window as unknown as { openSanctumFortuneSeer?: () => void }).openSanctumFortuneSeer =
      openSanctumToSeer;
    return () => {
      window.removeEventListener('unbroken:openSanctumSeer', openSanctumToSeer);
    };
  }, [openSanctumToSeer]);

  const isStandaloneDuckHouse = activeView === 'ducks' || activeView === 'duck-pond';
  const isNativeLightView = activeView === 'learning' || activeView === 'esa' || isStandaloneDuckHouse;
  const isLightTheme =
    isStandaloneDuckHouse ||
    colorMode === 'light' ||
    (colorMode === 'dark' && isNativeLightView);

  const handleChangeColorMode = useCallback((nextMode: ColorMode) => {
    setColorMode(nextMode);
    saveColorMode(nextMode);
  }, []);

  useEffect(() => {
    const syncColorMode = () => {
      const fallback: ColorMode =
        activeView === 'learning' ? 'dark' : getDefaultColorMode();
      setColorMode(loadColorMode(fallback));
    };
    window.addEventListener(COOKIE_CHANGE_EVENT, syncColorMode);
    return () => window.removeEventListener(COOKIE_CHANGE_EVENT, syncColorMode);
  }, [activeView]);

  // Optional direct-link support: unbrokenpress.com/#key=your-phrase (or ?key=your-phrase)
  const handleDirectHuntKey = useCallback((): boolean => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#\/?/, ''));
    const searchParams = new URLSearchParams(window.location.search);
    const directKey = hashParams.get('key') || searchParams.get('key');
    if (!directKey) return false;

    const autoResult = verifyUnbrokenPhrase(directKey, null);
    if (autoResult.valid && autoResult.url) {
      const internalChamber = resolveInternalChamberView(autoResult.url);
      if (internalChamber) {
        setActiveView(internalChamber);
        setGamesScrollToPortal(false);
        setPortalFeedback('');
        window.history.replaceState(null, '', `/${internalChamber}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.location.assign(autoResult.url);
      }
      return true;
    }

    // Invalid direct key: land reader at the Three Doors portal in Games with mismatch feedback
    setActiveView('games');
    setGamesScrollToPortal(true);
    setPortalFeedback('That phrase did not match. Check spacing and spelling and try again.');
    window.history.replaceState(null, '', '/three-doors');
    return true;
  }, []);

  // Upgrade any incoming legacy /#wing link (from old QR codes/emails) to its clean /wing path
  useEffect(() => {
    if (handleDirectHuntKey()) return;
    const parsed = parseLocationState();
    if (parsed.fromLegacyHash) {
      const querySuffix = parsed.code ? `?code=${encodeURIComponent(parsed.code)}` : '';
      window.history.replaceState(null, '', `${parsed.canonicalPath}${querySuffix}`);
    }
  }, [handleDirectHuntKey]);

  // Keep browser history (Back/Forward) and legacy hash links synchronized with active view
  useEffect(() => {
    const handleLocationChange = () => {
      if (isSanctumHash(window.location.hash) || isWaystationSeerLocation()) {
        setSanctumOpen(true);
        if (isWaystationSeerLocation()) setSanctumExpandSeer(true);
        return;
      }
      setSanctumOpen(false);
      setSanctumExpandSeer(false);
      if (handleDirectHuntKey()) return;
      const parsed = parseLocationState();
      if (parsed.fromLegacyHash) {
        const querySuffix = parsed.code ? `?code=${encodeURIComponent(parsed.code)}` : '';
        window.history.replaceState(null, '', `${parsed.canonicalPath}${querySuffix}`);
      }
      setActiveView(parsed.view);
      setGildedSection(parsed.sectionId);
      setGamesScrollToPortal(parsed.sectionId === 'unbroken-key-portal');
      setPartnerSlug(parsed.partnerSlug);
      if (parsed.code) setVaultCode(parsed.code);

      // Sync ?book= and ?chronicle= deep links on browser Back/Forward
      const params = new URLSearchParams(window.location.search);
      const bookParam = params.get('book');
      if (bookParam) {
        const fictionMatch = FICTION_CATALOG.find((b) => b.id === bookParam);
        const nonfictionMatch = !fictionMatch
          ? NONFICTION_CATALOG.find((b) => b.id === bookParam)
          : undefined;
        if (fictionMatch) {
          setInspectedBook({ kind: 'fiction', item: fictionMatch });
        } else if (nonfictionMatch) {
          setInspectedBook({ kind: 'nonfiction', item: nonfictionMatch });
        }
      } else {
        setInspectedBook(null);
      }

      const chronicleParam = params.get('chronicle');
      if ((parsed.view === 'fiction' || parsed.view === 'vault') && chronicleParam) {
        setActiveView('fiction');
        setFictionScrollToPrequels(true);
        setFictionInitialPrequelId(chronicleParam);
      } else if (parsed.view !== 'fiction') {
        setFictionInitialPrequelId('');
      }

      if (!parsed.sectionId && !bookParam && !chronicleParam) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [handleDirectHuntKey]);

  useEffect(() => {
    syncHeadSeoMeta(activeView, partnerSlug);
    if (isStandaloneDuckHouse) {
      window.dispatchEvent(new CustomEvent('unbroken:pause-audio'));
      document.documentElement.dataset.colorMode = 'ducks';
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#FAF6EE';
      document.body.style.color = '#143036';
      return;
    }

    document.documentElement.dataset.colorMode = colorMode;
    document.documentElement.classList.toggle('dark', !isLightTheme);

    if (colorMode === 'christmas') {
      document.body.style.backgroundColor = '#071A12';
      document.body.style.color = '#FDF7EA';
    } else if (colorMode === 'unbroken') {
      document.body.style.backgroundColor = '#090A0C';
      document.body.style.color = '#EFE9DC';
    } else if (colorMode === 'silly') {
      document.body.style.backgroundColor = '#162244';
      document.body.style.color = '#FEFCE8';
    } else if (colorMode === 'dust') {
      document.body.style.backgroundColor = '#1B110B';
      document.body.style.color = '#FEF3E2';
    } else if (colorMode === 'psychedelic') {
      document.body.style.backgroundColor = '#130524';
      document.body.style.color = '#FDF4FF';
    } else if (colorMode === 'synthwave') {
      document.body.style.backgroundColor = '#07081A';
      document.body.style.color = '#E6F7FF';
    } else if (isLightTheme) {
      document.body.style.backgroundColor = '#F8FAFC';
      document.body.style.color = '#0F172A';
    } else {
      document.body.style.backgroundColor = '#0C0D10';
      document.body.style.color = '#F4F4F5';
    }
  }, [activeView, partnerSlug, colorMode, isLightTheme, isStandaloneDuckHouse]);

  // Global instant scroll-to-top on route change (preserving explicit hash anchors like /about#sanctum or deep anchors)
  const hasMountedRouteRef = useRef(false);
  const appShellRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  const resetScrollInstant = useCallback(() => {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    const rootEl = document.getElementById('root');
    if (rootEl) rootEl.scrollTop = 0;
    if (appShellRef.current) appShellRef.current.scrollTop = 0;
    if (mainRef.current) mainRef.current.scrollTop = 0;
    window.requestAnimationFrame(() => {
      html.style.scrollBehavior = prevBehavior;
    });
  }, []);

  useLayoutEffect(() => {
    const rawHash = window.location.hash || '';
    const hashTargetId = rawHash.length > 1 && !isSanctumHash(rawHash) ? rawHash.slice(1) : '';

    if (!hasMountedRouteRef.current) {
      hasMountedRouteRef.current = true;
      if (hashTargetId) {
        let attempts = 0;
        const tryScroll = () => {
          const anchorEl = document.getElementById(hashTargetId);
          if (anchorEl) {
            anchorEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
          if (attempts < 12) {
            attempts += 1;
            window.setTimeout(tryScroll, 80);
          }
        };
        window.setTimeout(tryScroll, 60);
      }
      return;
    }

    const hasExplicitAnchor = rawHash.length > 1;
    if (
      hasExplicitAnchor ||
      gildedSection ||
      gamesScrollToPortal ||
      fictionScrollToPrequels ||
      Boolean(fictionInitialPrequelId)
    ) {
      if (hashTargetId) {
        let attempts = 0;
        const tryScroll = () => {
          const anchorEl = document.getElementById(hashTargetId);
          if (anchorEl) {
            anchorEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
          if (attempts < 25) {
            attempts += 1;
            window.setTimeout(tryScroll, 80);
          }
        };
        tryScroll();
      }
      return;
    }
    resetScrollInstant();
  }, [
    activeView,
    partnerSlug,
    gildedSection,
    gamesScrollToPortal,
    fictionScrollToPrequels,
    fictionInitialPrequelId,
    resetScrollInstant,
  ]);

  // Sync modal/drawer, Sanctum, and standalone store states synchronously onto document.body so floating HUDs hide immediately
  useLayoutEffect(() => {
    const anyOverlayOpen =
      searchOpen ||
      Boolean(inspectedBook) ||
      Boolean(preOrderBook) ||
      Boolean(activeComic) ||
      Boolean(activeGameModal) ||
      cookiePrefsOpen;
    if (anyOverlayOpen) {
      document.body.dataset.modalOpen = 'true';
    } else {
      delete document.body.dataset.modalOpen;
    }
    if (sanctumOpen && !isStandaloneDuckHouse) {
      document.body.setAttribute('data-sanctum-active', 'true');
      document.body.setAttribute('data-sanctum-open', 'true');
    } else {
      document.body.removeAttribute('data-sanctum-active');
      document.body.removeAttribute('data-sanctum-open');
    }
    if (isStandaloneDuckHouse) {
      document.body.setAttribute('data-standalone-store', 'ducks');
    } else {
      document.body.removeAttribute('data-standalone-store');
    }
    window.dispatchEvent(new CustomEvent('unbroken:sanctumStateChange'));
  }, [
    searchOpen,
    inspectedBook,
    preOrderBook,
    activeComic,
    activeGameModal,
    cookiePrefsOpen,
    sanctumOpen,
    isStandaloneDuckHouse,
  ]);

  // Keyboard shortcut Cmd/Ctrl + K for global catalog search (main site only)
  useEffect(() => {
    if (isStandaloneDuckHouse) return;
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [isStandaloneDuckHouse]);

  const navigateTo = useCallback((view: ViewId, itemId?: string) => {
    setSanctumOpen(false);
    setSanctumExpandSeer(false);
    document.body.removeAttribute('data-sanctum-active');
    document.body.removeAttribute('data-sanctum-open');
    if (view === 'narrator-ec-hart') {
      setInspectedBook(null);
      setPreOrderBook(null);
      setSearchOpen(false);
      setActiveComic(null);
      setActiveGameModal(null);
    }
    setActiveView(view);
    if (view === 'gilded-ledger') {
      const anchor =
        itemId && (GILDED_BOOK_ANCHORS.has(itemId) || itemId === 'gilded-ledger-0.01')
          ? itemId
          : '';
      setGildedSection(anchor);
      setPartnerSlug('');
      const targetPath = buildCanonicalPath('gilded-ledger', anchor);
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
      if (!anchor) {
        resetScrollInstant();
      }
      return;
    }

    if (view === 'port-eylisia') {
      const anchor =
        itemId && (PORT_EYLISIA_BOOK_ANCHORS.has(itemId) || itemId === 'port-eylisia-0.01')
          ? itemId
          : '';
      setGildedSection(anchor);
      setPartnerSlug('');
      const targetPath = buildCanonicalPath('port-eylisia', anchor);
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
      if (!anchor) {
        resetScrollInstant();
      }
      return;
    }

    if (view === 'partners') {
      const slug = (itemId || '').replace(/^\/+|\/+$/g, '');
      setGildedSection('');
      setPartnerSlug(slug);
      const targetPath = buildCanonicalPath('partners', '', slug);
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
      resetScrollInstant();
      return;
    }

    if (view === 'ducks') {
      setGildedSection('');
      setGamesScrollToPortal(false);
      setPortalFeedback('');
      setPartnerSlug('');
      const targetUrl = itemId === 'board' ? '/ducks?tab=board' : '/ducks';
      if (`${window.location.pathname}${window.location.search}` !== targetUrl || window.location.hash) {
        window.history.pushState(null, '', targetUrl);
      }
      resetScrollInstant();
      return;
    }

    if (
      (view === 'fiction' || view === 'vault') &&
      (itemId === 'vault' || itemId?.startsWith('prequel-'))
    ) {
      const chronicleId = itemId.startsWith('prequel-') ? itemId.slice('prequel-'.length) : '';
      setActiveView('fiction');
      setGildedSection('');
      setGamesScrollToPortal(false);
      setPortalFeedback('');
      setPartnerSlug('');
      setFictionScrollToPrequels(true);
      setFictionInitialPrequelId(chronicleId);
      const targetUrl = '/fiction#vault';
      if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
      return;
    }

    if (view === 'esa' && itemId) {
      setGildedSection('');
      setGamesScrollToPortal(false);
      setFictionScrollToPrequels(false);
      setFictionInitialPrequelId('');
      setPortalFeedback('');
      setPartnerSlug('');
      const anchorId = itemId.replace(/^#/, '');
      const targetUrl = `/esa#${anchorId}`;
      if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
      let attempts = 0;
      const tryScrollEsa = () => {
        const anchorEl = document.getElementById(anchorId);
        if (anchorEl) {
          anchorEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (attempts < 25) {
          attempts += 1;
          window.setTimeout(tryScrollEsa, 80);
        }
      };
      window.setTimeout(tryScrollEsa, 60);
      return;
    }

    setGildedSection('');
    setGamesScrollToPortal(false);
    setFictionScrollToPrequels(false);
    setFictionInitialPrequelId('');
    setPortalFeedback('');
    setPartnerSlug('');
    const targetPath = buildCanonicalPath(view);
    if (window.location.pathname !== targetPath || window.location.search || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    resetScrollInstant();

    if (!itemId) return;

    if (view === 'fiction') {
      if (itemId?.startsWith('tab:')) {
        const requestedTab = itemId.slice(4) as GenreFilter;
        if (
          requestedTab === 'all' ||
          requestedTab === 'techno-thriller' ||
          requestedTab === 'dark-fantasy' ||
          requestedTab === 'nonfiction' ||
          requestedTab === 'es' ||
          requestedTab === 'de' ||
          requestedTab === 'fr'
        ) {
          setFictionInitialGenre(requestedTab);
        }
        return;
      }
      const found = FICTION_CATALOG.find((b) => b.id === itemId);
      if (found) setInspectedBook({ kind: 'fiction', item: found });
    } else if (view === 'nonfiction') {
      const found = NONFICTION_CATALOG.find((b) => b.id === itemId);
      if (found) setInspectedBook({ kind: 'nonfiction', item: found });
    } else if (view === 'comics') {
      const found = COMICS_CATALOG.find((c) => c.id === itemId);
      if (found) setActiveComic(found);
    } else if (view === 'games') {
      const found = UNBROKEN_GAMES.find((g) => g.id === itemId);
      if (found) setActiveGameModal(found);
    }
  }, [resetScrollInstant]);

  // Global SPA navigation event for inline EC Hart narrator links across modals & audio players
  useEffect(() => {
    const handleNavigateEcHart = () => {
      navigateTo('narrator-ec-hart');
    };
    window.addEventListener(EC_HART_NAVIGATE_EVENT, handleNavigateEcHart);
    return () => {
      window.removeEventListener(EC_HART_NAVIGATE_EVENT, handleNavigateEcHart);
    };
  }, [navigateTo]);

  const rootShellClass = isStandaloneDuckHouse
    ? 'bg-[#FAF6EE] text-[#143036]'
    : colorMode === 'christmas'
      ? 'bg-[#071A12] text-[#FDF7EA]'
      : colorMode === 'unbroken'
        ? 'bg-[#090A0C] text-[#EFE9DC]'
        : colorMode === 'silly'
          ? 'bg-[#162244] text-yellow-50'
          : colorMode === 'dust'
            ? 'bg-[#1B110B] text-amber-50'
            : colorMode === 'psychedelic'
              ? 'bg-[#130524] text-fuchsia-50'
              : colorMode === 'synthwave'
                ? 'bg-[#07081A] text-cyan-50'
                : isLightTheme
                  ? 'bg-[#F8FAFC] text-slate-900'
                  : 'bg-[#0C0D10] text-zinc-100';

  const clearInitialPrequel = useCallback(() => {
    setFictionInitialPrequelId('');
  }, []);

  const clearInitialGenre = useCallback(() => {
    setFictionInitialGenre('');
  }, []);

  const routeFallback = (
    <div
      className="mx-auto flex min-h-[50vh] max-w-[1240px] items-center justify-center px-4 py-20"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 text-xs font-mono tracking-[0.14em] uppercase opacity-75">
        <span
          className={`h-4 w-4 animate-spin rounded-full border-2 border-t-transparent ${
            isLightTheme ? 'border-emerald-700' : 'border-amber-400'
          }`}
          aria-hidden="true"
        />
        <span>Opening Wing...</span>
      </div>
    </div>
  );

  const openBookById = useCallback((bookId: string) => {
    const fictionMatch = FICTION_CATALOG.find((b) => b.id === bookId);
    if (fictionMatch) {
      setInspectedBook({ kind: 'fiction', item: fictionMatch });
      return;
    }
    const nonfictionMatch = NONFICTION_CATALOG.find((b) => b.id === bookId);
    if (nonfictionMatch) {
      setInspectedBook({ kind: 'nonfiction', item: nonfictionMatch });
    }
  }, []);

  return (
    <LanguageFilterProvider>
    <AudioPreviewProvider>
    <div
      ref={appShellRef}
      className={`min-h-screen flex flex-col transition-colors duration-200 ${rootShellClass}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-zinc-950 focus:shadow-lg"
      >
        Skip to main content
      </a>

      {!isStandaloneDuckHouse && (
        <TopNav
          activeView={activeView}
          onNavigate={(view) => navigateTo(view)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSanctum={openSanctum}
          isLightTheme={isLightTheme}
          colorMode={colorMode}
          onChangeColorMode={handleChangeColorMode}
        />
      )}

      <main
        id="main-content"
        ref={mainRef}
        className="flex-1 focus:outline-none"
        data-native-light={isNativeLightView ? 'true' : 'false'}
      >
        <ViewErrorBoundary
          resetKey={`${activeView}:${partnerSlug}`}
          isLightTheme={isLightTheme}
          onReturnHome={() => {
            setInspectedBook(null);
            setPreOrderBook(null);
            setActiveComic(null);
            setActiveGameModal(null);
            setSearchOpen(false);
            navigateTo('home');
          }}
        >
          <Suspense fallback={routeFallback}>
            {activeView === 'ducks' && <DuckHouseView onNavigate={navigateTo} />}
            {activeView === 'duck-pond' && <DuckPondView onNavigate={navigateTo} />}
            {activeView === 'home' && (
              <HomeView onNavigate={navigateTo} onOpenSanctum={openSanctum} />
            )}
            {activeView === 'fiction' && (
              <FictionView
                onNavigate={navigateTo}
                onInspectBook={(item) => setInspectedBook({ kind: 'fiction', item })}
                onInspectNonFiction={(item) => setInspectedBook({ kind: 'nonfiction', item })}
                onPreOrderBook={(item) => setPreOrderBook(item)}
                scrollToPrequelVault={fictionScrollToPrequels}
                initialPrequelId={fictionInitialPrequelId}
                onClearInitialPrequel={clearInitialPrequel}
                initialGenreFilter={fictionInitialGenre}
                onClearInitialGenre={clearInitialGenre}
              />
            )}
            {activeView === 'gilded-ledger' && (
              <GildedLedgerView
                initialSectionId={gildedSection}
                onNavigate={navigateTo}
                onInspectBook={(item) => setInspectedBook({ kind: 'fiction', item })}
              />
            )}
            {activeView === 'port-eylisia' && (
              <PortEylisiaView
                initialSectionId={gildedSection}
                onNavigate={navigateTo}
                onInspectBook={(item) => setInspectedBook({ kind: 'fiction', item })}
              />
            )}
            {activeView === 'nonfiction' && (
              <NonFictionView
                onNavigate={navigateTo}
                onInspectBook={(item) => setInspectedBook({ kind: 'nonfiction', item })}
                onInspectFiction={(item) => setInspectedBook({ kind: 'fiction', item })}
              />
            )}
            {activeView === 'clanker-coloring' && (
              <ClankerColoringView onNavigate={navigateTo} />
            )}
            {activeView === 'comics' && (
              <ComicsView
                onOpenReader={(comic) => setActiveComic(comic)}
                onNavigate={navigateTo}
              />
            )}
            {activeView === 'games' && (
              <GamesView
                onLaunchModal={(game) => setActiveGameModal(game)}
                onNavigate={navigateTo}
                scrollToKeyPortal={gamesScrollToPortal}
                initialPortalFeedback={portalFeedback}
              />
            )}
            {activeView === 'speaking' && <SpeakingView onNavigate={navigateTo} />}
            {activeView === 'learning' && <LearningView onNavigate={navigateTo} />}
            {activeView === 'esa' && <EsaStorefrontView onNavigate={navigateTo} />}
            {activeView === 'vault' && (
              <VaultView
                initialCode={vaultCode}
                onNavigate={navigateTo}
              />
            )}
            {activeView === 'wiki' && <WikiView onNavigate={navigateTo} />}
            {activeView === 'chamber-heart' && (
              <ChamberView engineId="heart" onNavigate={navigateTo} />
            )}
            {activeView === 'chamber-hand' && (
              <ChamberView engineId="hand" onNavigate={navigateTo} />
            )}
            {activeView === 'chamber-brain' && (
              <ChamberView engineId="brain" onNavigate={navigateTo} />
            )}
            {activeView === 'author-guidance' && (
              <AuthorGuidanceView onNavigate={navigateTo} />
            )}
            {activeView === 'partners' && (
              <PartnerPressView slug={partnerSlug} onNavigate={navigateTo} />
            )}
            {activeView === 'narrator-ec-hart' && (
              <NarratorEcHartView
                onNavigate={navigateTo}
                onInspectBook={(item) => setInspectedBook({ kind: 'fiction', item })}
              />
            )}
            {activeView === 'spotlight-scott-ellis' && (
              <SpotlightScottEllisView onNavigate={navigateTo} />
            )}
            {activeView === 'about' && <AboutView onNavigate={(v) => navigateTo(v)} />}
          </Suspense>
        </ViewErrorBoundary>
      </main>

      {!isStandaloneDuckHouse && (
        <>
          <Footer
            onNavigate={(v) => navigateTo(v)}
            onOpenCookiePrefs={() => setCookiePrefsOpen(true)}
            onOpenSanctum={openSanctum}
            isLightTheme={isLightTheme}
            colorMode={colorMode}
          />

          {/* Interactive Modals & Theme Overlays (Loaded on demand) */}
          <Suspense fallback={null}>
            {searchOpen && (
              <GlobalSearchModal
                isOpen={searchOpen}
                onClose={() => setSearchOpen(false)}
                onSelectResult={navigateTo}
              />
            )}
            {inspectedBook && (
              <BookDetailModal
                book={inspectedBook}
                onClose={() => {
                  setInspectedBook(null);
                  const params = new URLSearchParams(window.location.search);
                  if (params.has('book')) {
                    params.delete('book');
                    const nextSearch = params.toString();
                    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
                    window.history.replaceState(null, '', nextUrl);
                  }
                }}
                onPreOrderBook={(item) => setPreOrderBook(item)}
              />
            )}
            {preOrderBook && (
              <PreOrderModal
                book={preOrderBook}
                onClose={() => setPreOrderBook(null)}
              />
            )}
            {activeComic && (
              <ComicReaderModal
                comic={activeComic}
                onClose={() => setActiveComic(null)}
              />
            )}
            {activeGameModal && (
              <GameLaunchModal
                game={activeGameModal}
                onClose={() => setActiveGameModal(null)}
                onOpenThreeDoors={() => {
                  setActiveView('games');
                  setGamesScrollToPortal(true);
                  window.history.pushState(null, '', '/three-doors');
                }}
              />
            )}
            {colorMode === 'silly' && (
              <SillyModeOverlay
                active
                onExitSilly={() => handleChangeColorMode('dark')}
              />
            )}
            {colorMode === 'dust' && (
              <DustWindOverlay
                active
                onExitDust={() => handleChangeColorMode('dark')}
              />
            )}
            {colorMode === 'unbroken' && (
              <UnbrokenMineOverlay
                active
                onExitUnbroken={() => handleChangeColorMode('dark')}
              />
            )}
            {colorMode === 'christmas' && (
              <ChristmasModeOverlay
                active
                onExitChristmas={() => handleChangeColorMode('dark')}
              />
            )}
            {sanctumOpen && (
              <SanctumModal
                isOpen={sanctumOpen}
                onClose={closeSanctum}
                initialExpandSeer={sanctumExpandSeer}
              />
            )}
          </Suspense>

          <BackToTopButton isLightTheme={isLightTheme} />
          <FloatingAudioMiniPlayer onOpenBook={openBookById} />

          <CookieConsent
            isLightTheme={isLightTheme}
            modalOpen={cookiePrefsOpen}
            onCloseModal={() => setCookiePrefsOpen(false)}
          />
        </>
      )}
    </div>
    </AudioPreviewProvider>
    </LanguageFilterProvider>
  );
}
