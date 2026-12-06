/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

export const DUCK_HOUSE_API_URL: string =
  import.meta.env.VITE_DUCK_HOUSE_API_URL || '';

export const DUCK_PAYPAL_CLIENT_ID: string =
  import.meta.env.VITE_PAYPAL_CLIENT_ID || '';

// Public city/ZIP origin only — never store street address or personal email in client code
export const DUCK_ORIGIN_ZIP = '85032';
export const DUCK_ORIGIN_DISPLAY = 'Ships from Phoenix, AZ (85032)';

export const DUCK_INVENTORY_STORAGE_KEY = 'sandra_duck_house_inventory_v2';
export const DUCK_INVENTORY_LEGACY_KEY = 'sandra_duck_house_inventory_v1';
export const DUCK_BASKET_STORAGE_KEY = 'sandra_duck_house_basket_v1';
export const DUCK_GUEST_LISTINGS_STORAGE_KEY = 'sandra_duck_house_guest_board_v1';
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

export type DuckCarrierName = 'USPS' | 'UPS' | 'FedEx';

export interface DuckShippingQuote {
  id: string;
  carrier: DuckCarrierName;
  serviceName: string;
  deliveryEstimate: string;
  rate: number;
  zone: number;
  totalWeightOz: number;
  parcelDimensionsLabel: string;
  includesTracking: boolean;
  includesInsurance: string;
  isLowestCost?: boolean;
  source: 'live-api' | 'commercial-estimate';
}

export type DuckPaymentChannel = 'stripe' | 'paypal-venmo' | 'demo';

export interface DuckOrderLineSnapshot {
  duckId: string;
  title: string;
  category: DuckCategory;
  unitPrice: number;
  quantity: number;
  weightOz: number;
  lengthIn: number;
  widthIn: number;
  heightIn: number;
  remainingQtyAfterOrder: number;
  imageUrl: string;
}

export interface DuckOrderConfirmation {
  orderId: string;
  createdAt: string;
  mode: 'live' | 'demo';
  paymentChannel: DuckPaymentChannel;
  buyer: DuckShippingAddress;
  items: DuckOrderLineSnapshot[];
  ducksSubtotal: number;
  parcel: DuckParcelSpec;
  shippingQuote: DuckShippingQuote;
  totalPaid: number;
}

// Community Bulletin Board (Unverified Guest Finds)
export interface GuestDuckListing {
  id: string;
  title: string;
  retailStoreFound: string;
  qtyAvailable: number;
  price: number;
  city: string;
  state: string;
  facebookName: string;
  // Masked email hint for Sandra's private Booth Manager only — NEVER raw email on public UI
  privateContactHint?: string;
  openToSandra: boolean;
  description: string;
  imageUrl: string;
  approved: boolean;
  isStarterSample?: boolean;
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
    weightOz: 2.2,
    lengthIn: 3.5,
    widthIn: 3.0,
    heightIn: 3.25,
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
    weightOz: 2.2,
    lengthIn: 3.5,
    widthIn: 3.0,
    heightIn: 3.25,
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
    weightOz: 0.8,
    lengthIn: 2.0,
    widthIn: 2.0,
    heightIn: 2.0,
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
    weightOz: 2.4,
    lengthIn: 3.5,
    widthIn: 3.0,
    heightIn: 3.25,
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
    weightOz: 2.2,
    lengthIn: 3.5,
    widthIn: 3.0,
    heightIn: 3.25,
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
    weightTier: 'boxed',
    weightOz: 8.5,
    lengthIn: 6.0,
    widthIn: 5.0,
    heightIn: 4.5,
    description:
      'Heavyweight pearlescent marigold collector edition topped with an ornate jeweled antique-brass crown. Packed with extra bubble wrap.',
    imageUrl: '/src/assets/images/duck_rare_golden_crown_1796560987209.jpg',
    isStarterDemo: true,
    createdAt: '2026-11-23T16:00:00.000Z',
  },
];

