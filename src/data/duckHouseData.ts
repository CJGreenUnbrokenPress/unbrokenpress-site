/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export const DUCK_HOUSE_API_URL: string =
  import.meta.env.VITE_DUCK_HOUSE_API_URL ||
  'https://script.google.com/macros/s/AKfycbyyQQkPUR3O98AWzpI6Sk8JAZCyMzqVrM0Tnlb0zEZAGuR3brxUEA7r_U65hw1NAblH/exec';

export const PAYPAL_CLIENT_ID: string =
  import.meta.env.VITE_PAYPAL_CLIENT_ID ||
  'BAA89Prk_hUsr_HUxlktr_XDk9qcokGvAB2Fb5TKXRub3DIDMQdjXkLngmkUZ7Xb3zd7kgi4YWjoCNsfII';

export const DUCK_PAYPAL_CLIENT_ID: string = PAYPAL_CLIENT_ID;

// Public city/ZIP origin only — never store street address or personal email in client code
export const DUCK_ORIGIN_ZIP = '85032';
export const DUCK_ORIGIN_DISPLAY = 'Ships from Phoenix, AZ (85032)';

export const DUCK_BASKET_STORAGE_KEY = 'sandra_duck_house_basket_v1';
export const DUCK_PACKAGING_TARE_OZ = 2.0;

export type DuckCategory =
  | 'Target / Bullseye'
  | 'Five Below'
  | 'Jeep & Cruise'
  | 'Holiday & Seasonal'
  | 'Rare & Special';

export const DUCK_CATEGORIES: DuckCategory[] = [
  'Target / Bullseye',
  'Five Below',
  'Jeep & Cruise',
  'Holiday & Seasonal',
  'Rare & Special',
];

export type DuckWeightTierId = 'mini' | 'standard' | 'jumbo' | 'boxed' | 'custom';

export interface DuckShippingPreset {
  id: Exclude<DuckWeightTierId, 'custom'>;
  label: string;
  shortLabel: string;
  specLabel: string;
  weightOz: number;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
}

export const DUCK_DEFAULT_SPECS = {
  weightOz: 2.2,
  lengthIn: 3.5,
  widthIn: 3.0,
  heightIn: 3.25,
} as const;

export const DUCK_SHIPPING_PRESETS: DuckShippingPreset[] = [
  {
    id: 'mini',
    label: 'Mini / Jeep Duck',
    shortLabel: 'Mini / Jeep Duck',
    specLabel: '0.8 oz · 2.0" × 2.0" × 2.0"',
    weightOz: 0.8,
    lengthIn: 2.0,
    widthIn: 2.0,
    heightIn: 2.0,
  },
  {
    id: 'standard',
    label: 'Standard Bathtub Duck (Default)',
    shortLabel: 'Standard Bathtub Duck',
    specLabel: '2.2 oz · 3.5" × 3.0" × 3.25"',
    weightOz: 2.2,
    lengthIn: 3.5,
    widthIn: 3.0,
    heightIn: 3.25,
  },
  {
    id: 'jumbo',
    label: 'Jumbo Bath Duck',
    shortLabel: 'Jumbo Bath Duck',
    specLabel: '5.5 oz · 5.5" × 4.5" × 5.0"',
    weightOz: 5.5,
    lengthIn: 5.5,
    widthIn: 4.5,
    heightIn: 5.0,
  },
  {
    id: 'boxed',
    label: 'Boxed Collector / TUBBZ',
    shortLabel: 'Boxed Collector',
    specLabel: '8.5 oz · 6.0" × 5.0" × 4.5"',
    weightOz: 8.5,
    lengthIn: 6.0,
    widthIn: 5.0,
    heightIn: 4.5,
  },
];

export interface DuckListing {
  id: string;
  title: string;
  category: DuckCategory;
  price: number;
  qtyAvailable: number;
  weightTier: DuckWeightTierId;
  weightOz: number;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
  description: string;
  imageUrl: string;
  createdAt: string;
}

export interface DuckBasketItem {
  duckId: string;
  quantity: number;
}

export interface DuckShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  facebookName: string;
  street: string;
  apt: string;
  city: string;
  state: string;
  zip: string;
  packingNote: string;
}

export interface DuckParcelSpec {
  totalDucks: number;
  ducksWeightOz: number;
  packagingTareOz: number;
  totalWeightOz: number;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
  dimWeightOz: number;
  billableWeightOz: number;
}

export type DuckCarrierName = 'USPS' | 'UPS' | 'FedEx' | string;

export interface DuckShippingQuote {
  id: string;
  rateId: string;
  carrier: DuckCarrierName;
  serviceName: string;
  deliveryEstimate: string;
  estimatedDays?: number | null;
  durationTerms?: string;
  rate: number;
  zone: number;
  totalWeightOz: number;
  parcelDimensionsLabel: string;
  includesTracking: boolean;
  includesInsurance: string;
  isLowestCost?: boolean;
  source: 'live-shippo';
}

export type DuckPaymentChannel = 'stripe' | 'paypal-venmo';

export interface DuckOrderLineSnapshot {
  duckId: string;
  title: string;
  category: string;
  unitPrice: number;
  quantity: number;
  weightOz: number;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
  remainingQtyAfterOrder?: number;
  imageUrl: string;
}

export interface DuckOrderConfirmation {
  orderId: string;
  createdAt: string;
  paymentChannel: DuckPaymentChannel;
  buyer: DuckShippingAddress;
  items: DuckOrderLineSnapshot[];
  ducksSubtotal: number;
  parcel: DuckParcelSpec;
  shippingQuote: DuckShippingQuote;
  totalPaid: number;
}

// Community Bulletin Board (Neighborly Duck Finds)
export interface GuestDuckListing {
  id: string;
  title: string;
  retailStoreFound: string;
  qtyAvailable: number;
  price: number;
  city: string;
  state: string;
  facebookName: string;
  sellerName?: string;
  openToSandra: boolean;
  description: string;
  imageUrl: string;
  approved: boolean;
  claimed?: boolean;
  createdAt: string;
}

