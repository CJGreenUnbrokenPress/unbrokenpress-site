/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Minus,
  Pin,
  Plus,
  Ruler,
  Scale,
  Smartphone,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import {
  compressDuckPhotoFile,
  deleteLiveShelfDuck,
  DUCK_CATEGORIES,
  DUCK_DEFAULT_SPECS,
  DUCK_SHIPPING_PRESETS,
  DuckCategory,
  DuckHouseBootstrapPayload,
  DuckListing,
  DuckWeightTierId,
  formatDimensionsCompact,
  formatDuckUsd,
  GuestDuckListing,
  moderateLiveGuestFind,
  moderateLivePondItem,
  saveLiveShelfDuck,
  verifyDuckAdminPasscode,
} from '../data/duckHouseData';
import {
  clearInMemoryHostSession,
  DuckPondPost,
  getInMemoryHostSession,
  setInMemoryHostSession,
  subscribeHostSession,
} from '../data/duckPondData';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckBoothManagerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  ducks: DuckListing[];
  guestDucks: GuestDuckListing[];
  pondPosts?: DuckPondPost[];
  initialTab?: 'shelf' | 'moderation' | 'pond';
  onApplyBootstrap?: (bootstrap: DuckHouseBootstrapPayload) => void;
  onSaveDuck: (duck: DuckListing, isEdit: boolean) => void;
  onAdjustStock: (duckId: string, nextQty: number) => void;
  onDeleteDuck: (duckId: string) => void;
  onToggleApproveGuestDuck: (guestId: string, approved: boolean) => void;
  onToggleClaimedGuestDuck?: (guestId: string, claimed: boolean) => void;
  onDeleteGuestDuck: (guestId: string) => void;
  onTogglePinPondPost?: (postId: string) => void;
  onDeletePondPost?: (postId: string) => void;
}

interface DuckFormState {
  id: string | null;
  title: string;
  category: DuckCategory;
  qtyAvailable: number;
  priceText: string;
  weightTier: DuckWeightTierId;
  weightOzText: string;
  lengthInText: string;
  widthInText: string;
  heightInText: string;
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
  weightOzText: String(DUCK_DEFAULT_SPECS.weightOz),
  lengthInText: String(DUCK_DEFAULT_SPECS.lengthIn),
  widthInText: String(DUCK_DEFAULT_SPECS.widthIn),
  heightInText: String(DUCK_DEFAULT_SPECS.heightIn),
  description: '',
  imageUrl: '',
};

const QUICK_PRICE_SUGGESTIONS = ['1.00', '3.50', '4.50', '5.00', '6.50', '8.00', '12.00'];

