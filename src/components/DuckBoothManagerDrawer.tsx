/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Edit3,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import {
  compressDuckPhotoFile,
  DUCK_CATEGORIES,
  DUCK_HOUSE_API_URL,
  DUCK_WEIGHT_TIERS,
  DuckCategory,
  DuckListing,
  DuckWeightTierId,
  formatDuckUsd,
  getWeightTierShortLabel,
  syncLiveDuckAdminMutation,
} from '../data/duckHouseData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckBoothManagerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  ducks: DuckListing[];
  onSaveDuck: (duck: DuckListing, isEdit: boolean) => void;
  onAdjustStock: (duckId: string, nextQty: number) => void;
  onDeleteDuck: (duckId: string) => void;
  onResetSamples: () => void;
}

interface DuckFormState {
  id: string | null;
  title: string;
  category: DuckCategory;
  qtyAvailable: number;
  priceText: string;
  weightTier: DuckWeightTierId;
  customWeightText: string;
  description: string;
  imageUrl: string;
}

const INITIAL_FORM: DuckFormState = {
  id: null,
  title: '',
  category: 'Target / Bullseye',
  qtyAvailable: 1,
  priceText: '4.50',
  weightTier: 'standard',
  customWeightText: '3.0',
  description: '',
  imageUrl: '',
};

