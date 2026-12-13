/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Flame,
  Handshake,
  Headphones,
  HelpCircle,
  KeyRound,
  Mail,
  Tag,
} from 'lucide-react';
import {
  directFreeDownloads,
  formatShortDate,
  PartnerBadgeType,
  partnerSpotlights,
} from '../data/vaultData';
import {
  formatVaultCloseDate,
  formatVaultOpenDate,
  getUpcomingVaultCount,
} from '../data/freeBookVaults';
import { useLiveVaultStats } from '../hooks/useLiveVaultStats';
import { TimesSquareVaultTicker } from '../components/TimesSquareVaultTicker';
import {
  PartnerInquiryModal,
  PartnerInquiryType,
} from '../components/PartnerInquiryModal';
import { ThreeDoorsHuntSection } from '../components/ThreeDoorsHuntSection';
import { ForgeEmberField } from '../components/ForgeEmberField';
import {
  ForgedSparkIcon,
  GuildLanternIcon,
  VaultSealIcon,
} from '../components/ForgeIcons';
import { ViewId } from '../data/catalogData';
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';
import { DisclosurePanel } from '../components/DisclosurePanel';
import { PrequelChroniclesVault } from '../components/PrequelChroniclesVault';

interface SavedVaultPrefs {
  activeTab?: PromoFilterTab;
  recentCodes?: string[];
}

interface VaultViewProps {
  initialCode?: string;
  onNavigate?: (view: ViewId, itemId?: string) => void;
  scrollToKeyPortal?: boolean;
  scrollToPrequelVault?: boolean;
  initialPrequelId?: string;
  onClearInitialPrequel?: () => void;
  initialPortalFeedback?: string;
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
  // Handle full BookFunnel URLs like https://dl.bookfunnel.com/5aynh3jste?foo=bar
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

function getPartnerBadgeClasses(badge: PartnerBadgeType): string {
  switch (badge) {
    case 'Collaborator':
      return 'border-amber-400/40 bg-amber-500/15 text-amber-300';
    case 'Friend Pick':
      return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300';
    case 'Partner Spotlight':
      return 'border-sky-400/40 bg-sky-500/15 text-sky-300';
    case 'Sponsored Indie Ad':
      return 'border-yellow-400/40 bg-yellow-400/15 text-yellow-200';
  }
}

export const VaultView: React.FC<VaultViewProps> = ({
  initialCode = '',
  onNavigate,
  scrollToKeyPortal = false,
  scrollToPrequelVault = false,
  initialPrequelId = '',
  onClearInitialPrequel,
  initialPortalFeedback = '',
}) => {
  const savedVaultPrefs = getJsonCookie<SavedVaultPrefs>(COOKIE_NAMES.vaultPrefs, {});
  const initialTab: PromoFilterTab =
    savedVaultPrefs.activeTab && VALID_VAULT_TABS.includes(savedVaultPrefs.activeTab)
      ? savedVaultPrefs.activeTab
      : 'All Live Vaults';
  const [rawCode, setRawCode] = useState(initialCode);
  const [codeError, setCodeError] = useState('');
  const [codeShakeKey, setCodeShakeKey] = useState(0);
  const [activeTab, setActiveTab] = useState<PromoFilterTab>(initialTab);
  const [recentCodes, setRecentCodes] = useState<string[]>(
    Array.isArray(savedVaultPrefs.recentCodes) ? savedVaultPrefs.recentCodes.slice(0, 3) : []
  );
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryDefaultType, setInquiryDefaultType] = useState<PartnerInquiryType>(
    'Newsletter / Website Swap'
  );
  const [highlightedBoardId, setHighlightedBoardId] = useState<string | null>(null);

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

  const openPartnerInquiry = (type: PartnerInquiryType) => {
    setInquiryDefaultType(type);
    setInquiryOpen(true);
  };

  useEffect(() => {
    if (initialCode) {
      setRawCode(initialCode);
      setCodeError('');
    }
  }, [initialCode]);

