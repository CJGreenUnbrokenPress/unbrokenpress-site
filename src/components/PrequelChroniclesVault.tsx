/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Download,
  ExternalLink,
  Link2,
  Mail,
  X,
} from 'lucide-react';
import {
  isPrequelLive,
  PREQUEL_FILTER_GROUPS,
  PREQUEL_VAULT_DATA,
  PrequelChronicle,
  PrequelEraGroup,
} from '../data/prequelVaultData';
import { STUDIO_INFO, ViewId } from '../data/catalogData';
import { SITE_ORIGIN } from '../data/routeMeta';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import { useLanguageFilter } from '../context/LanguageFilterContext';

interface PrequelChroniclesVaultProps {
  onNavigate?: (view: ViewId, itemId?: string) => void;
  initialChronicleId?: string;
  onClearInitialChronicle?: () => void;
}

type FilterOption = 'all' | PrequelEraGroup;

/**
 * Custom forged-basalt dark-fantasy fallback cover rendered whenever a prequel's
 * downloaded cover asset is not yet placed in /public/images/prequels/.
 */
const ForgedBasaltCoverFallback: React.FC<{
  chronicle: PrequelChronicle;
  size?: 'card' | 'modal';
}> = ({ chronicle, size = 'card' }) => {
  const isModal = size === 'modal';

  const motifStroke =
    chronicle.eraMotif === 'dragon'
      ? '#94A3B8'
      : chronicle.eraMotif === 'glass'
        ? '#7DD3FC'
        : '#D9822B';

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#1A1E26] via-[#12151B] to-[#0A0C0F] p-4 select-none">
      {/* Subtle carved basalt & forged-iron geometry */}
      <svg
        viewBox="0 0 240 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id={`hearth-${chronicle.id}`} cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor={motifStroke} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0E1013" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="240" height="360" fill={`url(#hearth-${chronicle.id})`} />
        {/* Outer forged-iron frame & corner rivets */}
        <rect
          x="10"
          y="10"
          width="220"
          height="340"
          stroke="#2C323D"
          strokeWidth="1.25"
        />
        <rect
          x="16"
          y="16"
          width="208"
          height="328"
          stroke="#D9822B"
          strokeOpacity="0.32"
          strokeWidth="0.9"
        />
        <circle cx="22" cy="22" r="2" fill="#D9822B" fillOpacity="0.55" />
        <circle cx="218" cy="22" r="2" fill="#D9822B" fillOpacity="0.55" />
        <circle cx="22" cy="338" r="2" fill="#D9822B" fillOpacity="0.55" />
        <circle cx="218" cy="338" r="2" fill="#D9822B" fillOpacity="0.55" />

        {/* Architectural Living Arch & Era Emblem */}
        {chronicle.eraMotif === 'keystone' && (
          <g stroke="#D9822B" strokeOpacity="0.38" strokeWidth="1.2">
            <path d="M52 248V154C52 108 82 78 120 78C158 78 188 108 188 154V248" />
            <path d="M74 248V158C74 123 95 100 120 100C145 100 166 123 166 158V248" strokeDasharray="3 4" />
            <path d="M111 78L120 100L129 78H111Z" fill="#D9822B" fillOpacity="0.32" />
            <line x1="36" y1="248" x2="204" y2="248" />
          </g>
        )}

        {chronicle.eraMotif === 'dragon' && (
          <g stroke="#CBD5E1" strokeOpacity="0.34" strokeWidth="1.2">
            <circle cx="120" cy="148" r="56" />
            <circle cx="120" cy="148" r="42" strokeDasharray="4 4" stroke="#D9822B" strokeOpacity="0.4" />
            <path d="M120 82L134 148L120 214L106 148Z" fill="#94A3B8" fillOpacity="0.16" />
            <path d="M72 148H168" stroke="#D9822B" strokeOpacity="0.35" />
          </g>
        )}

        {chronicle.eraMotif === 'anvil' && (
          <g stroke="#D9822B" strokeOpacity="0.4" strokeWidth="1.2">
            <path d="M56 172H184L168 198H72L56 172Z" fill="#D9822B" fillOpacity="0.12" />
            <path d="M92 198H148L160 226H80L92 198Z" />
            <line x1="120" y1="88" x2="120" y2="162" strokeDasharray="3 3" />
            <circle cx="120" cy="126" r="16" />
          </g>
        )}

        {chronicle.eraMotif === 'glass' && (
          <g stroke="#7DD3FC" strokeOpacity="0.32" strokeWidth="1.2">
            <polygon points="120,86 174,148 120,210 66,148" fill="#7DD3FC" fillOpacity="0.08" />
            <polygon points="120,106 156,148 120,190 84,148" stroke="#D9822B" strokeOpacity="0.42" />
            <line x1="56" y1="234" x2="184" y2="234" stroke="#D9822B" strokeOpacity="0.3" />
          </g>
        )}
      </svg>

      {/* Top Series Kicker */}
      <div className="relative z-10 flex items-center justify-between pt-1">
        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#F0A24B] tabular-nums">
          CHRONICLE {chronicle.id}
        </span>
      </div>

      {/* Center Book Title Block */}
      <div className="relative z-10 my-auto px-2 text-center">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#C6CBD4]/80">
          The Unbroken Mark
        </p>
        <h4
          className={`mt-2 font-display font-bold leading-[1.14] tracking-[-0.015em] text-[#F4EFE6] text-balance ${
            isModal ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-[19px]'
          }`}
        >
          {chronicle.title}
        </h4>
        <div className="mx-auto mt-3 h-px w-12 bg-[#D9822B]/65" aria-hidden="true" />
        <p className="mt-2.5 text-[11px] leading-snug text-[#C6CBD4]/85 line-clamp-2">
          {chronicle.pairing}
        </p>
      </div>

      {/* Bottom Author Imprint */}
      <div className="relative z-10 border-t border-[#2C323D]/80 pt-2.5 text-center">
        <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4EFE6]/90">
          CJ GREEN
        </p>
        <p className="mt-0.5 text-[9.5px] tracking-[0.14em] uppercase text-[#D9822B]/85">
          Unbroken Press
        </p>
      </div>
    </div>
  );
};