export const DuckBoothManagerDrawer: React.FC<DuckBoothManagerDrawerProps> = ({
  isOpen,
  onClose,
  ducks,
  onSaveDuck,
  onAdjustStock,
  onDeleteDuck,
  onResetSamples,
}) => {
  const isLiveBackend = Boolean(DUCK_HOUSE_API_URL);

  // Kept strictly in React memory — never persisted to localStorage/sessionStorage
  const [adminToken, setAdminToken] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [authError, setAuthError] = useState('');

  const [form, setForm] = useState<DuckFormState>(INITIAL_FORM);
  const [photoStatus, setPhotoStatus] = useState('');
  const [photoCompressing, setPhotoCompressing] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [formError, setFormError] = useState('');
  const [saveNotice, setSaveNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formTopRef = useRef<HTMLDivElement | null>(null);

  const isUnlocked = isLiveBackend ? Boolean(adminToken) : previewUnlocked;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleUnlockLive = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passcodeInput.trim();
    if (!trimmed) {
      setAuthError('Enter Sandra’s booth passcode to unlock live inventory controls.');
      return;
    }
    setAuthError('');
    setAdminToken(trimmed);
    setPasscodeInput('');
  };

  const handleLockBooth = () => {
    setAdminToken('');
    setPreviewUnlocked(false);
    setPasscodeInput('');
    setAuthError('');
    setForm(INITIAL_FORM);
    setPhotoStatus('');
    setFormError('');
  };

  const processSelectedFile = async (file: File | undefined) => {
    if (!file) return;
    setPhotoCompressing(true);
    setFormError('');
    setPhotoStatus('Compressing & center-cropping photo…');
    try {
      const result = await compressDuckPhotoFile(file);
      setForm((prev) => ({ ...prev, imageUrl: result.dataUrl }));
      setPhotoStatus(`Ready · ${result.width}×${result.height}px (${result.approxKb} KB)`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to process photo.');
      setPhotoStatus('');
    } finally {
      setPhotoCompressing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    void processSelectedFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    void processSelectedFile(file);
  };

  const handleTierSelect = (tierId: DuckWeightTierId) => {
    const tierObj = DUCK_WEIGHT_TIERS.find((t) => t.id === tierId);
    setForm((prev) => ({
      ...prev,
      weightTier: tierId,
      customWeightText:
        tierId === 'custom'
          ? prev.customWeightText
          : String(tierObj ? tierObj.defaultOz : 3.0),
    }));
  };

  const handleStartEdit = (duck: DuckListing) => {
    setForm({
      id: duck.id,
      title: duck.title,
      category: duck.category,
      qtyAvailable: duck.qtyAvailable,
      priceText: duck.price.toFixed(2),
      weightTier: duck.weightTier,
      customWeightText: duck.weightOz.toFixed(1),
      description: duck.description,
      imageUrl: duck.imageUrl,
    });
    setPhotoStatus(duck.imageUrl ? 'Existing photo loaded — tap to replace' : '');
    setFormError('');
    setSaveNotice('');
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCancelEdit = () => {
    setForm(INITIAL_FORM);
    setPhotoStatus('');
    setFormError('');
  };

  const handleSubmitDuck = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSaveNotice('');

    const cleanTitle = form.title.trim();
    if (!cleanTitle) {
      setFormError('Please enter a Duck Name / Title.');
      return;
    }

    const parsedPrice = Number.parseFloat(form.priceText);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0.5 || parsedPrice > 999.99) {
      setFormError('Enter an asking price between $0.50 and $999.99.');
      return;
    }

    const tierDefault =
      DUCK_WEIGHT_TIERS.find((t) => t.id === form.weightTier)?.defaultOz ?? 3.0;
    const parsedWeight =
      form.weightTier === 'custom'
        ? Number.parseFloat(form.customWeightText)
        : tierDefault;

    if (!Number.isFinite(parsedWeight) || parsedWeight < 0.5 || parsedWeight > 160) {
      setFormError('Enter a valid duck weight between 0.5 oz and 160 oz.');
      return;
    }

    const cleanDesc = form.description.trim().slice(0, 160);
    if (!cleanDesc) {
      setFormError('Add a short collector description (condition, store find, or series note).');
      return;
    }

    const isEdit = Boolean(form.id);
    const nextListing: DuckListing = {
      id: form.id || `duck-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: cleanTitle,
      category: form.category,
      price: Math.round(parsedPrice * 100) / 100,
      qtyAvailable: Math.max(0, Math.min(99, Math.floor(form.qtyAvailable))),
      weightTier: form.weightTier,
      weightOz: Math.round(parsedWeight * 10) / 10,
      description: cleanDesc,
      imageUrl: form.imageUrl,
      isStarterDemo: false,
      createdAt: new Date().toISOString(),
    };

    setSaving(true);
    try {
      if (isLiveBackend) {
        const res = await syncLiveDuckAdminMutation(
          isEdit ? 'PATCH' : 'POST',
          isEdit ? `/inventory/${encodeURIComponent(nextListing.id)}` : '/inventory',
          adminToken,
          nextListing
        );
        if (!res.ok) {
          setFormError(res.error || 'Could not save listing.');
          return;
        }
        onSaveDuck(res.duck || nextListing, isEdit);
      } else {
        onSaveDuck(nextListing, isEdit);
      }

      setForm(INITIAL_FORM);
      setPhotoStatus('');
      setSaveNotice(
        isEdit
          ? `Updated "${nextListing.title}" in the Trading House.`
          : `Posted "${nextListing.title}" to the Trading House!`
      );
    } finally {
      setSaving(false);
    }
  };

  const handleQuickQty = async (duck: DuckListing, delta: number) => {
    const nextQty = Math.max(0, Math.min(99, duck.qtyAvailable + delta));
    if (nextQty === duck.qtyAvailable) return;
    if (isLiveBackend) {
      const res = await syncLiveDuckAdminMutation(
        'PATCH',
        `/inventory/${encodeURIComponent(duck.id)}`,
        adminToken,
        { qtyAvailable: nextQty }
      );
      if (!res.ok) {
        setFormError(res.error || 'Unable to update quantity.');
        return;
      }
    }
    onAdjustStock(duck.id, nextQty);
  };

  const handleMarkSoldOut = async (duck: DuckListing) => {
    if (duck.qtyAvailable === 0) return;
    if (isLiveBackend) {
      const res = await syncLiveDuckAdminMutation(
        'PATCH',
        `/inventory/${encodeURIComponent(duck.id)}`,
        adminToken,
        { qtyAvailable: 0 }
      );
      if (!res.ok) {
        setFormError(res.error || 'Unable to mark sold out.');
        return;
      }
    }
    onAdjustStock(duck.id, 0);
  };

  const handleRemove = async (duck: DuckListing) => {
    if (isLiveBackend) {
      const res = await syncLiveDuckAdminMutation(
        'DELETE',
        `/inventory/${encodeURIComponent(duck.id)}`,
        adminToken
      );
      if (!res.ok) {
        setFormError(res.error || 'Unable to delete listing.');
        return;
      }
    }
    onDeleteDuck(duck.id);
    if (form.id === duck.id) {
      setForm(INITIAL_FORM);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0A2529]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booth-manager-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col bg-[#FAF6EE] text-[#143036] shadow-2xl border-l border-[#DFD5BE]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DFD5BE] bg-[#0E4B52] px-5 py-4 text-white">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#FCD475]">
              {isLiveBackend ? 'Live Backend Connected' : 'Local Preview Mode'}
            </p>
            <h2
              id="booth-manager-title"
              className="truncate font-display text-xl font-bold tracking-tight text-white"
            >
              Sandra&rsquo;s Booth Manager
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isUnlocked && (
              <button
                type="button"
                onClick={handleLockBooth}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lock</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Booth Manager"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {!isUnlocked ? (
            <div className="rounded-xl border border-[#DFD5BE] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E4B52]/10 text-[#0E4B52]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#143036]">
                    Booth Inventory Access
                  </h3>
                  <p className="text-xs text-[#4C6469]">
                    Upload phone photos, update quantities, and manage listings in seconds.
                  </p>
                </div>
              </div>

              {isLiveBackend ? (
                <form onSubmit={handleUnlockLive} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="sandra-passcode"
                      className="block text-xs font-semibold text-[#143036]"
                    >
                      Sandra&rsquo;s Admin Passcode
                    </label>
                    <input
                      id="sandra-passcode"
                      type="password"
                      autoComplete="current-password"
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="Enter backend-verified passcode"
                      className="mt-1.5 w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:outline-none"
                    />
                    <p className="mt-1.5 text-xs text-[#5A7175]">
                      Sent securely via Authorization header to your Duck House API and kept only in memory for this session.
                    </p>
                  </div>
                  {authError && (
                    <p className="text-xs font-semibold text-rose-700" role="alert">
                      {authError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E4B52] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#09383E] cursor-pointer"
                  >
                    <Unlock className="h-4 w-4" aria-hidden="true" />
                    <span>Unlock Live Booth</span>
                  </button>
                </form>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="rounded-lg border border-[#E8CE90] bg-[#FFF8E6] p-4 text-xs leading-relaxed text-[#5C430C]">
                    <p className="font-semibold text-[#3D2B05]">
                      Preview Mode Active (No Backend URL Connected Yet)
                    </p>
                    <p className="mt-1">
                      Changes save directly to your browser so you and Sandra can test snapping photos, posting ducks, and managing stock right now. Once{' '}
                      <span className="font-mono">VITE_DUCK_HOUSE_API_URL</span> is set, this gate switches automatically to server-verified passcode authentication.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewUnlocked(true)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F4A91E] px-4 py-2.5 text-sm font-bold text-[#143036] transition-colors hover:bg-[#E59912] cursor-pointer"
                  >
                    <Unlock className="h-4 w-4" aria-hidden="true" />
                    <span>Enable Preview Mode &amp; Open Manager</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <div ref={formTopRef} />
              {/* Add / Edit Duck Form */}
              <form
                onSubmit={handleSubmitDuck}
                className="rounded-xl border border-[#DFD5BE] bg-white p-5 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#143036]">
                    {form.id ? 'Edit Duck Listing' : 'Post a New Duck'}
                  </h3>
                  {form.id && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="text-xs font-semibold text-[#0E4B52] underline underline-offset-4 hover:text-[#09363C] cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {/* Photo Uploader */}
                <div>
                  <span className="block text-xs font-semibold text-[#143036]">
                    Duck Photo (Snap from Phone or Choose Library)
                  </span>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    className={`mt-1.5 flex flex-col items-center gap-3 rounded-xl border-2 border-dashed p-4 text-center transition-colors sm:flex-row sm:text-left ${
                      isDragOver
                        ? 'border-[#0E4B52] bg-[#0E4B52]/5'
                        : 'border-[#D4C7AD] bg-[#FAF6EE]/80'
                    }`}
                  >
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-[#DFD5BE] bg-white flex items-center justify-center">
                      {form.imageUrl ? (
                        <img
                          src={resolveAssetUrl(form.imageUrl)}
                          alt="Duck upload preview"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Camera className="h-7 w-7 text-[#8FA1A4]" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <p className="text-xs text-[#4C6469]">
                        Auto-crops square &amp; optimizes up to 900×900px so phone photos post fast.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                        <button
                          type="button"
                          disabled={photoCompressing}
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0E4B52] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#09363C] disabled:opacity-60 cursor-pointer whitespace-nowrap"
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
                        {form.imageUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              setForm((prev) => ({ ...prev, imageUrl: '' }));
                              setPhotoStatus('');
                            }}
                            className="text-xs font-medium text-[#5A7175] hover:text-rose-700 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      {photoStatus && (
                        <p className="font-mono text-[11px] text-emerald-700">{photoStatus}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Duck Title */}
                <div>
                  <label
                    htmlFor="duck-title-input"
                    className="block text-xs font-semibold text-[#143036]"
                  >
                    Duck Name / Title *
                  </label>
                  <input
                    id="duck-title-input"
                    type="text"
                    required
                    maxLength={80}
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Target Bullseye Summer Lifeguard Duck"
                    className="mt-1.5 w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Category + Price + Quantity Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor="duck-category-select"
                      className="block text-xs font-semibold text-[#143036]"
                    >
                      Category / Find Source
                    </label>
                    <select
                      id="duck-category-select"
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          category: e.target.value as DuckCategory,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
                    >
                      {DUCK_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="duck-price-input"
                      className="block text-xs font-semibold text-[#143036]"
                    >
                      Price ($ USD) *
                    </label>
                    <input
                      id="duck-price-input"
                      type="number"
                      step="0.25"
                      min="0.50"
                      max="999.99"
                      required
                      value={form.priceText}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, priceText: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2.5 font-mono text-sm tabular-nums text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <span className="block text-xs font-semibold text-[#143036]">
                      Number Available
                    </span>
                    <div className="mt-1.5 flex items-center overflow-hidden rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60">
                      <button
                        type="button"
                        aria-label="Decrease available quantity"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            qtyAvailable: Math.max(0, prev.qtyAvailable - 1),
                          }))
                        }
                        className="inline-flex h-[42px] w-10 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] cursor-pointer"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={99}
                        aria-label="Number available"
                        value={form.qtyAvailable}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            qtyAvailable: Math.max(
                              0,
                              Math.min(99, Number.parseInt(e.target.value || '0', 10) || 0)
                            ),
                          }))
                        }
                        className="w-full bg-transparent text-center font-mono text-sm font-semibold tabular-nums text-[#143036] focus:outline-none"
                      />
                      <button
                        type="button"
                        aria-label="Increase available quantity"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            qtyAvailable: Math.min(99, prev.qtyAvailable + 1),
                          }))
                        }
                        className="inline-flex h-[42px] w-10 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] cursor-pointer"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Weight Tier for Shipping */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className={form.weightTier === 'custom' ? 'sm:col-span-8' : 'sm:col-span-12'}>
                    <label
                      htmlFor="duck-weight-tier"
                      className="block text-xs font-semibold text-[#143036]"
                    >
                      Duck Weight Tier for Shipping
                    </label>
                    <select
                      id="duck-weight-tier"
                      value={form.weightTier}
                      onChange={(e) => handleTierSelect(e.target.value as DuckWeightTierId)}
                      className="mt-1.5 w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2.5 text-sm text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
                    >
                      {DUCK_WEIGHT_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {form.weightTier === 'custom' && (
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="duck-custom-oz"
                        className="block text-xs font-semibold text-[#143036]"
                      >
                        Weight (oz)
                      </label>
                      <input
                        id="duck-custom-oz"
                        type="number"
                        step="0.1"
                        min="0.5"
                        max="160"
                        value={form.customWeightText}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, customWeightText: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3 py-2.5 font-mono text-sm tabular-nums text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Collector Description (160 chars) */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="duck-desc-input"
                      className="text-xs font-semibold text-[#143036]"
                    >
                      Small Collector Description *
                    </label>
                    <span className="font-mono text-[11px] tabular-nums text-[#5A7175]">
                      {form.description.length}/160
                    </span>
                  </div>
                  <textarea
                    id="duck-desc-input"
                    rows={3}
                    maxLength={160}
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, description: e.target.value }))
                    }
                    placeholder="Condition, tag status, series year, or fun details collectors love..."
                    className="mt-1.5 w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
                  />
                </div>

                {formError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800" role="alert">
                    {formError}
                  </p>
                )}

                {saveNotice && (
                  <p className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{saveNotice}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving || photoCompressing}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] transition-colors hover:bg-[#E59912] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {saving
                      ? 'Saving…'
                      : form.id
                        ? 'Save Duck Changes'
                        : 'Post Duck to Trading House'}
                  </span>
                </button>
              </form>

              {/* Quick Inventory List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#143036]">
                      Current Shelf Inventory ({ducks.length})
                    </h3>
                    <p className="text-xs text-[#5A7175]">
                      1-tap stock updates, quick edits, or mark claimed ducks sold out.
                    </p>
                  </div>
                  {!isLiveBackend && (
                    <button
                      type="button"
                      onClick={onResetSamples}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#D4C7AD] bg-white px-2.5 py-1 text-xs font-medium text-[#4C6469] hover:border-[#0E4B52] hover:text-[#0E4B52] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset Samples</span>
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {ducks.map((duck) => (
                    <div
                      key={duck.id}
                      className="flex flex-col gap-3 rounded-xl border border-[#DFD5BE] bg-white p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#E7DEC9] bg-[#FAF6EE]">
                          {duck.imageUrl ? (
                            <img
                              src={resolveAssetUrl(duck.imageUrl)}
                              alt={duck.title}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-[#8FA1A4]">
                              No Photo
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#143036]">
                            {duck.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5A7175] tabular-nums">
                            <span className="font-mono font-semibold text-[#0E4B52]">
                              {formatDuckUsd(duck.price)}
                            </span>
                            {' · '}
                            <span>{duck.category}</span>
                            {' · '}
                            <span>
                              {getWeightTierShortLabel(duck.weightTier)} ({duck.weightOz.toFixed(1)} oz)
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                        {/* Quick Stock Stepper */}
                        <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]">
                          <button
                            type="button"
                            onClick={() => void handleQuickQty(duck, -1)}
                            disabled={duck.qtyAvailable <= 0}
                            aria-label={`Decrease stock for ${duck.title}`}
                            className="inline-flex h-9 w-8 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2.25rem] text-center font-mono text-xs font-bold tabular-nums text-[#143036]">
                            {duck.qtyAvailable}
                          </span>
                          <button
                            type="button"
                            onClick={() => void handleQuickQty(duck, 1)}
                            disabled={duck.qtyAvailable >= 99}
                            aria-label={`Increase stock for ${duck.title}`}
                            className="inline-flex h-9 w-8 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(duck)}
                            aria-label={`Edit ${duck.title}`}
                            className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#D4C7AD] bg-white px-2.5 text-xs font-semibold text-[#143036] hover:border-[#0E4B52] hover:text-[#0E4B52] cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>

                          {duck.qtyAvailable > 0 && (
                            <button
                              type="button"
                              onClick={() => void handleMarkSoldOut(duck)}
                              className="inline-flex h-9 items-center rounded-lg border border-amber-300 bg-amber-50 px-2.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                            >
                              Sold Out
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => void handleRemove(duck)}
                            aria-label={`Delete ${duck.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
