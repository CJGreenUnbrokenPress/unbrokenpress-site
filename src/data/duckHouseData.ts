/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export const DUCK_HOUSE_API_URL: string =
  import.meta.env.VITE_DUCK_HOUSE_API_URL || '';

export const DUCK_INVENTORY_STORAGE_KEY = 'sandra_duck_house_inventory_v1';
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

export type DuckWeightTierId = 'mini' | 'standard' | 'large' | 'custom';

export interface DuckWeightTierOption {
  id: DuckWeightTierId;
  label: string;
  shortLabel: string;
  defaultOz: number;
}

export const DUCK_WEIGHT_TIERS: DuckWeightTierOption[] = [
  {
    id: 'mini',
    label: 'Mini Duck (~1.5 oz)',
    shortLabel: 'Mini Duck',
    defaultOz: 1.5,
  },
  {
    id: 'standard',
    label: 'Standard Duck (~3.0 oz)',
    shortLabel: 'Standard Duck',
    defaultOz: 3.0,
  },
  {
    id: 'large',
    label: 'Large / Boxed Collector Duck (~8.5 oz)',
    shortLabel: 'Collector Duck',
    defaultOz: 8.5,
  },
  {
    id: 'custom',
    label: 'Custom Weight (oz)',
    shortLabel: 'Custom Weight',
    defaultOz: 3.0,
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
  description: string;
  imageUrl: string;
  isStarterDemo?: boolean;
  createdAt: string;
}

export interface DuckBasketItem {
  duckId: string;
  quantity: number;
}

export interface DuckShippingAddress {
  fullName: string;
  email: string;
  facebookName: string;
  street: string;
  apt: string;
  city: string;
  state: string;
  zip: string;
  packingNote: string;
}

export interface DuckShippingQuote {
  id: string;
  carrier: 'USPS';
  serviceName: string;
  deliveryEstimate: string;
  rate: number;
  zone: number;
  totalWeightOz: number;
  includesTracking: boolean;
  includesInsurance: string;
  isLowestCost?: boolean;
  source: 'live-api' | 'commercial-estimate';
}

export interface DuckOrderLineSnapshot {
  duckId: string;
  title: string;
  category: DuckCategory;
  unitPrice: number;
  quantity: number;
  weightOz: number;
  remainingQtyAfterOrder: number;
  imageUrl: string;
}

export interface DuckOrderConfirmation {
  orderId: string;
  createdAt: string;
  mode: 'live' | 'demo';
  buyer: DuckShippingAddress;
  items: DuckOrderLineSnapshot[];
  ducksSubtotal: number;
  packagingTareOz: number;
  totalWeightOz: number;
  shippingQuote: DuckShippingQuote;
  totalPaid: number;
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

export const STARTER_DUCK_LISTINGS: DuckListing[] = [
  {
    id: 'duck-bullseye-cowboy',
    title: 'Bullseye Rodeo Cowboy Duck',
    category: 'Target / Bullseye',
    price: 4.5,
    qtyAvailable: 3,
    weightTier: 'standard',
    weightOz: 2.8,
    description:
      'Fresh Bullseye Playground shelf rescue with a molded felt-style tan cowboy hat and crisp red paisley bandana. Brand new, clean paint lines.',
    imageUrl: '/src/assets/images/duck_bullseye_cowboy_1796560983631.jpg',
    isStarterDemo: true,
    createdAt: '2026-11-18T16:00:00.000Z',
  },
  {
    id: 'duck-jeep-trail-blazer',
    title: 'Desert Wrangler Trail Duck',
    category: 'Jeep & Cruise',
    price: 5.0,
    qtyAvailable: 2,
    weightTier: 'standard',
    weightOz: 3.0,
    description:
      'Ready for the dashboard or trail ducking! Aviator shades and olive adventure vest with neat brass-tone pocket trim. Smoke-free Phoenix home.',
    imageUrl: '/src/assets/images/duck_jeep_trail_blazer_1796560983453.jpg',
    isStarterDemo: true,
    createdAt: '2026-11-19T16:00:00.000Z',
  },
  {
    id: 'duck-fivebelow-boba',
    title: 'Duck Brew Boba Barista Duck',
    category: 'Five Below',
    price: 3.5,
    qtyAvailable: 4,
    weightTier: 'mini',
    weightOz: 1.8,
    description:
      'Sweet pastel Five Below find wearing a striped cafe apron and holding a tiny iced tapioca boba cup. Super lightweight to bundle in any box.',
    imageUrl: '/src/assets/images/duck_fivebelow_boba_1796560985173.jpg',
    isStarterDemo: true,
    createdAt: '2026-11-20T16:00:00.000Z',
  },
  {
    id: 'duck-cruise-captain',
    title: 'Deck 9 Cruise Captain Duck',
    category: 'Jeep & Cruise',
    price: 5.5,
    qtyAvailable: 1,
    weightTier: 'standard',
    weightOz: 3.2,
    description:
      'Crisp white captain cap with gold anchor crest and navy sailor tie. Ideal hiding duck for upcoming Caribbean or Alaskan sailings.',
    imageUrl: '/src/assets/images/duck_cruise_captain_1796560986037.jpg',
    isStarterDemo: true,
    createdAt: '2026-11-21T16:00:00.000Z',
  },
  {
    id: 'duck-holiday-gingerbread',
    title: 'Cozy Gingerbread Baker Duck',
    category: 'Holiday & Seasonal',
    price: 4.75,
    qtyAvailable: 2,
    weightTier: 'standard',
    weightOz: 3.0,
    description:
      'Warm spiced-cookie brown finish with raised white icing swirls and a peppermint-striped bow tie. Seasonal display shelf rescue in mint condition.',
    imageUrl: '/src/assets/images/duck_holiday_gingerbread_1796560985695.jpg',
    isStarterDemo: true,
    createdAt: '2026-11-22T16:00:00.000Z',
  },
  {
    id: 'duck-rare-golden-crown',
    title: '24K Shimmer Royal Collector Duck',
    category: 'Rare & Special',
    price: 12.0,
    qtyAvailable: 1,
    weightTier: 'large',
    weightOz: 8.5,
    description:
      'Heavyweight pearlescent marigold collector edition topped with an ornate jeweled antique-brass crown. Packed with extra bubble wrap.',
    imageUrl: '/src/assets/images/duck_rare_golden_crown_1796560987209.jpg',
    isStarterDemo: true,
    createdAt: '2026-11-23T16:00:00.000Z',
  },
];

export function isSafeDuckImageUrl(url?: string): boolean {
  if (!url) return false;
  return (
    url.startsWith('/src/assets/images/') ||
    url.startsWith('/images/') ||
    /^https:\/\//i.test(url) ||
    /^data:image\/(webp|jpeg|jpg|png);base64,/i.test(url)
  );
}

export function getWeightTierShortLabel(tier: DuckWeightTierId): string {
  const found = DUCK_WEIGHT_TIERS.find((t) => t.id === tier);
  return found ? found.shortLabel : 'Standard Duck';
}

export function formatDuckUsd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  return `$${safe.toFixed(2)}`;
}

export function loadLocalDuckInventory(): DuckListing[] {
  if (typeof window === 'undefined') return STARTER_DUCK_LISTINGS;
  try {
    const raw = window.localStorage.getItem(DUCK_INVENTORY_STORAGE_KEY);
    if (!raw) return STARTER_DUCK_LISTINGS;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return STARTER_DUCK_LISTINGS;
    }
    return parsed
      .filter((item): item is DuckListing => {
        if (!item || typeof item !== 'object') return false;
        const rec = item as Partial<DuckListing>;
        return (
          typeof rec.id === 'string' &&
          typeof rec.title === 'string' &&
          typeof rec.price === 'number' &&
          typeof rec.qtyAvailable === 'number'
        );
      })
      .map((item) => ({
        ...item,
        price: Math.max(0, Number(item.price) || 0),
        qtyAvailable: Math.max(0, Math.min(99, Math.floor(Number(item.qtyAvailable) || 0))),
        weightOz: Math.max(0.5, Number(item.weightOz) || 3.0),
        imageUrl: isSafeDuckImageUrl(item.imageUrl) ? item.imageUrl : '',
      }));
  } catch {
    return STARTER_DUCK_LISTINGS;
  }
}

