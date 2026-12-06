/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Mail,
  Minus,
  Package,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  buildSandraOrderEmailPayload,
  calculateLocalCommercialShippingQuotes,
  createLiveDuckCheckoutSession,
  DUCK_HOUSE_API_URL,
  DUCK_PACKAGING_TARE_OZ,
  DuckBasketItem,
  DuckListing,
  DuckOrderConfirmation,
  DuckShippingAddress,
  DuckShippingQuote,
  fetchDuckShippingQuotes,
  formatDuckUsd,
  US_STATES,
} from '../data/duckHouseData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  ducks: DuckListing[];
  basket: DuckBasketItem[];
  onUpdateBasketQty: (duckId: string, nextQty: number) => void;
  onRemoveBasketItem: (duckId: string) => void;
  onCompleteDemoOrder: (
    order: DuckOrderConfirmation,
    purchasedQuantities: Record<string, number>
  ) => void;
  externalConfirmation?: DuckOrderConfirmation | null;
  onClearExternalConfirmation?: () => void;
}

const EMPTY_ADDRESS: DuckShippingAddress = {
  fullName: '',
  email: '',
  facebookName: '',
  street: '',
  apt: '',
  city: '',
  state: '',
  zip: '',
  packingNote: '',
};

const PAYMENT_METHODS = [
  'Credit / Debit Card',
  'Apple Pay',
  'Google Pay',
  'PayPal',
  'Venmo',
  'Cash App Pay',
];

