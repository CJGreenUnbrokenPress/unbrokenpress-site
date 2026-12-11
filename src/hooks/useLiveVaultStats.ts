/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import { useEffect, useMemo, useState } from 'react';
import {
  BookFunnelGroupPromo,
  bookFunnelGroupPromos,
  EVERGREEN_UNBROKEN_FREE_COUNT,
  getDateWindowStatus,
  getDaysRemainingUntilIso,
  getVaultIsoWindowStatus,
  LimitedFreeKindleRun,
  limitedFreeKindleRuns,
  OVERLAP_DEDUPE_FACTOR,
  parseLocalEndOfDay,
} from '../data/vaultData';

export interface SyncedBoardStats {
  promoId: string;
  slug: string;
  publicUrl: string;
  boardCount: number;
  ownBooksExcluded: number;
  bookIds: string[];
}

export interface VaultLiveStatsJson {
  lastSyncedAt: string;
  exactVerified: boolean;
  boards: Record<string, SyncedBoardStats>;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isUnder48Hours: boolean;
  isUnder72Hours: boolean;
}

export interface BoardBreakdownRow {
  promo: BookFunnelGroupPromo;
  rawCount: number;
  ownExcluded: number;
  partnerCount: number;
  verified: boolean;
  daysLeft: number;
  endMs: number;
}

export interface NextExpiringDeal {
  kind: 'kindle' | 'bundle';
  id: string;
  title: string;
  endDate: string;
  endMs: number;
  url: string;
  countdown: CountdownParts;
  expiringBooksCount: number;
  expiringBoardsCount: number;
}

export interface LiveVaultStats {
  now: Date;
  activeKindleRuns: LimitedFreeKindleRun[];
  upcomingKindleRuns: LimitedFreeKindleRun[];
  activeBoards: BookFunnelGroupPromo[];
  upcomingBoards: BookFunnelGroupPromo[];
  boardBreakdowns: BoardBreakdownRow[];
  unbrokenFreeCount: number;
  rawPartnerSum: number;
  uniquePartnerCount: number;
  totalUniqueFreeCount: number;
  isExactVerified: boolean;
  partnerCountLabel: 'Verified Unique Partner Books' | 'Est. Unique Partner Reads';
  lastSyncedAt: string | null;
  nextExpiringDeal: NextExpiringDeal | null;
  urgentWindowSummary: {
    hasUrgentBundles: boolean;
    expiringDate: string | null;
    expiringBoardCount: number;
    expiringBookCount: number;
  };
}

function computeCountdown(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isUnder48Hours: diff <= 48 * 60 * 60 * 1000,
    isUnder72Hours: diff <= 72 * 60 * 60 * 1000,
  };
}

