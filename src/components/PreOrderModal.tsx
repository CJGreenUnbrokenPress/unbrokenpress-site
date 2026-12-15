import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, CreditCard, ExternalLink, Mail, ShieldCheck, X } from 'lucide-react';
import { FictionTitle, STUDIO_INFO } from '../data/catalogData';
import { BookCoverArt } from './BookCoverArt';

interface PreOrderModalProps {
  book: FictionTitle | null;
  onClose: () => void;
}

type FormatChoice = 'paperback' | 'hardback';
type PaymentPreference = 'card-invoice' | 'paypal-invoice' | 'institutional-po';

export const PreOrderModal: React.FC<PreOrderModalProps> = ({ book, onClose }) => {
  const [format, setFormat] = useState<FormatChoice>('paperback');
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [dedicationNote, setDedicationNote] = useState('');
  const [paymentPref, setPaymentPref] = useState<PaymentPreference>('card-invoice');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!book) return;
    setFormat('paperback');
    setQuantity(1);
    setErrorMsg('');
    setSubmittedRef(null);
    setCopied(false);
  }, [book]);

  useEffect(() => {
    if (!book) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [book, onClose]);

  const preOrder = book?.directPreOrder;

  const pricing = useMemo(() => {
    if (!preOrder) {
      return { unitPrice: 0, subtotal: 0, formatLabel: '', directCheckoutUrl: undefined };
    }
    const unitPrice = format === 'paperback' ? preOrder.paperbackPrice : preOrder.hardbackPrice;
    const formatLabel =
      format === 'paperback'
        ? `Paperback Omnibus ($${preOrder.paperbackPrice.toFixed(2)})`
        : `Hardcover Collector Omnibus ($${preOrder.hardbackPrice.toFixed(2)})`;
    const directCheckoutUrl =
      format === 'paperback' ? preOrder.paperbackCheckoutUrl : preOrder.hardbackCheckoutUrl;

    return {
      unitPrice,
      subtotal: unitPrice * quantity,
      formatLabel,
      directCheckoutUrl,
    };
  }, [preOrder, format, quantity]);

  if (!book || !preOrder) return null;

  const paymentMethodLabel =
    paymentPref === 'card-invoice'
      ? 'Credit / Debit Card Invoice Link (Stripe / Square)'
      : paymentPref === 'paypal-invoice'
        ? 'PayPal Invoice'
        : 'Library / School Institutional Invoice';

  const buildOrderSummary = (refCode: string) => {
    const lines = [
      `UNBROKEN PRESS LLC — DIRECT PRE-ORDER & INVOICE REQUEST`,
      `Reference ID: ${refCode}`,
      '',
      `Title: ${book.title}`,
      `Edition: ${book.subtitle || book.seriesLabel}`,
      `Selected Format: ${pricing.formatLabel}`,
      `Quantity: ${quantity}`,
      `Estimated Subtotal (Excl. Shipping): $${pricing.subtotal.toFixed(2)}`,
      `Preferred Payment Method: ${paymentMethodLabel}`,
      '',
      `Purchaser Name: ${buyerName.trim()}`,
      `Purchaser Email: ${buyerEmail.trim()}`,
      `Shipping Address: ${shippingAddress.trim()}`,
    ];
    if (dedicationNote.trim()) {
      lines.push(`Signed Copy / Dedication Note: ${dedicationNote.trim()}`);
    }
    lines.push('');
    lines.push('Please email me a secure payment invoice link to finalize this pre-order.');
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!buyerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail.trim())) {
      setErrorMsg('Please enter a valid email address so we can send your invoice.');
      return;
    }
    if (!shippingAddress.trim()) {
      setErrorMsg('Please enter your shipping address for fulfillment and shipping calculation.');
      return;
    }

    setErrorMsg('');
    const refCode = `UP-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);

    const summary = buildOrderSummary(refCode);
    const mailto = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
      `Direct Pre-Order Request: ${book.title} (${format === 'paperback' ? 'Paperback' : 'Hardcover'} × ${quantity}) [${refCode}]`
    )}&body=${encodeURIComponent(summary)}`;

    window.location.href = mailto;
  };

  const activeSummary = submittedRef ? buildOrderSummary(submittedRef) : '';
  const activeMailto = submittedRef
    ? `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
        `Direct Pre-Order Request: ${book.title} (${format === 'paperback' ? 'Paperback' : 'Hardcover'} × ${quantity}) [${submittedRef}]`
      )}&body=${encodeURIComponent(activeSummary)}`
    : '';

  const handleCopy = async () => {
    if (!activeSummary) return;
    try {
      await navigator.clipboard.writeText(activeSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Direct Pre-Order for ${book.title}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-amber-500/30 bg-[#111318] text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#111318]/95 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="text-xs font-medium text-amber-400">
              Unbroken Press Direct Pre-Order &amp; Invoice Desk
            </p>
            <h2 className="truncate font-display text-lg font-semibold text-white">
              {book.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pre-order form"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Book Header Summary */}
          <div className="grid grid-cols-1 gap-5 border-b border-white/10 pb-6 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <BookCoverArt
                title={book.title}
                subtitle={book.subtitle}
                kicker={book.bookNumber}
                author="C.J. Green"
                imageUrl={book.imageUrl}
                isFinishedCover={book.isFinishedCover}
                variant={book.coverStyle}
                compact
              />
            </div>
            <div className="sm:col-span-9">
              <p className="text-xs text-amber-400">{book.subtitle}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                {book.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                Includes three complete novels: {preOrder.includedVolumes.join(' · ')}.
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                Reserve your copy directly from Unbroken Press prior to wide retail &amp; ISBN release. Choose your edition below to request an official credit card invoice or pay directly once checkout links are active.
              </p>
            </div>
          </div>

          {submittedRef ? (
            <div className="mt-6 space-y-5">
              <div className="rounded-md border border-emerald-500/35 bg-emerald-500/10 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Pre-Order Request Prepared ({submittedRef})</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                  Your email client should open a pre-addressed order request to{' '}
                  <span className="font-mono text-amber-300">{STUDIO_INFO.email}</span>. Once received, C.J. Green will reply directly with your secure credit card / PayPal invoice link for{' '}
                  <strong className="font-mono tabular-nums text-white">
                    ${pricing.subtotal.toFixed(2)}
                  </strong>{' '}
                  (+ exact shipping).
                </p>
              </div>

              <div className="rounded-md border border-white/10 bg-[#0B0C10] p-4 font-mono text-xs leading-relaxed text-zinc-300 whitespace-pre-wrap">
                {activeSummary}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeMailto}
                  className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Re-Open Email Request</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-100 whitespace-nowrap hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Copied Order Details</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Order Details</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="ml-auto text-xs text-zinc-400 underline hover:text-white cursor-pointer"
                >
                  Edit Order
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Edition & Price Selector */}
              <div>
                <p className="text-xs font-semibold text-zinc-300">1. Choose Your Edition</p>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setFormat('paperback')}
                    className={`rounded-md border p-4 text-left transition-colors cursor-pointer ${
                      format === 'paperback'
                        ? 'border-amber-400 bg-amber-500/15'
                        : 'border-white/10 bg-[#161922] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-white">Paperback Omnibus</span>
                      <span className="font-mono text-base font-semibold tabular-nums text-amber-300">
                        ${preOrder.paperbackPrice.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">
                      Trade paperback collecting Books 4, 5 &amp; 6
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormat('hardback')}
                    className={`rounded-md border p-4 text-left transition-colors cursor-pointer ${
                      format === 'hardback'
                        ? 'border-amber-400 bg-amber-500/15'
                        : 'border-white/10 bg-[#161922] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-white">Hardcover Collector</span>
                      <span className="font-mono text-base font-semibold tabular-nums text-amber-300">
                        ${preOrder.hardbackPrice.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">
                      Case-laminate collector hardback of Act II
                    </p>
                  </button>
                </div>
              </div>

              {/* Quantity & Payment Preference */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <label htmlFor="po-qty" className="block text-xs font-medium text-zinc-300">
                    Quantity
                  </label>
                  <input
                    id="po-qty"
                    type="number"
                    min={1}
                    max={50}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(50, parseInt(e.target.value || '1', 10) || 1)))}
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0C0D10] px-3 py-2 font-mono text-sm tabular-nums text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-8">
                  <label htmlFor="po-payment" className="block text-xs font-medium text-zinc-300">
                    How Would You Like to Be Invoiced?
                  </label>
                  <select
                    id="po-payment"
                    value={paymentPref}
                    onChange={(e) => setPaymentPref(e.target.value as PaymentPreference)}
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0C0D10] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    <option value="card-invoice">Credit / Debit Card Invoice Link (Stripe / Square)</option>
                    <option value="paypal-invoice">PayPal Invoice</option>
                    <option value="institutional-po">Library / School Net-30 Invoice</option>
                  </select>
                </div>
              </div>

              {/* Purchaser Contact & Shipping */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="buyer-name" className="block text-xs font-medium text-zinc-300">
                    Full Name *
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0C0D10] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="buyer-email" className="block text-xs font-medium text-zinc-300">
                    Email for Invoice &amp; Tracking *
                  </label>
                  <input
                    id="buyer-email"
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0C0D10] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="buyer-shipping" className="block text-xs font-medium text-zinc-300">
                  Shipping Address (Street, City, State, ZIP) *
                </label>
                <input
                  id="buyer-shipping"
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="1234 Desert Arch Way, Phoenix, AZ 85001"
                  className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0C0D10] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="buyer-note" className="block text-xs font-medium text-zinc-300">
                  Signed Copy / Dedication Note (optional)
                </label>
                <input
                  id="buyer-note"
                  type="text"
                  value={dedicationNote}
                  onChange={(e) => setDedicationNote(e.target.value)}
                  placeholder="Optional personalization request for C.J. Green"
                  className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0C0D10] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              {/* Order Total & PCI-Safe Payment Assurance */}
              <div className="rounded-md border border-white/10 bg-[#0C0D10] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">
                    {format === 'paperback' ? 'Paperback' : 'Hardcover'} × {quantity}
                  </span>
                  <span className="font-mono text-lg font-semibold tabular-nums text-amber-300">
                    ${pricing.subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-zinc-400">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    For your security, no card numbers are entered on this page. Submitting sends your pre-order directly to <span className="text-zinc-200">{STUDIO_INFO.email}</span> so Unbroken Press can issue a hosted Stripe / Square / PayPal card invoice.
                  </span>
                </p>
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-400" role="alert">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Pre-Order &amp; Request Card Invoice</span>
                </button>

                {pricing.directCheckoutUrl && (
                  <a
                    href={pricing.directCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-amber-400/50 bg-amber-500/10 px-4 py-3 text-xs font-semibold text-amber-200 whitespace-nowrap hover:bg-amber-500/20 transition-colors"
                  >
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <span>Pay Now by Card</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