interface PrequelCoverProps {
  chronicle: PrequelChronicle;
  size?: 'card' | 'modal';
}

const PrequelCoverArt: React.FC<PrequelCoverProps> = ({ chronicle, size = 'card' }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const resolvedSrc = resolveAssetUrl(chronicle.coverImage);

  useEffect(() => {
    setImageFailed(false);
  }, [chronicle.id, resolvedSrc]);

  if (!resolvedSrc || imageFailed) {
    return <ForgedBasaltCoverFallback chronicle={chronicle} size={size} />;
  }

  return (
    <img
      src={resolvedSrc}
      alt={chronicle.alt}
      loading={size === 'modal' ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
    />
  );
};

export const PrequelChroniclesVault: React.FC<PrequelChroniclesVaultProps> = ({
  onNavigate,
  initialChronicleId = '',
  onClearInitialChronicle,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedChronicle, setSelectedChronicle] = useState<PrequelChronicle | null>(null);
  const { languageFilter, setLanguageFilter, showEnglish, showSpanish, uiCopy } =
    useLanguageFilter();
  const [notifyBookTitle, setNotifyBookTitle] = useState<string>('');
  const [notifyEmail, setNotifyEmail] = useState<string>('');
  const [notifyError, setNotifyError] = useState<string>('');
  const [notifySubmitted, setNotifySubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!initialChronicleId) return;
    const target = PREQUEL_VAULT_DATA.find((item) => item.id === initialChronicleId);
    if (!target) return;
    setActiveFilter('all');
    const timer = window.setTimeout(() => {
      const section = document.getElementById('vault');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setSelectedChronicle(target);
      onClearInitialChronicle?.();
    }, 90);
    return () => window.clearTimeout(timer);
  }, [initialChronicleId, onClearInitialChronicle]);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const signupInputRef = useRef<HTMLInputElement | null>(null);

  const groupCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      all: PREQUEL_VAULT_DATA.length,
      'Founding Crew Origins': 0,
      'First-Age & Dragon Lore': 0,
      'Northern & Western Fronts': 0,
    };
    for (const item of PREQUEL_VAULT_DATA) {
      counts[item.group] += 1;
    }
    return counts;
  }, []);

  const filteredChronicles = useMemo(() => {
    if (activeFilter === 'all') return PREQUEL_VAULT_DATA;
    return PREQUEL_VAULT_DATA.filter((item) => item.group === activeFilter);
  }, [activeFilter]);

  const [chronicleLinkCopied, setChronicleLinkCopied] = useState(false);

  const openChronicleModal = (chronicle: PrequelChronicle) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setChronicleLinkCopied(false);
    setSelectedChronicle(chronicle);
  };

  const handleCopyChronicleLink = async (chronicle: PrequelChronicle) => {
    try {
      const shareUrl = `${SITE_ORIGIN}/fiction?chronicle=${encodeURIComponent(chronicle.id)}#vault`;
      await navigator.clipboard.writeText(shareUrl);
      setChronicleLinkCopied(true);
      window.setTimeout(() => setChronicleLinkCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const closeChronicleModal = () => {
    setSelectedChronicle(null);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  };

  // Focus trap, ESC close, and body scroll lock for Quick-View Modal
  useEffect(() => {
    if (!selectedChronicle) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeChronicleModal();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedChronicle]);

  const handleRequestEarlyAccess = (chronicle: PrequelChronicle) => {
    setNotifyBookTitle(`Chronicle ${chronicle.id}: ${chronicle.title}`);
    setNotifySubmitted(false);
    setNotifyError('');
    setSelectedChronicle(null);

    window.setTimeout(() => {
      const formEl = document.getElementById('vault-early-access-signup');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      signupInputRef.current?.focus({ preventScroll: true });
    }, 80);
  };

  const handleStartBookOne = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setSelectedChronicle(null);
    onNavigate('fiction', 'um-book-1');
  };

  const handleNotifySubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = notifyEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNotifyError('Please enter a valid email address so we can send your vault invite.');
      return;
    }
    setNotifyError('');
    setNotifySubmitted(true);
  };

  return (
    <section
      id="vault"
      aria-labelledby="prequel-chronicles-heading"
      className="relative scroll-mt-24 border-y border-[#2C323D] bg-[#0E1013] py-16 text-[#C6CBD4] sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Creed Banner */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#F0A24B]">
            The Unbroken Mark · Origin Archive
          </p>
          <h2
            id="prequel-chronicles-heading"
            className="mt-3 font-display text-[clamp(1.85rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#F4EFE6] text-balance"
          >
            {showEnglish
              ? 'Foundation Stones — All 20 Free Prequel Chronicles'
              : uiCopy.labels.englishOnlyMagnetsNoticeTitle}
          </h2>

          {/* Subtle Unbroken Press Creed Banner */}
          <div className="mt-5 border-y border-[#2C323D] py-4">
            <p className="font-display text-base italic leading-relaxed text-[#F4EFE6]/95 sm:text-lg">
              {uiCopy.footer.creed}
            </p>
            <p className="mt-2 font-mono text-xs text-[#C6CBD4]/85">
              {showEnglish
                ? 'All 20 Standalone Origin Chronicles (Books 0.00–0.16) • 100% Free & Spoiler-Free Entry Points in Any Order.'
                : uiCopy.labels.englishOnlyMagnetsNoticeBody}
            </p>
            {!showEnglish && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setLanguageFilter('all')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#D9822B] px-4 py-2 text-xs font-bold text-[#0E1013] hover:bg-[#F0A24B] transition-colors cursor-pointer"
                >
                  <span>{uiCopy.actions.switchToAllLanguages}</span>
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('fiction', languageFilter === 'es' ? 'tab:es' : 'tab:de')
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#2C323D] bg-[#171A20] px-4 py-2 text-xs font-semibold text-[#F4EFE6] hover:border-[#F0A24B] transition-colors cursor-pointer"
                  >
                    <span>
                      {languageFilter === 'es'
                        ? uiCopy.actions.browseAllSpanish
                        : uiCopy.actions.browseAllGerman}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Filter & Era Bar + 20-Prequel Grid (English) */}
        {showEnglish && (
        <>
        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter Prequel Chronicles by era"
        >
          {PREQUEL_FILTER_GROUPS.map((group) => {
            const isActive = activeFilter === group.id;
            const count = groupCounts[group.id];
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(group.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0A24B] sm:text-sm ${
                  isActive
                    ? 'border-[#F0A24B] bg-[#D9822B] text-[#0E1013] shadow-[0_6px_20px_-6px_rgba(217,130,43,0.55)]'
                    : 'border-[#2C323D] bg-[#171A20] text-[#C6CBD4] hover:border-[#D9822B]/70 hover:text-[#F4EFE6]'
                }`}
              >
                <span>{group.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-[#0E1013]/85' : 'text-[#F0A24B]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive 4 / 3 / 2 / 1-2 Cover Card Grid */}
        <div className="mt-9 grid grid-cols-1 gap-5 min-[440px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredChronicles.map((chronicle) => {
            const isLive = isPrequelLive(chronicle);

            return (
              <article
                key={chronicle.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#2C323D] bg-[#171A20] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9822B]/80 hover:shadow-[0_0_0_1px_rgba(240,162,75,0.35),0_18px_36px_-14px_rgba(0,0,0,0.75)]"
              >
                {/* 2:3 Cover Image Trigger */}
                <button
                  type="button"
                  onClick={() => openChronicleModal(chronicle)}
                  aria-label={`Read blurb for Chronicle ${chronicle.id}: ${chronicle.title}`}
                  className="relative block aspect-[2/3] w-full overflow-hidden border-b border-[#2C323D] bg-[#111419] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F0A24B]"
                >
                  <PrequelCoverArt chronicle={chronicle} size="card" />

                  {/* High-contrast Corner Status Pill */}
                  <span
                    className={`absolute right-2.5 top-2.5 z-20 inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase shadow-md ${
                      isLive
                        ? 'border-emerald-300/70 bg-emerald-400 text-[#0E1013]'
                        : 'border-[#F0A24B]/80 bg-[#0E1013]/92 text-[#F0A24B]'
                    }`}
                  >
                    {isLive ? 'LIVE NOW' : 'COMING SOON'}
                  </span>
                </button>

                {/* Card Footer Metadata & Trigger */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F0A24B] tabular-nums">
                      CHRONICLE {chronicle.id}
                    </p>

                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#F4EFE6]">
                      <button
                        type="button"
                        onClick={() => openChronicleModal(chronicle)}
                        className="text-left transition-colors hover:text-[#F0A24B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24B]"
                      >
                        {chronicle.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#D9822B] leading-snug">
                      {chronicle.pairing}
                    </p>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#C6CBD4] line-clamp-2">
                      {chronicle.blurb}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-[#2C323D]/80 pt-3.5">
                    {isLive && chronicle.downloadUrl ? (
                      chronicle.deliveryMode === 'bookfunnel' ? (
                        <a
                          href={chronicle.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[#D9822B] px-3 py-2 text-xs font-bold text-[#0E1013] whitespace-nowrap transition-colors hover:bg-[#F0A24B]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Get Free via BookFunnel</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={chronicle.downloadUrl}
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#D9822B]/55 bg-[#D9822B]/15 px-3 py-2 text-xs font-bold text-[#F4EFE6] whitespace-nowrap transition-colors hover:border-[#F0A24B] hover:bg-[#D9822B]/25"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#F0A24B]" aria-hidden="true" />
                          <span>Request BookFunnel Copy</span>
                        </a>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => openChronicleModal(chronicle)}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#2C323D] bg-[#0E1013] px-3 py-2 text-xs font-semibold text-[#F4EFE6] whitespace-nowrap transition-colors hover:border-[#F0A24B] hover:text-[#F0A24B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24B]"
                      >
                        <span>Read Blurb / Notify Me</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openChronicleModal(chronicle)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#2C323D] bg-[#0E1013] px-3 py-2 text-xs font-semibold text-[#C6CBD4] whitespace-nowrap transition-colors hover:border-[#F0A24B] hover:text-[#F0A24B] cursor-pointer"
                    >
                      Blurb
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Integrated Reader Circle Early-Access Signup Anchor */}
        <div
          id="vault-early-access-signup"
          className="mt-12 scroll-mt-28 rounded-lg border border-[#2C323D] bg-[#171A20] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#F0A24B]">
                Reader Circle · Early Vault Access
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F4EFE6]">
                Get Notified First as Each Prequel Unlocks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C6CBD4]">
                Join the Unbroken Press Reader Circle to receive early-access BookFunnel download links the moment each standalone ~10,000-word chronicle opens—starting with{' '}
                <strong className="text-[#F4EFE6]">The Spill at the High Seam</strong>.
              </p>
              {notifyBookTitle && (
                <p className="mt-2.5 font-mono text-xs text-[#F0A24B]">
                  Selected for launch alert: {notifyBookTitle}
                </p>
              )}
            </div>

            <div className="lg:col-span-6">
              {notifySubmitted ? (
                <div className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>You’re on the Reader Vault Early-Access List</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C6CBD4]">
                    Recorded <span className="font-mono text-[#F4EFE6]">{notifyEmail}</span>
                    {notifyBookTitle ? ` for ${notifyBookTitle}` : ''}. While the next vault drops are forging, you can also claim the current free prequel directly on BookFunnel or write{' '}
                    <a
                      href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
                        notifyBookTitle
                          ? `Reader Vault Early Access — ${notifyBookTitle}`
                          : 'Reader Vault Early Access — Prequel Chronicles'
                      )}`}
                      className="text-[#F0A24B] underline hover:text-[#F4EFE6]"
                    >
                      {STUDIO_INFO.email}
                    </a>
                    .
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={STUDIO_INFO.readerMagnetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#D9822B] px-3.5 py-2 text-xs font-bold text-[#0E1013] whitespace-nowrap hover:bg-[#F0A24B]"
                    >
                      <span>Open BookFunnel Starter Pack</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
                        `Reader Vault Early Access${notifyBookTitle ? ` — ${notifyBookTitle}` : ''}`
                      )}&body=${encodeURIComponent(
                        `Please add ${notifyEmail} to the Unbroken Press Reader Circle for Prequel Chronicles early access${notifyBookTitle ? ` (${notifyBookTitle})` : ''}.`
                      )}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#2C323D] bg-[#0E1013] px-3 py-2 text-xs font-semibold text-[#F4EFE6] whitespace-nowrap hover:border-[#D9822B]/60 hover:text-[#F0A24B]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Confirm by Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifySubmitted(false);
                        setNotifyEmail('');
                      }}
                      className="text-xs font-medium text-[#C6CBD4] underline hover:text-[#F4EFE6] cursor-pointer"
                    >
                      Add another email
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} noValidate className="space-y-3">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <label htmlFor="prequel-vault-email" className="sr-only">
                      Email address for Reader Vault early access
                    </label>
                    <div className="relative flex-1">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C6CBD4]/60"
                        aria-hidden="true"
                      />
                      <input
                        ref={signupInputRef}
                        id="prequel-vault-email"
                        type="email"
                        value={notifyEmail}
                        onChange={(e) => {
                          setNotifyEmail(e.target.value);
                          if (notifyError) setNotifyError('');
                        }}
                        placeholder="reader@example.com"
                        className="min-h-[44px] w-full rounded-md border border-[#2C323D] bg-[#0E1013] py-2.5 pl-10 pr-4 text-sm text-[#F4EFE6] placeholder:text-[#C6CBD4]/50 focus:border-[#F0A24B] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D9822B] px-5 py-2.5 text-xs font-bold text-[#0E1013] whitespace-nowrap transition-colors hover:bg-[#F0A24B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0A24B]"
                    >
                      <span>Join Reader Circle</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  {notifyError && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {notifyError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bilingual Cross-Link Footer */}
        <div className="mt-6 rounded-lg border border-[#2C323D] bg-[#14171D] p-5 sm:p-6">
          <div
            className={`grid grid-cols-1 gap-5 ${
              showSpanish ? 'md:grid-cols-2 md:divide-x md:divide-[#2C323D]' : ''
            }`}
          >
            {/* English Omnibus One Cross-Link */}
            <div className={`flex flex-col justify-between gap-3 ${showSpanish ? 'md:pr-6' : ''}`}>
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F0A24B]">
                  English Collector’s Omnibus · Books 1–3
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#F4EFE6]">
                  Omnibus One: The Living Arch (Books 1–3)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C6CBD4]">
                  Collects <em>Unbroken, Uncrowned</em>, <em>Chainbreak</em>, and <em>The Honest Mark</em> unabridged in one volume (Wide Print ISBN 979-8-953160-41-4).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.amazon.com/dp/B0HQWKXH84"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#D9822B] px-3.5 py-2 text-xs font-bold text-[#0E1013] whitespace-nowrap transition-colors hover:bg-[#F0A24B]"
                >
                  <span>Order Omnibus on Amazon</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('fiction', 'um-omnibus-1')}
                    className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#F0A24B] hover:text-[#F4EFE6] cursor-pointer"
                  >
                    <span>Look Inside</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Official Spanish Edition Cross-Link */}
            {showSpanish && (
            <div className="flex flex-col justify-between gap-3 border-t border-[#2C323D] pt-5 md:border-t-0 md:pl-6 md:pt-0">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-300">
                  Edición Oficial en Español · La Marca Firme
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#F4EFE6]">
                  <em>Inquebrantable, Sin Corona</em> (La Marca Firme, Libro Uno)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C6CBD4]">
                  La edición oficial en español de Book One — disponible en Kindle+, Paperback (ISBN 979-8-953160-04-9) y Hardcover.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.amazon.com/dp/B0HKHR8ZQW"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#F0A24B]/60 bg-[#D9822B]/15 px-3.5 py-2 text-xs font-bold text-[#F0A24B] whitespace-nowrap transition-colors hover:bg-[#D9822B] hover:text-[#0E1013]"
                >
                  <span>Ver en Amazon (Español)</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('fiction', 'trans-es-1')}
                    className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#C6CBD4] hover:text-[#F4EFE6] cursor-pointer"
                  >
                    <span>Explorar Edición ES</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
            )}
          </div>
        </div>
        </>
        )}
      </div>

      {/* Accessible Quick-View Detail Modal */}
      {selectedChronicle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prequel-modal-title"
          onClick={closeChronicleModal}
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#2C323D] bg-[#171A20] text-[#C6CBD4] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeChronicleModal}
              aria-label="Close chronicle details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2C323D] bg-[#0E1013]/90 text-[#F4EFE6] transition-colors hover:border-[#F0A24B] hover:text-[#F0A24B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0A24B]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 md:grid-cols-12 md:items-start">
              {/* Left: Full High-Res 2:3 Cover */}
              <div className="mx-auto w-full max-w-[260px] md:col-span-5 md:max-w-none">
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md border border-[#2C323D] bg-[#0E1013] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                  <PrequelCoverArt chronicle={selectedChronicle} size="modal" />
                  <span
                    className={`absolute right-3 top-3 z-20 inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${
                      isPrequelLive(selectedChronicle)
                        ? 'border-emerald-300/70 bg-emerald-400 text-[#0E1013]'
                        : 'border-[#F0A24B]/80 bg-[#0E1013]/92 text-[#F0A24B]'
                    }`}
                  >
                    {isPrequelLive(selectedChronicle) ? 'LIVE NOW' : 'COMING SOON'}
                  </span>
                </div>
              </div>

              {/* Right: Complete Title, Metadata, Full Blurb & CTAs */}
              <div className="flex flex-col justify-between md:col-span-7 md:pr-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#F0A24B] tabular-nums">
                    <span className="font-bold tracking-[0.14em] uppercase">
                      CHRONICLE {selectedChronicle.id}
                    </span>
                    <span aria-hidden="true" className="text-[#2C323D]">·</span>
                    <span className="text-[#C6CBD4]">{selectedChronicle.group}</span>
                  </div>

                  <h3
                    id="prequel-modal-title"
                    className="mt-2 font-display text-2xl font-bold leading-tight text-[#F4EFE6] sm:text-3xl"
                  >
                    {selectedChronicle.title}
                  </h3>

                  <p className="mt-2 text-xs font-semibold text-[#F0A24B]">
                    {selectedChronicle.pairing}
                  </p>

                  <div className="mt-5 border-t border-[#2C323D] pt-5">
                    <p className="text-sm leading-[1.75] text-[#C6CBD4] sm:text-[15px]">
                      {selectedChronicle.blurb}
                    </p>
                  </div>

                  <p className="mt-4 font-mono text-[11px] text-[#C6CBD4]/80">
                    Standalone {selectedChronicle.wordCount ? `${selectedChronicle.wordCount.toLocaleString()}-Word ` : '~10,000-Word '}
                    Origin Chronicle · 100% Spoiler-Free Entry Point · By CJ GREEN
                  </p>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-6 flex flex-col gap-3 border-t border-[#2C323D] pt-5">
                  {isPrequelLive(selectedChronicle) && selectedChronicle.downloadUrl ? (
                    selectedChronicle.deliveryMode === 'bookfunnel' ? (
                      <a
                        href={selectedChronicle.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#D9822B] px-5 py-3 text-sm font-bold text-[#0E1013] transition-colors hover:bg-[#F0A24B]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Get Free Ebook via BookFunnel</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={selectedChronicle.downloadUrl}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#D9822B] px-5 py-3 text-sm font-bold text-[#0E1013] transition-colors hover:bg-[#F0A24B]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Request Free BookFunnel Copy</span>
                      </a>
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRequestEarlyAccess(selectedChronicle)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#D9822B] px-5 py-3 text-sm font-bold text-[#0E1013] transition-colors hover:bg-[#F0A24B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0A24B]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Join the Reader Circle for Early Access</span>
                    </button>
                  )}

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <a
                      href="#books"
                      onClick={handleStartBookOne}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[#2C323D] bg-[#0E1013] px-4 py-3 text-xs font-semibold text-[#F4EFE6] transition-colors hover:border-[#F0A24B] hover:text-[#F0A24B]"
                    >
                      <BookOpen className="h-4 w-4 text-[#F0A24B]" aria-hidden="true" />
                      <span>Start Book 1: Unbroken, Uncrowned</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyChronicleLink(selectedChronicle)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#2C323D] bg-[#0E1013] px-4 py-3 text-xs font-semibold text-[#C6CBD4] transition-colors hover:border-[#F0A24B] hover:text-[#F4EFE6] cursor-pointer whitespace-nowrap"
                    >
                      {chronicleLinkCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-300">Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="h-3.5 w-3.5 text-[#F0A24B]" aria-hidden="true" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