export const DuckBoothManagerDrawer: React.FC<DuckBoothManagerDrawerProps> = ({
  isOpen,
  onClose,
  ducks,
  guestDucks,
  pondPosts = [],
  initialTab = 'shelf',
  onApplyBootstrap,
  onSaveDuck,
  onAdjustStock,
  onDeleteDuck,
  onToggleApproveGuestDuck,
  onToggleClaimedGuestDuck,
  onDeleteGuestDuck,
  onTogglePinPondPost,
  onDeletePondPost,
}) => {
  // Persisted strictly in tab-scoped sessionStorage (wipes when tab closes; never localStorage)
  const [adminToken, setAdminToken] = useState(() => getInMemoryHostSession().adminToken);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [verifyingAuth, setVerifyingAuth] = useState(false);
  const [authError, setAuthError] = useState('');
  const [homeTipOpen, setHomeTipOpen] = useState(false);

  const [drawerTab, setDrawerTab] = useState<'shelf' | 'moderation' | 'pond'>(initialTab);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<DuckFormState>(INITIAL_FORM);
  const [photoStatus, setPhotoStatus] = useState('');
  const [photoCompressing, setPhotoCompressing] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [formError, setFormError] = useState('');
  const [saveNotice, setSaveNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formTopRef = useRef<HTMLDivElement | null>(null);

  const isUnlocked = Boolean(adminToken);
  const isEditingExisting = Boolean(form.id);

  useEffect(() => {
    return subscribeHostSession(() => {
      const next = getInMemoryHostSession();
      setAdminToken(next.adminToken);
    });
  }, []);

  useEffect(() => {
    if (isOpen) {
      setDrawerTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleUnlockLive = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passcodeInput.trim();
    if (!trimmed) {
      setAuthError('Enter Sandra’s booth passcode to unlock live inventory controls.');
      return;
    }
    setAuthError('');
    setVerifyingAuth(true);
    try {
      const res = await verifyDuckAdminPasscode(trimmed);
      if (!res.ok) {
        setAuthError(res.error || 'Passcode not recognized. Please try again.');
        return;
      }
      setInMemoryHostSession({ adminToken: trimmed });
      setPasscodeInput('');
    } finally {
      setVerifyingAuth(false);
    }
  };

  const handleLockBooth = () => {
    clearInMemoryHostSession();
    setPasscodeInput('');
    setAuthError('');
    setForm(INITIAL_FORM);
    setWizardStep(1);
    setPhotoStatus('');
    setFormError('');
    setSaveNotice('');
  };

  const handleFillTestDuck = () => {
    setForm({
      id: null,
      title: "Sandra's $1.00 Test Duck",
      category: 'Rare & Special',
      qtyAvailable: 5,
      priceText: '1.00',
      weightTier: 'standard',
      weightOzText: String(DUCK_DEFAULT_SPECS.weightOz),
      lengthInText: String(DUCK_DEFAULT_SPECS.lengthIn),
      widthInText: String(DUCK_DEFAULT_SPECS.widthIn),
      heightInText: String(DUCK_DEFAULT_SPECS.heightIn),
      description:
        'Live $1.00 checkout & Shippo shipping test duck — safe to delete in 1 tap anytime!',
      imageUrl: '/src/assets/images/duck_rare_golden_crown_1796560987209.jpg',
    });
    setPhotoStatus('Sample golden duck image attached');
    setFormError('');
    setSaveNotice('$1.00 Test Duck filled! Tap "Post Duck to Verified Shelf" below to publish it.');
    setWizardStep(4);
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

  const handleApplyPreset = (presetId: Exclude<DuckWeightTierId, 'custom'>) => {
    const preset = DUCK_SHIPPING_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      weightTier: preset.id,
      weightOzText: String(preset.weightOz),
      lengthInText: String(preset.lengthIn),
      widthInText: String(preset.widthIn),
      heightInText: String(preset.heightIn),
    }));
  };

  const handleManualSpecChange = (
    field: 'weightOzText' | 'lengthInText' | 'widthInText' | 'heightInText',
    val: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: val,
      weightTier: 'custom',
    }));
  };

  const handleStartEdit = (duck: DuckListing) => {
    setDrawerTab('shelf');
    setForm({
      id: duck.id,
      title: duck.title,
      category: duck.category,
      qtyAvailable: duck.qtyAvailable,
      priceText: duck.price.toFixed(2),
      weightTier: duck.weightTier,
      weightOzText: String(duck.weightOz),
      lengthInText: String(duck.lengthIn),
      widthInText: String(duck.widthIn),
      heightInText: String(duck.heightIn),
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
    setWizardStep(1);
    setPhotoStatus('');
    setFormError('');
  };

  const validateStep = (stepNum: 1 | 2 | 3 | 4): boolean => {
    setFormError('');
    if (stepNum === 1) {
      if (!form.title.trim()) {
        setFormError('Please enter a Duck Name before moving to Step 2.');
        return false;
      }
      return true;
    }
    if (stepNum === 2) {
      if (!form.description.trim()) {
        setFormError('Add a short collector note (condition, store find, or fun detail).');
        return false;
      }
      return true;
    }
    if (stepNum === 3) {
      const parsedPrice = Number.parseFloat(form.priceText);
      if (!Number.isFinite(parsedPrice) || parsedPrice < 0.01 || parsedPrice > 999.99) {
        setFormError('Enter an asking price between $0.01 and $999.99.');
        return false;
      }
      return true;
    }
    const w = Number.parseFloat(form.weightOzText);
    const l = Number.parseFloat(form.lengthInText);
    const wi = Number.parseFloat(form.widthInText);
    const h = Number.parseFloat(form.heightInText);
    if (!Number.isFinite(w) || w < 0.01 || w > 160) {
      setFormError('Enter a valid weight between 0.01 oz and 160 oz.');
      return false;
    }
    if (
      !Number.isFinite(l) ||
      l < 0.01 ||
      l > 36 ||
      !Number.isFinite(wi) ||
      wi < 0.01 ||
      wi > 36 ||
      !Number.isFinite(h) ||
      h < 0.01 ||
      h > 36
    ) {
      setFormError('Enter realistic dimensions (Length, Width, and Height between 0.01" and 36").');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (!validateStep(wizardStep)) return;
    setWizardStep((prev) => (prev < 4 ? ((prev + 1) as 1 | 2 | 3 | 4) : prev));
  };

  const handleSubmitDuck = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSaveNotice('');

    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) {
      return;
    }

    const parsedPrice = Math.round(Number(form.priceText) * 100) / 100;
    const parsedWeight = Math.round(Number(form.weightOzText) * 100) / 100;
    const parsedL = Math.round(Number(form.lengthInText) * 100) / 100;
    const parsedW = Math.round(Number(form.widthInText) * 100) / 100;
    const parsedH = Math.round(Number(form.heightInText) * 100) / 100;

    const isEdit = Boolean(form.id);
    const existingDuck = isEdit ? ducks.find((d) => d.id === form.id) : undefined;
    const nextListing: DuckListing = {
      id: form.id || `duck_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: form.title.trim().slice(0, 80),
      category: form.category,
      price: parsedPrice,
      qtyAvailable: Math.max(0, Math.min(99, Math.floor(form.qtyAvailable))),
      weightTier: form.weightTier,
      weightOz: parsedWeight,
      lengthIn: parsedL,
      widthIn: parsedW,
      heightIn: parsedH,
      description: form.description.trim().slice(0, 160),
      imageUrl: form.imageUrl,
      createdAt: existingDuck?.createdAt || new Date().toISOString(),
    };

    setSaving(true);
    try {
      const res = await saveLiveShelfDuck(adminToken, nextListing);
      if (!res.ok) {
        setFormError(res.error || 'Could not save listing to live shelf.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onSaveDuck(res.duck || nextListing, isEdit);
      }

      setForm(INITIAL_FORM);
      setWizardStep(1);
      setPhotoStatus('');
      setSaveNotice(
        isEdit
          ? `Saved live updates for "${nextListing.title}".`
          : `Posted "${nextListing.title}" live to Sandra's Verified Shelf!`
      );
    } finally {
      setSaving(false);
    }
  };

  const handleQuickQty = async (duck: DuckListing, delta: number) => {
    const nextQty = Math.max(0, Math.min(99, duck.qtyAvailable + delta));
    if (nextQty === duck.qtyAvailable) return;
    setFormError('');
    setBusyId(duck.id);
    try {
      const res = await saveLiveShelfDuck(adminToken, { ...duck, qtyAvailable: nextQty });
      if (!res.ok) {
        setFormError(res.error || 'Unable to update live quantity.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onAdjustStock(duck.id, nextQty);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleMarkSoldOut = async (duck: DuckListing) => {
    if (duck.qtyAvailable === 0) return;
    setFormError('');
    setBusyId(duck.id);
    try {
      const res = await saveLiveShelfDuck(adminToken, { ...duck, qtyAvailable: 0 });
      if (!res.ok) {
        setFormError(res.error || 'Unable to mark sold out.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onAdjustStock(duck.id, 0);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (duck: DuckListing) => {
    setFormError('');
    setBusyId(duck.id);
    try {
      const res = await deleteLiveShelfDuck(adminToken, duck.id);
      if (!res.ok) {
        setFormError(res.error || 'Unable to delete listing.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onDeleteDuck(duck.id);
      }
      if (form.id === duck.id) {
        setForm(INITIAL_FORM);
        setWizardStep(1);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleModerateApprove = async (guest: GuestDuckListing) => {
    const nextApproved = !guest.approved;
    setFormError('');
    setBusyId(guest.id);
    try {
      const res = await moderateLiveGuestFind(adminToken, {
        id: guest.id,
        approved: nextApproved,
      });
      if (!res.ok) {
        setFormError(res.error || 'Unable to update guest post visibility.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onToggleApproveGuestDuck(guest.id, nextApproved);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleModerateClaimed = async (guest: GuestDuckListing) => {
    const nextClaimed = !guest.claimed;
    setFormError('');
    setBusyId(guest.id);
    try {
      const res = await moderateLiveGuestFind(adminToken, {
        id: guest.id,
        claimed: nextClaimed,
      });
      if (!res.ok) {
        setFormError(res.error || 'Unable to update claimed status.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onToggleClaimedGuestDuck?.(guest.id, nextClaimed);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleModerateDelete = async (guest: GuestDuckListing) => {
    setFormError('');
    setBusyId(guest.id);
    try {
      const res = await moderateLiveGuestFind(adminToken, {
        id: guest.id,
        remove: true,
      });
      if (!res.ok) {
        setFormError(res.error || 'Unable to remove guest post.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onDeleteGuestDuck(guest.id);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleModeratePondPin = async (post: DuckPondPost) => {
    if (!post.id.startsWith('pond_')) {
      onTogglePinPondPost?.(post.id);
      return;
    }
    setFormError('');
    setBusyId(post.id);
    try {
      const res = await moderateLivePondItem(adminToken, {
        id: post.id,
        pinned: !post.pinned,
      });
      if (!res.ok) {
        setFormError(res.error || 'Unable to update pin state.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onTogglePinPondPost?.(post.id);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleModeratePondDelete = async (post: DuckPondPost) => {
    if (!post.id.startsWith('pond_')) {
      onDeletePondPost?.(post.id);
      return;
    }
    setFormError('');
    setBusyId(post.id);
    try {
      const res = await moderateLivePondItem(adminToken, {
        id: post.id,
        removePost: true,
      });
      if (!res.ok) {
        setFormError(res.error || 'Unable to remove pond post.');
        return;
      }
      if (res.bootstrap && onApplyBootstrap) {
        onApplyBootstrap(res.bootstrap);
      } else {
        onDeletePondPost?.(post.id);
      }
    } finally {
      setBusyId(null);
    }
  };

  const renderTestDuckHelperBanner = () =>
    !isEditingExisting ? (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/80 bg-[#FFF8E6] px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#5C3D0A]">Quick Live Checkout Test</p>
          <p className="text-[11px] text-[#785315]">
            Pre-fill a $1.00 test duck to verify Stripe, PayPal/Venmo &amp; Shippo, then delete in 1 tap.
          </p>
        </div>
        <button
          type="button"
          onClick={handleFillTestDuck}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-[#0E4B52] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#09363C] cursor-pointer whitespace-nowrap"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FCD475]" aria-hidden="true" />
          <span>Fill $1.00 Test Duck</span>
        </button>
      </div>
    ) : null;

  const renderPhotoAndIdentityFields = () => (
    <div className="space-y-4">
      {renderTestDuckHelperBanner()}

      {/* Large Mobile Camera / Photo Library Uploader */}
      <div>
        <span className="block text-xs font-bold text-[#143036]">
          Duck Photo (Phone Camera or Photo Library)
        </span>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={`mt-2 flex flex-col items-center gap-4 rounded-xl border-2 border-dashed p-4 text-center transition-colors sm:flex-row sm:text-left ${
            isDragOver
              ? 'border-[#0E4B52] bg-[#0E4B52]/5'
              : 'border-[#D4C7AD] bg-[#FAF6EE]/80'
          }`}
        >
          <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-[#DFD5BE] bg-white flex items-center justify-center shadow-xs">
            {form.imageUrl ? (
              <img
                src={resolveAssetUrl(form.imageUrl)}
                alt="Duck upload preview"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            ) : (
              <Camera className="h-8 w-8 text-[#8FA1A4]" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-2.5">
            <p className="text-xs leading-relaxed text-[#4C6469]">
              Snap right from your phone camera or pick from your photo library. Auto-crops square &amp; compresses cleanly for Google Sheets!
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0E4B52] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#09363C] disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>
                  {photoCompressing
                    ? 'Optimizing Photo…'
                    : form.imageUrl
                      ? 'Replace Duck Photo'
                      : 'Take / Pick Duck Photo'}
                </span>
              </button>
              {form.imageUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, imageUrl: '' }));
                    setPhotoStatus('');
                  }}
                  className="text-xs font-semibold text-[#5A7175] hover:text-rose-700 cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>
            {photoStatus && (
              <p className="font-mono text-[11px] font-medium text-emerald-700">{photoStatus}</p>
            )}
          </div>
        </div>
      </div>

      {/* Duck Name */}
      <div>
        <label htmlFor="duck-title-input" className="block text-xs font-bold text-[#143036]">
          Duck Name *
        </label>
        <input
          id="duck-title-input"
          type="text"
          required
          maxLength={80}
          value={form.title}
          onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
          placeholder="e.g., Target Bullseye Summer Lifeguard Duck"
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
        />
      </div>

      {/* Category / Retail Store Selector Pills */}
      <div>
        <span className="block text-xs font-bold text-[#143036]">
          Category / Retail Store *
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {DUCK_CATEGORIES.map((cat) => {
            const active = form.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, category: cat }))}
                className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0E4B52] text-white shadow-xs'
                    : 'border border-[#D4C7AD] bg-[#FAF6EE] text-[#143036] hover:border-[#0E4B52]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderStockAndNoteFields = () => (
    <div className="space-y-4">
      <div>
        <span className="block text-sm font-bold text-[#143036]">
          How many do you have available to sell?
        </span>
        <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-[#D4C7AD] bg-[#FAF6EE] p-2">
          <button
            type="button"
            aria-label="Decrease available quantity"
            onClick={() =>
              setForm((prev) => ({
                ...prev,
                qtyAvailable: Math.max(0, prev.qtyAvailable - 1),
              }))
            }
            className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-[#D4C7AD] text-[#143036] hover:bg-[#ECE3CE] cursor-pointer"
          >
            <Minus className="h-5 w-5" aria-hidden="true" />
          </button>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={99}
            aria-label="Quantity available"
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
            className="w-24 bg-transparent text-center font-mono text-2xl font-bold tabular-nums text-[#0E4B52] focus:outline-none"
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
            className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-[#D4C7AD] text-[#143036] hover:bg-[#ECE3CE] cursor-pointer"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="duck-desc-input" className="text-xs font-bold text-[#143036]">
            Short Collector Note *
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
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          placeholder="Condition, tag status, store find, or fun details collectors love..."
          className="mt-1.5 w-full rounded-xl border border-[#D4C7AD] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-base leading-relaxed text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
        />
      </div>
    </div>
  );

  const renderPriceFields = () => (
    <div className="space-y-4">
      {!isEditingExisting && wizardStep === 3 && renderTestDuckHelperBanner()}

      <div>
        <label htmlFor="duck-price-input" className="block text-sm font-bold text-[#143036]">
          What price would you like to sell each duck at? ($ USD) *
        </label>
        <div className="relative mt-2.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-2xl font-bold text-[#0E4B52]"
          >
            $
          </span>
          <input
            id="duck-price-input"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            max="999.99"
            required
            value={form.priceText}
            onChange={(e) => setForm((prev) => ({ ...prev, priceText: e.target.value }))}
            className="w-full rounded-xl border border-[#D4C7AD] bg-[#FAF6EE]/70 py-3.5 pl-10 pr-4 font-mono text-2xl font-bold tabular-nums text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {QUICK_PRICE_SUGGESTIONS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, priceText: val }))}
              className={`min-h-[44px] rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                form.priceText === val
                  ? 'bg-[#0E4B52] text-white'
                  : 'border border-[#D4C7AD] bg-white text-[#143036] hover:border-[#0E4B52]'
              }`}
            >
              ${val}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderShippingSpecsFields = () => (
    <div className="space-y-4">
      <div>
        <div className="flex items-center gap-2 text-sm font-bold text-[#143036]">
          <Scale className="h-4 w-4 text-[#0E4B52]" aria-hidden="true" />
          <span>Shipping Weight &amp; Dimensions</span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#4C6469]">
          Pre-filled for a Standard Bathtub Rubber Duck. Tap any preset below—or type exact scale weight &amp; ruler measurements anytime to feed live Shippo USPS, UPS &amp; FedEx rates automatically.
        </p>

        {/* 4 One-Tap Quick-Preset Chips */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {DUCK_SHIPPING_PRESETS.map((preset) => {
            const isSelected = form.weightTier === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset.id)}
                className={`min-h-[48px] rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#0E4B52] bg-[#0E4B52] text-white'
                    : 'border-[#D4C7AD] bg-[#FAF6EE] text-[#143036] hover:border-[#0E4B52]'
                }`}
              >
                <p className="text-xs font-bold leading-snug">{preset.label}</p>
                <p
                  className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-[#FCD475]' : 'text-[#5A7175]'
                  }`}
                >
                  {preset.specLabel}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Fully Unlocked, Directly Editable Numeric Fields */}
      <div className="rounded-xl border border-[#E5DAC2] bg-[#FAF6EE]/70 p-3.5 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0E4B52]">
          <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Exact Per-Duck Measurements (Editable to 0.01)</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <label htmlFor="duck-weight-oz" className="block text-[11px] font-bold text-[#143036]">
              Weight (oz)
            </label>
            <input
              id="duck-weight-oz"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.01"
              max="160"
              required
              value={form.weightOzText}
              onChange={(e) => handleManualSpecChange('weightOzText', e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-2.5 py-2 font-mono text-base font-semibold tabular-nums text-[#143036] focus:border-[#0E4B52] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="duck-length-in" className="block text-[11px] font-bold text-[#143036]">
              Length (in)
            </label>
            <input
              id="duck-length-in"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.01"
              max="36"
              required
              value={form.lengthInText}
              onChange={(e) => handleManualSpecChange('lengthInText', e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-2.5 py-2 font-mono text-base font-semibold tabular-nums text-[#143036] focus:border-[#0E4B52] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="duck-width-in" className="block text-[11px] font-bold text-[#143036]">
              Width (in)
            </label>
            <input
              id="duck-width-in"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.01"
              max="36"
              required
              value={form.widthInText}
              onChange={(e) => handleManualSpecChange('widthInText', e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-2.5 py-2 font-mono text-base font-semibold tabular-nums text-[#143036] focus:border-[#0E4B52] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="duck-height-in" className="block text-[11px] font-bold text-[#143036]">
              Height (in)
            </label>
            <input
              id="duck-height-in"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.01"
              max="36"
              required
              value={form.heightInText}
              onChange={(e) => handleManualSpecChange('heightInText', e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-white px-2.5 py-2 font-mono text-base font-semibold tabular-nums text-[#143036] focus:border-[#0E4B52] focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );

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
              Live Google Sheet + Shippo + Stripe &amp; PayPal/Venmo
            </p>
            <h2
              id="booth-manager-title"
              className="truncate font-display text-xl font-bold tracking-tight text-white"
            >
              🔒 Sandra&rsquo;s Post Manager
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isUnlocked && (
              <button
                type="button"
                onClick={handleLockBooth}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lock</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Post Manager"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white/90 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Unlocked Sub-Tab Switcher: Trading Post vs Trading Board vs Duck Pond */}
        {isUnlocked && (
          <div className="grid grid-cols-3 border-b border-[#DFD5BE] bg-white text-[11px] font-bold sm:text-xs">
            <button
              type="button"
              onClick={() => setDrawerTab('shelf')}
              className={`min-h-[44px] py-2.5 px-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                drawerTab === 'shelf'
                  ? 'border-[#0E4B52] bg-[#FAF6EE]/60 text-[#0E4B52]'
                  : 'border-transparent text-[#5A7175] hover:text-[#143036]'
              }`}
            >
              Trading Post ({ducks.length})
            </button>
            <button
              type="button"
              onClick={() => setDrawerTab('moderation')}
              className={`min-h-[44px] py-2.5 px-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                drawerTab === 'moderation'
                  ? 'border-[#B45309] bg-amber-50/70 text-[#92400E]'
                  : 'border-transparent text-[#5A7175] hover:text-[#143036]'
              }`}
            >
              Trading Board ({guestDucks.length})
            </button>
            <button
              type="button"
              onClick={() => setDrawerTab('pond')}
              className={`min-h-[44px] py-2.5 px-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                drawerTab === 'pond'
                  ? 'border-[#0F766E] bg-[#F2FBF9] text-[#0F766E]'
                  : 'border-transparent text-[#5A7175] hover:text-[#143036]'
              }`}
            >
              Duck Pond ({pondPosts.length})
            </button>
          </div>
        )}

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto px-4 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-5 sm:px-5">
          {/* Compact Collapsible Phone Home-Screen Shortcut Tip */}
          <div className="rounded-xl border border-[#DFD5BE] bg-white overflow-hidden">
            <button
              type="button"
              aria-expanded={homeTipOpen}
              onClick={() => setHomeTipOpen((v) => !v)}
              className="flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold text-[#0E4B52] hover:bg-[#FAF6EE]/70 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <Smartphone className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                <span className="truncate">
                  📱 Tip: Add Sandra&rsquo;s Duck Pond to Your Phone Home Screen
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#5A7175] transition-transform ${
                  homeTipOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {homeTipOpen && (
              <div className="border-t border-[#EFE7D6] bg-[#FFFDF7] px-4 py-3 text-xs leading-relaxed text-[#355359] space-y-2">
                <p>
                  Save a 1-tap <strong>Sandra&rsquo;s Duck Pond</strong> sunny duck shortcut icon
                  right on your phone for quick daily Trading Post updates:
                </p>
                <ul className="space-y-1.5 pl-1">
                  <li>
                    <strong className="text-[#143036]">iPhone (Safari):</strong> Tap the{' '}
                    <strong>Share</strong> button (square with up arrow) at the bottom → tap{' '}
                    <strong>Add to Home Screen</strong> → tap <strong>Add</strong>.
                  </li>
                  <li>
                    <strong className="text-[#143036]">Android (Chrome):</strong> Tap the{' '}
                    <strong>Menu (⋮)</strong> button in the top corner → tap{' '}
                    <strong>Add to Home screen</strong> → tap <strong>Add</strong>.
                  </li>
                </ul>
                <p className="text-[11px] text-[#5A7175]">
                  Opened from Facebook? Tap <strong>•••</strong> →{' '}
                  <strong>Open in Safari / Chrome</strong> first so the Home Screen button appears.
                </p>
              </div>
            )}
          </div>

          {!isUnlocked ? (
            <div className="rounded-xl border border-[#DFD5BE] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E4B52]/10 text-[#0E4B52]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#143036]">
                    Sandra&rsquo;s Live Post Passcode
                  </h3>
                  <p className="text-xs text-[#4C6469]">
                    Unlock live Trading Post inventory, Neighborly Trading Board moderation, and
                    Duck Pond caretaking.
                  </p>
                </div>
              </div>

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
                    placeholder="Enter Sandra's passcode"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D4C7AD] bg-[#FAF6EE] px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0E4B52] focus:bg-white focus:outline-none"
                  />
                  <p className="mt-1.5 text-xs text-[#5A7175]">
                    Verified directly by the live Google Apps Script backend and kept only for this browser tab session (clears automatically when you close the tab).
                  </p>
                </div>
                {authError && (
                  <p
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                    role="alert"
                  >
                    {authError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={verifyingAuth}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E4B52] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#09383E] disabled:opacity-60 cursor-pointer"
                >
                  {verifyingAuth ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Verifying Passcode…</span>
                    </>
                  ) : (
                    <>
                      <Unlock className="h-4 w-4" aria-hidden="true" />
                      <span>Unlock Live Post Manager</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : drawerTab === 'pond' ? (
            /* THE DUCK POND SHOWCASE CARETAKING TAB */
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#143036]">
                  Duck Pond Host Caretaking
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#4C6469]">
                  1-tap pin favorite waddles to the top of The Duck Pond Showcase or remove posts.
                </p>
              </div>

              {formError && (
                <p
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                  role="alert"
                >
                  {formError}
                </p>
              )}

              {pondPosts.length === 0 ? (
                <div className="rounded-xl border border-[#DFD5BE] bg-white p-8 text-center text-sm text-[#5A7175]">
                  No posts on The Duck Pond Showcase right now.
                </div>
              ) : (
                <div className="space-y-3">
                  {pondPosts.map((post) => {
                    const isBusy = busyId === post.id;
                    return (
                      <div
                        key={post.id}
                        className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-3"
                      >
                        <div className="flex items-start gap-3">
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E7DEC9] bg-[#FAF6EE]">
                            {post.imageUrl ? (
                              <img
                                src={resolveAssetUrl(post.imageUrl)}
                                alt={post.collectorName}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[11px] text-[#8FA1A4]">
                                No Photo
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="truncate text-sm font-bold text-[#143036]">
                                {post.collectorName}
                              </p>
                              {post.pinned && (
                                <span className="text-[11px] font-bold text-[#0F766E]">
                                  📌 Pinned
                                </span>
                              )}
                              {post.isStarterSample && (
                                <span className="text-[10px] font-semibold text-[#6B8084]">
                                  Starter Inspiration
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-[#5A7175]">
                              {post.category}
                              {post.cityState ? ` · ${post.cityState}` : ''}
                              {post.paddlingCount ? ` · ${post.paddlingCount} ducks` : ''}
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs text-[#4C6469]">{post.story}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#EFE7D6] pt-2.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleModeratePondPin(post)}
                            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold disabled:opacity-50 cursor-pointer whitespace-nowrap ${
                              post.pinned
                                ? 'border border-[#0F766E]/40 bg-[#F2FBF9] text-[#0F766E] hover:bg-[#E4F6F3]'
                                : 'bg-[#0F766E] text-white hover:bg-[#0D5F59]'
                            }`}
                          >
                            <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{post.pinned ? 'Unpin' : 'Pin to Top of Pond'}</span>
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleModeratePondDelete(post)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove Post</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : drawerTab === 'moderation' ? (
            /* COMMUNITY GUEST POST MODERATION TAB */
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#143036]">
                  Neighborly Trading Board Moderation
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4C6469]">
                  1-tap approve, hide, mark claimed, or remove guest posts from the Neighborly
                  Trading Board. Guest emails stay private on the server.
                </p>
              </div>

              {formError && (
                <p
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                  role="alert"
                >
                  {formError}
                </p>
              )}

              {guestDucks.length === 0 ? (
                <div className="rounded-xl border border-[#DFD5BE] bg-white p-8 text-center text-sm text-[#5A7175]">
                  No community guest posts on the board right now.
                </div>
              ) : (
                <div className="space-y-3">
                  {guestDucks.map((guest) => {
                    const isBusy = busyId === guest.id;
                    return (
                      <div
                        key={guest.id}
                        className="rounded-xl border border-[#DFD5BE] bg-white p-4 space-y-3"
                      >
                        <div className="flex items-start gap-3">
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E7DEC9] bg-[#FAF6EE]">
                            {guest.imageUrl ? (
                              <img
                                src={resolveAssetUrl(guest.imageUrl)}
                                alt={guest.title}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[11px] text-[#8FA1A4]">
                                No Photo
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="truncate text-sm font-bold text-[#143036]">
                                {guest.title}
                              </p>
                              <span
                                className={`text-[11px] font-bold ${
                                  guest.approved ? 'text-emerald-700' : 'text-amber-800'
                                }`}
                              >
                                {guest.approved ? 'Visible' : 'Hidden'}
                              </span>
                              {guest.claimed && (
                                <span className="text-[11px] font-bold text-slate-600">
                                  · Claimed
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-[#5A7175] tabular-nums">
                              {formatDuckUsd(guest.price)} · Qty {guest.qtyAvailable} · {guest.city},{' '}
                              {guest.state}
                            </p>
                            <p className="mt-0.5 text-xs text-[#4C6469]">
                              Found at {guest.retailStoreFound} · Posted by {guest.facebookName}
                              {guest.openToSandra ? ' · Open to Sandra!' : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#EFE7D6] pt-2.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleModerateClaimed(guest)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D4C7AD] bg-[#FAF6EE] px-3 py-2 text-xs font-bold text-[#143036] hover:border-[#0E4B52] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{guest.claimed ? 'Mark Available' : 'Mark Claimed'}</span>
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleModerateApprove(guest)}
                            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold disabled:opacity-50 cursor-pointer whitespace-nowrap ${
                              guest.approved
                                ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                                : 'bg-emerald-700 text-white hover:bg-emerald-800'
                            }`}
                          >
                            {guest.approved ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Approve</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleModerateDelete(guest)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            /* SANDRA'S VERIFIED SHELF: 4-STEP GUIDED WIZARD OR 1-SCREEN QUICK EDIT */
            <>
              <div ref={formTopRef} />

              <form
                onSubmit={handleSubmitDuck}
                className="rounded-xl border border-[#DFD5BE] bg-white p-5 shadow-sm space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE7D6] pb-3">
                  <div>
                    <p className="text-[11px] font-bold text-[#0E4B52]">
                      {isEditingExisting
                        ? '1-Screen Quick Edit Mode'
                        : `Step ${wizardStep} of 4 · Guided Duck Upload`}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#143036]">
                      {isEditingExisting
                        ? `Editing: ${form.title || 'Duck Listing'}`
                        : wizardStep === 1
                          ? 'Step 1 — Attach Duck Photo'
                          : wizardStep === 2
                            ? 'Step 2 — Stock Count & Short Note'
                            : wizardStep === 3
                              ? 'Step 3 — Asking Price'
                              : 'Step 4 — Shipping Weight & Dimensions'}
                    </h3>
                  </div>

                  {isEditingExisting && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="text-xs font-semibold text-[#0E4B52] underline underline-offset-4 hover:text-[#09363C] cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {/* 4-Step Progress Indicator (New Duck Wizard Only) */}
                {!isEditingExisting && (
                  <div className="grid grid-cols-4 gap-1.5">
                    {(
                      [
                        { id: 1, label: '1. Photo' },
                        { id: 2, label: '2. Stock' },
                        { id: 3, label: '3. Price' },
                        { id: 4, label: '4. Shipping' },
                      ] as const
                    ).map((s) => {
                      const active = wizardStep === s.id;
                      const done = wizardStep > s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            if (s.id < wizardStep) {
                              setFormError('');
                              setWizardStep(s.id);
                            }
                          }}
                          className={`rounded-lg px-2 py-2 text-center text-[11px] font-bold transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#0E4B52] text-white'
                              : done
                                ? 'bg-emerald-100 text-emerald-900 cursor-pointer hover:bg-emerald-200'
                                : 'bg-[#F4EFE4] text-[#7A8F93]'
                          }`}
                        >
                          {s.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Form Content */}
                {isEditingExisting ? (
                  <div className="space-y-6">
                    {renderPhotoAndIdentityFields()}
                    <div className="border-t border-[#EFE7D6] pt-5">{renderStockAndNoteFields()}</div>
                    <div className="border-t border-[#EFE7D6] pt-5">{renderPriceFields()}</div>
                    <div className="border-t border-[#EFE7D6] pt-5">{renderShippingSpecsFields()}</div>
                  </div>
                ) : wizardStep === 1 ? (
                  renderPhotoAndIdentityFields()
                ) : wizardStep === 2 ? (
                  renderStockAndNoteFields()
                ) : wizardStep === 3 ? (
                  renderPriceFields()
                ) : (
                  renderShippingSpecsFields()
                )}

                {formError && (
                  <p
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                    role="alert"
                  >
                    {formError}
                  </p>
                )}

                {saveNotice && (
                  <p className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{saveNotice}</span>
                  </p>
                )}

                {/* Wizard Navigation / Save CTA */}
                {isEditingExisting ? (
                  <div className="flex flex-col-reverse gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#D4C7AD] bg-white px-5 py-2.5 text-sm font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving || photoCompressing}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] transition-colors hover:bg-[#E59912] disabled:opacity-60 cursor-pointer"
                    >
                      <span>{saving ? 'Saving to Sheet…' : 'Save Duck Changes'}</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2.5 pt-1">
                    {wizardStep > 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setFormError('');
                          setWizardStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s));
                        }}
                        className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#D4C7AD] bg-white px-4 py-2.5 text-sm font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Back</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {wizardStep < 4 ? (
                      <button
                        type="button"
                        disabled={photoCompressing}
                        onClick={handleNextStep}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0E4B52] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#09363C] disabled:opacity-60 cursor-pointer"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={saving || photoCompressing}
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] transition-colors hover:bg-[#E59912] disabled:opacity-60 cursor-pointer"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>{saving ? 'Posting Live…' : 'Post Duck to Trading Post'}</span>
                      </button>
                    )}
                  </div>
                )}
              </form>

              {/* Live Inventory List */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#143036]">
                    Sandra&rsquo;s Live Trading Post ({ducks.length})
                  </h3>
                  <p className="text-xs text-[#5A7175]">
                    1-tap live stock updates, quick 1-screen edit, mark sold out, or delete.
                  </p>
                </div>

                {ducks.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#D4C7AD] bg-white p-6 text-center text-xs text-[#5A7175]">
                    Your live Trading Post is fresh and empty! Post a duck above or tap{' '}
                    <strong>Fill $1.00 Test Duck</strong> to run a quick live order test.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {ducks.map((duck) => {
                      const isBusy = busyId === duck.id;
                      return (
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
                                <span>{duck.weightOz.toFixed(1)} oz</span>
                                {' · '}
                                <span>
                                  {formatDimensionsCompact(
                                    duck.lengthIn,
                                    duck.widthIn,
                                    duck.heightIn
                                  )}
                                </span>
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                            <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#D4C7AD] bg-[#FAF6EE]">
                              <button
                                type="button"
                                onClick={() => void handleQuickQty(duck, -1)}
                                disabled={duck.qtyAvailable <= 0 || isBusy}
                                aria-label={`Decrease stock for ${duck.title}`}
                                className="inline-flex h-11 w-11 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                              >
                                <Minus className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <span className="min-w-[2.25rem] text-center font-mono text-sm font-bold tabular-nums text-[#143036]">
                                {duck.qtyAvailable}
                              </span>
                              <button
                                type="button"
                                onClick={() => void handleQuickQty(duck, 1)}
                                disabled={duck.qtyAvailable >= 99 || isBusy}
                                aria-label={`Increase stock for ${duck.title}`}
                                className="inline-flex h-11 w-11 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-40 cursor-pointer"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleStartEdit(duck)}
                                aria-label={`Edit ${duck.title}`}
                                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#D4C7AD] bg-white px-3 text-xs font-semibold text-[#143036] hover:border-[#0E4B52] hover:text-[#0E4B52] disabled:opacity-50 cursor-pointer"
                              >
                                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Edit</span>
                              </button>

                              {duck.qtyAvailable > 0 && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void handleMarkSoldOut(duck)}
                                  className="inline-flex min-h-[44px] items-center rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                                >
                                  Sold Out
                                </button>
                              )}

                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleRemove(duck)}
                                aria-label={`Delete ${duck.title}`}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 disabled:opacity-50 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