export function saveLocalDuckInventory(listings: DuckListing[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DUCK_INVENTORY_STORAGE_KEY, JSON.stringify(listings));
  } catch {
    // Ignore storage quota issues in strict privacy browsing
  }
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
 * Estimates USPS Domestic Zone (1–8) from origin Phoenix, AZ (ZIP prefix 850)
 * based on destination 5-digit ZIP prefix & state.
 */
export function estimateUspsZoneFromPhoenix(zip: string, state: string): number {
  const cleanZip = zip.replace(/\D/g, '');
  if (cleanZip.length !== 5) return 5;
  const prefix3 = Number(cleanZip.slice(0, 3));
  const lead = Number(cleanZip[0]);
  const upperState = state.trim().toUpperCase();

  if (upperState === 'HI' || upperState === 'AK') return 8;
  if (prefix3 >= 850 && prefix3 <= 853) return 1;
  if (upperState === 'AZ' || (prefix3 >= 854 && prefix3 <= 865)) return 2;

  // Immediate Southwest neighbors (NV, SoCal, NM, UT)
  if (
    upperState === 'NV' ||
    upperState === 'NM' ||
    upperState === 'UT' ||
    (prefix3 >= 900 && prefix3 <= 935)
  ) {
    return 3;
  }

  // Mountain West, NorCal, West Texas
  if (
    upperState === 'CA' ||
    upperState === 'CO' ||
    upperState === 'WY' ||
    upperState === 'ID' ||
    (prefix3 >= 790 && prefix3 <= 799)
  ) {
    return 4;
  }

  // Plains, Pacific NW, Central/East TX, OK, KS, NE, MT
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

  // Midwest & South Central
  if (lead === 4 || lead === 5 || lead === 6) return 6;

  // Southeast & Mid-Atlantic
  if (lead === 2 || lead === 3) return 7;

  // Northeast (0xx–1xx)
  return 8;
}