export const STARTER_GUEST_LISTINGS: GuestDuckListing[] = [
  {
    id: 'guest-duck-dino-hoodie',
    title: 'Emerald Dino Hoodie Duck',
    retailStoreFound: 'Target Bullseye Playground',
    qtyAvailable: 2,
    price: 5.0,
    city: 'Tucson',
    state: 'AZ',
    facebookName: 'Megan R. (Sonoran Duck Hunters)',
    privateContactHint: 'm***@example.com',
    openToSandra: true,
    description:
      'Spotted two extras at our Tucson Target this morning! Clean stitched-look green dino hoodie with yellow dorsal spikes. Happy to sell or trade for cruise ducks.',
    imageUrl: '/src/assets/images/duck_guest_dino_costume_1796562220798.jpg',
    approved: true,
    isStarterSample: true,
    createdAt: '2026-11-24T15:30:00.000Z',
  },
  {
    id: 'guest-duck-happy-camper',
    title: 'Buffalo Plaid Happy Camper Duck',
    retailStoreFound: 'Mountain Town Gift Shop',
    qtyAvailable: 1,
    price: 6.5,
    city: 'Denver',
    state: 'CO',
    facebookName: 'Derek T. (Mile High Jeep Ducks)',
    privateContactHint: 'd***@example.com',
    openToSandra: true,
    description:
      'Cute buffalo plaid beanie duck holding a tiny "Happy Camper" enamel mug. Kept on a display shelf in a smoke-free home—ready to ship in a bubble box.',
    imageUrl: '/src/assets/images/duck_guest_camping_ranger_1796562222406.jpg',
    approved: true,
    isStarterSample: true,
    createdAt: '2026-11-25T17:15:00.000Z',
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

export function maskPrivateEmail(email: string): string {
  const clean = email.trim();
  const atIdx = clean.indexOf('@');
  if (atIdx <= 0) return 'private-on-file';
  const domain = clean.slice(atIdx);
  return `${clean[0]}***${domain}`;
}

export function normalizeWeightTier(rawTier: unknown): DuckWeightTierId {
  if (rawTier === 'mini' || rawTier === 'standard' || rawTier === 'jumbo' || rawTier === 'boxed' || rawTier === 'custom') {
    return rawTier;
  }
  if (rawTier === 'large') return 'boxed';
  return 'standard';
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

export function getWeightTierShortLabel(tier: DuckWeightTierId): string {
  const found = DUCK_SHIPPING_PRESETS.find((t) => t.id === tier);
  return found ? found.shortLabel : 'Custom Spec';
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

export function loadLocalDuckInventory(): DuckListing[] {
  if (typeof window === 'undefined') return STARTER_DUCK_LISTINGS;
  try {
    const raw =
      window.localStorage.getItem(DUCK_INVENTORY_STORAGE_KEY) ||
      window.localStorage.getItem(DUCK_INVENTORY_LEGACY_KEY);
    if (!raw) return STARTER_DUCK_LISTINGS;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return STARTER_DUCK_LISTINGS;
    }
    return parsed
      .filter((item): item is Partial<DuckListing> => Boolean(item && typeof item === 'object'))
      .filter(
        (rec) =>
          typeof rec.id === 'string' &&
          typeof rec.title === 'string' &&
          typeof rec.price === 'number' &&
          typeof rec.qtyAvailable === 'number'
      )
      .map((item) => {
        const tier = normalizeWeightTier(item.weightTier);
        const fallback = getPresetDefaults(tier);
        return {
          id: String(item.id),
          title: String(item.title),
          category: (DUCK_CATEGORIES.includes(item.category as DuckCategory)
            ? item.category
            : 'Target / Bullseye') as DuckCategory,
          price: Math.max(0, Number(item.price) || 0),
          qtyAvailable: Math.max(0, Math.min(99, Math.floor(Number(item.qtyAvailable) || 0))),
          weightTier: tier,
          weightOz: Math.max(0.2, Number(item.weightOz) || fallback.weightOz),
          lengthIn: Math.max(1, Number(item.lengthIn) || fallback.lengthIn),
          widthIn: Math.max(1, Number(item.widthIn) || fallback.widthIn),
          heightIn: Math.max(1, Number(item.heightIn) || fallback.heightIn),
          description: typeof item.description === 'string' ? item.description : '',
          imageUrl: isSafeDuckImageUrl(item.imageUrl) ? String(item.imageUrl) : '',
          isStarterDemo: Boolean(item.isStarterDemo),
          createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
        };
      });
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

export function loadLocalGuestDuckListings(): GuestDuckListing[] {
  if (typeof window === 'undefined') return STARTER_GUEST_LISTINGS;
  try {
    const raw = window.localStorage.getItem(DUCK_GUEST_LISTINGS_STORAGE_KEY);
    if (!raw) return STARTER_GUEST_LISTINGS;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return STARTER_GUEST_LISTINGS;
    return parsed
      .filter((item): item is Partial<GuestDuckListing> => Boolean(item && typeof item === 'object'))
      .filter((rec) => typeof rec.id === 'string' && typeof rec.title === 'string')
      .map((item) => ({
        id: String(item.id),
        title: String(item.title),
        retailStoreFound: String(item.retailStoreFound || 'Local Retail Find'),
        qtyAvailable: Math.max(1, Math.min(99, Math.floor(Number(item.qtyAvailable) || 1))),
        price: Math.max(0.5, Number(item.price) || 4.0),
        city: String(item.city || '').slice(0, 60),
        state: String(item.state || '').toUpperCase().slice(0, 2),
        facebookName: String(item.facebookName || 'Community Collector').slice(0, 80),
        privateContactHint:
          typeof item.privateContactHint === 'string' ? item.privateContactHint : 'private-on-file',
        openToSandra: Boolean(item.openToSandra),
        description: String(item.description || '').slice(0, 160),
        imageUrl: isSafeDuckImageUrl(item.imageUrl) ? String(item.imageUrl) : '',
        approved: item.approved !== false,
        isStarterSample: Boolean(item.isStarterSample),
        createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
      }));
  } catch {
    return STARTER_GUEST_LISTINGS;
  }
}

export function saveLocalGuestDuckListings(listings: GuestDuckListing[]): void {
  if (typeof window === 'undefined') return;
  try {
    // Strip any accidental raw email fields before persisting to browser storage
    const sanitized = listings.map((g) => ({
      id: g.id,
      title: g.title,
      retailStoreFound: g.retailStoreFound,
      qtyAvailable: g.qtyAvailable,
      price: g.price,
      city: g.city,
      state: g.state,
      facebookName: g.facebookName,
      privateContactHint: g.privateContactHint,
      openToSandra: g.openToSandra,
      description: g.description,
      imageUrl: g.imageUrl,
      approved: g.approved,
      isStarterSample: g.isStarterSample,
      createdAt: g.createdAt,
    }));
    window.localStorage.setItem(DUCK_GUEST_LISTINGS_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota issues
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

  // Pack side-by-side in layers if stacked height exceeds 10" so shipping boxes remain realistic
  let boxL = maxL;
  let boxW = maxW;
  let boxH = summedH;
  if (boxH > 10 && totalDucks >= 3) {
    const columns = Math.min(3, Math.ceil(boxH / 8));
    boxL = Math.max(boxL, maxL * Math.min(2, columns));
    boxW = Math.max(boxW, columns >= 3 ? maxW * 1.5 : maxW);
    boxH = summedH / columns;
  }

  const lengthIn = Math.max(6, Math.round(boxL * 10) / 10);
  const widthIn = Math.max(4, Math.round(boxW * 10) / 10);
  const heightIn = Math.max(4, Math.round(boxH * 10) / 10);

  const roundedDucksOz = Math.round(ducksWeightOz * 10) / 10;
  const totalWeightOz = Math.round((roundedDucksOz + DUCK_PACKAGING_TARE_OZ) * 10) / 10;

  // Standard carrier dimensional divisor (139 cu in/lb -> oz)
  const dimWeightLbs = (lengthIn * widthIn * heightIn) / 139;
  const dimWeightOz = Math.round(dimWeightLbs * 16 * 10) / 10;
  const billableWeightOz = Math.max(totalWeightOz, totalWeightOz >= 16 ? dimWeightOz : totalWeightOz);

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

/**
 * Estimates Domestic Shipping Zone (1–8) from origin Phoenix, AZ (85032)
 * based on destination 5-digit ZIP prefix & state.
 */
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

function interpolateZonePenny(minRate: number, maxRate: number, zone: number): number {
  const clamped = Math.max(1, Math.min(8, zone));
  const ratio = (clamped - 1) / 7;
  return Math.round((minRate + (maxRate - minRate) * ratio) * 100) / 100;
}

/**
 * Multi-Carrier 2026 Commercial Rate Fallback (Shippo / Pirate Ship commercial tiers)
 * calculated from Phoenix, AZ (85032) across USPS, UPS, and FedEx — sorted Lowest Price First.
 */
export function calculateLocalMultiCarrierQuotes(
  parcel: DuckParcelSpec,
  zip: string,
  state: string
): DuckShippingQuote[] {
  const safeWeightOz = Math.max(1, parcel.totalWeightOz);
  const billableOz = Math.max(safeWeightOz, parcel.billableWeightOz);
  const zone = estimateZoneFromPhoenix85032(zip, state);
  const dimLabel = formatDimensionsCompact(parcel.lengthIn, parcel.widthIn, parcel.heightIn);
  const extraLbsOver1 = Math.max(0, Math.ceil((billableOz - 16) / 16));
  const extraLbsOver2 = Math.max(0, Math.ceil((billableOz - 32) / 16));

  // 1. USPS Ground Advantage Commercial
  let uspsGround: number;
  if (safeWeightOz <= 4) {
    uspsGround = interpolateZonePenny(4.12, 4.86, zone);
  } else if (safeWeightOz <= 8) {
    uspsGround = interpolateZonePenny(4.58, 5.42, zone);
  } else if (safeWeightOz <= 12) {
    uspsGround = interpolateZonePenny(5.24, 6.28, zone);
  } else if (safeWeightOz <= 15.9) {
    uspsGround = interpolateZonePenny(5.96, 7.14, zone);
  } else if (billableOz <= 32) {
    uspsGround = interpolateZonePenny(6.92, 9.18, zone);
  } else {
    uspsGround =
      Math.round((interpolateZonePenny(7.78, 10.35, zone) + extraLbsOver2 * 1.18) * 100) / 100;
  }

  // 2. UPS Ground Saver (Commercial Economy)
  const upsGroundSaver =
    Math.round(
      (interpolateZonePenny(5.38, 7.64, zone) +
        (safeWeightOz > 16 ? extraLbsOver1 * 0.72 : 0)) *
        100
    ) / 100;

  // 3. USPS Priority Mail (Commercial)
  const uspsPriority =
    Math.round(
      (interpolateZonePenny(8.46, 12.18, zone) + extraLbsOver2 * 1.48) * 100
    ) / 100;

  // 4. FedEx Home Delivery / Ground (Commercial)
  const fedexHome =
    Math.round(
      (interpolateZonePenny(8.84, 13.42, zone) + extraLbsOver1 * 0.88) * 100
    ) / 100;

  // 5. UPS Ground (Commercial)
  const upsGround =
    Math.round(
      (interpolateZonePenny(9.12, 13.86, zone) + extraLbsOver1 * 0.92) * 100
    ) / 100;

  // 6. UPS 2nd Day Air (Commercial)
  const ups2ndDay =
    Math.round(
      (interpolateZonePenny(16.45, 25.85, zone) + extraLbsOver1 * 2.35) * 100
    ) / 100;

  // 7. USPS Priority Mail Express (Commercial)
  const uspsExpress =
    Math.round(
      (interpolateZonePenny(26.95, 36.4, zone) + extraLbsOver1 * 2.95) * 100
    ) / 100;

  const quotes: DuckShippingQuote[] = [
    {
      id: 'usps-ground-advantage',
      carrier: 'USPS',
      serviceName: 'USPS Ground Advantage',
      deliveryEstimate: zone <= 3 ? '2–4 Business Days' : '3–5 Business Days',
      rate: uspsGround,
      zone,
      totalWeightOz: safeWeightOz,
      parcelDimensionsLabel: dimLabel,
      includesTracking: true,
      includesInsurance: '$100 USPS Insurance',
      source: 'commercial-estimate',
    },
    {
      id: 'ups-ground-saver',
      carrier: 'UPS',
      serviceName: 'UPS Ground Saver',
      deliveryEstimate: zone <= 3 ? '3–5 Business Days' : '4–6 Business Days',
      rate: upsGroundSaver,
      zone,
      totalWeightOz: safeWeightOz,
      parcelDimensionsLabel: dimLabel,
      includesTracking: true,
      includesInsurance: '$100 Carrier Coverage',
      source: 'commercial-estimate',
    },
    {
      id: 'usps-priority-mail',
      carrier: 'USPS',
      serviceName: 'USPS Priority Mail',
      deliveryEstimate: zone <= 4 ? '2 Business Days' : '2–3 Business Days',
      rate: uspsPriority,
      zone,
      totalWeightOz: safeWeightOz,
      parcelDimensionsLabel: dimLabel,
      includesTracking: true,
      includesInsurance: '$100 USPS Insurance',
      source: 'commercial-estimate',
    },
    {
      id: 'fedex-home-delivery',
      carrier: 'FedEx',
      serviceName: 'FedEx Home Delivery / Ground',
      deliveryEstimate: zone <= 3 ? '2–3 Business Days' : '3–5 Business Days',
      rate: fedexHome,
      zone,
      totalWeightOz: safeWeightOz,
      parcelDimensionsLabel: dimLabel,
      includesTracking: true,
      includesInsurance: '$100 Declared Value',
      source: 'commercial-estimate',
    },
    {
      id: 'ups-ground',
      carrier: 'UPS',
      serviceName: 'UPS Ground',
      deliveryEstimate: zone <= 3 ? '2–3 Business Days' : '3–5 Business Days',
      rate: upsGround,
      zone,
      totalWeightOz: safeWeightOz,
      parcelDimensionsLabel: dimLabel,
      includesTracking: true,
      includesInsurance: '$100 Declared Value',
      source: 'commercial-estimate',
    },
    {
      id: 'ups-2nd-day-air',
      carrier: 'UPS',
      serviceName: 'UPS 2nd Day Air',
      deliveryEstimate: '2 Business Days',
      rate: ups2ndDay,
      zone,
      totalWeightOz: safeWeightOz,
      parcelDimensionsLabel: dimLabel,
      includesTracking: true,
      includesInsurance: '$100 Declared Value',
      source: 'commercial-estimate',
    },
    {
      id: 'usps-priority-express',
      carrier: 'USPS',
      serviceName: 'USPS Priority Mail Express',
      deliveryEstimate: '1–2 Business Days',
      rate: uspsExpress,
      zone,
      totalWeightOz: safeWeightOz,
      parcelDimensionsLabel: dimLabel,
      includesTracking: true,
      includesInsurance: '$100 USPS Insurance',
      source: 'commercial-estimate',
    },
  ];

  const sorted = quotes.sort((a, b) => a.rate - b.rate);
  return sorted.map((q, idx) => ({ ...q, isLowestCost: idx === 0 }));
}

export async function fetchDuckShippingQuotes(
  parcel: DuckParcelSpec,
  address: DuckShippingAddress
): Promise<DuckShippingQuote[]> {
  if (!DUCK_HOUSE_API_URL) {
    return calculateLocalMultiCarrierQuotes(parcel, address.zip, address.state);
  }

  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/shipping-quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        originZip: DUCK_ORIGIN_ZIP,
        toStreet: address.street.trim(),
        toApt: address.apt.trim(),
        toCity: address.city.trim(),
        toState: address.state.trim().toUpperCase(),
        toZip: address.zip.trim(),
        weightOz: parcel.totalWeightOz,
        lengthIn: parcel.lengthIn,
        widthIn: parcel.widthIn,
        heightIn: parcel.heightIn,
      }),
    });
    if (!res.ok) {
      throw new Error('Shipping quote endpoint unavailable');
    }
    const data = (await res.json()) as { quotes?: Partial<DuckShippingQuote>[] };
    if (Array.isArray(data.quotes) && data.quotes.length > 0) {
      const dimLabel = formatDimensionsCompact(parcel.lengthIn, parcel.widthIn, parcel.heightIn);
      const zone = estimateZoneFromPhoenix85032(address.zip, address.state);
      const normalized: DuckShippingQuote[] = data.quotes
        .filter((q) => typeof q.rate === 'number' && Number.isFinite(q.rate) && q.rate >= 0)
        .map((q, i) => ({
          id: typeof q.id === 'string' && q.id ? q.id : `live-rate-${i}`,
          carrier: (q.carrier === 'UPS' || q.carrier === 'FedEx' ? q.carrier : 'USPS') as DuckCarrierName,
          serviceName: typeof q.serviceName === 'string' && q.serviceName ? q.serviceName : 'Tracked Parcel',
          deliveryEstimate: typeof q.deliveryEstimate === 'string' && q.deliveryEstimate ? q.deliveryEstimate : '2–5 Business Days',
          rate: Math.round(Number(q.rate) * 100) / 100,
          zone: typeof q.zone === 'number' ? q.zone : zone,
          totalWeightOz: parcel.totalWeightOz,
          parcelDimensionsLabel: dimLabel,
          includesTracking: q.includesTracking !== false,
          includesInsurance: typeof q.includesInsurance === 'string' ? q.includesInsurance : 'Carrier Tracking',
          source: 'live-api' as const,
        }))
        .sort((a, b) => a.rate - b.rate);

      if (normalized.length > 0) {
        return normalized.map((q, idx) => ({ ...q, isLowestCost: idx === 0 }));
      }
    }
  } catch {
    // Fall back cleanly to built-in 2026 commercial multi-carrier rate engine
  }

  return calculateLocalMultiCarrierQuotes(parcel, address.zip, address.state);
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
    return list.map((item) => {
      const tier = normalizeWeightTier(item.weightTier);
      const defaults = getPresetDefaults(tier);
      return {
        ...item,
        weightTier: tier,
        price: Math.max(0, Number(item.price) || 0),
        qtyAvailable: Math.max(0, Math.min(99, Math.floor(Number(item.qtyAvailable) || 0))),
        weightOz: Math.max(0.2, Number(item.weightOz) || defaults.weightOz),
        lengthIn: Math.max(1, Number(item.lengthIn) || defaults.lengthIn),
        widthIn: Math.max(1, Number(item.widthIn) || defaults.widthIn),
        heightIn: Math.max(1, Number(item.heightIn) || defaults.heightIn),
        imageUrl: isSafeDuckImageUrl(item.imageUrl) ? item.imageUrl : '',
      };
    });
  } catch {
    return null;
  }
}

export async function fetchLiveGuestDuckListings(): Promise<GuestDuckListing[] | null> {
  if (!DUCK_HOUSE_API_URL) return null;
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/guest-listings`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { listings?: GuestDuckListing[] } | GuestDuckListing[];
    const list = Array.isArray(data) ? data : data.listings;
    if (!Array.isArray(list)) return null;
    return list.map((item) => ({
      id: String(item.id),
      title: String(item.title || 'Community Duck Find'),
      retailStoreFound: String(item.retailStoreFound || 'Local Retail'),
      qtyAvailable: Math.max(1, Math.min(99, Math.floor(Number(item.qtyAvailable) || 1))),
      price: Math.max(0.5, Number(item.price) || 4.0),
      city: String(item.city || '').slice(0, 60),
      state: String(item.state || '').toUpperCase().slice(0, 2),
      facebookName: String(item.facebookName || 'Community Member').slice(0, 80),
      openToSandra: Boolean(item.openToSandra),
      description: String(item.description || '').slice(0, 160),
      imageUrl: isSafeDuckImageUrl(item.imageUrl) ? item.imageUrl : '',
      approved: item.approved !== false,
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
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

export interface LiveCheckoutPayload {
  items: {
    duckId: string;
    title: string;
    quantity: number;
    unitPrice: number;
    weightOz: number;
    lengthIn: number;
    widthIn: number;
    heightIn: number;
  }[];
  buyer: DuckShippingAddress;
  parcel: DuckParcelSpec;
  shippingQuote: DuckShippingQuote;
  ducksSubtotal: number;
  totalDue: number;
  returnUrl: string;
}

export async function createStripeDuckCheckoutSession(
  payload: LiveCheckoutPayload
): Promise<{ ok: boolean; checkoutUrl?: string; orderId?: string; error?: string }> {
  if (!DUCK_HOUSE_API_URL) {
    return { ok: false, error: 'Live backend endpoint not configured.' };
  }
  try {
    const res = await fetch(
      `${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/create-stripe-checkout`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
    if (!res.ok) {
      return { ok: false, error: `Stripe checkout returned ${res.status}. Please try again.` };
    }
    const data = (await res.json()) as { checkoutUrl?: string; orderId?: string };
    if (data.checkoutUrl && /^https:\/\//i.test(data.checkoutUrl)) {
      return { ok: true, checkoutUrl: data.checkoutUrl, orderId: data.orderId };
    }
    return { ok: false, error: 'Stripe checkout did not return a valid HTTPS session link.' };
  } catch {
    return { ok: false, error: 'Network error reaching the Stripe checkout server.' };
  }
}

export async function createPayPalDuckOrder(
  payload: LiveCheckoutPayload
): Promise<{ ok: boolean; paypalOrderId?: string; error?: string }> {
  if (!DUCK_HOUSE_API_URL) {
    return { ok: false, error: 'Live backend endpoint not configured.' };
  }
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/create-paypal-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, error: `PayPal order creation returned ${res.status}.` };
    }
    const data = (await res.json()) as { id?: string; paypalOrderId?: string };
    const id = data.paypalOrderId || data.id;
    if (id && typeof id === 'string') {
      return { ok: true, paypalOrderId: id };
    }
    return { ok: false, error: 'PayPal order service did not return an order ID.' };
  } catch {
    return { ok: false, error: 'Network error creating PayPal / Venmo order.' };
  }
}

export async function capturePayPalDuckOrder(
  paypalOrderId: string,
  payload: LiveCheckoutPayload
): Promise<{ ok: boolean; orderId?: string; error?: string }> {
  if (!DUCK_HOUSE_API_URL) {
    return { ok: false, error: 'Live backend endpoint not configured.' };
  }
  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/capture-paypal-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paypalOrderId, ...payload }),
    });
    if (!res.ok) {
      return { ok: false, error: `PayPal capture failed (${res.status}).` };
    }
    const data = (await res.json().catch(() => ({}))) as { orderId?: string };
    return { ok: true, orderId: data.orderId || paypalOrderId };
  } catch {
    return { ok: false, error: 'Network error capturing PayPal / Venmo payment.' };
  }
}

export async function submitGuestDuckListing(
  input: GuestDuckSubmissionInput
): Promise<{ ok: boolean; listing?: GuestDuckListing; mode: 'live' | 'preview'; error?: string }> {
  const localListing: GuestDuckListing = {
    id: `guest-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: input.title.trim().slice(0, 80),
    retailStoreFound: input.retailStoreFound.trim().slice(0, 60),
    qtyAvailable: Math.max(1, Math.min(99, Math.floor(input.qtyAvailable))),
    price: Math.round(Math.max(0.5, input.price) * 100) / 100,
    city: input.city.trim().slice(0, 60),
    state: input.state.trim().toUpperCase().slice(0, 2),
    facebookName: input.facebookName.trim().slice(0, 80),
    privateContactHint: maskPrivateEmail(input.privateEmail),
    openToSandra: Boolean(input.openToSandra),
    description: input.description.trim().slice(0, 160),
    imageUrl: isSafeDuckImageUrl(input.imageUrl) ? input.imageUrl : '',
    approved: true,
    isStarterSample: false,
    createdAt: new Date().toISOString(),
  };

  if (!DUCK_HOUSE_API_URL) {
    return { ok: true, listing: localListing, mode: 'preview' };
  }

  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/guest-listings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      return {
        ok: false,
        mode: 'live',
        error: `Could not submit community listing (${res.status}). Please try again.`,
      };
    }
    const data = (await res.json().catch(() => ({}))) as { listing?: GuestDuckListing };
    return { ok: true, listing: data.listing || localListing, mode: 'live' };
  } catch {
    return {
      ok: false,
      mode: 'live',
      error: 'Could not reach the Duck House server. Please check your connection.',
    };
  }
}