export interface GuestDuckSubmissionInput {
  title: string;
  retailStoreFound: string;
  qtyAvailable: number;
  price: number;
  city: string;
  state: string;
  privateEmail: string;
  facebookName: string;
  sellerName?: string;
  openToSandra: boolean;
  description: string;
  imageUrl: string;
  agreedToCaveat: boolean;
}

export type DealSheetSenderRole = 'collector' | 'sandra-host';
export type DealSheetIntent = 'buy' | 'trade' | 'question';
export type DealSheetPaymentPreference =
  | 'PayPal Goods & Services'
  | 'Venmo w/ Purchase Protection'
  | 'Discuss Together';

export interface GuestDealSheetPayload {
  guestListingId: string;
  guestListingTitle: string;
  guestListingPrice: number;
  guestListingLocation: string;
  senderRole: DealSheetSenderRole;
  intent: DealSheetIntent;
  quantityWanted: number;
  buyerName: string;
  buyerFacebookName: string;
  buyerEmail: string;
  buyerCity: string;
  buyerState: string;
  buyerZip: string;
  preferredPayment: DealSheetPaymentPreference;
  message: string;
  confirmedCaveat: boolean;
}

export interface DuckHouseBootstrapPayload {
  shelfDucks: DuckListing[];
  guestFinds: GuestDuckListing[];
  rawPondPosts: unknown[];
}

export const US_STATES: { code: string; name: string }[] = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'DC', name: 'District of Columbia' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' },
];

export function isSafeDuckImageUrl(url?: unknown): boolean {
  if (typeof url !== 'string' || !url.trim()) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith('/src/assets/images/') ||
    trimmed.startsWith('/images/') ||
    /^https:\/\//i.test(trimmed) ||
    /^data:image\/(webp|jpeg|jpg|png);base64,/i.test(trimmed)
  );
}

export function isSafeHttpsUrl(url?: unknown): url is string {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeWeightTier(rawTier: unknown): DuckWeightTierId {
  if (
    rawTier === 'mini' ||
    rawTier === 'standard' ||
    rawTier === 'jumbo' ||
    rawTier === 'boxed' ||
    rawTier === 'custom'
  ) {
    return rawTier;
  }
  if (rawTier === 'large') return 'boxed';
  return 'standard';
}

export function inferWeightTierFromSpecs(
  weightOz: number,
  lengthIn: number,
  widthIn: number,
  heightIn: number
): DuckWeightTierId {
  const matched = DUCK_SHIPPING_PRESETS.find(
    (p) =>
      Math.abs(p.weightOz - weightOz) < 0.01 &&
      Math.abs(p.lengthIn - lengthIn) < 0.01 &&
      Math.abs(p.widthIn - widthIn) < 0.01 &&
      Math.abs(p.heightIn - heightIn) < 0.01
  );
  return matched ? matched.id : 'custom';
}

export function getPresetDefaults(tier: DuckWeightTierId): {
  weightOz: number;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
} {
  const found = DUCK_SHIPPING_PRESETS.find((p) => p.id === tier);
  if (found) {
    return {
      weightOz: found.weightOz,
      lengthIn: found.lengthIn,
      widthIn: found.widthIn,
      heightIn: found.heightIn,
    };
  }
  return { ...DUCK_DEFAULT_SPECS };
}

export function formatDuckUsd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  return `$${safe.toFixed(2)}`;
}

export function formatDimensionsCompact(
  lengthIn: number,
  widthIn: number,
  heightIn: number
): string {
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : `${Number(n.toFixed(2))}`);
  return `${fmt(lengthIn)}" × ${fmt(widthIn)}" × ${fmt(heightIn)}"`;
}

export function roundToHundredth(val: unknown, fallback = 0): number {
  const parsed = Number(val);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.round(parsed * 100) / 100;
}

/**
 * MANDATORY CORS-SAFE GOOGLE APPS SCRIPT FETCH WRAPPER
 * Always posts directly to the exact /exec URL with text/plain;charset=utf-8
 * (no sub-paths, no Authorization headers, no preflight OPTIONS trigger).
 */
export async function callDuckApi<T extends Record<string, unknown> = Record<string, unknown>>(
  action: string,
  payload: Record<string, unknown> = {}
): Promise<T & { ok: true }> {
  const res = await fetch(DUCK_HOUSE_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, ...payload }),
    redirect: 'follow',
  });
  const data = (await res.json()) as (T & { ok?: boolean; error?: string }) | null;
  if (!data || !data.ok) {
    throw new Error(data?.error || 'Request failed');
  }
  return data as T & { ok: true };
}

export function normalizeShelfDuck(raw: unknown): DuckListing | null {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Record<string, unknown>;
  const id = typeof rec.id === 'string' ? rec.id.trim() : String(rec.id || '').trim();
  const title = String(rec.name ?? rec.title ?? '').trim();
  if (!id || !title) return null;

  const weightOz = Math.max(0.01, roundToHundredth(rec.weightOz, DUCK_DEFAULT_SPECS.weightOz));
  const lengthIn = Math.max(0.01, roundToHundredth(rec.lengthIn, DUCK_DEFAULT_SPECS.lengthIn));
  const widthIn = Math.max(0.01, roundToHundredth(rec.widthIn, DUCK_DEFAULT_SPECS.widthIn));
  const heightIn = Math.max(0.01, roundToHundredth(rec.heightIn, DUCK_DEFAULT_SPECS.heightIn));

  const tier = rec.weightTier
    ? normalizeWeightTier(rec.weightTier)
    : inferWeightTierFromSpecs(weightOz, lengthIn, widthIn, heightIn);

  const rawCategory = String(rec.category || '');
  const category = (
    DUCK_CATEGORIES.includes(rawCategory as DuckCategory) ? rawCategory : 'Target / Bullseye'
  ) as DuckCategory;

  return {
    id,
    title,
    category,
    price: Math.max(0.01, roundToHundredth(rec.price, 4.5)),
    qtyAvailable: Math.max(0, Math.min(999, Math.floor(Number(rec.qtyAvailable ?? rec.qty ?? 0) || 0))),
    weightTier: tier,
    weightOz,
    lengthIn,
    widthIn,
    heightIn,
    description: typeof rec.description === 'string' ? rec.description : '',
    imageUrl: isSafeDuckImageUrl(rec.imageUrl) ? String(rec.imageUrl) : '',
    createdAt: typeof rec.createdAt === 'string' && rec.createdAt ? rec.createdAt : new Date().toISOString(),
  };
}