function interpolateZoneRate(minRate: number, maxRate: number, zone: number): number {
  const clampedZone = Math.max(1, Math.min(8, zone));
  const ratio = (clampedZone - 1) / 7;
  const raw = minRate + (maxRate - minRate) * ratio;
  return Math.round(raw * 100) / 100;
}

/**
 * 2026 Commercial USPS Rate Engine (Pirate Ship tier) relative to Phoenix, AZ (850).
 * Always returns Lowest-Cost Tracked USPS Ground Advantage first, plus USPS Priority Mail.
 */
export function calculateLocalCommercialShippingQuotes(
  totalWeightOz: number,
  zip: string,
  state: string
): DuckShippingQuote[] {
  const safeWeightOz = Math.max(1, Math.round(totalWeightOz * 10) / 10);
  const zone = estimateUspsZoneFromPhoenix(zip, state);

  let groundRate: number;
  if (safeWeightOz <= 4) {
    groundRate = interpolateZoneRate(4.09, 4.79, zone);
  } else if (safeWeightOz <= 8) {
    groundRate = interpolateZoneRate(4.49, 5.29, zone);
  } else if (safeWeightOz <= 12) {
    groundRate = interpolateZoneRate(5.19, 6.15, zone);
  } else if (safeWeightOz <= 15.9) {
    groundRate = interpolateZoneRate(5.89, 6.95, zone);
  } else if (safeWeightOz <= 32) {
    groundRate = interpolateZoneRate(6.85, 8.95, zone);
  } else {
    const extraLbs = Math.ceil((safeWeightOz - 32) / 16);
    groundRate = Math.round((interpolateZoneRate(7.65, 9.85, zone) + extraLbs * 1.15) * 100) / 100;
  }

  let priorityRate = interpolateZoneRate(8.45, 11.9, zone);
  if (safeWeightOz > 32) {
    const extraLbs = Math.ceil((safeWeightOz - 32) / 16);
    priorityRate = Math.round((priorityRate + extraLbs * 1.45) * 100) / 100;
  }

  const groundDays = zone <= 3 ? 'Est. 2–4 Business Days' : 'Est. 3–5 Business Days';
  const priorityDays = zone <= 4 ? 'Est. 2 Business Days' : 'Est. 2–3 Business Days';

  return [
    {
      id: 'usps-ground-advantage',
      carrier: 'USPS',
      serviceName: 'USPS Ground Advantage (Commercial)',
      deliveryEstimate: groundDays,
      rate: groundRate,
      zone,
      totalWeightOz: safeWeightOz,
      includesTracking: true,
      includesInsurance: '$100 USPS Insurance',
      isLowestCost: true,
      source: 'commercial-estimate',
    },
    {
      id: 'usps-priority-mail',
      carrier: 'USPS',
      serviceName: 'USPS Priority Mail (2–3 Day)',
      deliveryEstimate: priorityDays,
      rate: priorityRate,
      zone,
      totalWeightOz: safeWeightOz,
      includesTracking: true,
      includesInsurance: '$100 USPS Insurance',
      isLowestCost: false,
      source: 'commercial-estimate',
    },
  ];
}