export function formatClockSegment(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function findSyncedBoard(
  syncedData: VaultLiveStatsJson | null,
  promo: BookFunnelGroupPromo
): SyncedBoardStats | undefined {
  if (!syncedData?.boards) return undefined;
  const direct = syncedData.boards[promo.id];
  if (direct) return direct;
  return Object.values(syncedData.boards).find(
    (entry) => entry.slug && promo.slug && entry.slug === promo.slug
  );
}

export function useLiveVaultStats(): LiveVaultStats {
  const [now, setNow] = useState<Date>(() => new Date());
  const [syncedData, setSyncedData] = useState<VaultLiveStatsJson | null>(null);

  // Tick every 1 second so deals & UTC-gated BookFunnel vaults activate/expire live without reload
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Load verified book-fingerprint stats once on mount if public/vault-live-stats.json exists
  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const response = await fetch('/vault-live-stats.json', { cache: 'no-store' });
        if (!response.ok) return;
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return;
        const parsed = (await response.json()) as VaultLiveStatsJson;
        if (!cancelled && parsed && typeof parsed === 'object' && parsed.boards) {
          setSyncedData(parsed);
        }
      } catch {
        // Fallback baseline deduplication model handles preview / pre-sync mode gracefully
      }
    }

    loadStats();
    return () => {
      cancelled = true;
    };
  }, []);

  return useMemo(() => {
    const nowMs = now.getTime();

    const getKindleRunStatus = (run: LimitedFreeKindleRun) =>
      run.startUtc && run.endUtc
        ? getVaultIsoWindowStatus(run.startUtc, run.endUtc, now)
        : getDateWindowStatus(run.startDate, run.endDate, now);

    const activeKindleRuns = limitedFreeKindleRuns
      .filter((run) => getKindleRunStatus(run) === 'live')
      .sort((a, b) => a.endDate.localeCompare(b.endDate));

    const upcomingKindleRuns = limitedFreeKindleRuns
      .filter((run) => getKindleRunStatus(run) === 'upcoming')
      .sort((a, b) => a.startDate.localeCompare(b.startDate));

    // Strict UTC ISO date-gating: now >= new Date(v.liveFrom) && now <= new Date(v.expiresAt)
    const activeBoards = bookFunnelGroupPromos
      .filter((promo) => getVaultIsoWindowStatus(promo.liveFrom, promo.expiresAt, now) === 'live')
      .sort((a, b) => new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime());

    const upcomingBoards = bookFunnelGroupPromos
      .filter(
        (promo) => getVaultIsoWindowStatus(promo.liveFrom, promo.expiresAt, now) === 'upcoming'
      )
      .sort((a, b) => new Date(a.liveFrom).getTime() - new Date(b.liveFrom).getTime());

    const unbrokenFreeCount = EVERGREEN_UNBROKEN_FREE_COUNT + activeKindleRuns.length;

    // Build per-board breakdown and compute deduplicated unique partner count
    const uniqueBookIdSet = new Set<string>();
    let syncedActiveBoardCount = 0;
    let unsyncedRawPartnerSum = 0;
    let totalRawPartnerSum = 0;

    const boardBreakdowns: BoardBreakdownRow[] = activeBoards.map((promo) => {
      const syncedBoard = findSyncedBoard(syncedData, promo);
      const endMs = new Date(promo.expiresAt).getTime();
      const daysLeft = getDaysRemainingUntilIso(promo.expiresAt, now);

      if (syncedData?.exactVerified && syncedBoard && Array.isArray(syncedBoard.bookIds)) {
        syncedActiveBoardCount += 1;
        for (const id of syncedBoard.bookIds) {
          uniqueBookIdSet.add(id);
        }
        const partnerCount = syncedBoard.bookIds.length;
        const ownExcluded = syncedBoard.ownBooksExcluded ?? promo.ownBooksIncluded;
        const rawCount = syncedBoard.boardCount ?? partnerCount + ownExcluded;
        totalRawPartnerSum += partnerCount;
        return {
          promo,
          rawCount,
          ownExcluded,
          partnerCount,
          verified: true,
          daysLeft,
          endMs,
        };
      }

      const partnerCount = Math.max(0, promo.rawEntryCount - promo.ownBooksIncluded);
      unsyncedRawPartnerSum += partnerCount;
      totalRawPartnerSum += partnerCount;
      return {
        promo,
        rawCount: promo.rawEntryCount,
        ownExcluded: promo.ownBooksIncluded,
        partnerCount,
        verified: false,
        daysLeft,
        endMs,
      };
    });

    const isExactVerified =
      Boolean(syncedData?.exactVerified) &&
      activeBoards.length > 0 &&
      syncedActiveBoardCount === activeBoards.length;

    const uniquePartnerCount = isExactVerified
      ? uniqueBookIdSet.size
      : uniqueBookIdSet.size + Math.floor(unsyncedRawPartnerSum * OVERLAP_DEDUPE_FACTOR);

    const totalUniqueFreeCount = unbrokenFreeCount + uniquePartnerCount;

    // Compute Urgent <72h expiring BookFunnel bundles summary
    const urgentBoards = boardBreakdowns.filter(
      (b) => b.endMs - nowMs > 0 && b.endMs - nowMs <= 72 * 60 * 60 * 1000
    );

    let urgentWindowSummary: LiveVaultStats['urgentWindowSummary'] = {
      hasUrgentBundles: false,
      expiringDate: null,
      expiringBoardCount: 0,
      expiringBookCount: 0,
    };

    if (urgentBoards.length > 0) {
      const soonestUrgentDate = urgentBoards[0].promo.endDate;
      const sameDayBoards = urgentBoards.filter((b) => b.promo.endDate === soonestUrgentDate);
      let expiringBookCount = 0;
      if (isExactVerified) {
        const closingSet = new Set<string>();
        for (const row of sameDayBoards) {
          const syncedBoard = findSyncedBoard(syncedData, row.promo);
          if (syncedBoard) {
            for (const id of syncedBoard.bookIds) closingSet.add(id);
          }
        }
        expiringBookCount = closingSet.size;
      } else {
        const rawClosing = sameDayBoards.reduce((sum, row) => sum + row.partnerCount, 0);
        expiringBookCount = Math.floor(rawClosing * OVERLAP_DEDUPE_FACTOR);
      }

      urgentWindowSummary = {
        hasUrgentBundles: true,
        expiringDate: soonestUrgentDate,
        expiringBoardCount: sameDayBoards.length,
        expiringBookCount,
      };
    }

    // Identify Next Expiring Timed Deal (soonest active Kindle Free Run OR BookFunnel board)
    const candidates: Array<{
      kind: 'kindle' | 'bundle';
      id: string;
      title: string;
      endDate: string;
      endMs: number;
      url: string;
    }> = [
      ...activeKindleRuns.map((run) => ({
        kind: 'kindle' as const,
        id: run.id,
        title: run.title,
        endDate: run.endDate,
        endMs: run.endUtc ? new Date(run.endUtc).getTime() : parseLocalEndOfDay(run.endDate).getTime(),
        url: run.url,
      })),
      ...boardBreakdowns.map((row) => ({
        kind: 'bundle' as const,
        id: row.promo.id,
        title: row.promo.title,
        endDate: row.promo.endDate,
        endMs: row.endMs,
        url: row.promo.url,
      })),
    ].sort((a, b) => a.endMs - b.endMs);

    let nextExpiringDeal: NextExpiringDeal | null = null;
    if (candidates.length > 0) {
      const soonest = candidates[0];
      const sameDateBoards = boardBreakdowns.filter((b) => b.promo.endDate === soonest.endDate);
      const sameDateKindle = activeKindleRuns.filter((r) => r.endDate === soonest.endDate);

      let expiringBooksCount = sameDateKindle.length;
      if (sameDateBoards.length > 0) {
        if (isExactVerified) {
          const set = new Set<string>();
          for (const row of sameDateBoards) {
            const sb = findSyncedBoard(syncedData, row.promo);
            if (sb) sb.bookIds.forEach((id) => set.add(id));
          }
          expiringBooksCount += set.size;
        } else {
          const rawSum = sameDateBoards.reduce((sum, row) => sum + row.partnerCount, 0);
          expiringBooksCount += Math.floor(rawSum * OVERLAP_DEDUPE_FACTOR);
        }
      }

      const displayTitle =
        soonest.kind === 'kindle'
          ? soonest.title
          : sameDateBoards.length > 1
            ? `${sameDateBoards.length} Bundles Closing (${soonest.endDate})`
            : soonest.title;

      nextExpiringDeal = {
        kind: soonest.kind,
        id: soonest.id,
        title: displayTitle,
        endDate: soonest.endDate,
        endMs: soonest.endMs,
        url: soonest.url,
        countdown: computeCountdown(soonest.endMs, nowMs),
        expiringBooksCount,
        expiringBoardsCount: sameDateBoards.length,
      };
    }

    return {
      now,
      activeKindleRuns,
      upcomingKindleRuns,
      activeBoards,
      upcomingBoards,
      boardBreakdowns,
      unbrokenFreeCount,
      rawPartnerSum: totalRawPartnerSum,
      uniquePartnerCount,
      totalUniqueFreeCount,
      isExactVerified,
      partnerCountLabel: isExactVerified
        ? 'Verified Unique Partner Books'
        : 'Est. Unique Partner Reads',
      lastSyncedAt: syncedData?.lastSyncedAt ?? null,
      nextExpiringDeal,
      urgentWindowSummary,
    };
  }, [now, syncedData]);
}
