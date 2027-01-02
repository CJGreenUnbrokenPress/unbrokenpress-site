/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  HelpCircle,
  KeyRound,
  Mail,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { BookFunnelGroupPromo, directFreeDownloads } from '../data/vaultData';
import {
  ALL_FREE_READER_MAGNETS,
  FreeReaderMagnet,
  MagnetSeriesId,
} from '../data/prequelVaultData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import {
  formatVaultCloseDate,
  formatVaultOpenDate,
  getUpcomingVaultCount,
} from '../data/freeBookVaults';
import { useLiveVaultStats } from '../hooks/useLiveVaultStats';
import { TimesSquareVaultTicker } from '../components/TimesSquareVaultTicker';
import { ForgeEmberField } from '../components/ForgeEmberField';
import { ForgedSparkIcon, VaultSealIcon } from '../components/ForgeIcons';
import { EcHartLink } from '../components/EcHartLink';
import { STUDIO_INFO, ViewId } from '../data/catalogData';
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';
import { DisclosurePanel } from '../components/DisclosurePanel';
import { useLanguageFilter } from '../context/LanguageFilterContext';

interface SavedVaultPrefs {
  activeTab?: PromoFilterTab;
  recentCodes?: string[];
}

interface VaultViewProps {
  initialCode?: string;
  onNavigate?: (view: ViewId, itemId?: string) => void;
}

type PromoFilterTab =
  | 'All Live Vaults'
  | 'Epic & Dark Fantasy'
  | 'Non-Fiction & Memoir';

const VALID_VAULT_TABS: PromoFilterTab[] = [
  'All Live Vaults',
  'Epic & Dark Fantasy',
  'Non-Fiction & Memoir',
];

