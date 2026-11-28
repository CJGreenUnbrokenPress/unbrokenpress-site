#!/usr/bin/env node
/**
 * Unbroken Press — Automated Non-Repeating BookFunnel Vault Count Scanner
 * Usage: npm run sync:vault  (or: node scripts/sync-vault-counts.mjs)
 *
 * CRITICAL BOOKFUNNEL SAFETY RULE:
 * Before fetching any promo URL from src/data/vaultData.ts, this script ALWAYS
 * strips CJ Green's personal tracking code suffix:
 *   https://books.bookfunnel.com/{promoSlug}/{trackingCode}
 *     -> https://books.bookfunnel.com/{promoSlug}
 * so automated counting NEVER triggers clicks on a personal tracking link.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const VAULT_DATA_PATH = path.join(ROOT_DIR, 'src', 'data', 'vaultData.ts');
const OUTPUT_PATH = path.join(ROOT_DIR, 'public', 'vault-live-stats.json');

const POLITE_DELAY_MS = 500;
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36';

// Own titles & author tokens to exclude from partner book counts
const OWN_TITLE_PATTERNS = [
  'spill at the high seam',
  'law of the haul',
  "don't blame the clanker",
  'dont blame the clanker',
  'hey clanker',
  'unbroken, uncrowned',
  'unbroken uncrowned',
  'chainbreak',
  'the honest mark',
  'cold iron road',
  'the living arch',
  'cj green',
  'c.j. green',
  'unbroken press',
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getLocalTodayIso(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Strips the personal tracking code segment from any books.bookfunnel.com promo URL.
 * Example:
 *   https://books.bookfunnel.com/bestfreefantasyreads/1bp2xm1sk1
 *   -> { slug: 'bestfreefantasyreads', publicUrl: 'https://books.bookfunnel.com/bestfreefantasyreads' }
 */
function stripTrackingCode(rawUrl) {
  const parsed = new URL(rawUrl);
  const segments = parsed.pathname.split('/').filter(Boolean);
  const slug = segments[0] || '';
  if (!slug) {
    throw new Error(`Unable to extract promo slug from URL: ${rawUrl}`);
  }
  return {
    slug,
    publicUrl: `https://books.bookfunnel.com/${slug}`,
  };
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;|’/g, "'")
    .replace(/&quot;|“|”/g, '"')
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isOwnUnbrokenBook(text) {
  const norm = normalizeText(text);
  if (!norm) return false;
  return OWN_TITLE_PATTERNS.some((pattern) => norm.includes(pattern));
}

function shortHash(input) {
  return crypto.createHash('sha256').update(input).digest('hex').slice(0, 16);
}

/**
 * Parses bookFunnelGroupPromos entries directly from src/data/vaultData.ts
 * without requiring a TypeScript compiler at runtime.
 */