export async function fetchDuckShippingQuotes(
  totalWeightOz: number,
  address: DuckShippingAddress
): Promise<DuckShippingQuote[]> {
  if (!DUCK_HOUSE_API_URL) {
    return calculateLocalCommercialShippingQuotes(totalWeightOz, address.zip, address.state);
  }

  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/shipping-quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        weightOz: totalWeightOz,
        toZip: address.zip.trim(),
        toState: address.state.trim().toUpperCase(),
        toCity: address.city.trim(),
        originZip: '85001',
      }),
    });
    if (!res.ok) {
      throw new Error('Shipping quote endpoint unavailable');
    }
    const data = (await res.json()) as { quotes?: DuckShippingQuote[] };
    if (Array.isArray(data.quotes) && data.quotes.length > 0) {
      const sorted = [...data.quotes].sort((a, b) => a.rate - b.rate);
      return sorted.map((q, idx) => ({
        ...q,
        isLowestCost: idx === 0,
        source: 'live-api',
      }));
    }
  } catch {
    // Fall back cleanly to built-in 2026 commercial rate table
  }

  return calculateLocalCommercialShippingQuotes(totalWeightOz, address.zip, address.state);
}

export async function fetchLiveDuckInventory(): Promise<DuckListing[] | null> {
  if (!DUCK_HOUSE_API_URL) return null;
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/inventory`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { ducks?: DuckListing[] } | DuckListing[];
    const list = Array.isArray(data) ? data : data.ducks;
    if (!Array.isArray(list)) return null;
    return list.map((item) => ({
      ...item,
      price: Math.max(0, Number(item.price) || 0),
      qtyAvailable: Math.max(0, Math.min(99, Math.floor(Number(item.qtyAvailable) || 0))),
      weightOz: Math.max(0.5, Number(item.weightOz) || 3.0),
      imageUrl: isSafeDuckImageUrl(item.imageUrl) ? item.imageUrl : '',
    }));
  } catch {
    return null;
  }
}

export async function syncLiveDuckAdminMutation(
  method: 'POST' | 'PATCH' | 'DELETE',
  path: string,
  adminToken: string,
  payload?: unknown
): Promise<{ ok: boolean; error?: string; duck?: DuckListing }> {
  if (!DUCK_HOUSE_API_URL) {
    return { ok: true };
  }
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken.trim()}`,
      },
      body: payload !== undefined ? JSON.stringify(payload) : undefined,
    });
    if (!res.ok) {
      const msg =
        res.status === 401 || res.status === 403
          ? 'Passcode rejected by Duck House backend. Please re-enter Sandra’s passcode.'
          : `Unable to save change (${res.status}).`;
      return { ok: false, error: msg };
    }
    const data = (await res.json().catch(() => ({}))) as { duck?: DuckListing };
    return { ok: true, duck: data.duck };
  } catch {
    return { ok: false, error: 'Could not reach the Duck House backend. Check your connection.' };
  }
}