export function normalizeGuestFind(raw: unknown): GuestDuckListing | null {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Record<string, unknown>;
  const id = typeof rec.id === 'string' ? rec.id.trim() : String(rec.id || '').trim();
  const title = String(rec.name ?? rec.title ?? '').trim();
  if (!id || !title) return null;

  const approvedVal = rec.approved;
  const approved =
    approvedVal === undefined || approvedVal === null
      ? true
      : approvedVal === true || approvedVal === 'true' || approvedVal === 'TRUE' || approvedVal === 1;

  const claimedVal = rec.claimed;
  const claimed =
    claimedVal === true || claimedVal === 'true' || claimedVal === 'TRUE' || claimedVal === 1;

  const openVal = rec.openToSandraTrade ?? rec.openToSandra;
  const openToSandra =
    openVal === true || openVal === 'true' || openVal === 'TRUE' || openVal === 1;

  return {
    id,
    title,
    retailStoreFound: String(rec.storeFound ?? rec.retailStoreFound ?? 'Local Retail Find').slice(0, 60),
    qtyAvailable: Math.max(0, Math.min(99, Math.floor(Number(rec.qty ?? rec.qtyAvailable ?? 1) || 1))),
    price: Math.max(0.01, roundToHundredth(rec.price, 4.0)),
    city: String(rec.city || '').slice(0, 60),
    state: String(rec.state || '').toUpperCase().slice(0, 2),
    facebookName: String(rec.sellerFacebook ?? rec.facebookName ?? rec.sellerName ?? 'Community Collector').slice(0, 80),
    sellerName: typeof rec.sellerName === 'string' ? rec.sellerName.slice(0, 80) : undefined,
    openToSandra,
    description: String(rec.description || '').slice(0, 160),
    imageUrl: isSafeDuckImageUrl(rec.imageUrl) ? String(rec.imageUrl) : '',
    approved,
    claimed,
    createdAt: typeof rec.createdAt === 'string' && rec.createdAt ? rec.createdAt : new Date().toISOString(),
  };
}

export function normalizeBootstrapResponse(raw: unknown): DuckHouseBootstrapPayload {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const rawShelf = Array.isArray(obj.shelfDucks) ? obj.shelfDucks : [];
  const rawGuests = Array.isArray(obj.guestFinds) ? obj.guestFinds : [];
  const rawPond = Array.isArray(obj.pondPosts) ? obj.pondPosts : [];

  const shelfDucks = rawShelf
    .map(normalizeShelfDuck)
    .filter((d): d is DuckListing => Boolean(d));

  const guestFinds = rawGuests
    .map(normalizeGuestFind)
    .filter((g): g is GuestDuckListing => Boolean(g));

  return {
    shelfDucks,
    guestFinds,
    rawPondPosts: rawPond,
  };
}

