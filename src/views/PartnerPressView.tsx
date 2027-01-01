import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import {
  AUTHOR_INTAKE_EMAIL,
  RESIDENT_PARTNER_PRESSES,
  ResidentPartnerPress,
} from '../data/authorGuidanceData';
import { ViewId } from '../data/catalogData';

interface PartnerPressViewProps {
  slug: string;
  onNavigate: (view: ViewId, itemId?: string) => void;
}

function formatSlugAsTitle(rawSlug: string): string {
  const cleaned = rawSlug.trim().replace(/^\/+|\/+$/g, '');
  if (!cleaned) return 'Your Press Name';
  return cleaned
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export const PartnerPressView: React.FC<PartnerPressViewProps> = ({
  slug,
  onNavigate,
}) => {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const handleCopyPartnerEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      setCopiedEmail(null);
    }
  };

  const normalizedSlug = slug.trim().toLowerCase();
  const matchedPartner: ResidentPartnerPress | undefined = RESIDENT_PARTNER_PRESSES.find(
    (partner) => partner.slug.toLowerCase() === normalizedSlug
  );

  // Live Resident Partner Press Showcase (rendered whenever a partner is registered)
  if (matchedPartner) {
    return (
      <div className="bg-[#0F172A] text-[#F8FAFC]">
        <section className="border-b border-[#334155]">
          <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#334155] pb-5 text-xs">
              <p className="font-medium tracking-[0.12em] text-[#C99E4C]">
                RESIDENT INDEPENDENT PRESS · IN COOPERATION WITH UNBROKEN PRESS
              </p>
              <button
                type="button"
                onClick={() => onNavigate('author-guidance')}
                className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-[#C99E4C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>About Resident Partner Pages</span>
              </button>
            </div>

            <div className="mt-10 max-w-3xl">
              <h1 className="font-display text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-tight text-[#F8FAFC] text-balance">
                {matchedPartner.pressName}
              </h1>
              <p className="mt-3 text-base font-medium text-[#C99E4C]">
                {matchedPartner.authorName} · {matchedPartner.location}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-200">
                {matchedPartner.tagline}
              </p>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-slate-300">
                {matchedPartner.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {(matchedPartner.contactEmail || matchedPartner.externalWebsiteUrl) && (
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {matchedPartner.contactEmail && (
                    <>
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(matchedPartner.contactEmail)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#162033] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#C99E4C] transition-colors whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4 text-[#C99E4C]" aria-hidden="true" />
                        <span>Email {matchedPartner.contactEmail} (Gmail)</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPartnerEmail(matchedPartner.contactEmail!)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-[#C99E4C] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedEmail === matchedPartner.contactEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span className="text-emerald-300">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#C99E4C]" aria-hidden="true" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                  {matchedPartner.externalWebsiteUrl && (
                    <a
                      href={matchedPartner.externalWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#162033] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#C99E4C] transition-colors whitespace-nowrap"
                    >
                      <span>Visit Author Website</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#C99E4C]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Partner Catalog Grid */}
        <section className="mx-auto max-w-[1040px] px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
            Published Catalog
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {matchedPartner.books.map((book) => (
              <article
                key={book.title}
                className="flex flex-col justify-between rounded-md border border-[#334155] bg-[#162033] p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row">
                  {book.coverImageUrl ? (
                    <div className="w-32 shrink-0 overflow-hidden rounded-sm border border-[#334155] bg-[#0F172A]">
                      <img
                        src={book.coverImageUrl}
                        alt={`${book.title} book cover`}
                        referrerPolicy="no-referrer"
                        className="aspect-[2/3] w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[2/3] w-32 shrink-0 flex-col items-center justify-center rounded-sm border border-[#334155] bg-[#0F172A] p-3 text-center">
                      <BookOpen className="h-6 w-6 text-[#C99E4C]" aria-hidden="true" />
                      <span className="mt-2 text-xs font-medium text-slate-300">
                        {book.title}
                      </span>
                    </div>
                  )}

                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                      {book.title}
                    </h3>
                    {book.subtitle && (
                      <p className="mt-1 text-sm text-slate-300">{book.subtitle}</p>
                    )}
                    <p className="mt-2 text-xs text-[#C99E4C]">
                      {book.formatSummary}
                      {book.isbn ? ` · ISBN ${book.isbn}` : ''}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {book.blurb}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#334155] pt-4">
                  <a
                    href={book.retailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C99E4C] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#D8B268] transition-colors whitespace-nowrap"
                  >
                    <span>{book.retailLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 border-t border-[#334155] pt-6 text-xs leading-relaxed text-slate-400">
            Hosted in friendly cooperation with Unbroken Press LLC. All copyrights, ISBNs, retail
            listings, and book sales belong 100% to {matchedPartner.pressName} and{' '}
            {matchedPartner.authorName}.
          </p>
        </section>
      </div>
    );
  }

  // Open Cooperative Route Preview (ready for future Resident Partner Presses)
  const previewPressName = formatSlugAsTitle(slug || 'your-press-name');
  const displaySlug = normalizedSlug || 'your-press-name';

  return (
    <div className="bg-[#0F172A] text-[#F8FAFC]">
      <section className="border-b border-[#334155]">
        <div className="mx-auto max-w-[920px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#334155] pb-5 text-xs">
            <p className="font-medium tracking-[0.12em] text-[#C99E4C]">
              COOPERATIVE RESIDENT PARTNER PRESS ROUTE
            </p>
            <button
              type="button"
              onClick={() => onNavigate('author-guidance')}
              className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-[#C99E4C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to For Fellow Authors</span>
            </button>
          </div>

          <div className="mt-10 max-w-3xl">
            <p className="font-mono text-xs text-slate-400">
              unbrokenpress.com/partners/{displaySlug}
            </p>
            <h1 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight text-[#F8FAFC] text-balance">
              {previewPressName}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.8] text-slate-200">
              This cooperative Resident Independent Press address is open and ready for a fellow
              independent author or small press. Every Resident Partner page on unbrokenpress.com
              celebrates the author&apos;s own press name, showcases their books with direct links
              to their own retail stores, and keeps 100% of their rights and royalties in their own
              hands.
            </p>
          </div>

          {/* Cooperative Blueprint Preview */}
          <div className="mt-10 rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
              WHAT A RESIDENT PARTNER PRESS PAGE INCLUDES
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border-t border-[#334155] pt-4">
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Your Own Press Identity
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Your press name, author bio, location, and direct contact links sit front and
                  center at a clean permanent address like{' '}
                  <span className="font-mono text-xs text-[#C99E4C]">
                    #partners/{displaySlug}
                  </span>
                  .
                </p>
              </div>

              <div className="border-t border-[#334155] pt-4">
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Direct 100%-Royalty Links
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Every book card displays your uncropped cover, ISBN details, and synopsis, with
                  buy buttons pointing straight to your own Amazon, IngramSpark, or bookstore
                  listings.
                </p>
              </div>

              <div className="border-t border-[#334155] pt-4">
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Simple Cooperative Terms
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  $300 one-time build fee, $0 recurring hosting fees going forward, up to 4 free
                  updates every calendar year, and $50 per extra update if needed.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#334155] pt-6">
              <button
                type="button"
                onClick={() => onNavigate('author-guidance')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C99E4C] px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#D8B268] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Read Our Friendly Author Page &amp; Inquiry Form</span>
              </button>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  AUTHOR_INTAKE_EMAIL
                )}&su=${encodeURIComponent('Resident Independent Press Webpage Question')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#C99E4C] transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4 text-[#C99E4C]" aria-hidden="true" />
                <span>{AUTHOR_INTAKE_EMAIL} (Gmail)</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopyPartnerEmail(AUTHOR_INTAKE_EMAIL)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-[#C99E4C] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail === AUTHOR_INTAKE_EMAIL ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#C99E4C]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {RESIDENT_PARTNER_PRESSES.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                Current Resident Partner Presses
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {RESIDENT_PARTNER_PRESSES.map((partner) => (
                  <li key={partner.slug}>
                    <button
                      type="button"
                      onClick={() => onNavigate('partners', partner.slug)}
                      className="w-full rounded-md border border-[#334155] bg-[#162033] p-5 text-left hover:border-[#C99E4C] transition-colors cursor-pointer"
                    >
                      <p className="font-display text-lg font-semibold text-[#F8FAFC]">
                        {partner.pressName}
                      </p>
                      <p className="mt-1 text-xs text-[#C99E4C]">
                        {partner.authorName} · {partner.location}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
