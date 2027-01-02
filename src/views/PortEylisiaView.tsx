/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Maximize2,
  X,
} from 'lucide-react';
import {
  PORT_EYLISIA_BOOKS,
  PORT_EYLISIA_HERO,
  PORT_EYLISIA_PILLARS,
  PortEylisiaBook,
} from '../data/portEylisiaData';
import { FICTION_CATALOG, FictionTitle, STUDIO_INFO, ViewId } from '../data/catalogData';
import { SERIES_READER_MAGNETS } from '../data/prequelVaultData';
import { DisclosurePanel } from '../components/DisclosurePanel';
import {
  SeriesColoringCompanionsRow,
  SeriesLanguageRowsSection,
} from '../components/SeriesLanguageRows';
import { useLanguageFilter } from '../context/LanguageFilterContext';
import { getBarnesAndNobleUrl } from '../utils/regionalStore';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface PortEylisiaViewProps {
  initialSectionId?: string;
  onNavigate: (view: ViewId, itemId?: string) => void;
  onInspectBook: (book: FictionTitle) => void;
}

const FORMAT_OPTIONS = [
  'Kindle eBook',
  'Trade Paperback',
  'Hardback Edition',
  'Complete Port Eylisia Trilogy (Books 1–3)',
] as const;

export const PortEylisiaView: React.FC<PortEylisiaViewProps> = ({
  initialSectionId,
  onNavigate,
  onInspectBook,
}) => {
  const { languageFilter, setLanguageFilter, showEnglish, uiCopy, localizeAmazonUrl } =
    useLanguageFilter();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [lightboxBook, setLightboxBook] = useState<PortEylisiaBook | null>(null);

  // Release Alert Modal state
  const [alertTarget, setAlertTarget] = useState<PortEylisiaBook | 'trilogy' | null>(null);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertName, setAlertName] = useState('');
  const [alertFormat, setAlertFormat] = useState<string>(FORMAT_OPTIONS[0]);
  const [alertError, setAlertError] = useState('');
  const [alertSubmitted, setAlertSubmitted] = useState(false);

  useEffect(() => {
    if (!initialSectionId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(initialSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialSectionId]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxBook(null);
        setAlertTarget(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const scrollToBook = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openAlertModal = (target: PortEylisiaBook | 'trilogy') => {
    setAlertTarget(target);
    setAlertError('');
    setAlertSubmitted(false);
    setAlertFormat(
      target === 'trilogy' ? 'Complete Port Eylisia Trilogy (Books 1–3)' : FORMAT_OPTIONS[0]
    );
  };

  const handleOpenInspect = (catalogId: string) => {
    const found = FICTION_CATALOG.find((b) => b.id === catalogId);
    if (found) {
      onInspectBook(found);
    }
  };

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = alertEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setAlertError('Please enter a valid email address for your release alert.');
      return;
    }
    setAlertError('');
    setAlertSubmitted(true);
  };

  const activeAlertLabel =
    alertTarget === 'trilogy'
      ? 'The Port Eylisia Trilogy — Complete Series Alerts (Books 1–3)'
      : alertTarget
        ? `${alertTarget.title} (${alertTarget.bookNumberLabel} · ${alertTarget.subtitle})`
        : '';

  const dispatchSubject = encodeURIComponent(`Port Eylisia Release Alert: ${activeAlertLabel}`);
  const dispatchBody = encodeURIComponent(
    `Hello Unbroken Press,\n\nPlease notify me regarding:\n- Title: ${activeAlertLabel}\n- Preferred Format: ${alertFormat}\n- Reader Name: ${alertName.trim() || 'Reader'}\n- Email: ${alertEmail.trim()}\n\nThank you!`
  );
  const gmailDispatchUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${dispatchSubject}&body=${dispatchBody}`;
  const mailtoDispatchUrl = `mailto:${STUDIO_INFO.email}?subject=${dispatchSubject}&body=${dispatchBody}`;

  return (
    <div id="port-eylisia" className="scroll-mt-20 bg-[#071019] text-[#E6EEF5]">
      {/* ===================================================================
          SECTION 1: MARITIME SERIES HERO
      =================================================================== */}
      <section className="relative overflow-hidden border-b border-[#22364A] bg-[radial-gradient(ellipse_at_top,rgba(56,118,168,0.22),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(229,154,56,0.12),transparent_52%)]">
        {/* Crisp Nautical Chart Grid Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94B8D7 1px, transparent 1px), linear-gradient(to bottom, #22364A 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          {/* Breadcrumb & Imprint Eyebrow */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#22364A]/80 pb-4 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-medium text-[#9DB7CE]">
              <Anchor className="h-3.5 w-3.5 text-[#E59A38]" aria-hidden="true" />
              <span>
                {languageFilter === 'es'
                  ? 'La Trilogía de Port Eylisia · Ediciones en Español · Unbroken Press'
                  : languageFilter === 'de'
                    ? 'Die Port-Eylisia-Trilogie · Deutsche Ausgaben · Unbroken Press'
                    : languageFilter === 'fr'
                      ? 'La Trilogie de Port-Eylisia · Éditions Françaises · Unbroken Press'
                      : PORT_EYLISIA_HERO.eyebrow}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('fiction')}
              className="text-xs font-medium text-[#CBD8E6] hover:text-[#F5B759] transition-colors cursor-pointer whitespace-nowrap"
            >
              {uiCopy.actions.backToCatalog}
            </button>
          </div>

          {/* Centered Display Header */}
          <div className="mt-8 text-center">
            <h1 className="mx-auto max-w-4xl text-balance font-display text-[clamp(2.25rem,5.4vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.015em] text-[#F1F6FA]">
              {languageFilter === 'es'
                ? 'La Trilogía de Port Eylisia'
                : languageFilter === 'de'
                  ? 'Die Port-Eylisia-Trilogie'
                  : languageFilter === 'fr'
                    ? 'La Trilogie de Port-Eylisia'
                    : PORT_EYLISIA_HERO.title}
            </h1>

            <p className="mx-auto mt-3 text-sm font-medium text-[#9DB7CE] sm:text-base">
              By <strong className="font-semibold text-[#F5B759]">{PORT_EYLISIA_HERO.authorDisplay}</strong>
              <span aria-hidden="true" className="mx-2 text-[#3B556E]">·</span>
              <span>{PORT_EYLISIA_HERO.imprint}</span>
              <span aria-hidden="true" className="mx-2 text-[#3B556E]">·</span>
              <span>
                {languageFilter === 'es'
                  ? 'Tecno-Thriller Marítimo Contemporáneo'
                  : languageFilter === 'de'
                    ? 'Zeitgenössischer Maritimer Techno-Thriller'
                    : languageFilter === 'fr'
                      ? 'Techno-Thriller Maritime Contemporain'
                      : 'Contemporary Techno-Thriller'}
              </span>
            </p>

            <p className="mx-auto mt-4 max-w-3xl text-balance text-sm leading-relaxed text-[#D2DFE9] sm:text-base">
              {languageFilter === 'es'
                ? 'Una crisis silenciosa sella a 45.000 pasajeros en un mega-complejo flotante de ocho alas en el Caribe sin salida segura.'
                : languageFilter === 'de'
                  ? 'Eine lautlose Krise riegelt 45.000 Menschen auf einem schwimmenden Acht-Flügel-Megaresort in der Karibik ab.'
                  : languageFilter === 'fr'
                    ? 'Une crise silencieuse scelle 45 000 passagers sur un méga-complexe flottant à huit ailes dans les Caraïbes sans issue sûre.'
                    : PORT_EYLISIA_HERO.hook}
            </p>

            {/* Read-in-Order Jump Bar & Release Alert CTA */}
            {showEnglish && (
            <div className="mx-auto mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {PORT_EYLISIA_BOOKS.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => scrollToBook(book.id)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#2B435B] bg-[#0E1A26] px-3.5 py-2 text-xs font-semibold text-[#E6EEF5] transition-colors hover:border-[#E59A38] cursor-pointer whitespace-nowrap"
                >
                  <span className="font-mono text-[11px] text-[#E59A38] tabular-nums">
                    {book.bookNumberLabel}
                  </span>
                  <span>{book.title}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => openAlertModal('trilogy')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#E59A38] px-4 py-2 text-xs font-bold text-[#071019] transition-colors hover:bg-[#F5B759] cursor-pointer whitespace-nowrap"
              >
                <Bell className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Get Books 2 &amp; 3 Alerts</span>
              </button>
            </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2 (ROW 1): ENGLISH TRILOGY SHOWCASE (BOOKS 1–3)
      =================================================================== */}
      {showEnglish && (
      <section className="border-b border-[#22364A] py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-amber-200">
                  ENGLISH
                </span>
                <p className="text-xs font-semibold tracking-wide text-[#E59A38]">
                  Read in Order · Books 1–3
                </p>
              </div>
              <h2 className="mt-1.5 text-balance font-display text-3xl font-bold text-[#F1F6FA] sm:text-4xl">
                Three Escalating Volumes at Sea
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9DB7CE]">
              Registered Bowker ISBN-13 editions from Unbroken Press LLC across Kindle, Paperback, and Hardback.
            </p>
          </div>

          {/* 3-Column Uniform Trilogy Grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {PORT_EYLISIA_BOOKS.map((book) => {
              const isHighlighted = initialSectionId === book.id;
              return (
                <article
                  key={book.id}
                  id={book.id}
                  className={`scroll-mt-24 flex flex-col justify-between rounded-sm border bg-[#0E1A26] transition-colors duration-200 ${
                    isHighlighted
                      ? 'border-[#E59A38] shadow-[0_0_0_1px_rgba(229,154,56,0.45)]'
                      : 'border-[#22364A] hover:border-[#4B7094]'
                  }`}
                >
                  <div>
                    {/* Clean Metadata Top Strip (Unboxed Typography) */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#22364A] bg-[#09131D] px-5 py-3 text-xs">
                      <span className="font-mono font-semibold text-[#CBD8E6] tabular-nums">
                        {book.bookNumberLabel} of 3
                      </span>
                      <span
                        className={`font-medium ${
                          book.releaseStatus === 'available'
                            ? 'text-emerald-300'
                            : 'text-[#F5B759]'
                        }`}
                      >
                        {book.statusBadge}
                      </span>
                    </div>

                    {/* Uncropped 2:3 Portrait Cover Frame with object-contain & generous padding */}
                    <div className="bg-[#071019] p-5 sm:p-6">
                      <button
                        type="button"
                        onClick={() => setLightboxBook(book)}
                        className="group relative block w-full overflow-hidden rounded-[2px] border border-[#22364A] bg-[#071019] focus-visible:outline-2 focus-visible:outline-[#E59A38] cursor-pointer"
                        aria-label={`Inspect full cover artwork for ${book.title}`}
                      >
                        <div className="aspect-[2/3] w-full overflow-hidden bg-[#071019]">
                          <img
                            src={resolveAssetUrl(book.coverUrl)}
                            alt={book.coverAlt}
                            loading={book.coverLoading}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </div>
                        <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-sm border border-[#22364A] bg-[#071019]/90 px-2 py-1 text-[10px] font-medium text-[#E6EEF5] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Maximize2 className="h-3 w-3 text-[#E59A38]" aria-hidden="true" />
                          <span>Full Cover</span>
                        </span>
                      </button>
                    </div>

                    {/* Book Copy & Details */}
                    <div className="px-5 pb-5 sm:px-6">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#9DB7CE]">
                        <span>{book.subtitle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{book.authorLine}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                        {book.title}
                      </h3>

                      <p className="mt-1 text-xs font-medium text-[#7FB0D6]">
                        {book.settingFocus}
                      </p>

                      {/* Blurb */}
                      <p className="mt-3.5 text-sm leading-relaxed text-[#D2DFE9]">
                        {book.blurb}
                      </p>

                      {/* Registered Bowker ISBNs */}
                      <div className="mt-4 border-t border-[#22364A] pt-3.5">
                        <p className="text-[11px] font-semibold text-[#9DB7CE]">
                          Editions &amp; Registered Bowker ISBN-13
                        </p>
                        <dl className="mt-2 space-y-2 text-xs">
                          {book.formats.map((fmt) => {
                            const copyId = `${book.id}-${fmt.format}`;
                            const isCopied = copiedKey === copyId;
                            return (
                              <div
                                key={fmt.format}
                                className="flex items-center justify-between gap-2 border-b border-[#22364A]/60 pb-1.5 last:border-b-0 last:pb-0"
                              >
                                <dt className="text-[#9DB7CE]">{fmt.format}</dt>
                                <dd className="flex items-center gap-1.5 text-right font-mono text-[11px] text-[#E6EEF5] tabular-nums">
                                  <span>{fmt.detail}</span>
                                  {fmt.isIsbn && (
                                    <button
                                      type="button"
                                      onClick={() => handleCopyText(copyId, fmt.detail)}
                                      aria-label={`Copy ISBN ${fmt.detail}`}
                                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-[#2B435B] text-[#E59A38] hover:border-[#E59A38] hover:bg-[#E59A38]/10 transition-colors cursor-pointer"
                                    >
                                      {isCopied ? (
                                        <Check className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                                      ) : (
                                        <Copy className="h-3 w-3" aria-hidden="true" />
                                      )}
                                    </button>
                                  )}
                                </dd>
                              </div>
                            );
                          })}
                        </dl>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="space-y-2.5 border-t border-[#22364A] bg-[#09131D]/70 p-5 sm:px-6">
                    {book.releaseStatus === 'available' && book.amazonUrl ? (() => {
                      const bnUrl = getBarnesAndNobleUrl(book);
                      return (
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={localizeAmazonUrl(book.amazonUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#E59A38] px-3.5 py-2.5 text-xs font-bold text-[#071019] transition-colors hover:bg-[#F5B759] whitespace-nowrap"
                          >
                            <span>{book.amazonCtaLabel || 'Read on Amazon'}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                          {bnUrl && (
                            <a
                              href={bnUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-emerald-400/50 bg-emerald-500/12 px-3.5 py-2.5 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/22 whitespace-nowrap"
                            >
                              <span>{uiCopy.actions.barnesAndNoble}</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      );
                    })() : (
                      <button
                        type="button"
                        onClick={() => openAlertModal(book)}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#E59A38] px-4 py-2.5 text-xs font-bold text-[#071019] transition-colors hover:bg-[#F5B759] cursor-pointer whitespace-nowrap"
                      >
                        <Bell className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Get Release Alert for {book.bookNumberLabel}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleOpenInspect(book.catalogId)}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-sm border border-[#2B435B] bg-[#0E1A26] px-4 py-2 text-xs font-semibold text-[#D2DFE9] transition-colors hover:border-[#7FB0D6] hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#7FB0D6]" aria-hidden="true" />
                      <span>Open Book Specs &amp; Details</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* ===================================================================
          ROWS 2–4: INTERNATIONAL EDITIONS (ESPAÑOL → DEUTSCH → FRANÇAIS)
      =================================================================== */}
      <SeriesLanguageRowsSection
        variant="maritime"
        eyebrow="International Editions · Español → Deutsch → Français"
        heading="The Port Eylisia Trilogy Around the World"
        description="Read Books 1–3 in strict reading order across Spanish, German, and French editions with official registered Bowker ISBN-13s."
        rows={[
          {
            lang: 'es',
            label: 'La Trilogía de Port Eylisia — Español',
            subLabel: 'Libros 1–3',
            bookIds: ['trans-es-pe-1', 'trans-es-pe-2', 'trans-es-pe-3'],
            columns: 3,
          },
          {
            lang: 'de',
            label: 'Die Port-Eylisia-Trilogie — Deutsch',
            subLabel: 'Bände 1–3',
            bookIds: ['trans-de-pe-1', 'trans-de-pe-2', 'trans-de-pe-3'],
            columns: 3,
          },
          {
            lang: 'fr',
            label: 'La Trilogie de Port-Eylisia — Français',
            subLabel: 'Livres 1–3',
            bookIds: ['trans-fr-pe-1', 'trans-fr-pe-2', 'trans-fr-pe-3'],
            columns: 3,
          },
        ]}
        onNavigate={onNavigate}
        onInspectBook={onInspectBook}
      />

      {/* ===================================================================
          ROW 5: OFFICIAL COLORING COMPANIONS (EN → ES → DE → FR)
      =================================================================== */}
      <SeriesColoringCompanionsRow
        variant="maritime"
        eyebrow="Official Coloring Companions · EN → ES → DE → FR"
        heading="Voyages of Port Eylisia — All 4 Language Editions"
        description="24 single-sided 300-DPI maritime and architectural coloring plates spanning all three novels, available in English, Spanish, German, and French."
        companions={[
          { lang: 'en', comicId: 'comp-port-eylisia' },
          { lang: 'es', comicId: 'comp-port-eylisia-es', fictionId: 'trans-es-pe-coloring' },
          { lang: 'de', comicId: 'comp-port-eylisia-de', fictionId: 'trans-de-pe-coloring' },
          { lang: 'fr', comicId: 'comp-port-eylisia-fr', fictionId: 'trans-fr-pe-coloring' },
        ]}
        onNavigate={onNavigate}
        onInspectFiction={onInspectBook}
      />

      {!showEnglish && (
        <section className="border-b border-[#22364A] bg-[#0A1520] py-8">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="max-w-2xl text-sm text-[#D2DFE9]">
              {uiCopy.labels.englishSeriesNoticeBody}
            </p>
            <button
              type="button"
              onClick={() => setLanguageFilter('all')}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-sm bg-[#E59A38] px-4 py-2 text-xs font-bold text-[#071019] hover:bg-[#F5B759] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{uiCopy.actions.switchToAllLanguages}</span>
            </button>
          </div>
        </section>
      )}

      {/* ===================================================================
          SECTION 2B: FREE FOUNDING PREQUEL (BOOK 0.01 — EIGHT LEGS ON A DEAD VOLCANO)
      =================================================================== */}
      {showEnglish && (() => {
        const pePrequel = SERIES_READER_MAGNETS.find((m) => m.id === 'port-eylisia-0.01');
        if (!pePrequel) return null;
        return (
          <section
            id="port-eylisia-0.01"
            className="scroll-mt-24 border-b border-[#22364A] bg-[#0A1520] py-12 lg:py-14"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <article className="grid grid-cols-1 gap-6 rounded-sm border border-[#2B435B] bg-gradient-to-br from-[#0E1A26] via-[#071019] to-[#0E1A26] p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
                <div className="mx-auto w-full max-w-[210px] lg:col-span-3 lg:mx-0 lg:max-w-none">
                  <div className="overflow-hidden rounded-[2px] border border-[#2B435B] bg-[#071019] p-1.5 shadow-[0_14px_32px_rgba(0,0,0,0.65)]">
                    <div className="aspect-[2/3] w-full overflow-hidden bg-[#071019]">
                      <img
                        src={resolveAssetUrl(pePrequel.coverImage)}
                        alt={pePrequel.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 lg:col-span-9">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-sm bg-emerald-400 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#071019]">
                        FREE FOUNDING PREQUEL · $0.00
                      </span>
                      <span className="font-mono text-[#E59A38]">
                        {pePrequel.orderLabel} · {pePrequel.pairing}
                      </span>
                      {pePrequel.wordCount && (
                        <span className="font-mono text-[#7FB0D6] tabular-nums">
                          · {pePrequel.wordCount.toLocaleString()} Words
                        </span>
                      )}
                    </div>

                    <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:text-3xl">
                      {pePrequel.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#9DB7CE]">
                      {pePrequel.subtitle} · By CJ GREEN
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#D2DFE9]">
                      {pePrequel.blurb}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#22364A] pt-4">
                    <a
                      href={pePrequel.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#E59A38] px-5 py-2.5 text-xs font-bold text-[#071019] transition-colors hover:bg-[#F5B759] whitespace-nowrap"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{pePrequel.ctaLabel || 'Get Free Ebook via BookFunnel'}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('vault')}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border border-[#2B435B] bg-[#09131D] px-4 py-2.5 text-xs font-semibold text-[#D2DFE9] transition-colors hover:border-[#7FB0D6] hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <span>Browse All 25 Free Reader Magnets</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </section>
        );
      })()}

      {/* ===================================================================
          SECTION 3: MARITIME WORLD & TRILOGY ARCHITECTURE
      =================================================================== */}
      <section className="border-b border-[#22364A] py-14 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7FB0D6]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inside the Floating Ring</span>
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                Built on Real Maritime Stakes
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9DB7CE]">
              Contemporary techno-thriller storytelling by CJ Green—grounded in ocean engineering, corporate rivalries, and international maritime law.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PORT_EYLISIA_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-sm border border-[#22364A] bg-[#0E1A26] p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#E59A38] tabular-nums">
                  {pillar.index}. {pillar.subtitle}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C4D4E3]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <DisclosurePanel
              label="Trade, Library & Wholesale Ordering Specs (Unbroken Press LLC)"
              variant="maritime"
              triggerClassName="w-full sm:w-auto"
            >
              <div className="rounded-sm border border-[#22364A] bg-[#0E1A26] p-5 text-xs leading-relaxed text-[#C4D4E3] sm:text-sm">
                <p>
                  All editions of <strong className="text-white">The Port Eylisia Trilogy</strong> by{' '}
                  <strong className="text-white">CJ Green</strong> carry official registered Bowker ISBN-13s under{' '}
                  <strong className="text-white">Unbroken Press LLC</strong> (prefix{' '}
                  <span className="font-mono text-[#E59A38] tabular-nums">979-8-953160</span>) for bookstore, library, and institutional wholesale ordering.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('fiction')}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#2B435B] bg-[#09131D] px-3.5 py-2 text-xs font-semibold text-[#E6EEF5] hover:border-[#E59A38] transition-colors cursor-pointer"
                  >
                    <span>Browse Full Unbroken Press Books Catalog</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#2B435B] bg-[#09131D] px-3.5 py-2 text-xs font-semibold text-[#9DB7CE] hover:border-[#7FB0D6] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Wholesale &amp; Press Desk</span>
                  </button>
                </div>
              </div>
            </DisclosurePanel>
          </div>
        </div>
      </section>

      {/* ===================================================================
          COVER LIGHTBOX MODAL
      =================================================================== */}
      {lightboxBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Full cover view: ${lightboxBook.title}`}
          onClick={() => setLightboxBook(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-sm border border-[#2B435B] bg-[#0E1A26]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#22364A] px-4 py-3">
              <div>
                <p className="font-mono text-[11px] text-[#E59A38]">
                  {lightboxBook.bookNumberLabel} · {lightboxBook.subtitle}
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {lightboxBook.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxBook(null)}
                aria-label="Close cover preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#2B435B] text-[#CBD8E6] hover:border-[#E59A38] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#071019] p-4 sm:p-6">
              <div className="mx-auto aspect-[2/3] max-h-[72vh] overflow-hidden">
                <img
                  src={resolveAssetUrl(lightboxBook.coverUrl)}
                  alt={lightboxBook.coverAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          RELEASE ALERT MODAL
      =================================================================== */}
      {alertTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Port Eylisia Trilogy Release Alert"
          onClick={() => setAlertTarget(null)}
        >
          <div
            className="relative w-full max-w-md rounded-sm border border-[#2B435B] bg-[#0E1A26] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#E59A38]">
                  Unbroken Press Release Dispatch
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {activeAlertLabel}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAlertTarget(null)}
                aria-label="Close release alert dialog"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#2B435B] text-[#9DB7CE] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!alertSubmitted ? (
              <form onSubmit={handleAlertSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="pe-alert-name"
                    className="block text-xs font-medium text-[#CBD8E6]"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="pe-alert-name"
                    type="text"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    placeholder="Reader name"
                    className="mt-1.5 w-full rounded-sm border border-[#2B435B] bg-[#071019] px-3 py-2 text-sm text-white placeholder:text-[#668099] focus:border-[#E59A38] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pe-alert-email"
                    className="block text-xs font-medium text-[#CBD8E6]"
                  >
                    Email Address
                  </label>
                  <input
                    id="pe-alert-email"
                    type="email"
                    required
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-sm border border-[#2B435B] bg-[#071019] px-3 py-2 text-sm text-white placeholder:text-[#668099] focus:border-[#E59A38] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pe-alert-format"
                    className="block text-xs font-medium text-[#CBD8E6]"
                  >
                    Preferred Edition
                  </label>
                  <select
                    id="pe-alert-format"
                    value={alertFormat}
                    onChange={(e) => setAlertFormat(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#2B435B] bg-[#071019] px-3 py-2 text-sm text-white focus:border-[#E59A38] focus:outline-none"
                  >
                    {FORMAT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {alertError && (
                  <p className="text-xs font-medium text-rose-300">{alertError}</p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#E59A38] px-4 py-2.5 text-xs font-bold text-[#071019] hover:bg-[#F5B759] transition-colors cursor-pointer"
                >
                  <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prepare Release Alert Email</span>
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-[#D2DFE9]">
                  Your release alert request is ready. Send it directly to the Unbroken Press desk via Gmail or your email app:
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={gmailDispatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#E59A38] px-4 py-2.5 text-xs font-bold text-[#071019] hover:bg-[#F5B759] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Gmail</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={mailtoDispatchUrl}
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-sm border border-[#2B435B] bg-[#071019] px-4 py-2 text-xs font-semibold text-[#E6EEF5] hover:border-[#7FB0D6] transition-colors"
                  >
                    <span>Open Default Email App</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
