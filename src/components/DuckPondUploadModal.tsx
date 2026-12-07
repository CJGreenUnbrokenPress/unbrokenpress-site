/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useRef, useState } from 'react';
import { Camera, Check, Sparkles, Upload, X } from 'lucide-react';
import { DuckHouseBootstrapPayload } from '../data/duckHouseData';
import {
  compressPondPhotoFile,
  DuckPondPost,
  POND_CATEGORIES,
  PondCategory,
  syncPondPostCreate,
  validateFamilyFriendlyPondText,
} from '../data/duckPondData';

interface DuckPondUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatedPost: (post: DuckPondPost, bootstrap?: DuckHouseBootstrapPayload) => void;
}

export const DuckPondUploadModal: React.FC<DuckPondUploadModalProps> = ({
  isOpen,
  onClose,
  onCreatedPost,
}) => {
  const [imageUrl, setImageUrl] = useState('');
  const [photoInfo, setPhotoInfo] = useState('');
  const [compressing, setCompressing] = useState(false);

  const [collectorName, setCollectorName] = useState('');
  const [paddlingCountText, setPaddlingCountText] = useState('');
  const [cityState, setCityState] = useState('');
  const [category, setCategory] = useState<PondCategory>('Whole Duck Family');
  const [story, setStory] = useState('');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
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

  const resetForm = () => {
    setImageUrl('');
    setPhotoInfo('');
    setCollectorName('');
    setPaddlingCountText('');
    setCityState('');
    setCategory('Whole Duck Family');
    setStory('');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    setCompressing(true);
    setPhotoInfo('Optimizing photo while keeping its full shape…');
    try {
      const result = await compressPondPhotoFile(file);
      setImageUrl(result.dataUrl);
      setPhotoInfo(`Ready · ${result.width}×${result.height}px (${result.approxKb} KB)`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process that photo.');
      setPhotoInfo('');
    } finally {
      setCompressing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!imageUrl) {
      setError('Please snap or pick a duck photo to float on The Duck Pond!');
      return;
    }

    const nameCheck = validateFamilyFriendlyPondText(collectorName, 'first name or group nickname');
    if (!nameCheck.valid) {
      setError(nameCheck.error || 'Please enter your first name or group nickname.');
      return;
    }

    if (cityState.trim()) {
      const cityCheck = validateFamilyFriendlyPondText(cityState, 'city and state');
      if (!cityCheck.valid) {
        setError(cityCheck.error || 'Please check your City, ST field.');
        return;
      }
    }

    const storyCheck = validateFamilyFriendlyPondText(story, 'short duck story');
    if (!storyCheck.valid) {
      setError(storyCheck.error || 'Please share a short sweet story about your ducks.');
      return;
    }

    const parsedCount = paddlingCountText.trim()
      ? Math.max(1, Math.min(9999, Math.floor(Number(paddlingCountText) || 0)))
      : undefined;

    const cleanName = collectorName.trim().slice(0, 60);
    const cleanCity = cityState.trim() ? cityState.trim().slice(0, 50) : undefined;
    const cleanStory = story.trim().slice(0, 280);

    const fallbackPost: DuckPondPost = {
      id: `pond_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      collectorName: cleanName,
      paddlingCount: parsedCount,
      cityState: cleanCity,
      category,
      story: cleanStory,
      imageUrl,
      reactions: { cute: 0, envy: 0, waddle: 0 },
      comments: [],
      pinned: false,
      isStarterSample: false,
      createdAt: new Date().toISOString(),
    };

    setSubmitting(true);
    try {
      const res = await syncPondPostCreate({
        collectorName: cleanName,
        paddlingCount: parsedCount,
        cityState: cleanCity,
        category,
        story: cleanStory,
        imageUrl,
      });
      if (!res.ok) {
        setError(res.error || 'Could not share to The Duck Pond right now. Please try again.');
        return;
      }
      onCreatedPost(res.post || fallbackPost, res.bootstrap);
      resetForm();
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2529]/70 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pond-upload-title"
      onClick={handleClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#DFD5BE] bg-[#FAF6EE] text-[#143036] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#0D5952] bg-gradient-to-r from-[#0F766E] to-[#0E4B52] px-5 py-4 text-white">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#FDE68A]">
              Sandra&rsquo;s Duck Pond &amp; Trading Post · The Duck Pond Showcase
            </p>
            <h2 id="pond-upload-title" className="truncate font-display text-xl font-bold text-white">
              Share Your Duck Family
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close uploader"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 text-white/90 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Easy 3-Field Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 space-y-5">
          {/* Field 1: Photo (Natural Aspect Ratio Preserved up to 1200px) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#143036]">
              1. Snap or Pick Your Duck Photo *
            </label>
            <div className="rounded-2xl border-2 border-dashed border-[#B7D7D2] bg-white p-4 text-center space-y-3">
              {imageUrl ? (
                <div className="mx-auto max-h-64 overflow-hidden rounded-xl border border-[#DFD5BE] bg-[#FAF6EE]">
                  <img
                    src={imageUrl}
                    alt="Duck family upload preview"
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-64 w-auto object-contain"
                  />
                </div>
              ) : (
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-[#E8F6F4] text-[#0F766E]">
                  <Camera className="h-9 w-9" aria-hidden="true" />
                </div>
              )}

              <p className="text-xs leading-relaxed text-[#4C6469]">
                Wide shelf panoramas, tall display towers, and close-up duck portraits keep their exact natural shape!
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={compressing}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0D5F59] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {compressing
                      ? 'Optimizing Photo…'
                      : imageUrl
                        ? 'Choose Different Photo'
                        : 'Take / Pick Photo'}
                  </span>
                </button>
                {imageUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setImageUrl('');
                      setPhotoInfo('');
                    }}
                    className="text-xs font-semibold text-[#5A7175] hover:text-rose-700 cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
              {photoInfo && (
                <p className="font-mono text-[11px] font-medium text-emerald-700">{photoInfo}</p>
              )}
            </div>
          </div>

          {/* Field 2: Name, Paddling Count, Optional City/State & Category */}
          <div className="space-y-3.5">
            <p className="text-xs font-bold text-[#143036]">2. About You &amp; Your Paddling</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="pond-name" className="block text-xs font-semibold text-[#143036]">
                  Your First Name / Group Nickname *
                </label>
                <input
                  id="pond-name"
                  type="text"
                  required
                  maxLength={60}
                  value={collectorName}
                  onChange={(e) => setCollectorName(e.target.value)}
                  placeholder="e.g., Sunny Sarah"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0F766E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pond-count" className="block text-xs font-semibold text-[#143036]">
                  How many ducks in your paddling/waddle?
                </label>
                <input
                  id="pond-count"
                  type="number"
                  min={1}
                  max={9999}
                  inputMode="numeric"
                  value={paddlingCountText}
                  onChange={(e) => setPaddlingCountText(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="Optional (e.g., 28)"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 font-mono text-base tabular-nums text-[#143036] focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="pond-city" className="block text-xs font-semibold text-[#143036]">
                  City, ST <span className="font-normal text-[#5A7175]">(optional)</span>
                </label>
                <input
                  id="pond-city"
                  type="text"
                  maxLength={50}
                  value={cityState}
                  onChange={(e) => setCityState(e.target.value)}
                  placeholder="e.g., Phoenix, AZ"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base text-[#143036] focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pond-category" className="block text-xs font-semibold text-[#143036]">
                  Pond Category *
                </label>
                <select
                  id="pond-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PondCategory)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D4C7AD] bg-white px-3 py-2.5 text-base text-[#143036] focus:border-[#0F766E] focus:outline-none"
                >
                  {POND_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Field 3: Sweet Story Caption */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="pond-story" className="text-xs font-bold text-[#143036]">
                3. Tell us the sweet story behind these ducks! *
              </label>
              <span className="font-mono text-[11px] tabular-nums text-[#5A7175]">
                {story.length}/280
              </span>
            </div>
            <textarea
              id="pond-story"
              rows={3}
              required
              maxLength={280}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Where did you rescue them, who gifted them, or what makes this little waddle special?"
              className="w-full rounded-xl border border-[#D4C7AD] bg-white px-3.5 py-2.5 text-base leading-relaxed text-[#143036] focus:border-[#0F766E] focus:outline-none"
            />
            <p className="text-[11px] text-[#5A7175]">
              Wholesome &amp; spam-free pond rule: website links and profanity are automatically filtered.
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#D4C7AD] bg-white px-4 py-2 text-sm font-semibold text-[#143036] hover:border-[#0E4B52] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || compressing}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] shadow-xs transition-colors hover:bg-[#E59912] disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              {submitting ? (
                <span>Sharing to Pond…</span>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Float on The Duck Pond</span>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