  useEffect(() => {
    if (!scrollToKeyPortal) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById('unbroken-key-portal');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [scrollToKeyPortal]);

  useEffect(() => {
    if (!scrollToPrequelVault || initialPrequelId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById('vault');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [scrollToPrequelVault, initialPrequelId]);

  // Live 1-second ticking stats, deduplicated book counts & countdown engine
  const vaultStats = useLiveVaultStats();
  const {
    activeKindleRuns: liveKindleRuns,
    upcomingKindleRuns,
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

  const activePartners = useMemo(
    () => partnerSpotlights.filter((p) => p.active),
    []
  );

  const cleanCode = extractCleanBookFunnelCode(rawCode);
  const isCodeValid = /^[a-zA-Z0-9_-]{4,32}$/.test(cleanCode);

  const handleRedeemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanCode) {
      setCodeError('Please paste a BookFunnel code or link (for example: 5aynh3jste).');
      setCodeShakeKey((k) => k + 1);
      return;
    }
    if (!isCodeValid) {
      setCodeError('Codes should be 4–32 letters or numbers (example: 5aynh3jste).');
      setCodeShakeKey((k) => k + 1);
      return;
    }
    setCodeError('');
    rememberCode(cleanCode);
    // Trigger safe external navigation via anchor click (avoids window.open popup blocking)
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
      {/* 0. TIMES SQUARE LED MARQUEE TICKER & LIVE DEAL COUNTDOWN BAR */}
      <TimesSquareVaultTicker
        stats={vaultStats}
        onSelectBoard={handleSelectBoardFromTicker}
      />

      {/* 1. DYNAMIC "$0.00 TODAY" ALERT BANNER (Auto-appears when today falls inside a Kindle Free Run) */}
      {liveKindleRuns.length > 0 && (
        <div className="border-b border-amber-400/40 bg-gradient-to-r from-[#2D1A09] via-[#3A210B] to-[#281709]">
          <div className="mx-auto max-w-[1240px] space-y-3 px-4 py-4 sm:px-6 lg:px-8">
            {liveKindleRuns.map((run) => (
              <div
                key={run.id}
                className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3 sm:items-center">
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-zinc-950">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{run.badge}</span>
                  </span>
                  <p className="text-sm font-medium text-amber-50 sm:text-base">
                    <strong className="font-bold text-white">LIVE RIGHT NOW:</strong> Grab{' '}
                    <span className="font-semibold text-amber-200">{run.title}</span> for{' '}
                    <strong className="font-bold text-emerald-300">$0.00 FREE</strong> on Amazon
                    Kindle ({formatShortDate(run.startDate)} – {formatShortDate(run.endDate)})!
                  </p>
                </div>

                <a
                  href={run.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-md bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap shadow-sm transition-colors hover:bg-amber-300"
                >
                  <span>Claim $0.00 Kindle Freebie</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-forge-vault-atmosphere py-10 sm:py-12">
        {/* Ambient Emerald & 24k Gold Vault Dust Particle Field */}
        <ForgeEmberField variant="vault" density={32} />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-md border border-amber-400/35 bg-amber-500/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-amber-300 shadow-[0_0_24px_rgba(245,184,65,0.12)]">
            <VaultSealIcon className="h-4 w-4 text-amber-300" />
            <span>Free Reader Vault &amp; Indie Guild Hall</span>
          </div>

          <h1 className="mt-4 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.6)]">
            <span className="block">The Unbroken Reader Vault</span>
            <span className="block text-gold-foil">&amp; Indie Guild Hall</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-200 sm:text-base">
            Free canon prequels, live multi-author $0.00 giveaways, BookFunnel code redemption, and fellow indie creators we champion.
          </p>

          {/* Upcoming $0.00 Kindle Free Run Calendar Strip (auto-hidden once expired) */}
          {upcomingKindleRuns.length > 0 && (
            <div className="mx-auto mt-8 max-w-4xl rounded-lg border border-amber-500/25 bg-[#13161E] px-5 py-4 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-amber-300">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upcoming $0.00 Amazon Kindle Free Windows</span>
                </p>
                <span className="text-[11px] text-zinc-400">
                  Auto-activates on launch date at midnight
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {upcomingKindleRuns.map((run) => (
                  <a
                    key={run.id}
                    href={run.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-md border border-white/10 bg-[#0D1016] px-3.5 py-2.5 transition-colors hover:border-amber-400/45"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white group-hover:text-amber-300">
                        {run.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-amber-300/90">
                        {formatShortDate(run.startDate)} – {formatShortDate(run.endDate)}
                      </p>
                    </div>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-amber-300"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 2. INTERACTIVE BOOKFUNNEL CODE REDEEMER + DIRECT UNBROKEN PRESS FREEBIES */}
      <section id="vault-downloads" className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-amber-400">
                Evergreen Reader Magnets &amp; Code Redemption
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Direct Unbroken Press Freebies &amp; Gift Code Vault
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Instant EPUB, Kindle, Apple Books, Kobo &amp; PDF delivery via BookFunnel.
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
                    placeholder="Enter your BookFunnel code (e.g., 5aynh3jste)"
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
                        setRawCode('5aynh3jste');
                        setCodeError('');
                      }}
                      className="forge-cta-ghost min-h-[44px] rounded-md border border-white/15 bg-white/5 px-3.5 py-3 text-xs font-medium text-zinc-200 whitespace-nowrap hover:border-amber-400/50 hover:text-white cursor-pointer"
                      title="Fill in the free prequel code for The Spill at the High Seam"
                    >
                      Try Prequel Code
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

            {/* 4 Direct Evergreen Unbroken Press Free Downloads */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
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

      {/* 2A. 16 PREQUEL CHRONICLES — COMING SOON TO THE READER VAULT (#vault) */}
      <PrequelChroniclesVault
        onNavigate={onNavigate}
        initialChronicleId={initialPrequelId}
        onClearInitialChronicle={onClearInitialPrequel}
      />

      {/* 2B. THREE DOORS KEY PHRASE PORTAL (ENGINE I HEART · ENGINE II HAND · ENGINE III BRAIN) */}
      <ThreeDoorsHuntSection
        onNavigate={onNavigate}
        initialFeedback={initialPortalFeedback}
      />

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 3. LIVE MULTI-AUTHOR BOOKFUNNEL GIVEAWAYS (AUTO-FILTERED & AUTO-EXPIRED) */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-emerald-400">
                Live Multi-Author Giveaways ($0.00)
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Curated BookFunnel Free Book Bundles
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Every bundle below features an Unbroken Press starter alongside dozens of free
                novels and novellas from fellow independent authors. Expired boards vanish
                automatically at midnight.
              </p>
            </div>
          </div>

          {/* Filter Pills + Dynamic Upcoming Auto-Unlock Micro-Label */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-200/80">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                <span>
                  {upcomingCount} more winter vaults auto-unlocking Dec 15 &amp; Jan 1
                </span>
              </p>
            )}
          </div>

          {/* LIVE BUNDLES GRID */}
          <div className="mt-8">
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
                  or check back as our winter vaults auto-unlock!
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
                      className={`forge-card flex scroll-mt-36 flex-col justify-between rounded-xl border bg-[#13161E] p-5 ${
                        isHighlighted
                          ? 'border-[#F5C451] ring-2 ring-[#F5C451]/60 shadow-[0_0_24px_rgba(245,196,81,0.3)]'
                          : isUrgent
                            ? 'border-amber-400/50 hover:border-amber-300'
                            : isNonFiction
                              ? 'border-yellow-400/25 hover:border-yellow-300/60'
                              : 'border-white/10 hover:border-emerald-400/45'
                      }`}
                    >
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
                          <span>Browse Free Vault →</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* OPENING SOON (DEC 15 & JAN 1 AUTO-UNLOCK) GRID */}
          {upcomingGroupPromos.length > 0 && (
            <div className="mt-12 border-t border-white/10 pt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase text-sky-300">
                    Pre-Scheduled Auto-Unlock Vaults
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                    Opening Soon — Dec 15 &amp; Jan 1 Multi-Author Vaults
                  </h3>
                </div>
                <p className="text-xs text-zinc-400">
                  These vaults unlock automatically at 00:01 UTC on their scheduled launch date.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {upcomingGroupPromos.map((promo) => (
                  <article
                    key={promo.id}
                    className="forge-card flex flex-col justify-between rounded-xl border border-white/10 bg-[#11141C] p-5 hover:border-sky-400/45"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                          Auto-unlocks {formatVaultOpenDate(promo.liveFrom)}
                        </span>
                        <span className="text-[11px] text-zinc-400">{promo.badge}</span>
                      </div>

                      <h4 className="mt-3 font-display text-base font-bold leading-snug text-white">
                        {promo.title}
                      </h4>
                      <p className="mt-1 text-xs text-zinc-400">
                        Organizer: <span className="text-zinc-300">{promo.organizer}</span> · Runs
                        through {formatVaultCloseDate(promo.expiresAt)}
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
                        <span>Bookmark Promo Page</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 4. FRIENDS OF THE FORGE, COLLABORATORS & INDIE BOOK SPOTLIGHT PANELS */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-amber-400">
                <GuildLanternIcon className="h-4 w-4 text-amber-400" />
                <span>Indie Guild Hall · Collaborators &amp; Suggested Reads</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Friends of the Forge &amp; Indie Book Spotlights
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Voice artists, fellow independent authors, and transparent partner showcases.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Active Partner Spotlight Cards */}
            {activePartners.map((partner) => (
              <article
                key={partner.id}
                className="forge-card flex flex-col justify-between rounded-xl border border-amber-500/30 bg-[#13161E] p-6 hover:border-amber-400/60"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                      <Headphones className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span>{partner.genre}</span>
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${getPartnerBadgeClasses(
                        partner.badgeType
                      )}`}
                    >
                      {partner.badgeType}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-4">
                    {partner.imageUrl && (
                      <img
                        src={partner.imageUrl}
                        alt={partner.title}
                        className="h-24 w-18 shrink-0 rounded-sm border border-white/10 bg-[#0B0D12] object-cover"
                      />
                    )}
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{partner.title}</h3>
                      <p className="mt-0.5 text-xs font-medium text-amber-300">
                        {partner.authorOrCreator}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300 line-clamp-2">
                        {partner.description}
                      </p>
                      <DisclosurePanel
                        label="Highlights & Full Details"
                        variant="dark"
                        className="mt-3"
                      >
                        <div className="rounded-md border border-white/10 bg-[#0D1017] p-3 text-xs text-zinc-300 space-y-2.5">
                          <p className="leading-relaxed">{partner.description}</p>
                          {partner.promoHighlights && partner.promoHighlights.length > 0 && (
                            <ul className="space-y-1.5 border-t border-white/10 pt-2.5">
                              {partner.promoHighlights.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </DisclosurePanel>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={partner.targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="forge-cta inline-flex min-h-[44px] items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-400"
                  >
                    <span>{partner.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {partner.secondaryLinks?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="forge-cta-ghost inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 whitespace-nowrap hover:border-amber-400/50 hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}

            {/* Ready-to-Activate Showcase Card for Fellow Indie Authors */}
            <article className="forge-card flex flex-col justify-between rounded-xl border border-dashed border-amber-400/40 bg-gradient-to-br from-[#191612] via-[#13161E] to-[#101218] p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                    <BookOpen className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>Open Showcase Slot</span>
                  </span>
                  <span className="inline-flex items-center rounded-md border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                    Partner Spotlight / Swap
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Your Indie Book Here — Partner &amp; Author Swap Slot
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Are you a human-first fantasy, sci-fi, or non-fiction author or small press?
                  Reserve a clearly labeled Partner Spotlight or arrange a newsletter &amp; website
                  swap right here in our Guild Hall.
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => openPartnerInquiry('Newsletter / Website Swap')}
                  className="forge-cta-ghost inline-flex min-h-[44px] items-center gap-2 rounded-md border border-amber-400/45 bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-200 whitespace-nowrap hover:bg-amber-500 hover:text-zinc-950 cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reserve a Swap or Spotlight Slot</span>
                </button>
              </div>
            </article>
          </div>

          {/* Author Swaps & Indie Book Spotlight Inquiries Panel */}
          <div className="mt-8 rounded-xl border border-white/10 bg-[#13161E] p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-amber-400">
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  <span>Author Swaps &amp; Indie Book Spotlight Inquiries</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  Stand With Independent Authors on unbrokenpress.com
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Fellow human-first fantasy, sci-fi, and non-fiction authors looking to arrange a
                  cross-promotion newsletter/website swap or book a featured indie spotlight panel
                  can submit an inquiry right here. Fill out your book details and send directly via
                  Gmail Web, your default email app, or one-click copy.
                </p>
              </div>

              <button
                type="button"
                onClick={() => openPartnerInquiry('Sponsored Indie Spotlight Panel')}
                className="forge-cta inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-400 cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Inquire About a Partner Panel</span>
              </button>
            </div>

            {/* FTC Transparency Footer Note */}
            <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-400">
              We proudly support fellow independent authors and creators. Partner and sponsored book
              spotlights are clearly labeled so our readers always get honest, transparent
              recommendations.
            </p>
          </div>
        </div>
      </section>

      <PartnerInquiryModal
        isOpen={inquiryOpen}
        defaultType={inquiryDefaultType}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
};
