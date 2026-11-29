import { useCallback, useEffect, useState } from 'react';
import {
  COMICS_CATALOG,
  ComicTitle,
  FICTION_CATALOG,
  FictionTitle,
  NONFICTION_CATALOG,
  ViewId,
} from './data/catalogData';
import { UNBROKEN_GAMES, UnbrokenGame } from './data/gamesData';
import { TopNav } from './components/TopNav';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { BookDetailModal, InspectableBook } from './components/BookDetailModal';
import { ComicReaderModal } from './components/ComicReaderModal';
import { GameLaunchModal } from './components/GameLaunchModal';
import { PreOrderModal } from './components/PreOrderModal';
import { CookieConsent } from './components/CookieConsent';
import { SillyModeOverlay } from './components/SillyModeOverlay';
import { DustWindOverlay } from './components/DustWindOverlay';
import { UnbrokenMineOverlay } from './components/UnbrokenMineOverlay';
import {
  COOKIE_CHANGE_EVENT,
  ColorMode,
  loadColorMode,
  saveColorMode,
} from './utils/cookies';
import { HomeView } from './views/HomeView';
import { FictionView } from './views/FictionView';
import { GildedLedgerView } from './views/GildedLedgerView';
import { NonFictionView } from './views/NonFictionView';
import { ClankerColoringView } from './views/ClankerColoringView';
import { ComicsView } from './views/ComicsView';
import { GamesView } from './views/GamesView';
import { LearningView } from './views/LearningView';
import { VaultView } from './views/VaultView';
import { AboutView } from './views/AboutView';
import { AuthorGuidanceView } from './views/AuthorGuidanceView';
import { PartnerPressView } from './views/PartnerPressView';
import { SpeakingView } from './views/SpeakingView';

const VALID_VIEWS: ViewId[] = [
  'home',
  'fiction',
  'gilded-ledger',
  'nonfiction',
  'clanker-coloring',
  'comics',
  'games',
  'speaking',
  'learning',
  'vault',
  'author-guidance',
  'partners',
  'about',
];

const VIEW_TITLES: Record<ViewId, string> = {
  home: 'Unbroken Press LLC — Stories That Hold the Ceiling',
  fiction: 'Fiction & Worlds · The Unbroken Mark | Unbroken Press LLC',
  'gilded-ledger': 'The Gilded Ledger Trilogy · Gaslamp Industrial LitRPG | Unbroken Press LLC',
  nonfiction: 'The Clanker Series · Pop-Science Non-Fiction | Unbroken Press LLC',
  'clanker-coloring': 'Hey Clanker! Official Workshop & Science Coloring Companion | Unbroken Press LLC',
  comics: 'Comics, Graphic Novels & Companions | Unbroken Press LLC',
  games: 'Unbroken Interactive · Browser Video Games | Unbroken Press LLC',
  speaking: 'Speaking & Keynotes · CJ & Sandra Green | Unbroken Press LLC',
  learning: 'Unbroken Learning · K–12 Flip-Books & School POs | Unbroken Press LLC',
  vault: 'Free Vault & Friends · Reader Magnets & Indie Guild Hall | Unbroken Press LLC',
  'author-guidance': 'A Friendly Hand for New Authors · Fellow Author Collaboration | Unbroken Press LLC',
  partners: 'Resident Independent Partner Press | Unbroken Press LLC',
  about: 'About, Wholesale & Media Kit | Unbroken Press LLC',
};

const GILDED_BOOK_ANCHORS = new Set([
  'velvet-and-iron',
  'the-siphon-war',
  'the-sovereign-ledger',
]);