export async function submitGuestDealSheetInquiry(
  payload: GuestDealSheetPayload
): Promise<{ ok: boolean; inquiryId?: string; mode: 'live' | 'preview'; error?: string }> {
  const previewId = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
  if (!DUCK_HOUSE_API_URL) {
    return { ok: true, inquiryId: previewId, mode: 'preview' };
  }

  try {
    const res = await fetch(`${DUCK_HOUSE_API_URL.replace(/\/+$/, '')}/guest-inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return {
        ok: false,
        mode: 'live',
        error: `Unable to send inquiry (${res.status}). Please try again shortly.`,
      };
    }
    const data = (await res.json().catch(() => ({}))) as { inquiryId?: string };
    return { ok: true, inquiryId: data.inquiryId || previewId, mode: 'live' };
  } catch {
    return {
      ok: false,
      mode: 'live',
      error: 'Network error delivering your Deal Sheet inquiry. Please retry.',
    };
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
 * Formats carrier + service label cleanly without duplicating carrier prefixes
 * (e.g., "USPS Ground Advantage" instead of "USPS USPS Ground Advantage").
 */
export function formatCarrierServiceLabel(
  carrier: DuckCarrierName,
  serviceName: string
): string {
  const trimmed = serviceName.trim();
  if (!trimmed) return carrier;
  if (trimmed.toLowerCase().startsWith(carrier.toLowerCase())) {
    return trimmed;
  }
  return `${carrier} ${trimmed}`;
}

/**
 * Formats Sandra's Red High-Priority Order Notification Email & 1-click Packing Slip text.
 */
export function buildSandraOrderEmailPayload(order: DuckOrderConfirmation): {
  subject: string;
  bodyText: string;
} {
  const duckCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const subject = `🔴🟡 [PAID DUCK ORDER] #${order.orderId} — ${order.buyer.fullName} claimed ${duckCount} duck${
    duckCount === 1 ? '' : 's'
  } (${formatDuckUsd(order.totalPaid)})`;

  const channelLabel =
    order.paymentChannel === 'stripe'
      ? 'Stripe (Card / Apple Pay / Google Pay / Cash App)'
      : order.paymentChannel === 'paypal-venmo'
        ? 'PayPal / Venmo'
        : 'Demo Preview Simulation';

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
      )} oz · ${formatDimensionsCompact(item.lengthIn, item.widthIn, item.heightIn)} | Remaining Stock: ${
        item.remainingQtyAfterOrder
      }`
  );

  const parcelDimLabel = formatDimensionsCompact(
    order.parcel.lengthIn,
    order.parcel.widthIn,
    order.parcel.heightIn
  );

  const bodyText = [
    `🔴 HIGH-PRIORITY PAID DUCK ORDER — PACKING SLIP`,
    `Order ID: ${order.orderId}${order.mode === 'demo' ? ' (Preview / Demo Mode)' : ''}`,
    `Payment Method: ${channelLabel}`,
    `Date: ${new Date(order.createdAt).toLocaleString()}`,
    `Origin: ${DUCK_ORIGIN_DISPLAY}`,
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
    `AUTO-PACKED PARCEL & CARRIER RATE`,
    `Parcel Box Dimensions: ${parcelDimLabel}`,
    `Total Weight: ${order.parcel.totalWeightOz.toFixed(1)} oz (${order.parcel.ducksWeightOz.toFixed(
      1
    )} oz ducks + ${order.parcel.packagingTareOz.toFixed(1)} oz box tare)`,
    `Selected Carrier: ${formatCarrierServiceLabel(order.shippingQuote.carrier, order.shippingQuote.serviceName)} (${order.shippingQuote.deliveryEstimate}, Zone ${order.shippingQuote.zone} from ${DUCK_ORIGIN_ZIP})`,
    `Ducks Subtotal: ${formatDuckUsd(order.ducksSubtotal)}`,
    `Exact Shipping Rate: ${formatDuckUsd(order.shippingQuote.rate)}`,
    `TRUE TOTAL PAID: ${formatDuckUsd(order.totalPaid)}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  return { subject, bodyText };
}
