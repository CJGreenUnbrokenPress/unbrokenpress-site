/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  Mail,
  Minus,
  Package,
  Plus,
  Printer,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  buildOrderConfirmationFromApi,
  buildSandraOrderEmailPayload,
  capturePayPalDuckOrder,
  CheckoutLinePayload,
  computeSmartParcelSpec,
  createPayPalDuckOrder,
  createStripeDuckCheckoutSession,
  DUCK_ORIGIN_DISPLAY,
  DUCK_PACKAGING_TARE_OZ,
  DuckBasketItem,
  DuckCarrierName,
  DuckHouseBootstrapPayload,
  DuckListing,
  DuckOrderConfirmation,
  DuckShippingAddress,
  DuckShippingQuote,
  fetchDuckShippingQuotes,
  formatCarrierServiceLabel,
  formatDimensionsCompact,
  formatDuckUsd,
  LivePaymentRequest,
  PAYPAL_CLIENT_ID,
  US_STATES,
} from '../data/duckHouseData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface PayPalButtonsInstance {
  render: (container: HTMLElement) => Promise<void>;
  close?: () => Promise<void>;
}

interface PayPalNamespace {
  Buttons?: (options: {
    style?: Record<string, string | number>;
    createOrder: () => Promise<string>;
    onApprove: (data: { orderID: string }) => Promise<void>;
    onError?: (err: unknown) => void;
  }) => PayPalButtonsInstance;
}

declare global {
  interface Window {
    paypal?: PayPalNamespace;
  }
}

interface DuckCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  ducks: DuckListing[];
  basket: DuckBasketItem[];
  onUpdateBasketQty: (duckId: string, nextQty: number) => void;
  onRemoveBasketItem: (duckId: string) => void;
  onCompleteOrder: (
    order: DuckOrderConfirmation,
    purchasedQuantities: Record<string, number>,
    bootstrap?: DuckHouseBootstrapPayload
  ) => void;
  externalConfirmation?: DuckOrderConfirmation | null;
  onClearExternalConfirmation?: () => void;
}

const EMPTY_ADDRESS: DuckShippingAddress = {
  fullName: '',
  email: '',
  phone: '',
  facebookName: '',
  street: '',
  apt: '',
  city: '',
  state: '',
  zip: '',
  packingNote: '',
};

const VALID_PAYPAL_CLIENT_ID_REGEX = /^[A-Za-z0-9_-]{10,128}$/;

function getCarrierBadgeStyle(carrier: DuckCarrierName): string {
  const upper = String(carrier || '').toUpperCase();
  if (upper.includes('USPS')) {
    return 'bg-[#0E4B52] text-white';
  }
  if (upper.includes('UPS')) {
    return 'bg-[#4E2A12] text-[#FCD475]';
  }
  if (upper.includes('FEDEX')) {
    return 'bg-[#3B1E6D] text-white';
  }
  return 'bg-slate-700 text-white';
}