function parseHashState(): {
  view: ViewId;
  code: string;
  sectionId: string;
  partnerSlug: string;
} {
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  const [routePart, queryPart] = rawHash.split('?');
  const trimmedRoute = (routePart || '').replace(/\/+$/, '');
  const normalizedRoute = trimmedRoute.toLowerCase();

  let code = '';
  if (queryPart) {
    const hashParams = new URLSearchParams(queryPart);
    code = hashParams.get('code') || '';
  }
  if (!code && window.location.search) {
    const searchParams = new URLSearchParams(window.location.search);
    code = searchParams.get('code') || '';
  }

  // Alias /#spill -> Free Vault & Friends for print-book QR / shortlink visitors
  if (normalizedRoute === 'spill' || normalizedRoute === 'vault') {
    return { view: 'vault', code, sectionId: '', partnerSlug: '' };
  }

  // Dedicated Series Showcase routes for The Gilded Ledger & individual book anchors
  if (normalizedRoute === 'gilded-ledger' || normalizedRoute === 'the-gilded-ledger') {
    return { view: 'gilded-ledger', code, sectionId: '', partnerSlug: '' };
  }
  if (GILDED_BOOK_ANCHORS.has(normalizedRoute)) {
    return { view: 'gilded-ledger', code, sectionId: normalizedRoute, partnerSlug: '' };
  }
  if (normalizedRoute === 'the-unbroken-mark' || normalizedRoute === 'books') {
    return { view: 'fiction', code, sectionId: '', partnerSlug: '' };
  }
  if (normalizedRoute === 'clanker-coloring') {
    return { view: 'clanker-coloring', code, sectionId: '', partnerSlug: '' };
  }
  if (normalizedRoute === 'speaking' || normalizedRoute === 'keynotes') {
    return { view: 'speaking', code, sectionId: '', partnerSlug: '' };
  }
  if (normalizedRoute === 'author-guidance' || normalizedRoute === 'for-fellow-authors') {
    return { view: 'author-guidance', code, sectionId: '', partnerSlug: '' };
  }
  if (normalizedRoute === 'partners' || normalizedRoute.startsWith('partners/')) {
    const slugPart = trimmedRoute.slice('partners'.length).replace(/^\/+/, '');
    return {
      view: 'partners',
      code,
      sectionId: '',
      partnerSlug: decodeURIComponent(slugPart || ''),
    };
  }

  const candidate = normalizedRoute as ViewId;
  return {
    view: VALID_VIEWS.includes(candidate) ? candidate : 'home',
    code,
    sectionId: '',
    partnerSlug: '',
  };
}