export const DuckCheckoutModal: React.FC<DuckCheckoutModalProps> = ({
  isOpen,
  onClose,
  ducks,
  basket,
  onUpdateBasketQty,
  onRemoveBasketItem,
  onCompleteDemoOrder,
  externalConfirmation,
  onClearExternalConfirmation,
}) => {
  const isLiveBackend = Boolean(DUCK_HOUSE_API_URL);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [address, setAddress] = useState<DuckShippingAddress>(EMPTY_ADDRESS);
  const [addressError, setAddressError] = useState('');
  const [quotes, setQuotes] = useState<DuckShippingQuote[]>([]);
  const [quotesLoading, setQuotesLoading] = useState(false);
  const [selectedQuoteId, setSelectedQuoteId] = useState<string>('usps-ground-advantage');
  const [checkoutSubmitting, setCheckoutSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmation, setConfirmation] = useState<DuckOrderConfirmation | null>(null);
  const [copiedSlip, setCopiedSlip] = useState(false);

  const activeConfirmation = externalConfirmation || confirmation;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const resolvedBasketLines = useMemo(() => {
    return basket
      .map((entry) => {
        const duck = ducks.find((d) => d.id === entry.duckId);
        if (!duck || duck.qtyAvailable <= 0) return null;
        const safeQty = Math.max(1, Math.min(duck.qtyAvailable, entry.quantity));
        return { duck, quantity: safeQty };
      })
      .filter((row): row is { duck: DuckListing; quantity: number } => Boolean(row));
  }, [basket, ducks]);

  const totalDuckCount = useMemo(
    () => resolvedBasketLines.reduce((sum, row) => sum + row.quantity, 0),
    [resolvedBasketLines]
  );

  const ducksSubtotal = useMemo(
    () =>
      Math.round(
        resolvedBasketLines.reduce((sum, row) => sum + row.duck.price * row.quantity, 0) * 100
      ) / 100,
    [resolvedBasketLines]
  );

  const ducksWeightOz = useMemo(
    () =>
      Math.round(
        resolvedBasketLines.reduce((sum, row) => sum + row.duck.weightOz * row.quantity, 0) * 10
      ) / 10,
    [resolvedBasketLines]
  );

  const totalPackageWeightOz =
    ducksWeightOz > 0
      ? Math.round((ducksWeightOz + DUCK_PACKAGING_TARE_OZ) * 10) / 10
      : 0;

  const isZipAndStateValid =
    /^\d{5}$/.test(address.zip.trim()) && Boolean(address.state.trim());

  // Automatically research live/commercial shipping quotes as soon as valid ZIP + State exist
  useEffect(() => {
    if (!isOpen || !isZipAndStateValid || totalPackageWeightOz <= 0) {
      setQuotes([]);
      return;
    }

    let cancelled = false;
    setQuotesLoading(true);
    fetchDuckShippingQuotes(totalPackageWeightOz, address)
      .then((nextQuotes) => {
        if (cancelled) return;
        setQuotes(nextQuotes);
        setSelectedQuoteId((prev) =>
          nextQuotes.some((q) => q.id === prev) ? prev : nextQuotes[0]?.id || ''
        );
      })
      .finally(() => {
        if (!cancelled) setQuotesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, isZipAndStateValid, totalPackageWeightOz, address.zip, address.state, address.city]);

  const selectedQuote = useMemo(() => {
    if (quotes.length > 0) {
      return quotes.find((q) => q.id === selectedQuoteId) || quotes[0];
    }
    if (isZipAndStateValid && totalPackageWeightOz > 0) {
      return calculateLocalCommercialShippingQuotes(
        totalPackageWeightOz,
        address.zip,
        address.state
      )[0];
    }
    return null;
  }, [quotes, selectedQuoteId, isZipAndStateValid, totalPackageWeightOz, address.zip, address.state]);

  const trueTotalDue = selectedQuote
    ? Math.round((ducksSubtotal + selectedQuote.rate) * 100) / 100
    : ducksSubtotal;

  if (!isOpen) return null;

  const validateAddress = (): boolean => {
    if (!address.fullName.trim()) {
      setAddressError('Please enter your full name for the shipping label.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())) {
      setAddressError('Please enter a valid email address for tracking & receipt.');
      return false;
    }
    if (!address.street.trim()) {
      setAddressError('Please enter your street mailing address.');
      return false;
    }
    if (!address.city.trim()) {
      setAddressError('Please enter your city.');
      return false;
    }
    if (!address.state.trim()) {
      setAddressError('Please choose your state.');
      return false;
    }
    if (!/^\d{5}$/.test(address.zip.trim())) {
      setAddressError('Please enter a valid 5-digit US ZIP code.');
      return false;
    }
    setAddressError('');
    return true;
  };

  const handleContinueToShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAddress()) return;
    setStep(3);
  };

  const handlePayOrSimulate = async () => {
    if (!selectedQuote || resolvedBasketLines.length === 0) return;
    setCheckoutError('');

    if (isLiveBackend) {
      setCheckoutSubmitting(true);
      try {
        const res = await createLiveDuckCheckoutSession({
          items: resolvedBasketLines.map((row) => ({
            duckId: row.duck.id,
            title: row.duck.title,
            quantity: row.quantity,
            unitPrice: row.duck.price,
            weightOz: row.duck.weightOz,
          })),
          buyer: address,
          shippingQuote: selectedQuote,
          ducksSubtotal,
          totalDue: trueTotalDue,
          returnUrl: `${window.location.origin}/ducks`,
        });

        if (!res.ok || !res.checkoutUrl) {
          setCheckoutError(res.error || 'Could not start live payment session.');
          return;
        }
        window.location.assign(res.checkoutUrl);
      } finally {
        setCheckoutSubmitting(false);
      }
      return;
    }

    // Interactive Sandbox / Demo Mode: immediately decrement stock & show Sandra's order email + packing slip
    const orderId = `DUCK-${Math.floor(100000 + Math.random() * 900000)}`;
    const purchasedMap: Record<string, number> = {};
    const snapshotItems = resolvedBasketLines.map((row) => {
      purchasedMap[row.duck.id] = row.quantity;
      return {
        duckId: row.duck.id,
        title: row.duck.title,
        category: row.duck.category,
        unitPrice: row.duck.price,
        quantity: row.quantity,
        weightOz: row.duck.weightOz,
        remainingQtyAfterOrder: Math.max(0, row.duck.qtyAvailable - row.quantity),
        imageUrl: row.duck.imageUrl,
      };
    });

    const newOrder: DuckOrderConfirmation = {
      orderId,
      createdAt: new Date().toISOString(),
      mode: 'demo',
      buyer: { ...address },
      items: snapshotItems,
      ducksSubtotal,
      packagingTareOz: DUCK_PACKAGING_TARE_OZ,
      totalWeightOz: totalPackageWeightOz,
      shippingQuote: selectedQuote,
      totalPaid: trueTotalDue,
    };

    onCompleteDemoOrder(newOrder, purchasedMap);
    setConfirmation(newOrder);
  };

  const handleCloseModal = () => {
    setConfirmation(null);
    setCopiedSlip(false);
    setCheckoutError('');
    setStep(1);
    onClearExternalConfirmation?.();
    onClose();
  };

  const handleCopySlip = async (bodyText: string) => {
    try {
      await navigator.clipboard.writeText(bodyText);
      setCopiedSlip(true);
      window.setTimeout(() => setCopiedSlip(false), 2500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const emailPreview = activeConfirmation
    ? buildSandraOrderEmailPayload(activeConfirmation)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2529]/65 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="duck-checkout-title"
      onClick={handleCloseModal}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#DFD5BE] bg-[#FAF6EE] text-[#143036] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DFD5BE] bg-[#0E4B52] px-5 py-4 text-white">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#FCD475]">
              {activeConfirmation
                ? 'Order Confirmed & Stock Updated'
                : 'Sandra’s Duck Trading House · Direct Checkout'}
            </p>
            <h2
              id="duck-checkout-title"
              className="truncate font-display text-xl font-bold text-white"
            >
              {activeConfirmation
                ? `Order #${activeConfirmation.orderId}`
                : 'Claim Your Ducks & Low-Cost Tracked Shipping'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close checkout"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Step Progress Strip */}
        {!activeConfirmation && resolvedBasketLines.length > 0 && (
          <div className="grid grid-cols-3 border-b border-[#E5DAC2] bg-white text-xs">
            {(
              [
                { id: 1, label: '1. Order Summary' },
                { id: 2, label: '2. Shipping Address' },
                { id: 3, label: '3. Quote & Payment' },
              ] as const
            ).map((s) => {
              const isCurrent = step === s.id;
              const isPast = step > s.id;
              const canJump = s.id === 1 || (s.id === 2 && resolvedBasketLines.length > 0) || (s.id === 3 && isZipAndStateValid && Boolean(address.fullName.trim()));
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={!canJump}
                  onClick={() => {
                    if (s.id === 3 && !validateAddress()) return;
                    setStep(s.id);
                  }}
                  className={`flex items-center justify-center gap-1.5 border-b-2 px-2 py-3 font-semibold transition-colors whitespace-nowrap ${
                    isCurrent
                      ? 'border-[#0E4B52] bg-[#FAF6EE]/70 text-[#0E4B52]'
                      : isPast
                        ? 'border-emerald-600/50 text-emerald-800 hover:bg-[#FAF6EE]/40 cursor-pointer'
                        : 'border-transparent text-[#7B9094] disabled:cursor-default'
                  }`}
                >
                  {isPast && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  <span className="truncate">{s.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeConfirmation && emailPreview ? (
            <div className="duck-print-scope space-y-5">
              {/* Order Confirmation Summary */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-emerald-950">
                      {activeConfirmation.mode === 'demo'
                        ? 'Demo Order Simulated — Stock Reduced Immediately!'
                        : 'Payment Verified — Your Ducks Are Claimed!'}
                    </h3>
                    <p className="text-xs leading-relaxed text-emerald-900">
                      Inventory on <span className="font-mono font-semibold">/ducks</span> has been reduced automatically, and Sandra&rsquo;s packing slip &amp; notification email payload is ready below.
                    </p>
                  </div>
                </div>
              </div>

              {/* Printable Receipt Card */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE4D0] pb-3">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#0E4B52]">
                      Order #{activeConfirmation.orderId}
                    </p>
                    <p className="text-xs text-[#5A7175]">
                      {new Date(activeConfirmation.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleCopySlip(emailPreview.bodyText)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0E4B52] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#09363C] cursor-pointer whitespace-nowrap"
                    >
                      {copiedSlip ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied Packing Slip</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Packing Slip</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-white px-3 py-2 text-xs font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer whitespace-nowrap"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>

                {/* Items & Updated Remaining Stock */}
                <div className="space-y-2.5">
                  {activeConfirmation.items.map((item) => (
                    <div
                      key={item.duckId}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[#E7DEC9] bg-[#FAF6EE]">
                          {item.imageUrl && (
                            <img
                              src={resolveAssetUrl(item.imageUrl)}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#143036]">
                            {item.quantity}× {item.title}
                          </p>
                          <p className="text-xs text-[#5A7175] tabular-nums">
                            {formatDuckUsd(item.unitPrice)} each · Remaining on shelf:{' '}
                            <span className="font-semibold text-[#0E4B52]">
                              {item.remainingQtyAfterOrder === 0
                                ? 'Sold Out (0)'
                                : `${item.remainingQtyAfterOrder} left`}
                            </span>
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#143036]">
                        {formatDuckUsd(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#EDE4D0] pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#4C6469]">
                    <span>Ducks Subtotal</span>
                    <span className="font-mono tabular-nums">
                      {formatDuckUsd(activeConfirmation.ducksSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4C6469]">
                    <span>
                      {activeConfirmation.shippingQuote.serviceName} ({activeConfirmation.totalWeightOz.toFixed(1)} oz)
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatDuckUsd(activeConfirmation.shippingQuote.rate)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 text-sm font-bold text-[#143036]">
                    <span>Total Paid</span>
                    <span className="font-mono tabular-nums text-[#0E4B52]">
                      {formatDuckUsd(activeConfirmation.totalPaid)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Exact Sandra Order Notification Email Preview */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0E4B52]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Sandra&rsquo;s Order Notification Email Preview</span>
                </div>
                <p className="text-xs text-[#4C6469]">
                  <span className="font-semibold text-[#143036]">Subject:</span> {emailPreview.subject}
                </p>
                <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-lg border border-[#E7DEC9] bg-[#FAF6EE] p-3.5 font-mono text-[11px] leading-relaxed text-[#143036]">
                  {emailPreview.bodyText}
                </pre>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] hover:bg-[#E59912] cursor-pointer"
              >
                Back to Sandra&rsquo;s Duck Trading House
              </button>
            </div>
          ) : resolvedBasketLines.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0E4B52]/10 text-[#0E4B52]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#143036]">
                Your Duck Basket Is Empty
              </h3>
              <p className="mx-auto max-w-sm text-sm text-[#4C6469]">
                Pick one duck or bundle 2–5 favorites into a single package to save on tracked USPS Ground Advantage shipping.
              </p>
              <button
                type="button"
                onClick={handleCloseModal}
                className="mt-2 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0E4B52] px-5 py-2 text-sm font-semibold text-white hover:bg-[#09363C] cursor-pointer"
              >
                Browse Available Ducks
              </button>
            </div>
          ) : step === 1 ? (
            /* STEP 1: ORDER SUMMARY */
            <div className="space-y-5">
              <div className="space-y-3">
                {resolvedBasketLines.map(({ duck, quantity }) => (
                  <div
                    key={duck.id}
                    className="flex flex-col gap-3 rounded-xl border border-[#DFD5BE] bg-white p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E7DEC9] bg-[#FAF6EE]">
                        {duck.imageUrl && (
                          <img
                            src={resolveAssetUrl(duck.imageUrl)}
                            alt={duck.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#5A7175]">
                          {duck.category} · {duck.weightOz.toFixed(1)} oz each
                        </p>
                        <h3 className="truncate font-display text-base font-bold text-[#143036]">
                          {duck.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#0E4B52]">
                          {formatDuckUsd(duck.price)} each{' '}
                          <span className="font-sans text-xs font-normal text-[#5A7175]">
                            ({duck.qtyAvailable} in stock)
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]">
                        <button
                          type="button"
                          onClick={() => onUpdateBasketQty(duck.id, quantity - 1)}
                          disabled={quantity <= 1}
                          aria-label={`Remove one ${duck.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[2.25rem] text-center font-mono text-sm font-bold tabular-nums text-[#143036]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateBasketQty(duck.id, quantity + 1)}
                          disabled={quantity >= duck.qtyAvailable}
                          aria-label={`Add one more ${duck.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="min-w-[4.5rem] text-right font-mono text-sm font-bold tabular-nums text-[#143036]">
                        {formatDuckUsd(duck.price * quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => onRemoveBasketItem(duck.id)}
                        aria-label={`Remove ${duck.title} from basket`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#6C8185] hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Combined Shipping Tip */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#4C6469]">
                    Estimated Parcel Weight ({totalDuckCount} duck{totalDuckCount === 1 ? '' : 's'} + {DUCK_PACKAGING_TARE_OZ.toFixed(1)} oz mailer)
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[#143036]">
                    {totalPackageWeightOz.toFixed(1)} oz
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#EDE4D0] pt-2.5">
                  <span className="font-semibold text-[#143036]">Ducks Subtotal</span>
                  <span className="font-mono text-lg font-bold tabular-nums text-[#0E4B52]">
                    {formatDuckUsd(ducksSubtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#4C6469]">
                  {totalDuckCount >= 2
                    ? `Nice bundle! Shipping ${totalDuckCount} ducks in one protective box saves significantly versus separate labels.`
                    : 'Tip: You can bundle 2–5 lightweight ducks into one box for nearly the same tracked USPS Ground Advantage rate.'}
                </p>
              </div>

              <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4C7AD] bg-white px-4 py-2.5 text-sm font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer"
                >
                  Keep Shopping
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F4A91E] px-6 py-2.5 text-sm font-bold text-[#143036] hover:bg-[#E59912] cursor-pointer"
                >
                  <span>Enter Shipping Address</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : step === 2 ? (
            /* STEP 2: BUYER CONTACT & SHIPPING ADDRESS */
            <form onSubmit={handleContinueToShipping} className="space-y-4">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="buyer-name" className="block text-xs font-semibold text-[#143036]">
                    Full Name *
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={address.fullName}
                    onChange={(e) => setAddress((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Jane Collector"
                    className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="buyer-email" className="block text-xs font-semibold text-[#143036]">
                    Email Address (Tracking &amp; Receipt) *
                  </label>
                  <input
                    id="buyer-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={address.email}
                    onChange={(e) => setAddress((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="buyer-fb" className="block text-xs font-semibold text-[#143036]">
                  Facebook Name{' '}
                  <span className="font-normal text-[#5A7175]">
                    (optional — helps Sandra match you in the group!)
                  </span>
                </label>
                <input
                  id="buyer-fb"
                  type="text"
                  value={address.facebookName}
                  onChange={(e) => setAddress((p) => ({ ...p, facebookName: e.target.value }))}
                  placeholder="e.g., Jane C. (Phoenix Duckers)"
                  className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <label htmlFor="buyer-street" className="block text-xs font-semibold text-[#143036]">
                    Street Address *
                  </label>
                  <input
                    id="buyer-street"
                    type="text"
                    required
                    autoComplete="address-line1"
                    value={address.street}
                    onChange={(e) => setAddress((p) => ({ ...p, street: e.target.value }))}
                    placeholder="1234 Maple Pond Lane"
                    className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label htmlFor="buyer-apt" className="block text-xs font-semibold text-[#143036]">
                    Apt / Suite (optional)
                  </label>
                  <input
                    id="buyer-apt"
                    type="text"
                    autoComplete="address-line2"
                    value={address.apt}
                    onChange={(e) => setAddress((p) => ({ ...p, apt: e.target.value }))}
                    placeholder="Unit B"
                    className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label htmlFor="buyer-city" className="block text-xs font-semibold text-[#143036]">
                    City *
                  </label>
                  <input
                    id="buyer-city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    value={address.city}
                    onChange={(e) => setAddress((p) => ({ ...p, city: e.target.value }))}
                    placeholder="Phoenix"
                    className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label htmlFor="buyer-state" className="block text-xs font-semibold text-[#143036]">
                    State *
                  </label>
                  <select
                    id="buyer-state"
                    required
                    autoComplete="address-level1"
                    value={address.state}
                    onChange={(e) => setAddress((p) => ({ ...p, state: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  >
                    <option value="">Select state…</option>
                    {US_STATES.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.code} — {st.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="buyer-zip" className="block text-xs font-semibold text-[#143036]">
                    5-Digit ZIP *
                  </label>
                  <input
                    id="buyer-zip"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    required
                    autoComplete="postal-code"
                    value={address.zip}
                    onChange={(e) =>
                      setAddress((p) => ({
                        ...p,
                        zip: e.target.value.replace(/\D/g, '').slice(0, 5),
                      }))
                    }
                    placeholder="85001"
                    className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="buyer-note" className="block text-xs font-semibold text-[#143036]">
                  Packing Note (optional)
                </label>
                <input
                  id="buyer-note"
                  type="text"
                  maxLength={140}
                  value={address.packingNote}
                  onChange={(e) => setAddress((p) => ({ ...p, packingNote: e.target.value }))}
                  placeholder="e.g., Gift for my Jeep crew — no price on slip please!"
                  className="mt-1 w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                />
              </div>

              {/* Instant Live Rate Preview Strip */}
              {selectedQuote && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/85 px-4 py-3 text-xs text-emerald-950">
                  <span className="flex items-center gap-2 font-medium">
                    <Truck className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>
                      Lowest Tracked Rate to {address.state} {address.zip} (Zone {selectedQuote.zone}):{' '}
                      <strong>{selectedQuote.serviceName}</strong>
                    </span>
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums text-emerald-900">
                    {formatDuckUsd(selectedQuote.rate)}
                  </span>
                </div>
              )}

              {addressError && (
                <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800" role="alert">
                  {addressError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-white px-4 py-2.5 text-sm font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Summary</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F4A91E] px-6 py-2.5 text-sm font-bold text-[#143036] hover:bg-[#E59912] cursor-pointer"
                >
                  <span>Calculate True Shipping &amp; Pay</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          ) : (
            /* STEP 3: SHIPPING QUOTE RESEARCHER & UNIVERSAL PAYMENT */
            <div className="space-y-5">
              {/* Weight & Destination Summary */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DFD5BE] bg-white px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-[#143036]">
                  <Package className="h-4 w-4 text-[#0E4B52] shrink-0" aria-hidden="true" />
                  <span>
                    Shipping from Phoenix, AZ (850) to{' '}
                    <strong>
                      {address.city}, {address.state} {address.zip}
                    </strong>
                  </span>
                </div>
                <span className="font-mono font-semibold tabular-nums text-[#4C6469]">
                  {ducksWeightOz.toFixed(1)} oz ducks + {DUCK_PACKAGING_TARE_OZ.toFixed(1)} oz box ={' '}
                  <strong className="text-[#143036]">{totalPackageWeightOz.toFixed(1)} oz</strong>
                </span>
              </div>

              {/* Selectable Commercial Shipping Rates */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#143036]">
                    Choose Tracked Shipping Option
                  </h3>
                  {quotesLoading && (
                    <span className="text-xs text-[#5A7175]">Refreshing commercial rates…</span>
                  )}
                </div>

                <div className="space-y-2.5">
                  {quotes.map((quote) => {
                    const isSelected = selectedQuote?.id === quote.id;
                    return (
                      <label
                        key={quote.id}
                        className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 transition-colors ${
                          isSelected
                            ? 'border-[#0E4B52] bg-[#0E4B52]/[0.05] ring-1 ring-[#0E4B52]'
                            : 'border-[#DFD5BE] bg-white hover:border-[#0E4B52]/40'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="duck-shipping-quote"
                            checked={isSelected}
                            onChange={() => setSelectedQuoteId(quote.id)}
                            className="mt-1 h-4 w-4 accent-[#0E4B52]"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-[#143036]">
                                {quote.serviceName}
                              </span>
                              {quote.isLowestCost && (
                                <span className="text-xs font-bold text-emerald-700">
                                  Lowest-Cost Tracked
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-[#4C6469]">
                              {quote.deliveryEstimate} · USPS Zone {quote.zone} · Includes Tracking &amp;{' '}
                              {quote.includesInsurance}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-base font-bold tabular-nums text-[#0E4B52]">
                          {formatDuckUsd(quote.rate)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Transparent True Cost Breakdown Box */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-2">
                <div className="flex justify-between text-sm text-[#4C6469]">
                  <span>
                    Ducks Subtotal ({totalDuckCount} duck{totalDuckCount === 1 ? '' : 's'})
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#143036]">
                    {formatDuckUsd(ducksSubtotal)}
                  </span>
                </div>
                {selectedQuote && (
                  <div className="flex justify-between text-sm text-[#4C6469]">
                    <span>
                      Selected Shipping ({selectedQuote.serviceName} · {selectedQuote.deliveryEstimate})
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#143036]">
                      {formatDuckUsd(selectedQuote.rate)}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline justify-between border-t border-[#E7DEC9] pt-2.5">
                  <span className="font-display text-base font-bold text-[#143036]">
                    True Total Due
                  </span>
                  <span className="font-mono text-xl font-bold tabular-nums text-[#0E4B52]">
                    {formatDuckUsd(trueTotalDue)}
                  </span>
                </div>
              </div>

              {/* Universal Payment Support Strip */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#143036]">
                    <CreditCard className="h-4 w-4 text-[#0E4B52]" aria-hidden="true" />
                    <span>Accepted Payment Methods</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Encrypted Checkout</span>
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#3C565B]">
                  {PAYMENT_METHODS.map((method, idx) => (
                    <React.Fragment key={method}>
                      <span>{method}</span>
                      {idx < PAYMENT_METHODS.length - 1 && (
                        <span aria-hidden="true" className="text-[#C7B99D]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {!isLiveBackend && (
                  <div className="rounded-lg border border-[#E8CE90] bg-[#FFF8E6] px-3.5 py-2.5 text-xs leading-relaxed text-[#5C430C]">
                    <strong className="text-[#3D2B05]">
                      Demo Checkout Mode (Connect Stripe/PayPal URL to accept live payments):
                    </strong>{' '}
                    Test the complete post-payment experience below—inventory drops immediately and Sandra&rsquo;s packing slip email renders on screen.
                  </div>
                )}
              </div>

              {checkoutError && (
                <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800" role="alert">
                  {checkoutError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-white px-4 py-2.5 text-sm font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Edit Address</span>
                </button>
                <button
                  type="button"
                  disabled={checkoutSubmitting || !selectedQuote}
                  onClick={() => void handlePayOrSimulate()}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#F4A91E] px-6 py-3 text-sm font-bold text-[#143036] shadow-sm transition-colors hover:bg-[#E59912] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {checkoutSubmitting
                      ? 'Opening Secure Checkout…'
                      : isLiveBackend
                        ? `Pay ${formatDuckUsd(trueTotalDue)} & Claim Duck${totalDuckCount === 1 ? '' : 's'}`
                        : `Simulate Paid Order (${formatDuckUsd(trueTotalDue)})`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
