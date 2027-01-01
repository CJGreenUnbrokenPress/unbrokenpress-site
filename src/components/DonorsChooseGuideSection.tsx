import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCopy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  DONORS_CHOOSE_CATALOG,
  DONORS_CHOOSE_COMPLIANCE_NOTICE,
  DONORS_CHOOSE_GROUPS,
  DONORS_CHOOSE_STEPS,
  DONORS_CHOOSE_TEACHERS_URL,
} from '../data/donorsChooseData';

type DonorsChooseTabId = (typeof DONORS_CHOOSE_GROUPS)[number]['id'];

interface DonorsChooseGuideSectionProps {
  onJumpToDirectQuote: () => void;
  expandWalkthroughSignal?: number;
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy for strict iframe/permission contexts
    }
  }

  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export const DonorsChooseGuideSection: React.FC<DonorsChooseGuideSectionProps> = ({
  onJumpToDirectQuote,
  expandWalkthroughSignal = 0,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [activeDirectoryTab, setActiveDirectoryTab] = useState<DonorsChooseTabId>('flip-books');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (expandWalkthroughSignal > 0) {
      setWalkthroughOpen(true);
    }
  }, [expandWalkthroughSignal]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (key: string, value: string, label: string) => {
    const ok = await copyTextWithFallback(value);
    if (timerRef.current) window.clearTimeout(timerRef.current);

    if (ok) {
      setCopiedKey(key);
      setToastMessage(`Copied ${label}: ${value}`);
    } else {
      setCopiedKey(null);
      setToastMessage(`Select and copy ${label}: ${value}`);
    }

    timerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      setToastMessage(null);
    }, 2400);
  };

  return (
    <section
      id="donorschoose-guide"
      aria-labelledby="donorschoose-heading"
      className="border-b border-slate-200 bg-white py-16"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* A. Section Header & Value Proposition */}
        <div className="rounded-lg border-2 border-[#C99E4C]/55 bg-gradient-to-br from-[#FBF8F1] via-white to-[#F8FAFC] p-6 shadow-sm sm:p-9">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#C99E4C]/60 bg-[#C99E4C]/12 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#8A5D12]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B47A1E]" aria-hidden="true" />
                <span>ZERO OUT-OF-POCKET CLASSROOM FUNDING</span>
              </div>

              <h2
                id="donorschoose-heading"
                className="mt-4 font-display text-2xl font-bold leading-tight text-[#0F1E3A] sm:text-4xl"
              >
                No Department Budget? Fund a Class Set via DonorsChoose.
              </h2>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                Every Unbroken Learning print workbook and classroom library paperback is
                Prime-eligible and automatically indexed inside{' '}
                <strong className="font-semibold text-[#0F1E3A]">
                  DonorsChoose’s Amazon Business vendor directory
                </strong>
                . Public and charter school teachers across the U.S. can request class sets for
                just{' '}
                <strong className="font-semibold text-[#0F1E3A]">
                  1 Standard Project Point
                </strong>
                —no outside-vendor Special Request forms or manual quotes required.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-md border border-[#C99E4C]/40 bg-white px-4 py-3.5 text-xs text-slate-700 shadow-xs lg:min-w-[255px]">
              <p className="font-mono text-[11px] font-bold tracking-wider text-[#8A5D12]">
                FAST-FUNDING BENCHMARKS
              </p>
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-2">
                <span className="text-slate-600">Vendor Path</span>
                <span className="font-semibold text-[#0F1E3A]">Amazon Business</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-600">Project Points</span>
                <span className="font-mono font-semibold text-[#047857]">1 Standard Point</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-600">Sweet-Spot Goal</span>
                <span className="font-mono font-semibold tabular-nums text-[#0F1E3A]">
                  $400 – $620
                </span>
              </div>
            </div>
          </div>

          {/* B. Collapsible 4-Step Teacher Walkthrough Accordion */}
          <div className="mt-8 border-t border-[#C99E4C]/30 pt-6">
            <button
              type="button"
              onClick={() => setWalkthroughOpen((prev) => !prev)}
              aria-expanded={walkthroughOpen}
              aria-controls="donorschoose-walkthrough-panel"
              className="flex w-full items-center justify-between gap-4 rounded-md border border-[#C99E4C]/45 bg-white px-4 py-3.5 text-left shadow-xs transition-colors hover:border-[#0F1E3A]/45 hover:bg-[#FBF8F1] cursor-pointer sm:px-5"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-[#047857] uppercase">
                  Classroom Crowdfunding Guide · Takes under 15 minutes
                </p>
                <h3 className="mt-0.5 font-display text-lg font-semibold text-[#0F1E3A] sm:text-xl">
                  4-Step DonorsChoose Walkthrough &amp; Screener Tips
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#0F1E3A] shrink-0">
                <span>{walkthroughOpen ? 'Hide Steps' : 'Show 4 Steps'}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#047857] transition-transform duration-200 ${
                    walkthroughOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>

            <div
              id="donorschoose-walkthrough-panel"
              data-open={walkthroughOpen ? 'true' : 'false'}
              aria-hidden={!walkthroughOpen}
              className="disclosure-grid"
            >
              <div className="disclosure-inner">
                <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {DONORS_CHOOSE_STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-[#C99E4C]/70"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-7 w-9 items-center justify-center rounded-sm border border-[#C99E4C]/55 bg-[#0F1E3A] font-mono text-xs font-bold text-[#F5CF7A] tabular-nums">
                            {step.number}
                          </span>
                          <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400">
                            STEP {step.number} OF 04
                          </span>
                        </div>

                        <h4 className="mt-3.5 font-display text-base font-semibold leading-snug text-[#0F1E3A]">
                          {step.title}
                        </h4>

                        <p className="mt-2 text-xs leading-relaxed text-slate-700">{step.body}</p>
                      </div>

                      {step.tipText && (
                        <div className="mt-4 rounded-sm border-l-2 border-[#C99E4C] bg-[#FBF8F1] px-3 py-2 text-[11px] leading-relaxed text-slate-700">
                          <strong className="font-semibold text-[#8A5D12]">
                            {step.tipLabel}:
                          </strong>{' '}
                          {step.tipText}
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* C. Interactive Tabbed 1-Click Copy ASIN / ISBN Catalog Directory for Teachers */}
          <div className="mt-8 border-t border-[#C99E4C]/30 pt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#047857]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>1-Click Copy Identifier Directory</span>
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#0F1E3A] sm:text-2xl">
                  Classroom-Ready Print Catalog for Amazon Business
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Copy an exact Print ASIN, ISBN-13, or book title below, then paste it into the Amazon
                  Business search bar inside your DonorsChoose cart.
                </p>
              </div>

              {/* Live Copy Confirmation Toast */}
              <div
                aria-live="polite"
                className="min-h-[34px] flex items-center sm:justify-end"
              >
                {toastMessage && (
                  <div className="inline-flex items-center gap-1.5 rounded-sm border border-[#047857]/40 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-semibold text-[#047857] shadow-xs">
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{toastMessage}</span>
                  </div>
                )}
              </div>
            </div>

            {/* 3 Horizontal Category Tabs */}
            <div
              role="tablist"
              aria-label="DonorsChoose catalog categories"
              className="mt-5 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3"
            >
              {DONORS_CHOOSE_GROUPS.map((group) => {
                const count = DONORS_CHOOSE_CATALOG.filter(
                  (item) => item.category === group.id
                ).length;
                const active = activeDirectoryTab === group.id;
                const shortLabel =
                  group.id === 'flip-books'
                    ? 'Science 2-in-1 Flip-Books'
                    : group.id === 'stem-shelf'
                      ? 'AI Literacy & STEM'
                      : 'English & Spanish Library Pair';
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDirectoryTab(group.id)}
                    className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                      active
                        ? 'border-[#0F1E3A] bg-[#0F1E3A] text-white shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F1E3A]/40 hover:text-[#0F1E3A]'
                    }`}
                  >
                    {shortLabel} ({count})
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              {DONORS_CHOOSE_GROUPS.filter((group) => group.id === activeDirectoryTab).map(
                (group) => {
                  const items = DONORS_CHOOSE_CATALOG.filter(
                    (item) => item.category === group.id
                  );

                  return (
                    <div key={group.id} role="tabpanel">
                      <div className="flex flex-col gap-0.5 pb-2 sm:flex-row sm:items-baseline sm:justify-between">
                        <h4 className="font-display text-base font-semibold text-[#0F1E3A]">
                          {group.heading}
                        </h4>
                        <span className="text-xs text-slate-500">{group.subheading}</span>
                      </div>

                      <div className="mt-2.5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                        {items.map((item) => {
                        const asinKey = `${item.id}-asin`;
                        const isbnKey = `${item.id}-isbn`;
                        const hcIsbnKey = `${item.id}-hc-isbn`;
                        const searchKey = `${item.id}-search`;

                        return (
                          <article
                            key={item.id}
                            className="flex flex-col justify-between gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-xs transition-colors hover:border-[#0F1E3A]/40"
                          >
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                <span className="font-semibold text-[#047857]">
                                  {item.gradeBand}
                                </span>
                                {item.statusNote && (
                                  <span className="rounded-sm border border-[#C99E4C]/50 bg-[#FBF8F1] px-2 py-0.5 font-medium text-[#8A5D12]">
                                    {item.statusNote}
                                  </span>
                                )}
                              </div>

                              <h5 className="mt-1.5 font-display text-base font-semibold leading-snug text-[#0F1E3A]">
                                {item.title}
                              </h5>

                              {(item.asin || item.isbn || item.hardcoverIsbn) && (
                                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-600 tabular-nums">
                                  {item.asin && (
                                    <span>
                                      <strong className="font-semibold text-slate-800">
                                        Print ASIN:
                                      </strong>{' '}
                                      {item.asin}
                                    </span>
                                  )}
                                  {item.isbn && (
                                    <span>
                                      <strong className="font-semibold text-slate-800">
                                        {item.hardcoverIsbn ? 'PB ISBN:' : 'ISBN:'}
                                      </strong>{' '}
                                      {item.isbn}
                                    </span>
                                  )}
                                  {item.hardcoverIsbn && (
                                    <span>
                                      <strong className="font-semibold text-slate-800">
                                        HC ISBN:
                                      </strong>{' '}
                                      {item.hardcoverIsbn}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                              {item.asin && (
                                <button
                                  type="button"
                                  onClick={() => handleCopy(asinKey, item.asin!, 'Print ASIN')}
                                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                    copiedKey === asinKey
                                      ? 'border-[#047857] bg-[#047857] text-white'
                                      : 'border-[#0F1E3A] bg-[#0F1E3A] text-white hover:bg-[#192F59]'
                                  }`}
                                >
                                  {copiedKey === asinKey ? (
                                    <>
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copy Print ASIN</span>
                                    </>
                                  )}
                                </button>
                              )}

                              {item.isbn && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopy(
                                      isbnKey,
                                      item.isbn!,
                                      item.hardcoverIsbn ? 'Paperback ISBN' : 'ISBN'
                                    )
                                  }
                                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                    copiedKey === isbnKey
                                      ? 'border-[#047857] bg-[#047857] text-white'
                                      : item.asin
                                        ? 'border-slate-300 bg-slate-50 text-[#0F1E3A] hover:border-[#0F1E3A] hover:bg-slate-100'
                                        : 'border-[#0F1E3A] bg-[#0F1E3A] text-white hover:bg-[#192F59]'
                                  }`}
                                >
                                  {copiedKey === isbnKey ? (
                                    <>
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>{item.hardcoverIsbn ? 'Copy PB ISBN' : 'Copy ISBN'}</span>
                                    </>
                                  )}
                                </button>
                              )}

                              {item.hardcoverIsbn && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopy(hcIsbnKey, item.hardcoverIsbn!, 'Hardcover ISBN')
                                  }
                                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                    copiedKey === hcIsbnKey
                                      ? 'border-[#047857] bg-[#047857] text-white'
                                      : 'border-slate-300 bg-slate-50 text-[#0F1E3A] hover:border-[#0F1E3A] hover:bg-slate-100'
                                  }`}
                                >
                                  {copiedKey === hcIsbnKey ? (
                                    <>
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copy HC ISBN</span>
                                    </>
                                  )}
                                </button>
                              )}

                              {item.copyTitleEnabled && (
                                <button
                                  type="button"
                                  onClick={() => handleCopy(searchKey, item.title, 'Title')}
                                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                    copiedKey === searchKey
                                      ? 'border-[#047857] bg-[#047857] text-white'
                                      : item.isbn || item.asin
                                        ? 'border-slate-300 bg-slate-50 text-[#0F1E3A] hover:border-[#0F1E3A] hover:bg-slate-100'
                                        : 'border-[#0F1E3A] bg-[#0F1E3A] text-white hover:bg-[#192F59]'
                                  }`}
                                >
                                  {copiedKey === searchKey ? (
                                    <>
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Copy Title</span>
                                    </>
                                  )}
                                </button>
                              )}

                              {item.amazonUrl && (
                                <a
                                  href={item.amazonUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-sm border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#047857] hover:text-[#047857] transition-colors whitespace-nowrap sm:ml-auto"
                                >
                                  <span>{item.amazonLinkLabel || 'Preview on Amazon'}</span>
                                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </article>
                        );
                      })}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          {/* D. CTA Action Bar */}
          <div className="mt-9 flex flex-col gap-3 rounded-md border border-[#C99E4C]/50 bg-[#0F1E3A] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={DONORS_CHOOSE_TEACHERS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#E5A13B] px-5 py-3 text-sm font-bold text-[#0F1E3A] hover:bg-[#F3B95F] transition-colors whitespace-nowrap"
              >
                <span>Start a Project on DonorsChoose</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onJumpToDirectQuote}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/10 px-4 py-3 text-xs font-semibold text-white hover:border-[#E5A13B] hover:bg-white/15 transition-colors cursor-pointer sm:text-sm"
              >
                <span>Using School PO or AZ ClassWallet Instead? Request a Direct Quote</span>
                <ArrowDown className="h-3.5 w-3.5 shrink-0 text-[#F3B95F]" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs text-slate-300 lg:text-right">
              Direct School POs save <strong className="font-semibold text-[#F3B95F]">15–25%</strong> on bulk orders + include free Teacher&rsquo;s Guides.
            </p>
          </div>

          {/* E. Mandatory Legal, Brand & Ethical Compliance Footer */}
          <div className="mt-6 flex items-start gap-2.5 border-t border-slate-200 pt-5 text-[11px] leading-relaxed text-slate-500">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />
            <p>{DONORS_CHOOSE_COMPLIANCE_NOTICE}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