function extractCleanBookFunnelCode(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  // Handle full BookFunnel URLs like https://dl.bookfunnel.com/dpjga6zfqo?foo=bar
  const urlMatch = trimmed.match(/dl\.bookfunnel\.com\/([a-zA-Z0-9_-]+)/i);
  if (urlMatch && urlMatch[1]) {
    return urlMatch[1];
  }
  // Strip any leading/trailing slashes, query params, or spaces
  return trimmed
    .replace(/^https?:\/\/[^/]+\//i, '')
    .split(/[?#\s]/)[0]
    .replace(/[^a-zA-Z0-9_-]/g, '');
}

type MagnetFilterTab = 'all' | MagnetSeriesId;

const MAGNET_SERIES_TABS: { id: MagnetFilterTab; label: string }[] = [
  { id: 'all', label: 'All 25 Freebies' },
  { id: 'unbroken-mark', label: 'The Unbroken Mark (20)' },
  { id: 'hey-clanker', label: 'Hey Clanker! Guides (3)' },
  { id: 'gilded-ledger', label: 'The Gilded Ledger (1)' },
  { id: 'port-eylisia', label: 'Port Eylisia (1)' },
];

const FEATURED_AUTHOR_INQUIRY_SUBJECT = 'Free Indie Author Spotlight Inquiry — unbrokenpress.com';
const FEATURED_AUTHOR_INQUIRY_BODY =
  'Hi CJ,\n\nI saw the Featured Authors section on unbrokenpress.com/vault and would love to be considered for a free Indie Author Spotlight!\n\nAuthor Name:\nBook / Series Title:\nGenre:\nWebsite / Reader Magnet Link:\n';

const FEATURED_AUTHOR_INQUIRY_GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  STUDIO_INFO.email
)}&su=${encodeURIComponent(FEATURED_AUTHOR_INQUIRY_SUBJECT)}&body=${encodeURIComponent(
  FEATURED_AUTHOR_INQUIRY_BODY
)}`;

const FEATURED_AUTHOR_INQUIRY_MAILTO = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
  FEATURED_AUTHOR_INQUIRY_SUBJECT
)}&body=${encodeURIComponent(FEATURED_AUTHOR_INQUIRY_BODY)}`;

const PromoBannerStrip: React.FC<{
  promo: BookFunnelGroupPromo;
  surfaceBgClass?: string;
}> = ({ promo, surfaceBgClass = 'from-[#13161E]/80' }) => {
  const [bannerFailed, setBannerFailed] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);
  const isNonFiction = promo.category === 'nonfiction';

  if (promo.bannerImage && !bannerFailed) {
    return (
      <div className="relative h-24 w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#0B0D13]">
        <img
          src={promo.bannerImage}
          alt={`${promo.title} — BookFunnel collection banner`}
          loading="lazy"
          decoding="async"
          onError={() => setBannerFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${surfaceBgClass} via-transparent to-black/15`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-24 w-full shrink-0 items-center gap-3.5 overflow-hidden border-b border-white/10 px-4 ${
        isNonFiction
          ? 'bg-gradient-to-r from-[#1E170C] via-[#151822] to-[#0D1017]'
          : 'bg-gradient-to-r from-[#101824] via-[#13161E] to-[#0D1017]'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C451]/40 to-transparent"
      />
      {promo.fallbackCoverImage && !coverFailed && (
        <div className="h-[76px] w-[50px] shrink-0 overflow-hidden rounded border border-[#C99E4C]/45 bg-[#090B10] shadow-[0_6px_16px_rgba(0,0,0,0.55)]">
          <img
            src={promo.fallbackCoverImage}
            alt={promo.featuredUnbrokenTitle}
            loading="lazy"
            decoding="async"
            onError={() => setCoverFailed(true)}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <span
          className={`block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
            isNonFiction ? 'text-[#F5C451]' : 'text-emerald-300'
          }`}
        >
          {isNonFiction ? 'Non-Fiction & Field Guides' : 'Speculative Fiction Vault'}
        </span>
        <p className="mt-0.5 line-clamp-2 font-display text-xs font-semibold leading-snug text-zinc-100">
          {promo.featuredUnbrokenTitle}
        </p>
      </div>
    </div>
  );
};

export const VaultView: React.FC<VaultViewProps> = ({
  initialCode = '',
  onNavigate,
}) => {
  const { languageFilter, setLanguageFilter, showEnglish, uiCopy } = useLanguageFilter();
  const savedVaultPrefs = getJsonCookie<SavedVaultPrefs>(COOKIE_NAMES.vaultPrefs, {});
  const initialTab: PromoFilterTab =
    savedVaultPrefs.activeTab && VALID_VAULT_TABS.includes(savedVaultPrefs.activeTab)
      ? savedVaultPrefs.activeTab
      : 'All Live Vaults';
  const [rawCode, setRawCode] = useState(initialCode);
  const [codeError, setCodeError] = useState('');
  const [codeShakeKey, setCodeShakeKey] = useState(0);
  const [activeTab, setActiveTab] = useState<PromoFilterTab>(initialTab);
  const [magnetFilter, setMagnetFilter] = useState<MagnetFilterTab>('all');
  const [selectedMagnet, setSelectedMagnet] = useState<FreeReaderMagnet | null>(null);
  const [recentCodes, setRecentCodes] = useState<string[]>(
    Array.isArray(savedVaultPrefs.recentCodes) ? savedVaultPrefs.recentCodes.slice(0, 3) : []
  );
  const [highlightedBoardId, setHighlightedBoardId] = useState<string | null>(null);
  const [showUpcomingPromos, setShowUpcomingPromos] = useState(false);

  const filteredMagnets = useMemo(() => {
    if (magnetFilter === 'all') return ALL_FREE_READER_MAGNETS;
    return ALL_FREE_READER_MAGNETS.filter((m) => m.seriesId === magnetFilter);
  }, [magnetFilter]);

  useEffect(() => {
    if (!selectedMagnet) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMagnet(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedMagnet]);

  const persistVaultPrefs = (nextTab: PromoFilterTab, nextCodes: string[]) => {
    setJsonCookie(
      COOKIE_NAMES.vaultPrefs,
      { activeTab: nextTab, recentCodes: nextCodes.slice(0, 3) },
      90
    );
  };

  const handleSelectVaultTab = (nextTab: PromoFilterTab) => {
    setActiveTab(nextTab);
    persistVaultPrefs(nextTab, recentCodes);
  };

  const rememberCode = (code: string) => {
    if (!code) return;
    const updated = [code, ...recentCodes.filter((c) => c !== code)].slice(0, 3);
    setRecentCodes(updated);
    persistVaultPrefs(activeTab, updated);
  };

  useEffect(() => {
    if (initialCode) {
      setRawCode(initialCode);
      setCodeError('');
    }
  }, [initialCode]);

  // Live 1-second ticking stats, deduplicated book counts & countdown engine
  const vaultStats = useLiveVaultStats();
  const {
    activeBoards: liveGroupPromos,
    upcomingBoards: upcomingGroupPromos,
    boardBreakdowns,
  } = vaultStats;

  const breakdownById = useMemo(() => {
    const map = new Map<string, (typeof boardBreakdowns)[number]>();
    for (const row of boardBreakdowns) {
      map.set(row.promo.id, row);
    }
    return map;
  }, [boardBreakdowns]);

  const handleSelectBoardFromTicker = (promoId: string) => {
    setActiveTab('All Live Vaults');
    setHighlightedBoardId(promoId);
    window.setTimeout(() => {
      const el = document.getElementById(`vault-board-${promoId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
    window.setTimeout(() => {
      setHighlightedBoardId((current) => (current === promoId ? null : current));
    }, 3200);
  };

  const filteredLivePromos = useMemo(() => {
    if (activeTab === 'All Live Vaults') return liveGroupPromos;
    if (activeTab === 'Epic & Dark Fantasy') {
      return liveGroupPromos.filter((p) => p.category === 'fantasy');
    }
    if (activeTab === 'Non-Fiction & Memoir') {
      return liveGroupPromos.filter((p) => p.category === 'nonfiction');
    }
    return liveGroupPromos;
  }, [activeTab, liveGroupPromos]);

  const upcomingCount = useMemo(
    () => getUpcomingVaultCount(vaultStats.now),
    [vaultStats.now]
  );

  const filterTabs: { id: PromoFilterTab; label: string; count: number }[] = useMemo(
    () => [
      { id: 'All Live Vaults', label: 'All Live Vaults', count: liveGroupPromos.length },
      {
        id: 'Epic & Dark Fantasy',
        label: 'Epic & Dark Fantasy',
        count: liveGroupPromos.filter((p) => p.category === 'fantasy').length,
      },
      {
        id: 'Non-Fiction & Memoir',
        label: 'Non-Fiction & Memoir',
        count: liveGroupPromos.filter((p) => p.category === 'nonfiction').length,
      },
    ],
    [liveGroupPromos]
  );

  const cleanCode = extractCleanBookFunnelCode(rawCode);
  const isCodeValid = /^[a-zA-Z0-9_-]{4,32}$/.test(cleanCode);

  const handleRedeemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanCode) {
      setCodeError('Please paste a BookFunnel code or link (for example: dpjga6zfqo).');
      setCodeShakeKey((k) => k + 1);
      return;
    }
    if (!isCodeValid) {
      setCodeError('Codes should be 4–32 letters or numbers (example: dpjga6zfqo).');
      setCodeShakeKey((k) => k + 1);
      return;
    }
    setCodeError('');
    rememberCode(cleanCode);
    const link = document.createElement('a');
    link.href = `https://dl.bookfunnel.com/${encodeURIComponent(cleanCode)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-[#0C0D10] text-zinc-100 overflow-x-clip">
      {/* 0. LIVE BOOKFUNNEL VAULT MARQUEE TICKER */}
      <TimesSquareVaultTicker
        stats={vaultStats}
        onSelectBoard={handleSelectBoardFromTicker}
      />

      {/* COMPACT HERO HEADER */}
      <section className="relative overflow-hidden bg-forge-vault-atmosphere py-8 sm:py-10">
        <ForgeEmberField variant="vault" density={26} />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.12)]">
            <VaultSealIcon className="h-4 w-4 text-amber-300" />
            <span>
              {languageFilter === 'es'
                ? 'Descargas y Colecciones 100% Gratuitas ($0.00)'
                : languageFilter === 'de'
                  ? '100% Kostenlose Downloads & Sammlungen ($0.00)'
                  : languageFilter === 'fr'
                    ? 'Téléchargements et Collections 100 % Gratuits (0,00 $)'
                    : '100% Free BookFunnel Collections & Downloads'}
            </span>
          </div>

          <h1 className="mt-3 w-full text-center font-display text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.6)]">
            {languageFilter === 'es' ? (
              <>
                La <span className="text-gold-foil">Bóveda Gratuita</span>
              </>
            ) : languageFilter === 'de' ? (
              <>
                Der <span className="text-gold-foil">Gratis-Lesertresor</span>
              </>
            ) : languageFilter === 'fr' ? (
              <>
                Le <span className="text-gold-foil">Coffre Gratuit</span>
              </>
            ) : (
              <>
                The Free <span className="text-gold-foil">BookFunnel Vault</span>
              </>
            )}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-zinc-200 sm:text-base">
            {languageFilter === 'es'
              ? 'Explora colecciones gratuitas de BookFunnel, descubre autores independientes destacados, canjea códigos de regalo y consigue las 25 precuelas y guías gratuitas en inglés ($0.00) vía BookFunnel.'
              : languageFilter === 'de'
                ? 'Entdecke kostenlose BookFunnel-Sammlungen, ausgewählte Indie-Autoren, löse Geschenkcodes ein und hol dir alle 25 kostenlosen Prequels & Begleit-Leitfäden auf Englisch ($0.00) über BookFunnel.'
                : languageFilter === 'fr'
                  ? 'Parcourez les collections gratuites BookFunnel, découvrez des auteurs indépendants et accédez aux 25 préquelles et guides gratuits en anglais (0,00 $) via BookFunnel.'
                  : 'Browse live multi-author BookFunnel giveaways, discover fellow independent authors we love, redeem gift codes, and claim free Unbroken Press prequels & companion field guides ($0.00) delivered cleanly via BookFunnel.'}
          </p>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* =====================================================================
          SECTION 1 (TOP): MULTI-AUTHOR FREE COLLECTIONS & NOVELLA BUNDLES
         ===================================================================== */}
      <section id="bookfunnel-collections" className="scroll-mt-24 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-emerald-400">
                Live Multi-Author BookFunnel Giveaways ($0.00)
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Multi-Author Free Collections &amp; Novella Bundles
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Every collection below links directly to a live BookFunnel promo board packed with
                free full books, novellas, and samples. Expired boards vanish automatically at
                midnight.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start lg:self-end">
              <a
                href="#featured-authors"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#C99E4C]/45 bg-[#F5C451]/10 px-3.5 py-2 text-xs font-semibold text-[#F5C451] transition-colors hover:bg-[#F5C451]/20"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Featured Authors ↓</span>
              </a>
              <a
                href="#vault-downloads"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-amber-400/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
              >
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Redeem a BookFunnel Code ↓</span>
              </a>
              <a
                href="#free-magnet-library"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Free Prequels &amp; Guides ↓</span>
              </a>
            </div>
          </div>

          {/* Filter Pills + Dynamic Upcoming Auto-Unlock Micro-Label */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter BookFunnel giveaways"
            >
              {filterTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectVaultTab(tab.id)}
                    className={`forge-cta-ghost inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold cursor-pointer sm:text-sm ${
                      isActive
                        ? 'border-[#F5C451] bg-[#F5C451] text-[#060709] shadow-[0_6px_18px_-4px_rgba(245,196,81,0.45)]'
                        : 'border-white/10 bg-[#13161E] text-zinc-300 hover:border-[#F5C451]/45 hover:text-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                        isActive ? 'bg-[#060709]/15 text-[#060709]' : 'bg-white/5 text-zinc-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {upcomingCount > 0 && (
              <a
                href="#opening-soon-collections"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-200/85 transition-colors hover:text-[#F5C451]"
              >
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                <span>
                  {upcomingCount} more scheduled BookFunnel bundles auto-unlocking soon ↓
                </span>
              </a>
            )}
          </div>

          {/* LIVE BUNDLES GRID */}
          <div className="mt-7">
            {filteredLivePromos.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#13161E] p-8 text-center">
                <p className="text-sm text-zinc-300">
                  No active vaults in this category right now—switch to{' '}
                  <button
                    type="button"
                    onClick={() => handleSelectVaultTab('All Live Vaults')}
                    className="font-semibold text-[#F5C451] underline cursor-pointer"
                  >
                    All Live Vaults
                  </button>{' '}
                  or check back as our next BookFunnel bundles auto-unlock!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredLivePromos.map((promo) => {
                  const breakdown = breakdownById.get(promo.id);
                  const daysLeft = breakdown?.daysLeft ?? 0;
                  const partnerCount =
                    breakdown?.partnerCount ??
                    Math.max(0, promo.rawEntryCount - promo.ownBooksIncluded);
                  const isUrgent = daysLeft >= 0 && daysLeft <= 5;
                  const isHighlighted = highlightedBoardId === promo.id;
                  const isNonFiction = promo.category === 'nonfiction';
                  const closeDateLabel = formatVaultCloseDate(promo.expiresAt);

                  return (
                    <article
                      key={promo.id}
                      id={`vault-board-${promo.id}`}
                      className={`group forge-card flex scroll-mt-36 flex-col overflow-hidden rounded-xl border bg-[#13161E] ${
                        isHighlighted
                          ? 'border-[#F5C451] ring-2 ring-[#F5C451]/60 shadow-[0_0_24px_rgba(245,196,81,0.3)]'
                          : isUrgent
                            ? 'border-amber-400/50 hover:border-amber-300'
                            : isNonFiction
                              ? 'border-yellow-400/25 hover:border-yellow-300/60'
                              : 'border-white/10 hover:border-emerald-400/45'
                      }`}
                    >
                      <PromoBannerStrip promo={promo} surfaceBgClass="from-[#13161E]/80" />

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${
                                isNonFiction
                                  ? 'border-yellow-300/35 bg-yellow-400/10 text-yellow-200'
                                  : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                              }`}
                            >
                              <Tag className="h-3 w-3" aria-hidden="true" />
                              <span>{promo.badge}</span>
                            </span>

                            {isUrgent ? (
                              <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/45 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                                <span>Open through {closeDateLabel} · Last Chance</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                <span>Open through {closeDateLabel}</span>
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3.5 font-display text-lg font-bold leading-snug text-white">
                            {promo.title}
                          </h3>

                          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                            <span>
                              {isNonFiction ? 'Non-Fiction & Memoir · ' : 'Epic & Dark Fantasy · '}
                              <span className="text-zinc-200">{promo.organizer}</span>
                            </span>
                            <span className="rounded border border-white/10 bg-[#0D1017] px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                              {partnerCount} partner books
                            </span>
                          </div>

                          <p className="mt-3 rounded-md border border-white/10 bg-[#0D1017] px-3 py-2 text-xs font-medium text-amber-200">
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                              Unbroken Press Feature
                            </span>
                            {promo.featuredUnbrokenTitle}
                          </p>

                          <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-zinc-300">
                            <ForgedSparkIcon
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isNonFiction ? 'text-[#F5C451]' : 'text-emerald-400'
                              }`}
                            />
                            <span>{promo.description}</span>
                          </p>
                        </div>

                        <div className="mt-5 border-t border-white/10 pt-4">
                          <a
                            href={promo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="forge-cta inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold text-[#060709] whitespace-nowrap transition-colors hover:bg-[#F4B860]"
                          >
                            <span>Browse Free BookFunnel Collection →</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* =====================================================================
          SECTION 2: FEATURED AUTHORS — FELLOW INDEPENDENT AUTHORS WE LOVE
         ===================================================================== */}
      <section
        id="featured-authors"
        className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#11131B] via-[#0E1016] to-[#0C0D10] py-12 sm:py-16"
      >
        <span id="friends-of-the-forge" className="sr-only" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[320px] w-[320px] rounded-full bg-[#C99E4C]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Friends of the Forge &middot; Indie Author Spotlights</span>
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#FAF6EE] sm:text-3xl">
                Featured Authors — Fellow Independent Authors We Love
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-300">
                100% free magazine-style editorial profiles celebrating independent sci-fi and
                fantasy storytellers building remarkable worlds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
              <a
                href={FEATURED_AUTHOR_INQUIRY_GMAIL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#C99E4C]/40 bg-[#C99E4C]/10 px-3.5 py-2 text-xs font-medium text-[#E5C274] transition-colors hover:border-[#F5C451] hover:bg-[#C99E4C]/20 hover:text-[#FAF6EE]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                <span>Want to be featured free? Contact CJ (Gmail)</span>
              </a>
              <a
                href={FEATURED_AUTHOR_INQUIRY_MAILTO}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-2 text-[11px] font-medium text-zinc-300 transition-colors hover:border-[#F5C451]/60 hover:text-white"
                title="Open in default desktop mail app"
              >
                <Mail className="h-3 w-3 text-[#F5C451]" aria-hidden="true" />
                <span>Mail App</span>
              </a>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Prominent Obsidian-and-Gold Indie Author Spotlight Cards */}
            <div className="space-y-6 lg:col-span-8">
              {/* Stuart Thaman Showcase */}
              <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#C99E4C]/55 bg-gradient-to-br from-[#1C170F] via-[#13161E] to-[#0B0D12] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.5)] transition-all duration-200 hover:border-[#F5C451]">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="w-32 shrink-0 overflow-hidden rounded-lg border border-[#C99E4C]/55 bg-[#090A0D] shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
                    <img
                      src="/images/spotlight/stuart-thaman-a-dark-path.jpg"
                      alt="Forsaken Talents: A Dark Path by Stuart Thaman"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5C451]">
                      Featured Indie Author Spotlight
                    </span>
                    <h3 className="mt-2.5 font-display text-2xl font-bold text-[#FAF6EE] sm:text-3xl">
                      Stuart Thaman
                    </h3>
                    <p className="mt-1 font-display text-sm italic text-[#E5C274] sm:text-base">
                      International best-selling author of grimdark LitRPG, epic fantasy &amp; horror.
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      Attorney, metal guitarist, and owner of Nef House Publishing—claim a free copy
                      of <em className="text-white">Forsaken Talents: A Dark Path</em> directly via
                      BookFunnel.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C99E4C]/25 pt-4">
                  <a
                    href="/spotlight/stuart-thaman"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate?.('spotlight-stuart-thaman');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Read Editorial Spotlight</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://dl.bookfunnel.com/erdrwxtroj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 transition-colors hover:text-[#F5C451]"
                  >
                    <span>Claim A Dark Path Free</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Scott Ellis Showcase */}
              <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#C99E4C]/55 bg-gradient-to-br from-[#1C170F] via-[#13161E] to-[#0B0D12] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.5)] transition-all duration-200 hover:border-[#F5C451]">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="w-32 shrink-0 overflow-hidden rounded-lg border border-[#C99E4C]/55 bg-[#090A0D] shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
                    <img
                      src={resolveAssetUrl('/src/assets/images/spotlight_scott_ellis_shadows_over_earth.jpg')}
                      alt="Shadows Over Earth by Scott Ellis"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[5/8] w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5C451]">
                      Featured Indie Author Spotlight
                    </span>
                    <h3 className="mt-2.5 font-display text-2xl font-bold text-[#FAF6EE] sm:text-3xl">
                      Scott Ellis
                    </h3>
                    <p className="mt-1 font-display text-sm italic text-[#E5C274] sm:text-base">
                      Family physician by day, Christian space opera author by night.
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      Creator of <em className="text-white">Shadows Over Earth</em> (Book 1 of a
                      nine-book saga), 10 free prequel stories (5 in cinematic audio), and a
                      130+ Easter egg hunt across the galaxy.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C99E4C]/25 pt-4">
                  <a
                    href="/spotlight/scott-ellis"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate?.('spotlight-scott-ellis');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Read Editorial Spotlight</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.shadowsoverearth.com/enter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 transition-colors hover:text-[#F5C451]"
                  >
                    <span>Claim Scott&rsquo;s 10 Free Prequels</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Caleb Wachter Showcase */}
              <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#C99E4C]/55 bg-gradient-to-br from-[#1C170F] via-[#13161E] to-[#0B0D12] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.5)] transition-all duration-200 hover:border-[#F5C451]">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="w-32 shrink-0 overflow-hidden rounded-lg border border-[#C99E4C]/55 bg-[#090A0D] shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
                    <img
                      src="/images/spotlight/no-middle-ground.jpg"
                      alt="No Middle Ground by Caleb Wachter"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[5/8] w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5C451]">
                      Featured Indie Author Spotlight
                    </span>
                    <h3 className="mt-2.5 font-display text-2xl font-bold text-[#FAF6EE] sm:text-3xl">
                      Caleb Wachter
                    </h3>
                    <p className="mt-1 font-display text-sm italic text-[#E5C274] sm:text-base">
                      Lumberman, nurse, solo Pacific sailor, and indie author writing from the Philippines.
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      Author of <em className="text-white">No Middle Ground</em>—bringing a
                      lifetime of real-world grit and nonstop solo-sailing adventure straight to
                      the page.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C99E4C]/25 pt-4">
                  <a
                    href="/spotlight/caleb-wachter"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onNavigate?.('spotlight-caleb-wachter');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#090A0D] transition-colors hover:bg-[#FAD67A]"
                  >
                    <span>Read Editorial Spotlight</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://calebwachter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 transition-colors hover:text-[#F5C451]"
                  >
                    <span>Visit calebwachter.com</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>

            {/* Subtle Fellow Indie Author Invitation + Narrator Spotlight Companion Card */}
            <aside className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#12151D] p-6 lg:col-span-4">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#C99E4C]/35 bg-[#C99E4C]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E5C274]">
                  Open Indie Invite &middot; $0.00
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  Fellow Independent Author?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  We feature human-first indie sci-fi, fantasy, and non-fiction authors in our
                  obsidian-and-gold editorial spotlight—completely free, with zero pay-to-play fees.
                </p>

                <div className="mt-4 rounded-lg border border-white/10 bg-[#0C0F16] p-3.5 text-xs leading-relaxed text-zinc-300">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                    Also in the Forge Spotlight
                  </span>
                  <p className="mt-1">
                    Meet our Featured Audiobook Narrator,{' '}
                    <EcHartLink onNavigate={onNavigate} />—voice of{' '}
                    <em className="text-zinc-100">The Unbroken Mark</em>.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                <a
                  href={FEATURED_AUTHOR_INQUIRY_GMAIL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md border border-[#C99E4C]/50 bg-[#C99E4C]/15 px-4 py-2.5 text-xs font-semibold text-[#FAF6EE] transition-colors hover:border-[#F5C451] hover:bg-[#C99E4C]/25"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                  <span>Want to be featured free? Contact CJ (Gmail)</span>
                </a>
                <a
                  href={FEATURED_AUTHOR_INQUIRY_MAILTO}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#F5C451]/60 hover:text-white"
                  title="Open in default desktop mail app"
                >
                  <Mail className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                  <span>Mail App</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* =====================================================================
          SECTION 3: OPENING SOON — UPCOMING MULTI-AUTHOR FEATURE COLLECTIONS
         ===================================================================== */}
      <section id="opening-soon-collections" className="scroll-mt-24 py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-sky-300">
                Pre-Scheduled Auto-Unlock BookFunnel Bundles
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Opening Soon — Upcoming Multi-Author Feature Collections
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              These BookFunnel boards unlock automatically at 00:01 UTC on launch day.
            </p>
          </div>

          {upcomingGroupPromos.length > 0 ? (
            <div className="mt-6">
              <button
                type="button"
                aria-expanded={showUpcomingPromos}
                aria-controls="upcoming-collections-grid"
                onClick={() => setShowUpcomingPromos((prev) => !prev)}
                className="group flex w-full cursor-pointer flex-col items-start justify-between gap-4 rounded-xl border-2 border-[#C99E4C]/55 bg-gradient-to-r from-[#1A150E] via-[#131722] to-[#10141E] px-6 py-5 text-left shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-all duration-200 hover:border-[#F5C451] hover:shadow-[0_16px_40px_rgba(245,196,81,0.16)] sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/45 bg-[#F5C451]/15 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#F5C451]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {upcomingGroupPromos.length} Upcoming · Free Books Opening Jan–Mar 2027
                      </span>
                    </span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-[#FAF6EE] transition-colors group-hover:text-[#F5C451] sm:text-xl">
                    {showUpcomingPromos
                      ? `Hide ${upcomingGroupPromos.length} Upcoming Multi-Author Free Collections (Jan–Mar 2027)`
                      : `Unlock What's Next: View ${upcomingGroupPromos.length} Upcoming Multi-Author Free Collections (Jan–Mar 2027)`}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Preview every scheduled BookFunnel collection, see exact 00:01 UTC auto-unlock
                    dates, and bookmark your favorite boards early.
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-2 self-end rounded-md bg-[#F5C451] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#060709] transition-colors group-hover:bg-[#FAD67A] sm:self-center">
                  <span>{showUpcomingPromos ? 'Collapse List' : 'Expand All'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      showUpcomingPromos ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {showUpcomingPromos && (
                <div
                  id="upcoming-collections-grid"
                  className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
                >
                  {upcomingGroupPromos.map((promo) => (
                    <article
                      key={promo.id}
                      className="group forge-card flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#11141C] hover:border-sky-400/45"
                    >
                      <PromoBannerStrip promo={promo} surfaceBgClass="from-[#11141C]/80" />

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                              Auto-unlocks {formatVaultOpenDate(promo.liveFrom)}
                            </span>
                            <span className="text-[11px] text-zinc-400">{promo.badge}</span>
                          </div>

                          <h3 className="mt-3 font-display text-base font-bold leading-snug text-white">
                            {promo.title}
                          </h3>
                          <p className="mt-1 text-xs text-zinc-400">
                            Organizer: <span className="text-zinc-300">{promo.organizer}</span> ·
                            Runs through {formatVaultCloseDate(promo.expiresAt)}
                          </p>

                          <p className="mt-2.5 text-xs font-medium text-amber-200/90">
                            {promo.featuredUnbrokenTitle}
                          </p>
                          <DisclosurePanel
                            label="Bundle Preview"
                            variant="dark"
                            className="mt-2.5"
                            triggerClassName="w-full"
                          >
                            <p className="rounded-md border border-white/10 bg-[#0D1017] p-3 text-xs leading-relaxed text-zinc-300">
                              {promo.description}
                            </p>
                          </DisclosurePanel>
                        </div>

                        <div className="mt-4 border-t border-white/10 pt-3.5">
                          <a
                            href={promo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="forge-cta-ghost inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap hover:border-sky-400/50 hover:text-white"
                          >
                            <span>Bookmark BookFunnel Page</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-white/10 bg-[#11141C] p-6 text-center text-sm text-zinc-300">
              All scheduled multi-author BookFunnel bundles are live right now in Section 1 above—check
              back soon for the next wave of upcoming collections!
            </div>
          )}
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* =====================================================================
          SECTION 4: DIRECT FREE BOOKFUNNEL DOWNLOAD CODE REDEEMER
         ===================================================================== */}
      <section id="vault-downloads" className="scroll-mt-24 py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-amber-400">
                Direct BookFunnel Freebies &amp; Gift Codes
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Direct Free BookFunnel Download Code Redeemer
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Instant Kindle, Apple Books, Kobo, Nook &amp; browser delivery via BookFunnel.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Interactive BookFunnel Download Code Redeemer Card */}
            <div className="forge-card flex flex-col justify-between rounded-xl border-2 border-amber-500/45 bg-gradient-to-br from-[#23180E] via-[#15171F] to-[#101218] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.45)] lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-md border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                  <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print QR &amp; Gift Code Redeemer</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Have a BookFunnel Download Code?
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Paste your Unbroken Press back-of-book code, gift voucher code, or full BookFunnel
                  link below to open your free e-reader download page immediately.
                </p>

                <form onSubmit={handleRedeemSubmit} noValidate className="mt-5 space-y-3">
                  <label htmlFor="bookfunnel-code-input" className="sr-only">
                    BookFunnel download code
                  </label>
                  <input
                    id="bookfunnel-code-input"
                    type="text"
                    value={rawCode}
                    onChange={(e) => {
                      setRawCode(e.target.value);
                      if (codeError) setCodeError('');
                    }}
                    placeholder="Enter your BookFunnel code (e.g., dpjga6zfqo)"
                    className={`min-h-[44px] w-full rounded-md border bg-[#0B0D12] px-4 py-3 font-mono text-sm text-white placeholder:font-sans placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none ${
                      codeError ? 'border-rose-400/75' : 'border-white/20'
                    }`}
                  />

                  {codeError && (
                    <p
                      key={codeShakeKey}
                      className="forge-error-shake text-xs font-medium text-rose-400"
                      role="alert"
                    >
                      {codeError}
                    </p>
                  )}

                  {cleanCode && isCodeValid && (
                    <p className="forge-success-pop text-xs text-emerald-300">
                      Ready to open:{' '}
                      <span className="font-mono text-emerald-200">
                        dl.bookfunnel.com/{cleanCode}
                      </span>
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {isCodeValid ? (
                      <a
                        href={`https://dl.bookfunnel.com/${encodeURIComponent(cleanCode)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => rememberCode(cleanCode)}
                        className="forge-cta inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-400"
                      >
                        <span>Redeem Free Book</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="submit"
                        className="forge-cta inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-400 cursor-pointer"
                      >
                        <span>Redeem Free Book</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setRawCode('dpjga6zfqo');
                        setCodeError('');
                      }}
                      className="forge-cta-ghost min-h-[44px] rounded-md border border-white/15 bg-white/5 px-3.5 py-3 text-xs font-medium text-zinc-200 whitespace-nowrap hover:border-amber-400/50 hover:text-white cursor-pointer"
                      title="Fill in the free starter code for The Spill at the High Seam"
                    >
                      Try Free Code
                    </button>
                  </div>

                  {recentCodes.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-zinc-400">
                      <span>Recent:</span>
                      {recentCodes.map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            setRawCode(code);
                            setCodeError('');
                          }}
                          className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-amber-200 hover:border-amber-400/50 hover:text-white cursor-pointer"
                        >
                          {code}
                        </button>
                      ))}
                    </div>
                  )}
                </form>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-zinc-400">
                <a
                  href="https://bookfunnel.com/help"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-amber-300 hover:text-amber-200 hover:underline"
                >
                  <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Need help loading your book onto Kindle, Kobo, Nook, or Apple Books?</span>
                </a>
              </div>
            </div>

            {/* 3 Direct Free Unbroken Press BookFunnel Downloads */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {directFreeDownloads.map((item) => {
                const badgeClass =
                  item.accent === 'yellow'
                    ? 'border-yellow-300/35 bg-yellow-400/10 text-yellow-200'
                    : item.accent === 'emerald'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                      : 'border-amber-400/35 bg-amber-500/10 text-amber-300';

                const buttonClass =
                  item.accent === 'yellow'
                    ? 'bg-yellow-300 hover:bg-yellow-200 text-zinc-950'
                    : item.accent === 'emerald'
                      ? 'bg-emerald-400 hover:bg-emerald-300 text-zinc-950'
                      : 'bg-amber-500 hover:bg-amber-400 text-zinc-950';

                return (
                  <article
                    key={item.id}
                    className="forge-card flex flex-col justify-between rounded-xl border border-white/10 bg-[#13161E] p-5 hover:border-amber-400/45"
                  >
                    <div>
                      <span
                        className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}
                      >
                        {item.category}
                      </span>

                      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-amber-300/90">{item.subtitle}</p>
                      <DisclosurePanel
                        label="About This Freebie"
                        variant="dark"
                        className="mt-3"
                        triggerClassName="w-full"
                      >
                        <p className="rounded-md border border-white/10 bg-[#0D1017] p-3 text-xs leading-relaxed text-zinc-300">
                          {item.description}
                        </p>
                      </DisclosurePanel>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`forge-cta inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold whitespace-nowrap ${buttonClass}`}
                      >
                        <span>{item.ctaLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* =====================================================================
          SECTION 5 (BOTTOM): FREE PREQUELS & COMPANION FIELD GUIDES
         ===================================================================== */}
      <section id="free-magnet-library" className="scroll-mt-24 py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {!showEnglish ? (
            <div className="rounded-xl border border-amber-400/35 bg-gradient-to-br from-[#191610] via-[#13161E] to-[#0E131D] p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
                {languageFilter === 'es'
                  ? 'Biblioteca Gratuita · $0.00'
                  : languageFilter === 'fr'
                    ? 'Bibliothèque Gratuite · 0,00 $'
                    : 'Kostenlose Bibliothek · $0.00'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {uiCopy.labels.englishOnlyMagnetsNoticeTitle}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-300">
                {uiCopy.labels.englishOnlyMagnetsNoticeBody}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setLanguageFilter('all')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-amber-400 px-5 py-2.5 text-xs font-bold text-zinc-950 hover:bg-amber-300 transition-colors cursor-pointer"
                >
                  <span>{uiCopy.actions.switchToAllLanguages}</span>
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        'fiction',
                        languageFilter === 'es'
                          ? 'tab:es'
                          : languageFilter === 'fr'
                            ? 'tab:fr'
                            : 'tab:de'
                      )
                    }
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-100 hover:border-amber-400/50 hover:text-amber-200 transition-colors cursor-pointer"
                  >
                    <span>
                      {languageFilter === 'es'
                        ? uiCopy.actions.browseAllSpanish
                        : languageFilter === 'fr'
                          ? uiCopy.actions.browseAllFrench
                          : uiCopy.actions.browseAllGerman}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-amber-400">
                    Unbroken Press Free Library · All 4 Series · $0.00 Forever
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    Free Prequels &amp; Companion Field Guides
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-zinc-300">
                    Every standalone prequel chronicle and companion field guide by CJ GREEN—20{' '}
                    <em>Foundation Stones</em> prequels (Books 0.00–0.16), all 3 <em>Hey Clanker!</em>{' '}
                    Field Guides, <em>Iron on the Ditch Road</em>, and <em>Eight Legs on a Dead Volcano</em>.
                  </p>
                </div>
                <a
                  href="#bookfunnel-collections"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 lg:self-end"
                >
                  <span>↑ Multi-Author BookFunnel Collections</span>
                </a>
              </div>

              {/* Series Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter free reader magnets by series"
                className="mt-6 flex flex-wrap gap-2"
              >
                {MAGNET_SERIES_TABS.map((tab) => {
                  const isActive = magnetFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setMagnetFilter(tab.id)}
                      className={`inline-flex min-h-[42px] items-center rounded-md border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer sm:text-sm ${
                        isActive
                          ? 'border-[#F5C451] bg-[#F5C451] text-[#060709] shadow-[0_6px_18px_-4px_rgba(245,196,81,0.45)]'
                          : 'border-white/10 bg-[#13161E] text-zinc-300 hover:border-[#F5C451]/45 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Clean BookFunnel Delivery Banner (Zero Raw EPUB Warnings) */}
              <div
                role="note"
                className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-100 sm:items-center sm:text-[13px]"
              >
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300 sm:mt-0" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-emerald-300">Effortless BookFunnel Delivery:</strong>{' '}
                  Free ebooks open directly on BookFunnel so you can send them straight to Kindle,
                  Apple Books, Kobo, Nook, or read in your browser with zero file-trust errors. Need
                  a hand?{' '}
                  <a
                    href="https://bookfunnel.com/help"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-amber-300 underline hover:text-amber-200"
                  >
                    bookfunnel.com/help
                  </a>
                </p>
              </div>

              {/* 25-Magnet Responsive Cover Grid */}
              <div className="mt-7 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredMagnets.map((magnet) => {
                  const seriesAccent =
                    magnet.seriesId === 'hey-clanker'
                      ? 'text-yellow-300'
                      : magnet.seriesId === 'port-eylisia'
                        ? 'text-sky-300'
                        : magnet.seriesId === 'gilded-ledger'
                          ? 'text-[#E8C97E]'
                          : 'text-amber-400';

                  const isInstantBookFunnel = magnet.deliveryMode === 'bookfunnel';

                  return (
                    <article
                      key={magnet.id}
                      className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#13161E] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/55"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedMagnet(magnet)}
                        aria-label={`Read blurb for ${magnet.title}`}
                        className="relative block aspect-[2/3] w-full overflow-hidden border-b border-white/10 bg-[#0B0D12] text-left cursor-pointer"
                      >
                        <img
                          src={resolveAssetUrl(magnet.coverImage)}
                          alt={magnet.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span
                          className={`absolute right-2.5 top-2.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow ${
                            isInstantBookFunnel
                              ? 'border-emerald-300/70 bg-emerald-400 text-[#0E1013]'
                              : 'border-amber-300/60 bg-[#0E1013]/90 text-amber-300'
                          }`}
                        >
                          {isInstantBookFunnel ? 'FREE · BOOKFUNNEL' : 'FREE · $0.00'}
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <p className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${seriesAccent}`}>
                            {magnet.seriesLabel} · {magnet.orderLabel}
                          </p>
                          <h3 className="mt-1 font-display text-base font-bold leading-snug text-white">
                            <button
                              type="button"
                              onClick={() => setSelectedMagnet(magnet)}
                              className="text-left transition-colors hover:text-amber-300 cursor-pointer"
                            >
                              {magnet.title}
                            </button>
                          </h3>
                          <p className="mt-1 text-[11px] font-medium text-zinc-400 line-clamp-1">
                            {magnet.subtitle}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-zinc-300 line-clamp-2">
                            {magnet.blurb}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-3">
                          {isInstantBookFunnel ? (
                            <a
                              href={magnet.downloadUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md bg-amber-400 px-3 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300"
                            >
                              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Get Free Ebook via BookFunnel</span>
                              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                            </a>
                          ) : (
                            <a
                              href={magnet.downloadUrl}
                              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/15 px-3 py-2 text-xs font-bold text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/25 hover:text-white"
                            >
                              <Mail className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                              <span>Request Free BookFunnel Copy</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedMagnet(magnet)}
                            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Read Full Blurb &amp; Details</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Quick-View Detail Modal for Free Reader Magnets */}
      {selectedMagnet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Free Reader Magnet: ${selectedMagnet.title}`}
          onClick={() => setSelectedMagnet(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-amber-400/35 bg-[#13161E] p-5 text-zinc-100 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setSelectedMagnet(null)}
              aria-label="Close magnet details"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#0C0D10] text-zinc-200 hover:border-amber-400 hover:text-amber-300 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
              <div className="mx-auto w-full max-w-[220px] md:col-span-5 md:max-w-none">
                <div className="aspect-[2/3] overflow-hidden rounded-md border border-white/15 bg-[#0A0C10]">
                  <img
                    src={resolveAssetUrl(selectedMagnet.coverImage)}
                    alt={selectedMagnet.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 md:col-span-7 md:pr-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                    {selectedMagnet.seriesLabel} · {selectedMagnet.orderLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                    {selectedMagnet.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-emerald-300">
                    {selectedMagnet.subtitle}
                    {selectedMagnet.wordCount
                      ? ` · ${selectedMagnet.wordCount.toLocaleString()} Words`
                      : ''}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-zinc-200">
                    {selectedMagnet.blurb}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 border-t border-white/10 pt-4">
                  {selectedMagnet.deliveryMode === 'bookfunnel' ? (
                    <a
                      href={selectedMagnet.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-300"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{selectedMagnet.ctaLabel}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={selectedMagnet.downloadUrl}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-300"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{selectedMagnet.ctaLabel}</span>
                    </a>
                  )}
                  {selectedMagnet.companionAmazonUrl && (
                    <a
                      href={selectedMagnet.companionAmazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-amber-400/50 hover:text-amber-200"
                    >
                      <span>{selectedMagnet.companionAmazonLabel || 'View Series on Amazon'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