function parsePromosFromVaultData(sourceText) {
  const sectionMatch = sourceText.match(
    /export const bookFunnelGroupPromos[\s\S]*?=\s*\[([\s\S]*?)\n\];/
  );
  if (!sectionMatch) {
    throw new Error('Could not locate bookFunnelGroupPromos array in src/data/vaultData.ts');
  }

  const body = sectionMatch[1];
  const objectBlocks = body.match(/\{[\s\S]*?\}/g) || [];
  const promos = [];

  for (const block of objectBlocks) {
    const id = block.match(/id:\s*['"]([^'"]+)['"]/)?.[1];
    const title = block.match(/title:\s*(['"])(.*?)\1/)?.[2];
    const startDate = block.match(/startDate:\s*['"]([^'"]+)['"]/)?.[1];
    const endDate = block.match(/endDate:\s*['"]([^'"]+)['"]/)?.[1];
    const url = block.match(/url:\s*['"]([^'"]+)['"]/)?.[1];
    const ownBooksIncluded = Number(block.match(/ownBooksIncluded:\s*(\d+)/)?.[1] || 1);

    if (id && startDate && endDate && url && url.includes('books.bookfunnel.com')) {
      promos.push({ id, title: title || id, startDate, endDate, url, ownBooksIncluded });
    }
  }

  return promos;
}

/**
 * Extracts distinct non-repeating book fingerprints from a BookFunnel bundle HTML page,
 * excluding CJ Green / Unbroken Press titles.
 */
function extractBookFingerprints(html) {
  const candidateRecords = new Map();

  // Match ONLY real BookFunnel book cards linking to dl.bookfunnel.com or buy.bookfunnel.com
  // (strictly excludes BookFunnel header links & Twitter/Facebook/Pinterest/Email share buttons)
  const anchorRegex =
    /<a\b[^>]*href=["'](https?:\/\/(?:dl|buy)\.bookfunnel\.com\/[a-zA-Z0-9_-]+[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi;

  for (const match of html.matchAll(anchorRegex)) {
    const href = match[1] || '';
    const inner = match[2] || '';
    const imgAlt = inner.match(/alt=["']([^"']+)["']/i)?.[1] || '';
    const imgTitle = inner.match(/title=["']([^"']+)["']/i)?.[1] || '';
    const imgSrc = inner.match(/src=["']([^"']+)["']/i)?.[1] || '';
    const plainTitle = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const label = imgAlt || imgTitle || plainTitle;

    // Skip social/static UI icons just in case
    if (/static\.bookfunnelimages\.com\/images\/social/i.test(imgSrc)) continue;

    // Normalize title+author ("Title by Author") as primary cross-board dedupe key so the
    // exact same book appearing on multiple boards with different tracking links is counted ONCE
    const normalizedLabel = normalizeText(label);
    const coverHashMatch = imgSrc.match(/([a-f0-9]{16,64})\.(?:jpg|jpeg|png|webp)/i);
    const slugMatch = href.match(/(?:dl|buy)\.bookfunnel\.com\/([a-zA-Z0-9_-]{4,40})/i);

    const fingerprintKey = normalizedLabel
      ? `title:${shortHash(normalizedLabel)}`
      : coverHashMatch
        ? `cover:${coverHashMatch[1].toLowerCase()}`
        : slugMatch
          ? `slug:${slugMatch[1].toLowerCase()}`
          : null;

    if (!fingerprintKey) continue;

    if (!candidateRecords.has(fingerprintKey)) {
      candidateRecords.set(fingerprintKey, {
        key: fingerprintKey,
        label: label || href,
      });
    }
  }

  let ownBooksExcluded = 0;
  const partnerBookIds = [];

  for (const record of candidateRecords.values()) {
    if (isOwnUnbrokenBook(record.label)) {
      ownBooksExcluded += 1;
      continue;
    }
    partnerBookIds.push(record.key);
  }

  return {
    totalDetected: candidateRecords.size,
    ownBooksExcluded,
    partnerBookIds,
  };
}

async function main() {
  const sourceText = await fs.readFile(VAULT_DATA_PATH, 'utf8');
  const promos = parsePromosFromVaultData(sourceText);
  const todayIso = getLocalTodayIso();

  // Scan active & non-expired boards; skip already expired promos
  const eligiblePromos = promos.filter((p) => p.endDate >= todayIso);
  console.log(
    `[sync:vault] Found ${promos.length} total boards (${eligiblePromos.length} non-expired as of ${todayIso}).`
  );

  const boardsOutput = {};
  const liveUnionSet = new Set();
  let successCount = 0;

  for (let i = 0; i < eligiblePromos.length; i += 1) {
    const promo = eligiblePromos[i];
    const { slug, publicUrl } = stripTrackingCode(promo.url);
    const isCurrentlyLive = promo.startDate <= todayIso && todayIso <= promo.endDate;

    try {
      const response = await fetch(publicUrl, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        redirect: 'follow',
      });

      if (!response.ok) {
        console.warn(`[sync:vault] Skipping ${promo.id} (${publicUrl}) — HTTP ${response.status}`);
      } else {
        const html = await response.text();
        const { totalDetected, ownBooksExcluded, partnerBookIds } = extractBookFingerprints(html);

        if (partnerBookIds.length > 0) {
          boardsOutput[promo.id] = {
            promoId: promo.id,
            slug,
            publicUrl,
            boardCount: totalDetected,
            ownBooksExcluded: ownBooksExcluded || promo.ownBooksIncluded,
            bookIds: partnerBookIds,
          };
          successCount += 1;

          if (isCurrentlyLive) {
            partnerBookIds.forEach((id) => liveUnionSet.add(id));
          }

          console.log(
            `[sync:vault] ✓ ${promo.id} (${publicUrl}) -> ${partnerBookIds.length} partner books (${ownBooksExcluded} own excluded)`
          );
        } else {
          console.warn(
            `[sync:vault] ⚠ ${promo.id} (${publicUrl}) returned 0 parsed book cards (may not be open yet or markup changed).`
          );
        }
      }
    } catch (err) {
      console.warn(`[sync:vault] ✗ Failed fetching ${publicUrl}: ${err.message}`);
    }

    if (i < eligiblePromos.length - 1) {
      await sleep(POLITE_DELAY_MS);
    }
  }

  const outputPayload = {
    lastSyncedAt: new Date().toISOString(),
    exactVerified: successCount > 0,
    liveUniquePartnerCountAtSync: liveUnionSet.size,
    boards: boardsOutput,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(outputPayload, null, 2) + '\n', 'utf8');

  console.log(
    `[sync:vault] Done! Saved ${successCount} verified boards to public/vault-live-stats.json (${liveUnionSet.size} unique live partner books right now).`
  );
}

main().catch((err) => {
  console.error('[sync:vault] Fatal error:', err);
  process.exit(1);
});
