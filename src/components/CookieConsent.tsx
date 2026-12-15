import React, { useEffect, useState } from 'react';
import { Check, Cookie, Gamepad2, ShieldCheck, Trash2, X } from 'lucide-react';
import {
  COOKIE_CHANGE_EVENT,
  CookieConsentMode,
  clearAllFunctionalCookies,
  getActiveCookieSummary,
  getCookieConsent,
  setCookieConsent,
} from '../utils/cookies';
import { useAudioPreview } from '../context/AudioPreviewContext';

interface CookieConsentProps {
  isLightTheme: boolean;
  modalOpen: boolean;
  onCloseModal: () => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({
  isLightTheme,
  modalOpen,
  onCloseModal,
}) => {
  const [consent, setConsent] = useState<CookieConsentMode>(() => getCookieConsent());
  const [summary, setSummary] = useState(() => getActiveCookieSummary());
  const [clearedFeedback, setClearedFeedback] = useState(false);

  useEffect(() => {
    const sync = () => {
      setConsent(getCookieConsent());
      setSummary(getActiveCookieSummary());
    };
    window.addEventListener(COOKIE_CHANGE_EVENT, sync);
    return () => window.removeEventListener(COOKIE_CHANGE_EVENT, sync);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      setSummary(getActiveCookieSummary());
      setConsent(getCookieConsent());
      setClearedFeedback(false);
    }
  }, [modalOpen]);

  const { isMiniPlayerVisible } = useAudioPreview();

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseModal();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [modalOpen, onCloseModal]);

  const handleAccept = () => {
    setCookieConsent('accepted');
    setConsent('accepted');
  };

  const handleEssentialOnly = () => {
    setCookieConsent('essential');
    setConsent('essential');
    setSummary(getActiveCookieSummary());
  };

  const handleClearCookies = () => {
    clearAllFunctionalCookies();
    setSummary(getActiveCookieSummary());
    setClearedFeedback(true);
    window.setTimeout(() => setClearedFeedback(false), 2500);
  };

  const bannerVisible = consent === 'unset' && !modalOpen;

  useEffect(() => {
    if (bannerVisible) {
      document.body.dataset.cookieBanner = 'open';
    } else {
      delete document.body.dataset.cookieBanner;
    }
    return () => {
      delete document.body.dataset.cookieBanner;
    };
  }, [bannerVisible]);

  return (
    <>
      {/* Subtle First-Visit Functional Cookie Banner */}
      {bannerVisible && (
        <aside
          aria-label="Cookie notice"
          className={`fixed inset-x-0 z-40 px-4 pb-4 pointer-events-none transition-[bottom] duration-200 lg:right-auto lg:max-w-[calc(100vw-320px)] ${
            isMiniPlayerVisible ? 'bottom-[74px]' : 'bottom-0'
          }`}
        >
          <div
            className={`pointer-events-auto flex max-w-3xl flex-col gap-3 rounded-lg border px-4 py-3.5 shadow-2xl backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-5 ${
              isLightTheme
                ? 'border-slate-300 bg-white/95 text-slate-900'
                : 'border-amber-500/35 bg-[#12151E]/95 text-zinc-100'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                  isLightTheme
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-amber-400/30 bg-amber-500/10 text-amber-400'
                }`}
              >
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="text-xs leading-relaxed">
                <p
                  className={`font-semibold ${
                    isLightTheme ? 'text-[#0F1E3A]' : 'text-white'
                  }`}
                >
                  Zero Ads. Functional Cookies Only.
                </p>
                <p className={isLightTheme ? 'mt-0.5 text-slate-600' : 'mt-0.5 text-zinc-300'}>
                  Unbroken Press uses lightweight browser cookies strictly to remember your arcade
                  game profile, personal bests, favorite games, comic pages, coloring checklists,
                  and school quote drafts. Never used for ads or third-party tracking.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleEssentialOnly}
                className={`rounded-md border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isLightTheme
                    ? 'border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className={`rounded-md px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isLightTheme
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                }`}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Cookie Preferences Modal (opened from Footer) */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Preferences"
          onClick={onCloseModal}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-amber-500/35 bg-[#12151E] text-zinc-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0E1016] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Cookie className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-white">
                  Cookie &amp; Browser Save Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Close cookie preferences"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-sm">
              <div className="flex items-start gap-3 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-emerald-100">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-white">Zero Tracking Guarantee:</strong>{' '}
                  unbrokenpress.com runs zero ad networks, zero analytics trackers, and zero
                  cross-site cookies. Everything stays right in your own browser.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0D1017] p-3.5">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Functional &amp; Arcade Save Cookies
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Saves your Arcade initials, favorite games, personal best scores, last played
                      game, coloring crayon checks, comic page bookmarks, and school quote drafts.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={consent !== 'essential'}
                    onClick={() =>
                      consent === 'essential' ? handleAccept() : handleEssentialOnly()
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                      consent !== 'essential' ? 'bg-emerald-500' : 'bg-zinc-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        consent !== 'essential' ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Active Saved Data Summary */}
                <div className="rounded-lg border border-white/10 bg-[#0D1017] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-zinc-200">Currently Saved on This Device</span>
                    <span className="font-mono text-[11px] text-amber-300 tabular-nums">
                      {summary.activeCount} active {summary.activeCount === 1 ? 'cookie' : 'cookies'}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-zinc-400">
                    <li className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <Gamepad2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Arcade Profile, Favorites &amp; Personal Bests</span>
                      </span>
                      <span className={summary.hasGameData ? 'text-emerald-400 font-medium' : 'text-zinc-500'}>
                        {summary.hasGameData ? 'Saved' : 'Empty'}
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Coloring Checklist &amp; Comic Reader Page Bookmarks</span>
                      <span className={summary.hasReaderData ? 'text-emerald-400 font-medium' : 'text-zinc-500'}>
                        {summary.hasReaderData ? 'Saved' : 'Empty'}
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Classroom PO Draft, Vault Filter &amp; Recent Searches</span>
                      <span className={summary.hasSitePrefs ? 'text-emerald-400 font-medium' : 'text-zinc-500'}>
                        {summary.hasSitePrefs ? 'Saved' : 'Empty'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0E1016] px-5 py-3.5">
              <button
                type="button"
                onClick={handleClearCookies}
                className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors cursor-pointer"
              >
                {clearedFeedback ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Saved Cookies Cleared</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear Saved Data</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (consent === 'unset') handleAccept();
                  onCloseModal();
                }}
                className="rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-400 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