export default function App() {
  const initialHash = parseHashState();
  const [activeView, setActiveView] = useState<ViewId>(initialHash.view);
  const [vaultCode, setVaultCode] = useState<string>(initialHash.code);
  const [gildedSection, setGildedSection] = useState<string>(initialHash.sectionId);
  const [partnerSlug, setPartnerSlug] = useState<string>(initialHash.partnerSlug);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inspectedBook, setInspectedBook] = useState<InspectableBook | null>(null);
  const [preOrderBook, setPreOrderBook] = useState<FictionTitle | null>(null);
  const [activeComic, setActiveComic] = useState<ComicTitle | null>(null);
  const [activeGameModal, setActiveGameModal] = useState<UnbrokenGame | null>(null);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);
  const [colorMode, setColorMode] = useState<ColorMode>(() => loadColorMode());

  const isNativeLightView = activeView === 'learning';
  const isLightTheme =
    colorMode === 'light' || (colorMode === 'dark' && isNativeLightView);

  const handleChangeColorMode = useCallback((nextMode: ColorMode) => {
    setColorMode(nextMode);
    saveColorMode(nextMode);
  }, []);

  useEffect(() => {
    const syncColorMode = () => {
      setColorMode(loadColorMode());
    };
    window.addEventListener(COOKIE_CHANGE_EVENT, syncColorMode);
    return () => window.removeEventListener(COOKIE_CHANGE_EVENT, syncColorMode);
  }, []);

  // Keep hash routing & document title synchronized for direct marketing links (/#learning, /#vault, /#spill, /#gilded-ledger, /#author-guidance, /#partners/:slug, etc.)
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashState();
      setActiveView(parsed.view);
      setGildedSection(parsed.sectionId);
      setPartnerSlug(parsed.partnerSlug);
      if (parsed.code) setVaultCode(parsed.code);
      if (!parsed.sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = VIEW_TITLES[activeView];
    document.documentElement.dataset.colorMode = colorMode;
    document.documentElement.classList.toggle('dark', !isLightTheme);

    if (colorMode === 'unbroken') {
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
  }, [activeView, colorMode, isLightTheme]);

  // Keyboard shortcut Cmd/Ctrl + K for global catalog search
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const navigateTo = useCallback((view: ViewId, itemId?: string) => {
    setActiveView(view);
    if (view === 'gilded-ledger') {
      const anchor = itemId && GILDED_BOOK_ANCHORS.has(itemId) ? itemId : '';
      setGildedSection(anchor);
      const targetHash = anchor ? `#${anchor}` : '#gilded-ledger';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      if (!anchor) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (view === 'partners') {
      const slug = (itemId || '').replace(/^\/+|\/+$/g, '');
      setGildedSection('');
      setPartnerSlug(slug);
      const targetHash = slug ? `#partners/${encodeURIComponent(slug)}` : '#partners';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setGildedSection('');
    setPartnerSlug('');
    const targetHash = view === 'home' ? '#home' : `#${view}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!itemId) return;

    if (view === 'fiction') {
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
  }, []);

  const rootShellClass =
    colorMode === 'unbroken'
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

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-200 ${rootShellClass}`}
    >
      <TopNav
        activeView={activeView}
        onNavigate={(view) => navigateTo(view)}
        onOpenSearch={() => setSearchOpen(true)}
        isLightTheme={isLightTheme}
        colorMode={colorMode}
        onChangeColorMode={handleChangeColorMode}
      />

      <main className="flex-1" data-native-light={isNativeLightView ? 'true' : 'false'}>
        {activeView === 'home' && <HomeView onNavigate={navigateTo} />}
        {activeView === 'fiction' && (
          <FictionView
            onNavigate={navigateTo}
            onInspectBook={(item) => setInspectedBook({ kind: 'fiction', item })}
            onPreOrderBook={(item) => setPreOrderBook(item)}
          />
        )}
        {activeView === 'gilded-ledger' && (
          <GildedLedgerView
            initialSectionId={gildedSection}
            onNavigate={navigateTo}
            onInspectBook={(item) => setInspectedBook({ kind: 'fiction', item })}
          />
        )}
        {activeView === 'nonfiction' && (
          <NonFictionView
            onNavigate={navigateTo}
            onInspectBook={(item) => setInspectedBook({ kind: 'nonfiction', item })}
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
          <GamesView onLaunchModal={(game) => setActiveGameModal(game)} />
        )}
        {activeView === 'speaking' && <SpeakingView onNavigate={navigateTo} />}
        {activeView === 'learning' && <LearningView onNavigate={navigateTo} />}
        {activeView === 'vault' && <VaultView initialCode={vaultCode} />}
        {activeView === 'author-guidance' && (
          <AuthorGuidanceView onNavigate={navigateTo} />
        )}
        {activeView === 'partners' && (
          <PartnerPressView slug={partnerSlug} onNavigate={navigateTo} />
        )}
        {activeView === 'about' && <AboutView onNavigate={(v) => navigateTo(v)} />}
      </main>

      <Footer
        onNavigate={(v) => navigateTo(v)}
        onOpenCookiePrefs={() => setCookiePrefsOpen(true)}
        isLightTheme={isLightTheme}
        colorMode={colorMode}
      />

      {/* Interactive Modals & Drawers */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={navigateTo}
      />
      <BookDetailModal
        book={inspectedBook}
        onClose={() => setInspectedBook(null)}
        onPreOrderBook={(item) => setPreOrderBook(item)}
      />
      <PreOrderModal
        book={preOrderBook}
        onClose={() => setPreOrderBook(null)}
      />
      <ComicReaderModal
        comic={activeComic}
        onClose={() => setActiveComic(null)}
      />
      <GameLaunchModal
        game={activeGameModal}
        onClose={() => setActiveGameModal(null)}
      />
      <CookieConsent
        isLightTheme={isLightTheme}
        modalOpen={cookiePrefsOpen}
        onCloseModal={() => setCookiePrefsOpen(false)}
      />
      <SillyModeOverlay
        active={colorMode === 'silly'}
        onExitSilly={() => handleChangeColorMode('dark')}
      />
      <DustWindOverlay
        active={colorMode === 'dust'}
        onExitDust={() => handleChangeColorMode('dark')}
      />
      <UnbrokenMineOverlay
        active={colorMode === 'unbroken'}
        onExitUnbroken={() => handleChangeColorMode('dark')}
      />
    </div>
  );
}