export async function fetchDuckHouseBootstrap(): Promise<DuckHouseBootstrapPayload> {
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL}?action=bootstrap`, {
      redirect: 'follow',
    });
    const data = (await res.json()) as {
      ok?: boolean;
      error?: string;
      shelfDucks?: unknown[];
      guestFinds?: unknown[];
      pondPosts?: unknown[];
    };
    if (data && data.ok) {
      return normalizeBootstrapResponse(data);
    }
  } catch {
    // Fall back to POST bootstrap action
  }
  const postData = await callDuckApi('bootstrap');
  return normalizeBootstrapResponse(postData);
}

export function loadLocalDuckBasket(): DuckBasketItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DUCK_BASKET_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is DuckBasketItem =>
        Boolean(x) &&
        typeof x === 'object' &&
        typeof (x as DuckBasketItem).duckId === 'string' &&
        typeof (x as DuckBasketItem).quantity === 'number' &&
        (x as DuckBasketItem).quantity > 0
    );
  } catch {
    return [];
  }
}

export function saveLocalDuckBasket(items: DuckBasketItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DUCK_BASKET_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Smart Parcel Auto-Packing:
 * Sums (item.weightOz * qty) + 2.0 oz box tare and computes safe outer parcel
 * dimensions (maxL, maxW, summed/stacked H, minimum 6" x 4" x 4") from per-duck specs.
 */
export function computeSmartParcelSpec(
  lines: { duck: DuckListing; quantity: number }[]
): DuckParcelSpec {
  let totalDucks = 0;
  let ducksWeightOz = 0;
  let maxL = 0;
  let maxW = 0;
  let summedH = 0;

  for (const { duck, quantity } of lines) {
    const qty = Math.max(0, quantity);
    if (qty <= 0) continue;
    totalDucks += qty;
    ducksWeightOz += duck.weightOz * qty;
    maxL = Math.max(maxL, duck.lengthIn || DUCK_DEFAULT_SPECS.lengthIn);
    maxW = Math.max(maxW, duck.widthIn || DUCK_DEFAULT_SPECS.widthIn);
    summedH += (duck.heightIn || DUCK_DEFAULT_SPECS.heightIn) * qty;
  }

  if (totalDucks === 0) {
    return {
      totalDucks: 0,
      ducksWeightOz: 0,
      packagingTareOz: DUCK_PACKAGING_TARE_OZ,
      totalWeightOz: 0,
      lengthIn: 6,
      widthIn: 4,
      heightIn: 4,
      dimWeightOz: 0,
      billableWeightOz: 0,
    };
  }

  let boxL = maxL;
  let boxW = maxW;
  let boxH = summedH;
  if (boxH > 10 && totalDucks >= 3) {
    const columns = Math.min(3, Math.ceil(boxH / 8));
    boxL = Math.max(boxL, maxL * Math.min(2, columns));
    boxW = Math.max(boxW, columns >= 3 ? maxW * 1.5 : maxW);
    boxH = summedH / columns;
  }

  const lengthIn = Math.max(6, Math.round(boxL * 100) / 100);
  const widthIn = Math.max(4, Math.round(boxW * 100) / 100);
  const heightIn = Math.max(4, Math.round(boxH * 100) / 100);

  const roundedDucksOz = Math.round(ducksWeightOz * 100) / 100;
  const totalWeightOz = Math.round((roundedDucksOz + DUCK_PACKAGING_TARE_OZ) * 100) / 100;

  const dimWeightLbs = (lengthIn * widthIn * heightIn) / 139;
  const dimWeightOz = Math.round(dimWeightLbs * 16 * 100) / 100;
  const billableWeightOz = Math.max(
    totalWeightOz,
    totalWeightOz >= 16 ? dimWeightOz : totalWeightOz
  );

  return {
    totalDucks,
    ducksWeightOz: roundedDucksOz,
    packagingTareOz: DUCK_PACKAGING_TARE_OZ,
    totalWeightOz,
    lengthIn,
    widthIn,
    heightIn,
    dimWeightOz,
    billableWeightOz,
  };
}

export function estimateZoneFromPhoenix85032(zip: string, state: string): number {
  const cleanZip = zip.replace(/\D/g, '');
  if (cleanZip.length !== 5) return 5;
  const prefix3 = Number(cleanZip.slice(0, 3));
  const lead = Number(cleanZip[0]);
  const upperState = state.trim().toUpperCase();

  if (upperState === 'HI' || upperState === 'AK') return 8;
  if (prefix3 >= 850 && prefix3 <= 853) return 1;
  if (upperState === 'AZ' || (prefix3 >= 854 && prefix3 <= 865)) return 2;
  if (
    upperState === 'NV' ||
    upperState === 'NM' ||
    upperState === 'UT' ||
    (prefix3 >= 900 && prefix3 <= 935)
  ) {
    return 3;
  }
  if (
    upperState === 'CA' ||
    upperState === 'CO' ||
    upperState === 'WY' ||
    upperState === 'ID' ||
    (prefix3 >= 790 && prefix3 <= 799)
  ) {
    return 4;
  }
  if (
    upperState === 'TX' ||
    upperState === 'OR' ||
    upperState === 'WA' ||
    upperState === 'MT' ||
    upperState === 'OK' ||
    upperState === 'KS' ||
    upperState === 'NE' ||
    upperState === 'SD' ||
    upperState === 'ND' ||
    lead === 7 ||
    lead === 8 ||
    lead === 9
  ) {
    return 5;
  }
  if (lead === 4 || lead === 5 || lead === 6) return 6;
  if (lead === 2 || lead === 3) return 7;
  return 8;
}

/**
 * Formats carrier + service label cleanly without duplicating carrier prefixes
 * (e.g., "USPS Ground Advantage" instead of "USPS USPS Ground Advantage").
 */
export function formatCarrierServiceLabel(
  carrier: DuckCarrierName,
  serviceName: string
): string {
  const cleanCarrier = String(carrier || '').trim();
  const trimmed = String(serviceName || '').trim();
  if (!trimmed) return cleanCarrier || 'Tracked Shipping';
  if (cleanCarrier && trimmed.toLowerCase().startsWith(cleanCarrier.toLowerCase())) {
    return trimmed;
  }
  return cleanCarrier ? `${cleanCarrier} ${trimmed}` : trimmed;
}

// ============================================================================
// LIVE ADMIN ACTIONS (Passcode verified server-side via Google Apps Script)
// ============================================================================

export async function verifyDuckAdminPasscode(
  adminPasscode: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    await callDuckApi('verify-admin', { adminPasscode: adminPasscode.trim() });
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Passcode rejected. Please try again.',
    };
  }
}

export async function saveLiveShelfDuck(
  adminPasscode: string,
  listing: DuckListing
): Promise<{ ok: boolean; duck?: DuckListing; bootstrap?: DuckHouseBootstrapPayload; error?: string }> {
  try {
    const data = await callDuckApi<{
      duck?: unknown;
      bootstrap?: unknown;
    }>('save-shelf-duck', {
      adminPasscode: adminPasscode.trim(),
      duck: {
        id: listing.id,
        name: listing.title,
        category: listing.category,
        price: roundToHundredth(listing.price, 1),
        qtyAvailable: Math.max(0, Math.floor(listing.qtyAvailable)),
        weightOz: roundToHundredth(listing.weightOz, DUCK_DEFAULT_SPECS.weightOz),
        lengthIn: roundToHundredth(listing.lengthIn, DUCK_DEFAULT_SPECS.lengthIn),
        widthIn: roundToHundredth(listing.widthIn, DUCK_DEFAULT_SPECS.widthIn),
        heightIn: roundToHundredth(listing.heightIn, DUCK_DEFAULT_SPECS.heightIn),
        description: listing.description,
        imageUrl: listing.imageUrl,
        createdAt: listing.createdAt,
      },
    });
    const normalizedDuck = data.duck ? normalizeShelfDuck(data.duck) || listing : listing;
    const bootstrap = data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined;
    return { ok: true, duck: normalizedDuck, bootstrap };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not save duck to live shelf.',
    };
  }
}

export async function deleteLiveShelfDuck(
  adminPasscode: string,
  id: string
): Promise<{ ok: boolean; bootstrap?: DuckHouseBootstrapPayload; error?: string }> {
  try {
    const data = await callDuckApi<{ bootstrap?: unknown }>('delete-shelf-duck', {
      adminPasscode: adminPasscode.trim(),
      id,
    });
    const bootstrap = data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined;
    return { ok: true, bootstrap };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not delete duck from live shelf.',
    };
  }
}

export async function moderateLiveGuestFind(
  adminPasscode: string,
  params: { id: string; remove?: boolean; claimed?: boolean; approved?: boolean }
): Promise<{ ok: boolean; bootstrap?: DuckHouseBootstrapPayload; error?: string }> {
  try {
    const data = await callDuckApi<{ bootstrap?: unknown }>('moderate-guest-find', {
      adminPasscode: adminPasscode.trim(),
      ...params,
    });
    const bootstrap = data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined;
    return { ok: true, bootstrap };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not update guest find.',
    };
  }
}

export async function moderateLivePondItem(
  adminPasscode: string,
  params: { id: string; pinned?: boolean; removePost?: boolean; removeCommentId?: string }
): Promise<{ ok: boolean; bootstrap?: DuckHouseBootstrapPayload; error?: string }> {
  try {
    const data = await callDuckApi<{ bootstrap?: unknown }>('moderate-pond-item', {
      adminPasscode: adminPasscode.trim(),
      ...params,
    });
    const bootstrap = data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined;
    return { ok: true, bootstrap };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not update Duck Pond post.',
    };
  }
}

// ============================================================================
// LIVE SHIPPO MULTI-CARRIER RATES (`shipping-quote`)
// ============================================================================

export interface CheckoutLinePayload {
  id: string;
  duckId: string;
  name: string;
  quantity: number;
  qty: number;
  price: number;
  unitPrice: number;
  weightOz: number;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
}

export async function fetchDuckShippingQuotes(
  parcel: DuckParcelSpec,
  address: DuckShippingAddress,
  items: CheckoutLinePayload[]
): Promise<{ ok: boolean; quotes: DuckShippingQuote[]; error?: string }> {
  try {
    const data = await callDuckApi<{
      rates?: Record<string, unknown>[];
      quotes?: Record<string, unknown>[];
    }>('shipping-quote', {
      toAddress: {
        name: address.fullName.trim() || 'Duck Collector',
        street1: address.street.trim(),
        street2: address.apt.trim(),
        city: address.city.trim(),
        state: address.state.trim().toUpperCase(),
        zip: address.zip.trim(),
        phone: address.phone.trim(),
        email: address.email.trim(),
      },
      parcel: {
        weightOz: parcel.totalWeightOz,
        lengthIn: parcel.lengthIn,
        widthIn: parcel.widthIn,
        heightIn: parcel.heightIn,
      },
      items,
    });

    const rawRates = Array.isArray(data.rates)
      ? data.rates
      : Array.isArray(data.quotes)
        ? data.quotes
        : [];

    const dimLabel = formatDimensionsCompact(parcel.lengthIn, parcel.widthIn, parcel.heightIn);
    const zone = estimateZoneFromPhoenix85032(address.zip, address.state);

    const normalized: DuckShippingQuote[] = rawRates
      .map((r, i): DuckShippingQuote | null => {
        const rawAmount = Number(r.amount ?? r.rate);
        if (!Number.isFinite(rawAmount) || rawAmount < 0) return null;

        const rateId = String(r.rateId ?? r.object_id ?? r.id ?? `shippo-rate-${i}`);
        const carrier = String(r.carrier ?? r.provider ?? 'USPS').trim() || 'USPS';
        const serviceName =
          String(r.serviceName ?? r.service ?? 'Tracked Parcel').trim() || 'Tracked Parcel';
        const estDaysRaw = Number(r.estimatedDays ?? r.estimated_days);
        const estimatedDays =
          Number.isFinite(estDaysRaw) && estDaysRaw > 0 ? Math.round(estDaysRaw) : null;
        const durationTerms =
          typeof r.durationTerms === 'string' && r.durationTerms.trim()
            ? r.durationTerms.trim()
            : typeof r.duration_terms === 'string' && r.duration_terms.trim()
              ? r.duration_terms.trim()
              : '';

        const deliveryEstimate = estimatedDays
          ? `${estimatedDays} Business Day${estimatedDays === 1 ? '' : 's'}`
          : durationTerms || 'Tracked Carrier Delivery';

        return {
          id: rateId,
          rateId,
          carrier,
          serviceName,
          deliveryEstimate,
          estimatedDays,
          durationTerms,
          rate: Math.round(rawAmount * 100) / 100,
          zone: typeof r.zone === 'number' ? r.zone : zone,
          totalWeightOz: parcel.totalWeightOz,
          parcelDimensionsLabel: dimLabel,
          includesTracking: true,
          includesInsurance: carrier.toUpperCase().includes('USPS')
            ? '$100 USPS Tracking & Coverage'
            : 'Live Tracked Carrier Rate',
          source: 'live-shippo',
        };
      })
      .filter((q): q is DuckShippingQuote => Boolean(q))
      .sort((a, b) => a.rate - b.rate)
      .map((q, idx) => ({ ...q, isLowestCost: idx === 0 }));

    if (normalized.length === 0) {
      return {
        ok: false,
        quotes: [],
        error:
          'Shippo did not return carrier rates for that address. Please double-check your street, city, state, and 5-digit ZIP.',
      };
    }

    return { ok: true, quotes: normalized };
  } catch (err) {
    return {
      ok: false,
      quotes: [],
      error:
        err instanceof Error
          ? err.message
          : 'Unable to fetch live USPS, UPS & FedEx rates right now. Please try again.',
    };
  }
}

// ============================================================================
// LIVE STRIPE CHECKOUT & PAYPAL / VENMO PAYMENT ACTIONS
// ============================================================================

export interface LivePaymentRequest {
  items: CheckoutLinePayload[];
  selectedRate: {
    rateId: string;
    carrier: string;
    serviceName: string;
    amount: number;
    estimatedDays?: number | null;
    durationTerms?: string;
  };
  buyer: {
    name: string;
    fullName: string;
    email: string;
    phone: string;
    facebookName: string;
    street1: string;
    street2: string;
    city: string;
    state: string;
    zip: string;
    packingNote: string;
  };
  returnUrl?: string;
}

export async function createStripeDuckCheckoutSession(
  payload: LivePaymentRequest
): Promise<{ ok: boolean; checkoutUrl?: string; sessionId?: string; error?: string }> {
  try {
    const data = await callDuckApi<{ checkoutUrl?: string; url?: string; sessionId?: string }>(
      'create-stripe-checkout',
      {
        items: payload.items,
        selectedRate: payload.selectedRate,
        buyer: payload.buyer,
        returnUrl: payload.returnUrl || `${window.location.origin}/ducks`,
      }
    );
    const url = data.checkoutUrl || data.url;
    if (!isSafeHttpsUrl(url)) {
      return { ok: false, error: 'Stripe checkout did not return a valid HTTPS session link.' };
    }
    return { ok: true, checkoutUrl: url, sessionId: data.sessionId };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not start Stripe payment session.',
    };
  }
}

export async function confirmStripeDuckSession(
  sessionId: string
): Promise<{
  ok: boolean;
  order?: Record<string, unknown>;
  bootstrap?: DuckHouseBootstrapPayload;
  error?: string;
}> {
  try {
    const data = await callDuckApi<{
      order?: Record<string, unknown>;
      bootstrap?: unknown;
    }>('confirm-stripe-session', { sessionId });
    return {
      ok: true,
      order: data.order,
      bootstrap: data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to confirm Stripe order.',
    };
  }
}

export async function createPayPalDuckOrder(
  payload: LivePaymentRequest
): Promise<{ ok: boolean; orderId?: string; error?: string }> {
  try {
    const data = await callDuckApi<{ orderId?: string; paypalOrderId?: string; id?: string }>(
      'create-paypal-order',
      {
        items: payload.items,
        selectedRate: payload.selectedRate,
        buyer: payload.buyer,
      }
    );
    const id = data.orderId || data.paypalOrderId || data.id;
    if (!id || typeof id !== 'string') {
      return { ok: false, error: 'PayPal order service did not return an order ID.' };
    }
    return { ok: true, orderId: id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Could not initialize PayPal / Venmo order.',
    };
  }
}

export async function capturePayPalDuckOrder(
  orderId: string
): Promise<{
  ok: boolean;
  order?: Record<string, unknown>;
  bootstrap?: DuckHouseBootstrapPayload;
  error?: string;
}> {
  try {
    const data = await callDuckApi<{
      order?: Record<string, unknown>;
      bootstrap?: unknown;
    }>('capture-paypal-order', { orderId });
    return {
      ok: true,
      order: data.order,
      bootstrap: data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'PayPal / Venmo capture failed.',
    };
  }
}

export function buildOrderConfirmationFromApi(
  rawOrder: Record<string, unknown> | undefined,
  channel: DuckPaymentChannel,
  fallback?: {
    orderId?: string;
    buyer?: DuckShippingAddress;
    items?: DuckOrderLineSnapshot[];
    ducksSubtotal?: number;
    parcel?: DuckParcelSpec;
    shippingQuote?: DuckShippingQuote;
    totalPaid?: number;
  }
): DuckOrderConfirmation {
  const order = rawOrder || {};
  const orderId = String(order.orderId || order.id || fallback?.orderId || `DUCK-${Date.now()}`);
  const createdAt =
    typeof order.createdAt === 'string' && order.createdAt
      ? order.createdAt
      : new Date().toISOString();

  const rawBuyer =
    order.buyer && typeof order.buyer === 'object'
      ? (order.buyer as Record<string, unknown>)
      : {};

  const buyer: DuckShippingAddress = {
    fullName: String(rawBuyer.name ?? rawBuyer.fullName ?? fallback?.buyer?.fullName ?? 'Duck Collector'),
    email: String(rawBuyer.email ?? fallback?.buyer?.email ?? ''),
    phone: String(rawBuyer.phone ?? fallback?.buyer?.phone ?? ''),
    facebookName: String(rawBuyer.facebookName ?? fallback?.buyer?.facebookName ?? ''),
    street: String(rawBuyer.street1 ?? rawBuyer.street ?? fallback?.buyer?.street ?? ''),
    apt: String(rawBuyer.street2 ?? rawBuyer.apt ?? fallback?.buyer?.apt ?? ''),
    city: String(rawBuyer.city ?? fallback?.buyer?.city ?? ''),
    state: String(rawBuyer.state ?? fallback?.buyer?.state ?? ''),
    zip: String(rawBuyer.zip ?? fallback?.buyer?.zip ?? ''),
    packingNote: String(rawBuyer.packingNote ?? fallback?.buyer?.packingNote ?? ''),
  };

  const rawItems = Array.isArray(order.items) ? order.items : [];
  const items: DuckOrderLineSnapshot[] =
    rawItems.length > 0
      ? rawItems.map((it, idx) => {
          const rec = (it && typeof it === 'object' ? it : {}) as Record<string, unknown>;
          return {
            duckId: String(rec.id ?? rec.duckId ?? `item-${idx}`),
            title: String(rec.name ?? rec.title ?? 'Collector Duck'),
            category: String(rec.category ?? 'Verified Duck'),
            unitPrice: roundToHundredth(rec.unitPrice ?? rec.price, 0),
            quantity: Math.max(1, Math.floor(Number(rec.quantity ?? rec.qty ?? 1) || 1)),
            weightOz: roundToHundredth(rec.weightOz, DUCK_DEFAULT_SPECS.weightOz),
            lengthIn: roundToHundredth(rec.lengthIn, DUCK_DEFAULT_SPECS.lengthIn),
            widthIn: roundToHundredth(rec.widthIn, DUCK_DEFAULT_SPECS.widthIn),
            heightIn: roundToHundredth(rec.heightIn, DUCK_DEFAULT_SPECS.heightIn),
            imageUrl: isSafeDuckImageUrl(rec.imageUrl) ? String(rec.imageUrl) : '',
          };
        })
      : fallback?.items || [];

  const computedSub =
    Math.round(items.reduce((s, it) => s + it.unitPrice * it.quantity, 0) * 100) / 100;
  const ducksSubtotal = roundToHundredth(
    order.subtotal ?? order.ducksSubtotal,
    fallback?.ducksSubtotal ?? computedSub
  );

  const rawRate =
    order.selectedRate && typeof order.selectedRate === 'object'
      ? (order.selectedRate as Record<string, unknown>)
      : order.shipping && typeof order.shipping === 'object'
        ? (order.shipping as Record<string, unknown>)
        : {};

  const shippingAmount = roundToHundredth(
    rawRate.amount ?? rawRate.rate ?? order.shippingAmount ?? order.shippingCost,
    fallback?.shippingQuote?.rate ?? 0
  );

  const shippingQuote: DuckShippingQuote = fallback?.shippingQuote
    ? {
        ...fallback.shippingQuote,
        rate: shippingAmount || fallback.shippingQuote.rate,
      }
    : {
        id: String(rawRate.rateId ?? 'shippo-selected'),
        rateId: String(rawRate.rateId ?? 'shippo-selected'),
        carrier: String(rawRate.carrier ?? order.shippingCarrier ?? 'USPS'),
        serviceName: String(rawRate.serviceName ?? order.shippingService ?? 'Tracked Shipping'),
        deliveryEstimate: rawRate.estimatedDays
          ? `${rawRate.estimatedDays} Business Days`
          : String(rawRate.durationTerms ?? 'Tracked Delivery'),
        rate: shippingAmount,
        zone: estimateZoneFromPhoenix85032(buyer.zip, buyer.state),
        totalWeightOz: fallback?.parcel?.totalWeightOz ?? 4.2,
        parcelDimensionsLabel: '6" × 4" × 4"',
        includesTracking: true,
        includesInsurance: 'Carrier Tracking',
        source: 'live-shippo',
      };

  const totalPaid = roundToHundredth(
    order.total ?? order.totalPaid ?? order.amountTotal,
    fallback?.totalPaid ?? Math.round((ducksSubtotal + shippingQuote.rate) * 100) / 100
  );

  const parcel: DuckParcelSpec = fallback?.parcel || {
    totalDucks: items.reduce((s, i) => s + i.quantity, 0),
    ducksWeightOz: Math.round(items.reduce((s, i) => s + i.weightOz * i.quantity, 0) * 100) / 100,
    packagingTareOz: DUCK_PACKAGING_TARE_OZ,
    totalWeightOz:
      Math.round(
        (items.reduce((s, i) => s + i.weightOz * i.quantity, 0) + DUCK_PACKAGING_TARE_OZ) * 100
      ) / 100,
    lengthIn: 6,
    widthIn: 4,
    heightIn: 4,
    dimWeightOz: 0,
    billableWeightOz: 0,
  };

  return {
    orderId,
    createdAt,
    paymentChannel: channel,
    buyer,
    items,
    ducksSubtotal,
    parcel,
    shippingQuote,
    totalPaid,
  };
}

// ============================================================================
// LIVE NEIGHBORLY FINDS & DEAL SHEET INQUIRY ACTIONS
// ============================================================================

export async function submitGuestDuckListing(
  input: GuestDuckSubmissionInput
): Promise<{
  ok: boolean;
  listing?: GuestDuckListing;
  bootstrap?: DuckHouseBootstrapPayload;
  error?: string;
}> {
  try {
    const cleanFind = {
      name: input.title.trim().slice(0, 80),
      storeFound: input.retailStoreFound.trim().slice(0, 60),
      price: roundToHundredth(Math.max(0.01, input.price), 4.0),
      qty: Math.max(1, Math.min(99, Math.floor(input.qtyAvailable))),
      city: input.city.trim().slice(0, 60),
      state: input.state.trim().toUpperCase().slice(0, 2),
      openToSandraTrade: Boolean(input.openToSandra),
      description: input.description.trim().slice(0, 160),
      imageUrl: isSafeDuckImageUrl(input.imageUrl) ? input.imageUrl : '',
      sellerName: (input.sellerName || input.facebookName).trim().slice(0, 80),
      sellerFacebook: input.facebookName.trim().slice(0, 80),
      sellerEmail: input.privateEmail.trim(),
    };

    const data = await callDuckApi<{
      find?: unknown;
      listing?: unknown;
      bootstrap?: unknown;
    }>('post-guest-find', { find: cleanFind });

    const bootstrap = data.bootstrap ? normalizeBootstrapResponse(data.bootstrap) : undefined;
    const returned = normalizeGuestFind(data.find || data.listing) || {
      id: `guest_${Date.now()}`,
      title: cleanFind.name,
      retailStoreFound: cleanFind.storeFound,
      qtyAvailable: cleanFind.qty,
      price: cleanFind.price,
      city: cleanFind.city,
      state: cleanFind.state,
      facebookName: cleanFind.sellerFacebook,
      sellerName: cleanFind.sellerName,
      openToSandra: cleanFind.openToSandraTrade,
      description: cleanFind.description,
      imageUrl: cleanFind.imageUrl,
      approved: true,
      claimed: false,
      createdAt: new Date().toISOString(),
    };

    return { ok: true, listing: returned, bootstrap };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : 'Could not submit your community duck find. Please try again.',
    };
  }
}

export async function submitGuestDealSheetInquiry(
  payload: GuestDealSheetPayload
): Promise<{ ok: boolean; inquiryId?: string; error?: string }> {
  try {
    const data = await callDuckApi<{ inquiryId?: string }>('guest-inquiry', {
      listingId: payload.guestListingId,
      inquiry: {
        buyerName: payload.buyerName.trim(),
        buyerFacebook: payload.buyerFacebookName.trim(),
        buyerEmail: payload.buyerEmail.trim(),
        intent: payload.intent,
        qty: payload.quantityWanted,
        cityStateZip: `${payload.buyerCity.trim()}, ${payload.buyerState.trim().toUpperCase()} ${payload.buyerZip.trim()}`,
        paymentMethod: payload.preferredPayment,
        message: payload.message.trim(),
        isSandraHost: payload.senderRole === 'sandra-host',
      },
    });
    return {
      ok: true,
      inquiryId: data.inquiryId || `INQ-${Math.floor(100000 + Math.random() * 900000)}`,
    };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : 'Unable to deliver your Deal Sheet inquiry. Please retry.',
    };
  }
}

/**
 * Compresses & center-crops a phone camera / library image into a crisp
 * square (max 720x720px) JPEG/WebP so it fits cleanly inside Google Sheets cells.
 */
export async function compressDuckPhotoFile(
  file: File
): Promise<{ dataUrl: string; width: number; height: number; approxKb: number }> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please pick a photo image (JPG, PNG, HEIC, or WebP).');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Photo file is larger than 15 MB. Please choose a smaller image.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read that image file.'));
      el.src = objectUrl;
    });

    const naturalMin = Math.min(img.naturalWidth, img.naturalHeight);
    const sx = Math.floor((img.naturalWidth - naturalMin) / 2);
    const sy = Math.floor((img.naturalHeight - naturalMin) / 2);
    const targetDim = Math.min(640, Math.max(280, naturalMin));

    const canvas = document.createElement('canvas');
    canvas.width = targetDim;
    canvas.height = targetDim;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas compression is unavailable in this browser.');
    }

    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(0, 0, targetDim, targetDim);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, naturalMin, naturalMin, 0, 0, targetDim, targetDim);

    // Keep base64 payload comfortably under Google Sheets' 50,000-character cell cap
    let quality = 0.78;
    let dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }
    while (dataUrl.length > 46000 && quality > 0.35) {
      quality = Math.round((quality - 0.1) * 100) / 100;
      dataUrl = dataUrl.startsWith('data:image/webp')
        ? canvas.toDataURL('image/webp', quality)
        : canvas.toDataURL('image/jpeg', quality);
    }
    const approxKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
    return { dataUrl, width: targetDim, height: targetDim, approxKb };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Formats Sandra's Red High-Priority Order Notification Email & 1-click Packing Slip text.
 */
export function buildSandraOrderEmailPayload(order: DuckOrderConfirmation): {
  subject: string;
  bodyText: string;
} {
  const duckCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const subject = `🔴🟡 [SANDRA'S DUCK POND & TRADING POST — PAID ORDER] #${order.orderId} — ${order.buyer.fullName} claimed ${duckCount} duck${
    duckCount === 1 ? '' : 's'
  } (${formatDuckUsd(order.totalPaid)})`;

  const channelLabel =
    order.paymentChannel === 'stripe'
      ? 'Stripe (Card / Apple Pay / Google Pay / Cash App)'
      : 'PayPal / Venmo';

  const addressLines = [
    order.buyer.fullName,
    order.buyer.street,
    order.buyer.apt ? order.buyer.apt : null,
    `${order.buyer.city}, ${order.buyer.state} ${order.buyer.zip}`,
  ].filter(Boolean);

  const itemLines = order.items.map(
    (item) =>
      `• ${item.quantity}x ${item.title} (${item.category}) @ ${formatDuckUsd(
        item.unitPrice
      )} = ${formatDuckUsd(item.unitPrice * item.quantity)} | ${item.weightOz.toFixed(
        1
      )} oz · ${formatDimensionsCompact(item.lengthIn, item.widthIn, item.heightIn)}`
  );

  const parcelDimLabel = formatDimensionsCompact(
    order.parcel.lengthIn,
    order.parcel.widthIn,
    order.parcel.heightIn
  );

  const bodyText = [
    `🔴 SANDRA'S DUCK POND & TRADING POST — PAID ORDER PACKING SLIP`,
    `Order ID: ${order.orderId}`,
    `Payment Method: ${channelLabel}`,
    `Date: ${new Date(order.createdAt).toLocaleString()}`,
    `Origin: ${DUCK_ORIGIN_DISPLAY}`,
    ``,
    `BUYER DETAILS`,
    `Name: ${order.buyer.fullName}`,
    `Facebook Name: ${order.buyer.facebookName.trim() || '(Not provided)'}`,
    `Email (Tracking & Receipt): ${order.buyer.email}`,
    order.buyer.phone.trim() ? `Phone: ${order.buyer.phone.trim()}` : null,
    ``,
    `SHIP TO`,
    ...addressLines,
    order.buyer.packingNote.trim() ? `Packing Note: ${order.buyer.packingNote.trim()}` : null,
    ``,
    `DUCKS CLAIMED (${duckCount} total)`,
    ...itemLines,
    ``,
    `AUTO-PACKED PARCEL & LIVE SHIPPO CARRIER RATE`,
    `Parcel Box Dimensions: ${parcelDimLabel}`,
    `Total Weight: ${order.parcel.totalWeightOz.toFixed(1)} oz (${order.parcel.ducksWeightOz.toFixed(
      1
    )} oz ducks + ${order.parcel.packagingTareOz.toFixed(1)} oz box tare)`,
    `Selected Carrier: ${formatCarrierServiceLabel(order.shippingQuote.carrier, order.shippingQuote.serviceName)} (${order.shippingQuote.deliveryEstimate})`,
    `Ducks Subtotal: ${formatDuckUsd(order.ducksSubtotal)}`,
    `Exact Shipping Rate: ${formatDuckUsd(order.shippingQuote.rate)}`,
    `TRUE TOTAL PAID: ${formatDuckUsd(order.totalPaid)}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  return { subject, bodyText };
}