export const DuckCheckoutModal: React.FC<DuckCheckoutModalProps> = ({
  isOpen,
  onClose,
  ducks,
  basket,
  onUpdateBasketQty,
  onRemoveBasketItem,
  onCompleteOrder,
  externalConfirmation,
  onClearExternalConfirmation,
}) => {
  const hasValidPayPalClientId =
    Boolean(PAYPAL_CLIENT_ID) && VALID_PAYPAL_CLIENT_ID_REGEX.test(PAYPAL_CLIENT_ID);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [address, setAddress] = useState<DuckShippingAddress>(EMPTY_ADDRESS);
  const [addressError, setAddressError] = useState('');
  const [quotes, setQuotes] = useState<DuckShippingQuote[]>([]);
  const [quotesLoading, setQuotesLoading] = useState(false);
  const [quotesError, setQuotesError] = useState('');
  const [selectedQuoteId, setSelectedQuoteId] = useState<string>('');
  const [stripeSubmitting, setStripeSubmitting] = useState(false);
  const [paypalCapturing, setPaypalCapturing] = useState(false);
  const [paypalSdkReady, setPaypalSdkReady] = useState(false);
  const [paypalSdkError, setPaypalSdkError] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmation, setConfirmation] = useState<DuckOrderConfirmation | null>(null);
  const [copiedSlip, setCopiedSlip] = useState(false);

  const paypalContainerRef = useRef<HTMLDivElement | null>(null);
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

  const checkoutLineItems = useMemo<CheckoutLinePayload[]>(
    () =>
      resolvedBasketLines.map((row) => ({
        id: row.duck.id,
        duckId: row.duck.id,
        name: row.duck.title,
        quantity: row.quantity,
        qty: row.quantity,
        price: row.duck.price,
        unitPrice: row.duck.price,
        weightOz: row.duck.weightOz,
        lengthIn: row.duck.lengthIn,
        widthIn: row.duck.widthIn,
        heightIn: row.duck.heightIn,
      })),
    [resolvedBasketLines]
  );

  const parcel = useMemo(
    () => computeSmartParcelSpec(resolvedBasketLines),
    [resolvedBasketLines]
  );

  const parcelDimsLabel = formatDimensionsCompact(
    parcel.lengthIn,
    parcel.widthIn,
    parcel.heightIn
  );

  const ducksSubtotal = useMemo(
    () =>
      Math.round(
        resolvedBasketLines.reduce((sum, row) => sum + row.duck.price * row.quantity, 0) * 100
      ) / 100,
    [resolvedBasketLines]
  );

  const hasShippableAddress =
    Boolean(address.street.trim()) &&
    Boolean(address.city.trim()) &&
    Boolean(address.state.trim()) &&
    /^\d{5}$/.test(address.zip.trim());

  const runLiveShippoQuote = async () => {
    if (!hasShippableAddress || parcel.totalWeightOz <= 0 || checkoutLineItems.length === 0) {
      return;
    }
    setQuotesLoading(true);
    setQuotesError('');
    try {
      const res = await fetchDuckShippingQuotes(parcel, address, checkoutLineItems);
      if (!res.ok) {
        setQuotes([]);
        setSelectedQuoteId('');
        setQuotesError(
          res.error || 'Could not fetch live Shippo rates. Check your address and try again.'
        );
        return;
      }
      setQuotes(res.quotes);
      setSelectedQuoteId((prev) =>
        res.quotes.some((q) => q.id === prev) ? prev : res.quotes[0]?.id || ''
      );
    } finally {
      setQuotesLoading(false);
    }
  };

  // Debounced (500ms) live Shippo rate lookup once street1, city, state, and 5-digit ZIP are filled
  useEffect(() => {
    if (
      !isOpen ||
      activeConfirmation ||
      !hasShippableAddress ||
      parcel.totalWeightOz <= 0 ||
      checkoutLineItems.length === 0
    ) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      setQuotesLoading(true);
      setQuotesError('');
      fetchDuckShippingQuotes(parcel, address, checkoutLineItems)
        .then((res) => {
          if (cancelled) return;
          if (!res.ok) {
            setQuotes([]);
            setSelectedQuoteId('');
            setQuotesError(
              res.error || 'Unable to load live Shippo carrier rates for that address.'
            );
            return;
          }
          setQuotes(res.quotes);
          setSelectedQuoteId((prev) =>
            res.quotes.some((q) => q.id === prev) ? prev : res.quotes[0]?.id || ''
          );
        })
        .finally(() => {
          if (!cancelled) setQuotesLoading(false);
        });
    }, 500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    isOpen,
    activeConfirmation,
    hasShippableAddress,
    parcel.totalWeightOz,
    parcel.lengthIn,
    parcel.widthIn,
    parcel.heightIn,
    address.street,
    address.apt,
    address.city,
    address.state,
    address.zip,
    checkoutLineItems.length,
  ]);

  const selectedQuote = useMemo(() => {
    if (quotes.length === 0) return null;
    return quotes.find((q) => q.id === selectedQuoteId) || quotes[0] || null;
  }, [quotes, selectedQuoteId]);

  const trueTotalDue = selectedQuote
    ? Math.round((ducksSubtotal + selectedQuote.rate) * 100) / 100
    : ducksSubtotal;

  const buildPaymentPayload = (): LivePaymentRequest | null => {
    if (!selectedQuote || checkoutLineItems.length === 0) return null;
    return {
      items: checkoutLineItems,
      selectedRate: {
        rateId: selectedQuote.rateId,
        carrier: selectedQuote.carrier,
        serviceName: selectedQuote.serviceName,
        amount: selectedQuote.rate,
        estimatedDays: selectedQuote.estimatedDays,
        durationTerms: selectedQuote.durationTerms,
      },
      buyer: {
        name: address.fullName.trim(),
        fullName: address.fullName.trim(),
        email: address.email.trim(),
        phone: address.phone.trim(),
        facebookName: address.facebookName.trim(),
        street1: address.street.trim(),
        street2: address.apt.trim(),
        city: address.city.trim(),
        state: address.state.trim().toUpperCase(),
        zip: address.zip.trim(),
        packingNote: address.packingNote.trim(),
      },
      returnUrl: `${window.location.origin}/ducks`,
    };
  };

  // Dynamically load official PayPal JS SDK (with enable-funding=venmo) once when Step 3 opens with a selected rate
  useEffect(() => {
    if (!isOpen || step !== 3 || !hasValidPayPalClientId || !selectedQuote || activeConfirmation) {
      return;
    }

    if (window.paypal?.Buttons) {
      setPaypalSdkReady(true);
      return;
    }

    const existingScript = document.getElementById('duck-paypal-sdk') as HTMLScriptElement | null;
    if (existingScript) {
      const onLoaded = () => setPaypalSdkReady(true);
      existingScript.addEventListener('load', onLoaded);
      return () => existingScript.removeEventListener('load', onLoaded);
    }

    const script = document.createElement('script');
    script.id = 'duck-paypal-sdk';
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
      PAYPAL_CLIENT_ID
    )}&currency=USD&intent=capture&enable-funding=venmo`;
    script.async = true;
    script.onload = () => {
      setPaypalSdkReady(true);
      setPaypalSdkError('');
    };
    script.onerror = () => {
      setPaypalSdkError(
        'Unable to load PayPal & Venmo SDK right now. You can use Stripe checkout instead.'
      );
    };
    document.body.appendChild(script);
  }, [isOpen, step, hasValidPayPalClientId, selectedQuote?.rateId, activeConfirmation]);

  // Mount live PayPal + Venmo Smart Payment Buttons when SDK & selected rate are ready
  useEffect(() => {
    if (
      !isOpen ||
      step !== 3 ||
      !hasValidPayPalClientId ||
      !paypalSdkReady ||
      activeConfirmation ||
      !paypalContainerRef.current ||
      !selectedQuote ||
      !window.paypal?.Buttons
    ) {
      return;
    }

    const container = paypalContainerRef.current;
    container.replaceChildren();

    const buttons = window.paypal.Buttons({
      style: {
        layout: 'vertical',
        shape: 'rect',
        label: 'paypal',
        height: 44,
      },
      createOrder: async () => {
        setCheckoutError('');
        const payload = buildPaymentPayload();
        if (!payload) {
          throw new Error('Please select a shipping rate before paying.');
        }
        const res = await createPayPalDuckOrder(payload);
        if (!res.ok || !res.orderId) {
          setCheckoutError(res.error || 'Could not initialize PayPal / Venmo order.');
          throw new Error(res.error || 'PayPal create order error');
        }
        return res.orderId;
      },
      onApprove: async (data) => {
        setCheckoutError('');
        setPaypalCapturing(true);
        try {
          const cap = await capturePayPalDuckOrder(data.orderID);
          if (!cap.ok) {
            setCheckoutError(cap.error || 'PayPal / Venmo payment capture failed.');
            return;
          }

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
              lengthIn: row.duck.lengthIn,
              widthIn: row.duck.widthIn,
              heightIn: row.duck.heightIn,
              remainingQtyAfterOrder: Math.max(0, row.duck.qtyAvailable - row.quantity),
              imageUrl: row.duck.imageUrl,
            };
          });

          const orderConfirm = buildOrderConfirmationFromApi(cap.order, 'paypal-venmo', {
            orderId: data.orderID,
            buyer: { ...address },
            items: snapshotItems,
            ducksSubtotal,
            parcel,
            shippingQuote: selectedQuote,
            totalPaid: trueTotalDue,
          });

          onCompleteOrder(orderConfirm, purchasedMap, cap.bootstrap);
          setConfirmation(orderConfirm);
        } finally {
          setPaypalCapturing(false);
        }
      },
      onError: () => {
        setCheckoutError(
          'PayPal / Venmo checkout encountered an issue. Please try again or use Stripe Express.'
        );
      },
    });

    void buttons.render(container).catch(() => {
      setPaypalSdkError('Could not render PayPal & Venmo buttons.');
    });

    return () => {
      void buttons.close?.().catch(() => {
        // Ignore teardown noise
      });
    };
  }, [
    isOpen,
    step,
    hasValidPayPalClientId,
    paypalSdkReady,
    activeConfirmation,
    selectedQuote?.rateId,
    trueTotalDue,
  ]);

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
    if (quotes.length === 0 && !quotesLoading) {
      void runLiveShippoQuote();
    }
  };

  const handleStripeCheckout = async () => {
    const payload = buildPaymentPayload();
    if (!payload) return;
    setCheckoutError('');
    setStripeSubmitting(true);
    try {
      const res = await createStripeDuckCheckoutSession(payload);
      if (!res.ok || !res.checkoutUrl) {
        setCheckoutError(res.error || 'Could not start Stripe payment session.');
        return;
      }
      window.location.href = res.checkoutUrl;
    } finally {
      setStripeSubmitting(false);
    }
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
                ? "Sandra's Duck Pond & Trading Post · Paid Order Confirmed"
                : `Sandra's Trading Post · ${DUCK_ORIGIN_DISPLAY}`}
            </p>
            <h2
              id="duck-checkout-title"
              className="truncate font-display text-xl font-bold text-white"
            >
              {activeConfirmation
                ? `Order #${activeConfirmation.orderId}`
                : 'Claim Your Ducks & Compare Live Carrier Rates'}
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
                { id: 3, label: '3. Carriers & Pay' },
              ] as const
            ).map((s) => {
              const isCurrent = step === s.id;
              const isPast = step > s.id;
              const canJump =
                s.id === 1 ||
                (s.id === 2 && resolvedBasketLines.length > 0) ||
                (s.id === 3 && hasShippableAddress && Boolean(address.fullName.trim()));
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
        <div className="flex-1 overflow-y-auto p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
          {activeConfirmation && emailPreview ? (
            <div className="duck-print-scope space-y-5">
              {/* Paid Order Confirmation Banner */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-emerald-950">
                      Payment Verified — Your Ducks Are Claimed!
                    </h3>
                    <p className="text-xs leading-relaxed text-emerald-900">
                      Thank you for shopping at{' '}
                      <strong>Sandra&rsquo;s Duck Pond &amp; Trading Post</strong>! Order{' '}
                      <span className="font-mono font-bold">#{activeConfirmation.orderId}</span> is
                      confirmed, live Trading Post inventory has been updated, and Sandra has been
                      notified to pack your box from Phoenix, AZ.
                    </p>
                  </div>
                </div>
              </div>

              {/* Printable Receipt Card */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE4D0] pb-3">
                  <div>
                    <p className="font-display text-sm font-bold text-[#143036]">
                      Sandra&rsquo;s Duck Pond &amp; Trading Post
                    </p>
                    <p className="font-mono text-xs font-bold text-[#0E4B52]">
                      Order #{activeConfirmation.orderId}
                    </p>
                    <p className="text-xs text-[#5A7175]">
                      {new Date(activeConfirmation.createdAt).toLocaleString()} · {DUCK_ORIGIN_DISPLAY}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleCopySlip(emailPreview.bodyText)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0E4B52] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#09363C] cursor-pointer whitespace-nowrap"
                    >
                      {copiedSlip ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied Receipt</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Receipt</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-white px-3 py-2 text-xs font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer whitespace-nowrap"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>

                {activeConfirmation.items.length > 0 && (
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
                              {formatDuckUsd(item.unitPrice)} each
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#143036]">
                          {formatDuckUsd(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t border-[#EDE4D0] pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#4C6469]">
                    <span>Ducks Subtotal</span>
                    <span className="font-mono tabular-nums">
                      {formatDuckUsd(activeConfirmation.ducksSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4C6469]">
                    <span>
                      {formatCarrierServiceLabel(
                        activeConfirmation.shippingQuote.carrier,
                        activeConfirmation.shippingQuote.serviceName
                      )}
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatDuckUsd(activeConfirmation.shippingQuote.rate)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 text-sm font-bold text-[#143036]">
                    <span>True Total Paid</span>
                    <span className="font-mono tabular-nums text-[#0E4B52]">
                      {formatDuckUsd(activeConfirmation.totalPaid)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Summary Slip */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0E4B52]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Packing &amp; Confirmation Summary</span>
                </div>
                <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg border border-[#E7DEC9] bg-[#FAF6EE] p-3 font-mono text-[11px] leading-relaxed text-[#143036]">
                  {emailPreview.bodyText}
                </pre>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] hover:bg-[#E59912] cursor-pointer"
              >
                Back to Sandra&rsquo;s Duck Pond &amp; Trading Post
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
                Pick one duck or bundle 2–5 favorites into a single auto-packed box to unlock the lowest live USPS, UPS, or FedEx commercial rate.
              </p>
              <button
                type="button"
                onClick={handleCloseModal}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0E4B52] px-5 py-2 text-sm font-semibold text-white hover:bg-[#09363C] cursor-pointer"
              >
                Browse Sandra&rsquo;s Trading Post
              </button>
            </div>
          ) : step === 1 ? (
            /* STEP 1: ORDER SUMMARY + AUTO-PACKED PARCEL PREVIEW */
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
                        <p className="text-xs text-[#5A7175] tabular-nums">
                          {duck.category} · {duck.weightOz.toFixed(1)} oz ·{' '}
                          {formatDimensionsCompact(duck.lengthIn, duck.widthIn, duck.heightIn)}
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
                          className="inline-flex h-11 w-11 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="min-w-[2.25rem] text-center font-mono text-sm font-bold tabular-nums text-[#143036]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateBasketQty(duck.id, quantity + 1)}
                          disabled={quantity >= duck.qtyAvailable}
                          aria-label={`Add one more ${duck.title}`}
                          className="inline-flex h-11 w-11 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="min-w-[4.5rem] text-right font-mono text-sm font-bold tabular-nums text-[#143036]">
                        {formatDuckUsd(duck.price * quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => onRemoveBasketItem(duck.id)}
                        aria-label={`Remove ${duck.title} from basket`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#6C8185] hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Smart Parcel Auto-Packing Preview */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4C6469]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#143036]">
                    <Box className="h-4 w-4 text-[#0E4B52]" aria-hidden="true" />
                    <span>
                      Auto-Packed Parcel ({parcel.totalDucks} duck
                      {parcel.totalDucks === 1 ? '' : 's'} + {DUCK_PACKAGING_TARE_OZ.toFixed(1)} oz
                      box)
                    </span>
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[#143036]">
                    {parcel.totalWeightOz.toFixed(1)} oz · {parcelDimsLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#EDE4D0] pt-2.5">
                  <span className="font-semibold text-[#143036]">Ducks Subtotal</span>
                  <span className="font-mono text-lg font-bold tabular-nums text-[#0E4B52]">
                    {formatDuckUsd(ducksSubtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#4C6469]">
                  {DUCK_ORIGIN_DISPLAY}. Enter your shipping address next to compare live USPS, UPS, and FedEx Shippo rates to the exact penny.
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
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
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
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="buyer-fb" className="block text-xs font-semibold text-[#143036]">
                    Facebook Name{' '}
                    <span className="font-normal text-[#5A7175]">(optional)</span>
                  </label>
                  <input
                    id="buyer-fb"
                    type="text"
                    value={address.facebookName}
                    onChange={(e) => setAddress((p) => ({ ...p, facebookName: e.target.value }))}
                    placeholder="e.g., Jane C. (Phoenix Duckers)"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="buyer-phone" className="block text-xs font-semibold text-[#143036]">
                    Phone{' '}
                    <span className="font-normal text-[#5A7175]">(optional — carrier updates)</span>
                  </label>
                  <input
                    id="buyer-phone"
                    type="tel"
                    autoComplete="tel"
                    value={address.phone}
                    onChange={(e) => setAddress((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="(555) 123-4567"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>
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
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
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
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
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
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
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
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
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
                    placeholder="85032"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 font-mono text-base tabular-nums text-[#143036] focus:border-[#0E4B52] focus:outline-none"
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
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                />
              </div>

              {/* Instant Live Shippo Preview Strip */}
              {quotesLoading ? (
                <div className="flex items-center gap-2.5 rounded-xl border border-[#DFD5BE] bg-white px-4 py-3 text-xs font-semibold text-[#0E4B52]">
                  <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                  <span>Checking live USPS, UPS &amp; FedEx rates from Phoenix, AZ...</span>
                </div>
              ) : selectedQuote ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/85 px-4 py-3 text-xs text-emerald-950">
                  <span className="flex items-center gap-2 font-medium">
                    <Truck className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>
                      Lowest Live Rate to {address.state} {address.zip} ({quotes.length} carrier
                      options):{' '}
                      <strong>
                        {formatCarrierServiceLabel(
                          selectedQuote.carrier,
                          selectedQuote.serviceName
                        )}
                      </strong>
                    </span>
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums text-emerald-900">
                    {formatDuckUsd(selectedQuote.rate)}
                  </span>
                </div>
              ) : quotesError ? (
                <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                  {quotesError}
                </p>
              ) : null}

              {addressError && (
                <p
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                  role="alert"
                >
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
                  <span>Get Exact Live Carrier Rates</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          ) : (
            /* STEP 3: LIVE SHIPPO MULTI-CARRIER RATES + DUAL LIVE STRIPE & PAYPAL/VENMO CHECKOUT */
            <div className="space-y-5">
              {/* Auto-Packed Parcel & Origin/Destination Summary */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DFD5BE] bg-white px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-[#143036]">
                  <Package className="h-4 w-4 text-[#0E4B52] shrink-0" aria-hidden="true" />
                  <span>
                    {DUCK_ORIGIN_DISPLAY} →{' '}
                    <strong>
                      {address.city}, {address.state} {address.zip}
                    </strong>
                  </span>
                </div>
                <span className="font-mono font-semibold tabular-nums text-[#4C6469]">
                  {parcel.totalWeightOz.toFixed(1)} oz ·{' '}
                  <strong className="text-[#143036]">{parcelDimsLabel}</strong>
                </span>
              </div>

              {/* Live Multi-Carrier Rate Selector (Sorted Lowest Price First) */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#143036]">
                      Select Your Live Carrier &amp; Speed
                    </h3>
                    <p className="text-[11px] text-[#5A7175]">
                      Live Shippo USPS, UPS &amp; FedEx rates sorted lowest price first ({quotes.length}{' '}
                      options).
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={quotesLoading}
                    onClick={() => void runLiveShippoQuote()}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2 text-xs font-semibold text-[#0E4B52] hover:border-[#0E4B52] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${quotesLoading ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>
                      {quotesLoading ? 'Checking Rates…' : 'Get Exact Live Carrier Rates'}
                    </span>
                  </button>
                </div>

                {quotesLoading ? (
                  <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-[#DFD5BE] bg-white px-4 py-8 text-center">
                    <Loader2 className="h-6 w-6 animate-spin text-[#0E4B52]" aria-hidden="true" />
                    <p className="text-xs font-semibold text-[#143036]">
                      Checking live USPS, UPS &amp; FedEx rates from Phoenix, AZ...
                    </p>
                  </div>
                ) : quotesError ? (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 space-y-2.5 text-xs text-rose-900">
                    <div className="flex items-start gap-2 font-semibold">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                      <span>{quotesError}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void runLiveShippoQuote()}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0E4B52] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#09363C] cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Retry Live Carrier Rates</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2 text-xs font-semibold text-[#143036] cursor-pointer"
                      >
                        <span>Edit Shipping Address</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
                    {quotes.map((quote) => {
                      const isSelected = selectedQuote?.id === quote.id;
                      return (
                        <label
                          key={quote.id}
                          className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                            isSelected
                              ? 'border-[#0E4B52] bg-[#0E4B52]/[0.05] ring-1 ring-[#0E4B52]'
                              : 'border-[#DFD5BE] bg-white hover:border-[#0E4B52]/40'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <input
                              type="radio"
                              name="duck-shipping-quote"
                              checked={isSelected}
                              onChange={() => setSelectedQuoteId(quote.id)}
                              className="mt-1 h-4 w-4 accent-[#0E4B52] shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wide ${getCarrierBadgeStyle(
                                    quote.carrier
                                  )}`}
                                >
                                  {quote.carrier}
                                </span>
                                <span className="text-sm font-bold text-[#143036]">
                                  {formatCarrierServiceLabel(quote.carrier, quote.serviceName)}
                                </span>
                                {quote.isLowestCost && (
                                  <span className="text-xs font-bold text-emerald-700">
                                    Lowest Price
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs text-[#4C6469]">
                                {quote.estimatedDays
                                  ? `Est. ${quote.estimatedDays} Business Day${quote.estimatedDays === 1 ? '' : 's'}`
                                  : quote.deliveryEstimate}
                                {quote.durationTerms ? ` · ${quote.durationTerms}` : ''}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-base font-bold tabular-nums text-[#0E4B52]">
                            {formatDuckUsd(quote.rate)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Transparent True Cost Breakdown */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-2">
                <div className="flex justify-between text-sm text-[#4C6469]">
                  <span>
                    Ducks Subtotal ({parcel.totalDucks} duck{parcel.totalDucks === 1 ? '' : 's'})
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#143036]">
                    {formatDuckUsd(ducksSubtotal)}
                  </span>
                </div>
                {selectedQuote && (
                  <div className="flex justify-between gap-4 text-sm text-[#4C6469]">
                    <span className="truncate">
                      {formatCarrierServiceLabel(
                        selectedQuote.carrier,
                        selectedQuote.serviceName
                      )}{' '}
                      ({selectedQuote.deliveryEstimate})
                    </span>
                    <span className="shrink-0 font-mono tabular-nums font-semibold text-[#143036]">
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

              {/* Dual Live Payment Options: Stripe Express + Live Venmo & PayPal */}
              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#143036]">
                    Choose Your Live Payment Method ({formatDuckUsd(trueTotalDue)})
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Encrypted Live Checkout</span>
                  </span>
                </div>

                {paypalCapturing && (
                  <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Confirming your PayPal / Venmo payment &amp; claiming your ducks…</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Option 1: Stripe Express */}
                  <div className="flex flex-col justify-between rounded-xl border border-[#DFD5BE] bg-[#FAF6EE]/60 p-3.5 space-y-3">
                    <div>
                      <p className="text-xs font-bold text-[#143036]">
                        Option 1 · Stripe Express
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-[#4C6469]">
                        Credit/Debit Card, Apple Pay, Google Pay, Link, or Cash App Pay.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={stripeSubmitting || paypalCapturing || !selectedQuote || quotesLoading}
                      onClick={() => void handleStripeCheckout()}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E4B52] px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#09363C] disabled:opacity-60 cursor-pointer text-center"
                    >
                      {stripeSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                          <span>Opening Secure Stripe Checkout…</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            Pay {formatDuckUsd(trueTotalDue)} with Card, Apple Pay, Google Pay or
                            Cash App
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Option 2: Live Venmo + PayPal SDK Buttons */}
                  <div className="flex flex-col justify-between rounded-xl border border-[#DFD5BE] bg-[#FAF6EE]/60 p-3.5 space-y-3">
                    <div>
                      <p className="text-xs font-bold text-[#143036]">
                        Option 2 · Venmo &amp; PayPal
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-[#4C6469]">
                        Mobile Venmo app switch, desktop Venmo QR code, or PayPal balance/card.
                      </p>
                    </div>

                    {!selectedQuote ? (
                      <p className="rounded-lg border border-[#E5DAC2] bg-white px-3 py-2.5 text-center text-[11px] text-[#5A7175]">
                        Select a live shipping rate above to load Venmo &amp; PayPal buttons.
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        <div ref={paypalContainerRef} className="min-h-[44px]" />
                        {!paypalSdkReady && !paypalSdkError && (
                          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#5A7175]">
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            <span>Loading PayPal &amp; Venmo buttons…</span>
                          </p>
                        )}
                        {paypalSdkError && (
                          <p className="text-[11px] font-semibold text-rose-700">
                            {paypalSdkError}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {checkoutError && (
                <p
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                  role="alert"
                >
                  {checkoutError}
                </p>
              )}

              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-white px-4 py-2 text-xs font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Shipping Address</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
