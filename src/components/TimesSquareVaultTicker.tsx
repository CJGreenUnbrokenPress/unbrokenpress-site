import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Pause,
  Play,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { formatShortDate, OVERLAP_DEDUPE_FACTOR } from '../data/vaultData';
import { formatClockSegment, LiveVaultStats } from '../hooks/useLiveVaultStats';

interface TimesSquareVaultTickerProps {
  stats: LiveVaultStats;
  onSelectBoard: (promoId: string) => void;
}

interface TickerItem {
  id: string;
  tone: 'urgent' | 'gold' | 'emerald' | 'bundle';
  text: string;
  href?: string;
  boardId?: string;
}

export const TimesSquareVaultTicker: React.FC<TimesSquareVaultTickerProps> = ({
  stats,
  onSelectBoard,
}) => {
  const [paused, setPaused] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  useEffect(() => {
    if (!inspectorOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectorOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [inspectorOpen]);

  const nextDeal = stats.nextExpiringDeal;
  const countdown = nextDeal?.countdown;
  const isUrgentDeal = Boolean(countdown?.isUnder48Hours);

  const compactCountdownStr = countdown
    ? `${countdown.days > 0 ? `${countdown.days}D ` : ''}${formatClockSegment(
        countdown.hours
      )}:${formatClockSegment(countdown.minutes)}:${formatClockSegment(countdown.seconds)}`
    : '00:00:00';

  // Build live scrolling marquee items dynamically from active vault data
  const marqueeItems: TickerItem[] = [];

  for (const run of stats.activeKindleRuns) {
    const runCountdown =
      nextDeal && nextDeal.id === run.id ? compactCountdownStr : `ENDS ${run.endDate}`;
    marqueeItems.push({
      id: `ticker-kindle-${run.id}`,
      tone: 'urgent',
      text: `🔥 FLASH KINDLE DEAL: GRAB '${run.title.toUpperCase()}' FOR $0.00 FREE — ENDS IN ${runCountdown}!`,
      href: run.url,
    });
  }

  marqueeItems.push({
    id: 'ticker-total-summary',
    tone: 'emerald',
    text: `📚 ${stats.uniquePartnerCount} ${
      stats.isExactVerified ? 'VERIFIED' : 'UNIQUE'
    } PARTNER BOOKS, PREQUELS & SAMPLES ACROSS ${stats.activeBoards.length} LIVE BOOKFUNNEL BUNDLES (DUPLICATES REMOVED!)`,
  });

  if (stats.urgentWindowSummary.hasUrgentBundles && stats.urgentWindowSummary.expiringDate) {
    const dateLabel = formatShortDate(stats.urgentWindowSummary.expiringDate).toUpperCase();
    marqueeItems.push({
      id: 'ticker-urgent-bundles',
      tone: 'urgent',
      text: `⏳ LAST CALL: ${stats.urgentWindowSummary.expiringBookCount}+ FANTASY & SCI-FI FREEBIES ACROSS ${stats.urgentWindowSummary.expiringBoardCount} BUNDLES VANISH ${dateLabel} AT MIDNIGHT!`,
    });
  }

  for (const row of stats.boardBreakdowns) {
    marqueeItems.push({
      id: `ticker-board-${row.promo.id}`,
      tone: 'bundle',
      text: `✦ ${row.promo.title.toUpperCase()} (${row.partnerCount} PARTNER READS · ENDS ${row.promo.endDate})`,
      boardId: row.promo.id,
    });
  }

  const renderTickerSegment = (segmentKey: string) => (
    <div
      key={segmentKey}
      className="flex shrink-0 items-center gap-6 pr-6"
      aria-hidden={segmentKey === 'dup' ? true : undefined}
    >
      {marqueeItems.map((item) => {
        const toneClass =
          item.tone === 'urgent'
            ? 'text-rose-400 hover:text-rose-300'
            : item.tone === 'emerald'
              ? 'text-emerald-400'
              : item.tone === 'gold'
                ? 'text-amber-400'
                : 'text-amber-300 hover:text-white';

        if (item.href) {
          return (
            <a
              key={`${segmentKey}-${item.id}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-colors ${toneClass}`}
            >
              <span>{item.text}</span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
              <span className="ml-4 text-zinc-700" aria-hidden="true">
                ///
              </span>
            </a>
          );
        }

        if (item.boardId) {
          return (
            <button
              key={`${segmentKey}-${item.id}`}
              type="button"
              onClick={() => onSelectBoard(item.boardId!)}
              className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors cursor-pointer ${toneClass}`}
            >
              <span>{item.text}</span>
              <span className="ml-4 text-zinc-700" aria-hidden="true">
                ///
              </span>
            </button>
          );
        }

        return (
          <span
            key={`${segmentKey}-${item.id}`}
            className={`inline-flex items-center font-mono text-xs font-bold tracking-wider uppercase whitespace-nowrap ${toneClass}`}
          >
            <span>{item.text}</span>
            <span className="ml-6 text-zinc-700" aria-hidden="true">
              ///
            </span>
          </span>
        );
      })}
    </div>
  );

  return (
    <>
      <section
        aria-label="Live Free Vault LED Ticker and Deal Countdown"
        className="sticky top-16 z-30 border-y-2 border-amber-500/70 bg-stone-950/95 bg-led-matrix text-zinc-100 backdrop-blur-md shadow-[0_0_25px_rgba(245,158,11,0.25)]"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 divide-y divide-amber-500/25 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* LEFT PINNED MODULE: LIVE FREE VAULT TOTAL */}
            <div className="flex items-center justify-between gap-3 bg-stone-950/95 px-4 py-2.5 lg:col-span-4 xl:col-span-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  </span>
                  <p className="font-mono text-xs font-extrabold tracking-wider uppercase text-emerald-400 sm:text-sm tabular-nums">
                    ⚡ {stats.totalUniqueFreeCount} FREE READS LIVE NOW
                  </p>
                </div>
                <p className="mt-0.5 font-mono text-[10px] leading-snug tracking-wide text-zinc-400 break-words">
                  ({stats.unbrokenFreeCount} Unbroken Press Originals + {stats.uniquePartnerCount}{' '}
                  Non-Repeating Partner Books &amp; Samples)
                </p>
              </div>

              <button
                type="button"
                onClick={() => setInspectorOpen(true)}
                aria-label="How we count live free reads"
                title="How We Count — View Per-Board Deduplication Breakdown"
                className="inline-flex shrink-0 items-center gap-1 rounded border border-amber-500/35 bg-amber-500/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-500/20 cursor-pointer"
              >
                <Info className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">How We Count</span>
              </button>
            </div>

            {/* CENTER CONTINUOUS SCROLLING MARQUEE RIBBON */}
            <div
              className={`vault-marquee-container relative flex items-center overflow-hidden bg-stone-950/95 py-2.5 lg:col-span-5 xl:col-span-6 ${
                paused ? 'vault-marquee-paused' : ''
              }`}
            >
              {/* Soft edge fades */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-zinc-950 to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-10 z-10 w-8 bg-gradient-to-l from-zinc-950 to-transparent"
                aria-hidden="true"
              />

              <div className="flex-1 overflow-hidden pr-10">
                <div className="vault-marquee-track">
                  {renderTickerSegment('main')}
                  {renderTickerSegment('dup')}
                </div>
              </div>

              {/* Pause / Play Accessibility Control */}
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? 'Resume marquee ticker' : 'Pause marquee ticker'}
                title={paused ? 'Resume ticker' : 'Pause ticker'}
                className="absolute right-2 z-20 inline-flex h-7 w-7 items-center justify-center rounded border border-amber-500/35 bg-zinc-950/95 text-amber-300 transition-colors hover:border-amber-400 hover:text-amber-200 cursor-pointer"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* RIGHT PINNED MODULE: NEXT DEAL EXPIRES IN */}
            <div className="flex items-center justify-between gap-3 bg-stone-950/95 px-4 py-2 lg:col-span-3">
              {nextDeal && countdown ? (
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold tracking-widest uppercase ${
                        isUrgentDeal ? 'text-rose-400' : 'text-amber-400'
                      }`}
                    >
                      {isUrgentDeal ? '🔥 NEXT DEAL EXPIRES IN' : '⏳ NEXT DEAL EXPIRES IN'}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {nextDeal.expiringBooksCount}+ READS
                    </span>
                  </div>

                  {/* Digital Split-Flap LED Clock */}
                  <div className="mt-1 flex items-center gap-1 font-mono text-xs font-extrabold tracking-wider tabular-nums sm:text-sm">
                    <span
                      className={`rounded border px-1.5 py-0.5 ${
                        isUrgentDeal
                          ? 'border-rose-500/45 bg-rose-950/60 text-rose-300'
                          : 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                      }`}
                    >
                      {formatClockSegment(countdown.days)}d
                    </span>
                    <span className="text-zinc-600">:</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 ${
                        isUrgentDeal
                          ? 'border-rose-500/45 bg-rose-950/60 text-rose-300'
                          : 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                      }`}
                    >
                      {formatClockSegment(countdown.hours)}h
                    </span>
                    <span className="text-zinc-600">:</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 ${
                        isUrgentDeal
                          ? 'border-rose-500/45 bg-rose-950/60 text-rose-300'
                          : 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                      }`}
                    >
                      {formatClockSegment(countdown.minutes)}m
                    </span>
                    <span className="text-zinc-600">:</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 ${
                        isUrgentDeal
                          ? 'border-rose-500/45 bg-rose-950/60 text-rose-300'
                          : 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                      }`}
                    >
                      {formatClockSegment(countdown.seconds)}s
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-[10px] leading-snug text-zinc-400 break-words">
                    {nextDeal.title}
                  </p>
                </div>
              ) : (
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                    EVERGREEN VAULT LIVE
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-300">
                    New Monthly Bundles Open Soon
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* "HOW WE COUNT" DEDUPLICATION INSPECTOR MODAL */}
      {inspectorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="how-we-count-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspectorOpen(false);
          }}
        >
          <div className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-amber-500/40 bg-[#11141C] text-zinc-100 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-zinc-950 px-6 py-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Working-Class Transparency · Live Vault Audit</span>
                </p>
                <h2
                  id="how-we-count-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  How We Count Non-Repeating Free Reads
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectorOpen(false)}
                aria-label="Close vault count breakdown"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5 space-y-5">
              <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Duplicates across bundles &amp; our own titles are subtracted so we never inflate
                    the count!
                  </span>
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-md border border-white/10 bg-[#0B0D12] p-3">
                    <p className="font-mono text-[10px] uppercase text-zinc-400">
                      Unbroken Press Free
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-amber-400 tabular-nums">
                      {stats.unbrokenFreeCount}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      3 evergreen + {stats.activeKindleRuns.length} live $0 Kindle
                    </p>
                  </div>

                  <div className="rounded-md border border-white/10 bg-[#0B0D12] p-3">
                    <p className="font-mono text-[10px] uppercase text-zinc-400">
                      {stats.partnerCountLabel}
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-emerald-400 tabular-nums">
                      {stats.uniquePartnerCount}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {stats.isExactVerified
                        ? 'Exact Set-union across live boards'
                        : `Raw ${stats.rawPartnerSum} × ${OVERLAP_DEDUPE_FACTOR} overlap dedupe`}
                    </p>
                  </div>

                  <div className="rounded-md border border-white/10 bg-[#0B0D12] p-3">
                    <p className="font-mono text-[10px] uppercase text-zinc-400">
                      Total Live Vault
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
                      {stats.totalUniqueFreeCount}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Across {stats.activeBoards.length} active boards
                    </p>
                  </div>
                </div>
                {stats.lastSyncedAt && (
                  <p className="mt-2.5 font-mono text-[11px] text-emerald-200/80">
                    Last exact fingerprint sync: {new Date(stats.lastSyncedAt).toLocaleString()}
                  </p>
                )}
              </div>

              {/* Per-Board Breakdown Table */}
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Live BookFunnel Board Breakdown ({stats.boardBreakdowns.length} Active Right Now)
                </h3>
                <div className="mt-2.5 overflow-x-auto rounded-lg border border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-white/10 bg-zinc-950 font-mono text-[10px] uppercase text-zinc-400">
                      <tr>
                        <th className="px-3.5 py-2.5">Board Name</th>
                        <th className="px-3 py-2.5 text-right">Partner Books</th>
                        <th className="px-3 py-2.5 text-right">Own Excl.</th>
                        <th className="px-3.5 py-2.5 text-right">Expires</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 bg-[#0D1017]">
                      {stats.boardBreakdowns.map((row) => (
                        <tr key={row.promo.id} className="hover:bg-white/5">
                          <td className="px-3.5 py-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                setInspectorOpen(false);
                                onSelectBoard(row.promo.id);
                              }}
                              className="text-left font-medium text-zinc-100 hover:text-amber-300 cursor-pointer"
                            >
                              {row.promo.title}
                            </button>
                            <span className="block text-[11px] text-zinc-500">
                              {row.promo.organizer} · {row.promo.badge}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono font-bold text-emerald-400 tabular-nums">
                            {row.partnerCount}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono text-zinc-400 tabular-nums">
                            -{row.ownExcluded}
                          </td>
                          <td className="px-3.5 py-2.5 text-right font-mono text-amber-300 whitespace-nowrap">
                            {row.promo.endDate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
