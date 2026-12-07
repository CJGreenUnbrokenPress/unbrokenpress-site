/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShieldAlert,
  Upload,
  X,
} from 'lucide-react';
import {
  compressDuckPhotoFile,
  DuckHouseBootstrapPayload,
  GuestDuckListing,
  submitGuestDuckListing,
  US_STATES,
} from '../data/duckHouseData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckGuestPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmittedGuestDuck: (
    listing: GuestDuckListing,
    bootstrap?: DuckHouseBootstrapPayload
  ) => void;
}

interface GuestFormState {
  imageUrl: string;
  title: string;
  retailStoreFound: string;
  qtyAvailable: number;
  priceText: string;
  city: string;
  state: string;
  description: string;
  privateEmail: string;
  facebookName: string;
  openToSandra: boolean;
  agreedToCaveat: boolean;
}

const INITIAL_GUEST_FORM: GuestFormState = {
  imageUrl: '',
  title: '',
  retailStoreFound: '',
  qtyAvailable: 1,
  priceText: '5.00',
  city: '',
  state: '',
  description: '',
  privateEmail: '',
  facebookName: '',
  openToSandra: true,
  agreedToCaveat: false,
};

export const DuckGuestPostModal: React.FC<DuckGuestPostModalProps> = ({
  isOpen,
  onClose,
  onSubmittedGuestDuck,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<GuestFormState>(INITIAL_GUEST_FORM);
  const [photoCompressing, setPhotoCompressing] = useState(false);
  const [photoStatus, setPhotoStatus] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    listing: GuestDuckListing;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setStep(1);
    setForm(INITIAL_GUEST_FORM);
    setPhotoStatus('');
    setError('');
    setSubmittedResult(null);
    onClose();
  };

  const handlePhotoUpload = async (file: File | undefined) => {
    if (!file) return;
    setPhotoCompressing(true);
    setError('');
    setPhotoStatus('Compressing & center-cropping photo…');
    try {
      const result = await compressDuckPhotoFile(file);
      setForm((prev) => ({ ...prev, imageUrl: result.dataUrl }));
      setPhotoStatus(`Ready · ${result.width}×${result.height}px (${result.approxKb} KB)`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process image.');
      setPhotoStatus('');
    } finally {
      setPhotoCompressing(false);
    }
  };

  const validateStep = (s: 1 | 2 | 3): boolean => {
    setError('');
    if (s === 1) {
      if (!form.title.trim()) {
        setError('Please enter the Duck Name.');
        return false;
      }
      if (!form.retailStoreFound.trim()) {
        setError('Please enter the retail store or place where you found this duck.');
        return false;
      }
      return true;
    }
    if (s === 2) {
      const parsedPrice = Number.parseFloat(form.priceText);
      if (!Number.isFinite(parsedPrice) || parsedPrice < 0.01 || parsedPrice > 999.99) {
        setError('Enter an asking price between $0.01 and $999.99.');
        return false;
      }
      if (!form.city.trim()) {
        setError('Please enter your City (no street address).');
        return false;
      }
      if (!form.state.trim()) {
        setError('Please choose your State.');
        return false;
      }
      if (!form.description.trim()) {
        setError('Add a short note about condition or trade preferences (up to 160 characters).');
        return false;
      }
      return true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.privateEmail.trim())) {
      setError('Please enter a valid private email so buyer Deal Sheet inquiries reach you.');
      return false;
    }
    if (!form.facebookName.trim()) {
      setError('Please enter your Facebook Name for community group verification.');
      return false;
    }
    if (!form.agreedToCaveat) {
      setError('Please check the Neighborly Trading Board caveat box to post your duck.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;

    setSubmitting(true);
    setError('');
    try {
      const res = await submitGuestDuckListing({
        title: form.title.trim(),
        retailStoreFound: form.retailStoreFound.trim(),
        qtyAvailable: Math.max(1, Math.min(99, Math.floor(form.qtyAvailable))),
        price: Math.round(Number(form.priceText) * 100) / 100,
        city: form.city.trim(),
        state: form.state.trim().toUpperCase(),
        privateEmail: form.privateEmail.trim(),
        facebookName: form.facebookName.trim(),
        sellerName: form.facebookName.trim(),
        openToSandra: form.openToSandra,
        description: form.description.trim().slice(0, 160),
        imageUrl: form.imageUrl,
        agreedToCaveat: form.agreedToCaveat,
      });

      if (!res.ok || !res.listing) {
        setError(res.error || 'Could not post your community duck find.');
        return;
      }
      onSubmittedGuestDuck(res.listing, res.bootstrap);
      setSubmittedResult({ listing: res.listing });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1B06]/65 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guest-post-modal-title"
      onClick={handleClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E5C98B] bg-[#FAF6EE] text-[#143036] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warm Amber Bulletin Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#8C4A08] bg-[#92400E] px-5 py-4 text-white">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#FDE68A]">
              Neighborly Trading Board · Unverified Guest Post
            </p>
            <h2
              id="guest-post-modal-title"
              className="truncate font-display text-xl font-bold text-white"
            >
              Post Your Local Duck Find
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Post Your Local Duck Find"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 text-white/90 hover:bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Step Indicator */}
        {!submittedResult && (
          <div className="grid grid-cols-3 border-b border-[#E5DAC2] bg-white text-xs font-bold">
            {(
              [
                { id: 1, label: '1. Photo & Store' },
                { id: 2, label: '2. Price & City' },
                { id: 3, label: '3. Private Contact' },
              ] as const
            ).map((s) => (
              <div
                key={s.id}
                className={`border-b-2 px-2 py-3 text-center whitespace-nowrap ${
                  step === s.id
                    ? 'border-[#92400E] bg-amber-50/70 text-[#92400E]'
                    : step > s.id
                      ? 'border-emerald-600/50 text-emerald-800'
                      : 'border-transparent text-[#7B9094]'
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
          {submittedResult ? (
            <div className="space-y-5 text-center py-3">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-[#143036]">
                  Your Community Find Is Posted!
                </h3>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[#4C6469]">
                  <strong>{submittedResult.listing.title}</strong> ({submittedResult.listing.city},{' '}
                  {submittedResult.listing.state}) is now listed on the{' '}
                  <strong>Neighborly Trading Board</strong>. Your private email is never shown on the
                  website—structured buyer Deal Sheets will be relayed privately to you.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#92400E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#78350F] cursor-pointer"
              >
                View on Neighborly Trading Board
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {step === 1 && (
                <>
                  {/* Photo Upload */}
                  <div>
                    <span className="block text-xs font-bold text-[#143036]">
                      Duck Photo (Snap on Phone or Pick from Library)
                    </span>
                    <div className="mt-2 flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-[#DFC48F] bg-white p-4 text-center sm:flex-row sm:text-left">
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E7DEC9] bg-[#FAF6EE] flex items-center justify-center">
                        {form.imageUrl ? (
                          <img
                            src={resolveAssetUrl(form.imageUrl)}
                            alt="Guest duck upload preview"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Camera className="h-7 w-7 text-[#9A815A]" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className="text-xs text-[#4C6469]">
                          Auto-crops square &amp; optimizes cleanly so fellow collectors see clear details.
                        </p>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            void handlePhotoUpload(e.target.files?.[0]);
                            e.target.value = '';
                          }}
                          className="sr-only"
                        />
                        <button
                          type="button"
                          disabled={photoCompressing}
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#92400E] px-4 py-2 text-xs font-bold text-white hover:bg-[#78350F] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                        >
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {photoCompressing
                              ? 'Optimizing…'
                              : form.imageUrl
                                ? 'Replace Photo'
                                : 'Take / Pick Photo'}
                          </span>
                        </button>
                        {photoStatus && (
                          <p className="font-mono text-[11px] text-emerald-700">{photoStatus}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="guest-duck-title" className="block text-xs font-bold text-[#143036]">
                      Duck Name *
                    </label>
                    <input
                      id="guest-duck-title"
                      type="text"
                      required
                      maxLength={80}
                      value={form.title}
                      onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g., Target Bullseye Pumpkin Latte Duck"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="guest-duck-store" className="block text-xs font-bold text-[#143036]">
                      Retail Store Found *
                    </label>
                    <input
                      id="guest-duck-store"
                      type="text"
                      required
                      maxLength={60}
                      value={form.retailStoreFound}
                      onChange={(e) => setForm((p) => ({ ...p, retailStoreFound: e.target.value }))}
                      placeholder="e.g., Target Bullseye, Five Below, Cracker Barrel, Buc-ee's"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <span className="block text-xs font-bold text-[#143036]">Quantity Available</span>
                      <div className="mt-1.5 flex items-center overflow-hidden rounded-xl border border-[#D4C7AD] bg-white">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            setForm((p) => ({ ...p, qtyAvailable: Math.max(1, p.qtyAvailable - 1) }))
                          }
                          className="inline-flex h-[44px] w-11 items-center justify-center text-[#143036] hover:bg-[#FAF6EE] cursor-pointer"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={99}
                          aria-label="Quantity available"
                          value={form.qtyAvailable}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              qtyAvailable: Math.max(
                                1,
                                Math.min(99, Number.parseInt(e.target.value || '1', 10) || 1)
                              ),
                            }))
                          }
                          className="w-full bg-transparent text-center font-mono text-base font-bold tabular-nums text-[#143036] focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            setForm((p) => ({ ...p, qtyAvailable: Math.min(99, p.qtyAvailable + 1) }))
                          }
                          className="inline-flex h-[44px] w-11 items-center justify-center text-[#143036] hover:bg-[#FAF6EE] cursor-pointer"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="guest-duck-price" className="block text-xs font-bold text-[#143036]">
                        Asking Price ($ USD each) *
                      </label>
                      <input
                        id="guest-duck-price"
                        type="number"
                        inputMode="decimal"
                        step="0.01"
                        min="0.01"
                        max="999.99"
                        required
                        value={form.priceText}
                        onChange={(e) => setForm((p) => ({ ...p, priceText: e.target.value }))}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 font-mono text-base font-bold tabular-nums text-[#143036] focus:border-[#92400E] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* City & State Only — Privacy Rule */}
                  <div className="rounded-xl border border-[#E5DAC2] bg-white p-3.5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#92400E]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Location Shown Publicly (City &amp; State Only — Never Street Address)</span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-7">
                        <label htmlFor="guest-city" className="block text-xs font-semibold text-[#143036]">
                          City *
                        </label>
                        <input
                          id="guest-city"
                          type="text"
                          required
                          maxLength={60}
                          value={form.city}
                          onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                          placeholder="Tucson"
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2 text-base text-[#143036] focus:border-[#92400E] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label htmlFor="guest-state" className="block text-xs font-semibold text-[#143036]">
                          State *
                        </label>
                        <select
                          id="guest-state"
                          required
                          value={form.state}
                          onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2 text-base text-[#143036] focus:border-[#92400E] focus:bg-white focus:outline-none"
                        >
                          <option value="">State…</option>
                          {US_STATES.map((st) => (
                            <option key={st.code} value={st.code}>
                              {st.code} — {st.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="guest-desc" className="text-xs font-bold text-[#143036]">
                        Short Note for Fellow Collectors *
                      </label>
                      <span className="font-mono text-[11px] tabular-nums text-[#5A7175]">
                        {form.description.length}/160
                      </span>
                    </div>
                    <textarea
                      id="guest-desc"
                      rows={3}
                      maxLength={160}
                      required
                      value={form.description}
                      onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                      placeholder="Condition, tags, smoke-free home, or ducks you'd love to trade for..."
                      className="mt-1.5 w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="rounded-xl border border-[#DFC48F] bg-amber-50/70 p-3.5 text-xs leading-relaxed text-[#5C3A08]">
                    <p className="font-bold text-[#3D2504]">
                      Private Email Protection
                    </p>
                    <p className="mt-0.5">
                      Kept private—never shown publicly; used only to deliver structured buyer inquiries.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="guest-email" className="block text-xs font-bold text-[#143036]">
                      Private Contact Email *
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      required
                      value={form.privateEmail}
                      onChange={(e) => setForm((p) => ({ ...p, privateEmail: e.target.value }))}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                    />
                    <p className="mt-1 text-[11px] text-[#5A7175]">
                      Kept private—never shown publicly; used only to deliver structured buyer inquiries.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="guest-fb" className="block text-xs font-bold text-[#143036]">
                      Facebook Name *
                    </label>
                    <input
                      id="guest-fb"
                      type="text"
                      required
                      maxLength={80}
                      value={form.facebookName}
                      onChange={(e) => setForm((p) => ({ ...p, facebookName: e.target.value }))}
                      placeholder="e.g., Alex M. (Southwest Rubber Duck Group)"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#92400E] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 rounded-xl border border-[#DFD5BE] bg-white p-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.openToSandra}
                      onChange={(e) => setForm((p) => ({ ...p, openToSandra: e.target.checked }))}
                      className="mt-0.5 h-4 w-4 accent-[#0E4B52] shrink-0"
                    />
                    <span className="text-xs font-semibold leading-relaxed text-[#143036]">
                      Check here if you&rsquo;d love Sandra to consider buying/trading for this duck!
                    </span>
                  </label>

                  <label className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={form.agreedToCaveat}
                      onChange={(e) => setForm((p) => ({ ...p, agreedToCaveat: e.target.checked }))}
                      className="mt-0.5 h-4 w-4 accent-[#92400E] shrink-0"
                    />
                    <span className="text-xs leading-relaxed text-[#4E2E06]">
                      <strong className="inline-flex items-center gap-1 text-[#3D2103]">
                        <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Required Agreement:
                      </strong>{' '}
                      I understand this is an unverified Neighborly Trading Board post. I am solely
                      responsible for item accuracy, communication, and fulfillment, and neither
                      Sandra&rsquo;s Duck Pond &amp; Trading Post nor Unbroken Press LLC guarantees
                      or mediates independent member-to-member transactions.
                    </span>
                  </label>
                </>
              )}

              {error && (
                <p
                  className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                  role="alert"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <div className="flex items-center justify-between gap-2.5 pt-2">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s));
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4C7AD] bg-white px-4 py-2 text-sm font-semibold text-[#143036] hover:border-[#92400E] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#D4C7AD] bg-white px-4 py-2 text-sm font-semibold text-[#143036] hover:border-[#92400E] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    disabled={photoCompressing}
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#92400E] px-6 py-2 text-sm font-bold text-white hover:bg-[#78350F] disabled:opacity-60 cursor-pointer"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#F4A91E] px-5 py-2 text-sm font-bold text-[#143036] hover:bg-[#E59912] disabled:opacity-60 cursor-pointer"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Posting…' : 'Post to Neighborly Trading Board'}</span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