export async function createLiveDuckCheckoutSession(payload: {
  items: { duckId: string; title: string; quantity: number; unitPrice: number; weightOz: number }[];
  buyer: DuckShippingAddress;
  shippingQuote: DuckShippingQuote;
  ducksSubtotal: number;
  totalDue: number;
  returnUrl: string;
}): Promise<{ ok: boolean; checkoutUrl?: string; orderId?: string; error?: string }> {
  if (!DUCK_HOUSE_API_URL) {
    return { ok: false, error: 'Live backend endpoint not configured.' };
  }
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/create-checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, error: `Checkout service returned ${res.status}. Please try again.` };
    }
    const data = (await res.json()) as { checkoutUrl?: string; orderId?: string };
    if (data.checkoutUrl && /^https:\/\//i.test(data.checkoutUrl)) {
      return { ok: true, checkoutUrl: data.checkoutUrl, orderId: data.orderId };
    }
    return { ok: false, error: 'Checkout service did not return a valid HTTPS payment link.' };
  } catch {
    return { ok: false, error: 'Network error reaching the payment checkout server.' };
  }
}

/**
 * Compresses & center-crops a phone camera / library image into a crisp
 * square (max 900x900px) WebP (with JPEG fallback) at 0.82 quality via HTML5 Canvas.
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
    const targetDim = Math.min(900, Math.max(320, naturalMin));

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

    let dataUrl = canvas.toDataURL('image/webp', 0.82);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.82);
    }
    const approxKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
    return { dataUrl, width: targetDim, height: targetDim, approxKb };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Formats the complete Sandra Order Notification Email & 1-click Packing Slip text.
 */
export function buildSandraOrderEmailPayload(order: DuckOrderConfirmation): {
  subject: string;
  bodyText: string;
} {
  const duckCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const subject = `[Duck House Order #${order.orderId}] ${order.buyer.fullName} claimed ${duckCount} duck${
    duckCount === 1 ? '' : 's'
  } (${formatDuckUsd(order.totalPaid)})`;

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
      )} oz ea | Remaining Stock: ${item.remainingQtyAfterOrder}`
  );

  const bodyText = [
    `SANDRA'S DUCK TRADING HOUSE — PACKING SLIP & ORDER NOTICE`,
    `Order ID: ${order.orderId}${order.mode === 'demo' ? ' (Preview / Demo Order)' : ''}`,
    `Date: ${new Date(order.createdAt).toLocaleString()}`,
    ``,
    `BUYER DETAILS`,
    `Name: ${order.buyer.fullName}`,
    `Facebook Name: ${order.buyer.facebookName.trim() || '(Not provided)'}`,
    `Email (Tracking & Receipt): ${order.buyer.email}`,
    ``,
    `SHIP TO`,
    ...addressLines,
    order.buyer.packingNote.trim() ? `Packing Note: ${order.buyer.packingNote.trim()}` : null,
    ``,
    `DUCKS CLAIMED (${duckCount} total)`,
    ...itemLines,
    ``,
    `PACKAGE WEIGHT & SHIPPING`,
    `Total Weight: ${order.totalWeightOz.toFixed(1)} oz (includes ${order.packagingTareOz.toFixed(
      1
    )} oz protective mailer/box)`,
    `Selected Service: ${order.shippingQuote.serviceName} (${order.shippingQuote.deliveryEstimate}, Zone ${order.shippingQuote.zone} from Phoenix AZ 850)`,
    `Ducks Subtotal: ${formatDuckUsd(order.ducksSubtotal)}`,
    `Shipping Rate: ${formatDuckUsd(order.shippingQuote.rate)}`,
    `TOTAL PAID: ${formatDuckUsd(order.totalPaid)}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  return { subject, bodyText };
}
