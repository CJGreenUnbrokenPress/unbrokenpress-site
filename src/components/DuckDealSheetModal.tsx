/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  MapPin,
  Minus,
  Plus,
  Send,
  ShieldAlert,
  Star,
  X,
} from 'lucide-react';
import {
  DealSheetIntent,
  DealSheetPaymentPreference,
  DealSheetSenderRole,
  formatDuckUsd,
  GuestDealSheetPayload,
  GuestDuckListing,
  submitGuestDealSheetInquiry,
  US_STATES,
} from '../data/duckHouseData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckDealSheetModalProps {
  guestDuck: GuestDuckListing | null;
  onClose: () => void;
}

const PAYMENT_PREFERENCES: DealSheetPaymentPreference[] = [
  'PayPal Goods & Services',
  'Venmo w/ Purchase Protection',
  'Discuss Together',
];

export const DuckDealSheetModal: React.FC<DuckDealSheetModalProps> = ({
  guestDuck,
  onClose,
}) => {
  const [senderRole, setSenderRole] = useState<DealSheetSenderRole>('collector');
  const [intent, setIntent] = useState<DealSheetIntent>('buy');
  const [quantityWanted, setQuantityWanted] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerFacebookName, setBuyerFacebookName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerCity, setBuyerCity] = useState('');
  const [buyerState, setBuyerState] = useState('');
  const [buyerZip, setBuyerZip] = useState('');
  const [preferredPayment, setPreferredPayment] =
    useState<DealSheetPaymentPreference>('PayPal Goods & Services');
  const [message, setMessage] = useState('');
  const [confirmedCaveat, setConfirmedCaveat] = useState(false);

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{
    inquiryId: string;
    mode: 'live' | 'preview';
    payload: GuestDealSheetPayload;
  } | null>(null);

  useEffect(() => {
    if (!guestDuck) return;
    setQuantityWanted(1);
    setError('');
    setReceipt(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guestDuck, onClose]);

  if (!guestDuck) return null;

  const handleSelectRole = (nextRole: DealSheetSenderRole) => {
    setSenderRole(nextRole);
    if (nextRole === 'sandra-host' && !buyerName.trim()) {
      setBuyerName('Sandra (Host — Sandra’s Duck Trading House)');
      if (!buyerCity.trim()) setBuyerCity('Phoenix');
      if (!buyerState) setBuyerState('AZ');
      if (!buyerZip.trim()) setBuyerZip('85032');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!buyerName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!buyerFacebookName.trim()) {
      setError('Please enter your Facebook Name for mutual group verification.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail.trim())) {
      setError('Please enter a valid Reply Email address.');
      return;
    }
    if (!buyerCity.trim() || !buyerState.trim() || !/^\d{5}$/.test(buyerZip.trim())) {
      setError('Please enter your City, State, and 5-digit ZIP so the seller can quote accurate shipping.');
      return;
    }
    if (!message.trim()) {
      setError('Add a brief, clear note (up to 250 characters) about your offer or question.');
      return;
    }
    if (!confirmedCaveat) {
      setError('Please check the confirmation box acknowledging this is an independent peer-to-peer inquiry.');
      return;
    }

    const payload: GuestDealSheetPayload = {
      guestListingId: guestDuck.id,
      guestListingTitle: guestDuck.title,
      guestListingPrice: guestDuck.price,
      guestListingLocation: `${guestDuck.city}, ${guestDuck.state}`,
      senderRole,
      intent,
      quantityWanted: Math.max(1, Math.min(guestDuck.qtyAvailable, quantityWanted)),
      buyerName: buyerName.trim().slice(0, 80),
      buyerFacebookName: buyerFacebookName.trim().slice(0, 80),
      buyerEmail: buyerEmail.trim(),
      buyerCity: buyerCity.trim().slice(0, 60),
      buyerState: buyerState.trim().toUpperCase().slice(0, 2),
      buyerZip: buyerZip.trim(),
      preferredPayment,
      message: message.trim().slice(0, 250),
      confirmedCaveat,
    };

    setSubmitting(true);
    try {
      const res = await submitGuestDealSheetInquiry(payload);
      if (!res.ok || !res.inquiryId) {
        setError(res.error || 'Could not send Deal Sheet inquiry.');
        return;
      }
      setReceipt({ inquiryId: res.inquiryId, mode: res.mode, payload });
    } finally {
      setSubmitting(false);
    }
  };

  const intentLabel = (val: DealSheetIntent): string => {
    if (val === 'buy') {
      return `Buy at listed price (${formatDuckUsd(guestDuck.price)}/each) + shipping`;
    }
    if (val === 'trade') return 'Offer a Duck-for-Duck Trade';
    return 'Ask a quick condition / shipping question';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1B06]/65 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deal-sheet-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E5C98B] bg-[#FAF6EE] text-[#143036] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#8C4A08] bg-[#92400E] px-5 py-4 text-white">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#FDE68A]">
              Structured Community Deal Sheet · Private Email Relay
            </p>
            <h2
              id="deal-sheet-title"
              className="truncate font-display text-xl font-bold text-white"
            >
              Send Clear Buy / Trade Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Deal Sheet Inquiry"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 text-white/90 hover:bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
          {/* Compact Listing Reference Strip */}
          <div className="mb-5 flex items-center gap-3.5 rounded-xl border border-[#E5DAC2] bg-white p-3">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#E7DEC9] bg-[#FAF6EE]">
              {guestDuck.imageUrl && (
                <img
                  src={resolveAssetUrl(guestDuck.imageUrl)}
                  alt={guestDuck.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base font-bold text-[#143036]">
                {guestDuck.title}
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5A7175] tabular-nums">
                <span className="font-mono font-bold text-[#92400E]">
                  {formatDuckUsd(guestDuck.price)} each
                </span>
                <span aria-hidden="true">·</span>
                <span>{guestDuck.qtyAvailable} available</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {guestDuck.city}, {guestDuck.state}
                </span>
              </p>
            </div>
          </div>

          {receipt ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-emerald-950">
                      {receipt.mode === 'preview'
                        ? 'Preview Deal Sheet Ready (Connect Backend to Relay Email)'
                        : 'Deal Sheet Sent Privately to the Collector!'}
                    </h3>
                    <p className="text-xs leading-relaxed text-emerald-900">
                      Reference <span className="font-mono font-bold">#{receipt.inquiryId}</span>. Neither email address is exposed publicly—when live, the seller receives your structured Deal Sheet with <span className="font-mono">Reply-To</span> set directly to your email.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-2 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#0E4B52]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Structured Deal Sheet Summary</span>
                </div>
                <p>
                  <strong>From:</strong>{' '}
                  {receipt.payload.senderRole === 'sandra-host'
                    ? "⭐ Sandra (Host of Sandra's Duck Trading House)"
                    : `${receipt.payload.buyerName} (${receipt.payload.buyerFacebookName})`}
                </p>
                <p>
                  <strong>Intent:</strong> {intentLabel(receipt.payload.intent)} (Qty{' '}
                  {receipt.payload.quantityWanted})
                </p>
                <p>
                  <strong>Ship-To Zone Reference:</strong> {receipt.payload.buyerCity},{' '}
                  {receipt.payload.buyerState} {receipt.payload.buyerZip}
                </p>
                <p>
                  <strong>Preferred Protected Payment:</strong> {receipt.payload.preferredPayment}
                </p>
                <p className="rounded-lg bg-[#FAF6EE] p-3 text-[#143036] border border-[#E7DEC9]">
                  {receipt.payload.message}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#92400E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#78350F] cursor-pointer"
              >
                Back to Community Bulletin Board
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Preset Role Selector */}
              <div>
                <span className="block text-xs font-bold text-[#143036]">
                  Who Is Sending This Inquiry?
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleSelectRole('collector')}
                    className={`min-h-[48px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                      senderRole === 'collector'
                        ? 'border-[#92400E] bg-[#92400E] text-white'
                        : 'border-[#D4C7AD] bg-white text-[#143036] hover:border-[#92400E]'
                    }`}
                  >
                    Collector Member Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectRole('sandra-host')}
                    className={`inline-flex min-h-[48px] items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                      senderRole === 'sandra-host'
                        ? 'bg-teal-900 text-white border-2 border-amber-400 shadow-sm'
                        : 'border border-[#D4C7AD] bg-white text-[#143036] hover:border-[#0E4B52]'
                    }`}
                  >
                    <Star
                      className={`h-3.5 w-3.5 shrink-0 fill-current ${
                        senderRole === 'sandra-host' ? 'text-amber-300' : 'text-[#D97706]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Inquiry from Sandra (Host of Sandra&rsquo;s Duck Trading House)</span>
                  </button>
                </div>
              </div>

              {/* Unambiguous Deal Intent Radio */}
              <div>
                <span className="block text-xs font-bold text-[#143036]">
                  Clear Deal Intent *
                </span>
                <div className="mt-2 space-y-2">
                  {(['buy', 'trade', 'question'] as DealSheetIntent[]).map((opt) => (
                    <label
                      key={opt}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                        intent === opt
                          ? 'border-[#92400E] bg-amber-50/90 text-[#143036]'
                          : 'border-[#DFD5BE] bg-white text-[#3C565B] hover:border-[#92400E]/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deal-sheet-intent"
                        checked={intent === opt}
                        onChange={() => setIntent(opt)}
                        className="h-4 w-4 accent-[#92400E] shrink-0"
                      />
                      <span>{intentLabel(opt)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Quantity Wanted + Payment Method */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <span className="block text-xs font-bold text-[#143036]">Quantity Wanted</span>
                  <div className="mt-1.5 flex items-center overflow-hidden rounded-lg border border-[#D4C7AD] bg-white">
                    <button
                      type="button"
                      aria-label="Decrease quantity wanted"
                      onClick={() => setQuantityWanted((q) => Math.max(1, q - 1))}
                      disabled={quantityWanted <= 1}
                      className="inline-flex h-11 w-11 items-center justify-center text-[#143036] hover:bg-[#FAF6EE] disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="flex-1 text-center font-mono text-base font-bold tabular-nums text-[#143036]">
                      {quantityWanted}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity wanted"
                      onClick={() =>
                        setQuantityWanted((q) => Math.min(guestDuck.qtyAvailable, q + 1))
                      }
                      disabled={quantityWanted >= guestDuck.qtyAvailable}
                      className="inline-flex h-11 w-11 items-center justify-center text-[#143036] hover:bg-[#FAF6EE] disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-8">
                  <label htmlFor="deal-payment" className="block text-xs font-bold text-[#143036]">
                    Preferred Protected Payment Method *
                  </label>
                  <select
                    id="deal-payment"
                    value={preferredPayment}
                    onChange={(e) =>
                      setPreferredPayment(e.target.value as DealSheetPaymentPreference)
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                  >
                    {PAYMENT_PREFERENCES.map((pm) => (
                      <option key={pm} value={pm}>
                        {pm}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Structured Buyer Contact Details */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="deal-name" className="block text-xs font-bold text-[#143036]">
                    Your Name *
                  </label>
                  <input
                    id="deal-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Jordan Collector"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="deal-fb" className="block text-xs font-bold text-[#143036]">
                    Your Facebook Name (group verification) *
                  </label>
                  <input
                    id="deal-fb"
                    type="text"
                    required
                    value={buyerFacebookName}
                    onChange={(e) => setBuyerFacebookName(e.target.value)}
                    placeholder="Jordan P. (Jeep Duckers AZ)"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="deal-email" className="block text-xs font-bold text-[#143036]">
                  Your Reply Email *
                </label>
                <input
                  id="deal-email"
                  type="email"
                  required
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label htmlFor="deal-city" className="block text-xs font-bold text-[#143036]">
                    Your City *
                  </label>
                  <input
                    id="deal-city"
                    type="text"
                    required
                    value={buyerCity}
                    onChange={(e) => setBuyerCity(e.target.value)}
                    placeholder="Phoenix"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3 py-2 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label htmlFor="deal-state" className="block text-xs font-bold text-[#143036]">
                    State *
                  </label>
                  <select
                    id="deal-state"
                    required
                    value={buyerState}
                    onChange={(e) => setBuyerState(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-2.5 py-2 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                  >
                    <option value="">State…</option>
                    {US_STATES.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.code} — {st.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="deal-zip" className="block text-xs font-bold text-[#143036]">
                    5-Digit ZIP *
                  </label>
                  <input
                    id="deal-zip"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    required
                    value={buyerZip}
                    onChange={(e) =>
                      setBuyerZip(e.target.value.replace(/\D/g, '').slice(0, 5))
                    }
                    placeholder="85032"
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-3 py-2 font-mono text-base tabular-nums text-[#143036] focus:border-[#92400E] focus:outline-none"
                  />
                </div>
              </div>

              {/* 250-char Clear Message Box */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="deal-message" className="text-xs font-bold text-[#143036]">
                    Clear Short Message *
                  </label>
                  <span className="font-mono text-[11px] tabular-nums text-[#5A7175]">
                    {message.length}/250
                  </span>
                </div>
                <textarea
                  id="deal-message"
                  rows={3}
                  maxLength={250}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your shipping ZIP quote request, ducks you are offering to trade, or condition question..."
                  className="mt-1 w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                />
              </div>

              {/* Required Caveat Checkbox */}
              <label className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={confirmedCaveat}
                  onChange={(e) => setConfirmedCaveat(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#92400E] shrink-0"
                />
                <span className="text-xs leading-relaxed text-[#4E2E06]">
                  <strong className="inline-flex items-center gap-1 text-[#3D2103]">
                    <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Independent Peer-to-Peer Caveat:
                  </strong>{' '}
                  I understand this is an independent Community Bulletin Board inquiry not inspected, held, or guaranteed by Sandra or Unbroken Press LLC, and I agree to use buyer-protected payment options when purchasing from fellow collectors.
                </span>
              </label>

              {error && (
                <p
                  className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                  role="alert"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#D4C7AD] bg-white px-4 py-2 text-sm font-semibold text-[#143036] hover:border-[#92400E] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#92400E] px-6 py-2 text-sm font-bold text-white hover:bg-[#78350F] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending Deal Sheet…' : 'Send Structured Deal Sheet'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
