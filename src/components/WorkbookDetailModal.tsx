import React, { useEffect } from 'react';
import { BookOpen, Check, ExternalLink, FileSpreadsheet, FlaskConical, X } from 'lucide-react';
import { FIVE_STEP_CER_FORMULA, WorkbookTitle } from '../data/catalogData';
import { BookCoverArt } from './BookCoverArt';

interface WorkbookDetailModalProps {
  workbook: WorkbookTitle | null;
  onClose: () => void;
  onAddToQuote: (workbook: WorkbookTitle) => void;
}

export const WorkbookDetailModal: React.FC<WorkbookDetailModalProps> = ({
  workbook,
  onClose,
  onAddToQuote,
}) => {
  useEffect(() => {
    if (!workbook) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [workbook, onClose]);

  if (!workbook) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${workbook.title} details and Look Inside sample`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-md border border-slate-200 bg-white text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-[#047857]">Unbroken Learning</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>{workbook.grade} {workbook.subject}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-medium text-[#0F1E3A]">
              {workbook.status || (workbook.amazonUrl ? 'Available Now' : 'POs & AZ ESA Accepted')}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close workbook details"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Left Cover & Purchase / PO Column */}
            <div className="md:col-span-5">
              <BookCoverArt
                title={workbook.title}
                subtitle={workbook.subtitle}
                kicker={`${workbook.grade} · ${workbook.subject}`}
                author={workbook.authors}
                imageUrl={workbook.imageUrl}
                isFinishedCover={workbook.isFinishedCover}
                variant={workbook.editionType === 'teacher' ? 'workbook-teacher' : 'workbook-student'}
                aspectClass="aspect-[17/22]"
              />

              <div className="mt-5 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">List Price</span>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#0F1E3A]">
                    ${workbook.price.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Trim Size</span>
                  <span className="font-medium text-right text-slate-800">{workbook.trimSize}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Authors</span>
                  <span className="font-medium text-right text-slate-800">{workbook.authors}</span>
                </div>
                {workbook.isbns && workbook.isbns.length > 0 ? (
                  workbook.isbns.map((entry) => (
                    <div
                      key={`${entry.label}-${entry.value}`}
                      className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2"
                    >
                      <span className="text-slate-500">{entry.label}</span>
                      <span className="font-mono tabular-nums text-right text-slate-800">
                        {entry.value}
                      </span>
                    </div>
                  ))
                ) : (
                  <>
                    {workbook.isbn && (
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500">ISBN-13</span>
                        <span className="font-mono tabular-nums text-slate-800">{workbook.isbn}</span>
                      </div>
                    )}
                    {workbook.asin && (
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500">Amazon ASIN</span>
                        <span className="font-mono tabular-nums text-slate-800">{workbook.asin}</span>
                      </div>
                    )}
                  </>
                )}
                <p className="pt-1 text-[11px] leading-relaxed text-slate-500">
                  {workbook.alignment} · School POs (15%–25% off 25+ copies) &amp; AZ ESA / ClassWallet ready.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                {workbook.amazonUrl && (
                  <a
                    href={workbook.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#047857] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#065F46] transition-colors"
                  >
                    <span>Order on Amazon</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAddToQuote(workbook);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0F1E3A] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#192F59] transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {workbook.editionType === 'teacher'
                      ? 'Include Free with 25+ Student Class PO'
                      : 'Add to Class PO / ESA Quote'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Specifications, Breakdown & Highlights */}
            <div className="md:col-span-7">
              <h2 className="font-display text-2xl font-semibold leading-tight text-[#0F1E3A] sm:text-3xl">
                {workbook.title}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#047857]">
                {workbook.subtitle}
              </p>
              <p className="mt-2 font-mono text-xs text-slate-500">
                {workbook.pageCount}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {workbook.description}
              </p>

              {(workbook.sideASummary || workbook.sideBSummary) && (
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {workbook.sideASummary && (
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold text-[#0F1E3A]">
                        {workbook.editionType === 'teacher'
                          ? 'Part I · Pacing, CER Keys & AzSCI Roadmap'
                          : 'Side A · Front Cover Up'}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {workbook.sideASummary}
                      </p>
                    </div>
                  )}
                  {workbook.sideBSummary && (
                    <div className="rounded-md border border-emerald-200 bg-emerald-50/60 p-4">
                      <p className="text-xs font-semibold text-[#047857]">
                        {workbook.editionType === 'teacher'
                          ? 'Parts II & III · Daily Logs, Tool Spreads & PLC Trackers'
                          : 'Side B · Flip 180° Upside-Down'}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                        {workbook.sideBSummary}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {workbook.highlights && workbook.highlights.length > 0 && (
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F1E3A]">
                    <BookOpen className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                    <span>
                      {workbook.editionType === 'teacher'
                        ? '192-Page Desk Architecture & Educator Features'
                        : 'Inside This Edition & Front-Cover Toolkit'}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {workbook.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Verbatim Look Inside: 5-Step CER Formula & Grade Model CER Exemplar */}
          {workbook.cerExemplar && (
            <section className="mt-8 border-t border-slate-200 pt-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#047857]">
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  <span>Look Inside · Verbatim Science CER Sample</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0F1E3A]">
                  {workbook.cerExemplar.standard}
                </span>
              </div>

              {/* 5-Step Unbroken Press CER Formula */}
              {workbook.cerExemplar.includeFiveStepFormula && (
                <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-mono text-xs font-bold tracking-wide text-[#0F1E3A]">
                    THE 5-STEP UNBROKEN PRESS CER FORMULA
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                    {FIVE_STEP_CER_FORMULA.map((item) => (
                      <div
                        key={item.step}
                        className="rounded border border-slate-200 bg-white p-3"
                      >
                        <p className="font-mono text-[11px] font-bold text-[#047857]">
                          {item.step}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Grade-Specific Model CER Exemplar */}
              <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50/45 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/80 pb-3">
                  <h3 className="font-display text-base font-bold text-[#0F1E3A]">
                    {workbook.cerExemplar.heading}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#047857]">
                    {workbook.cerExemplar.standard}
                  </span>
                </div>

                <dl className="mt-4 space-y-3 text-xs leading-relaxed">
                  <div className="rounded border border-white/80 bg-white p-3.5">
                    <dt className="font-mono font-bold text-[#0F1E3A]">PROMPT</dt>
                    <dd className="mt-1 text-slate-700">{workbook.cerExemplar.prompt}</dd>
                  </div>
                  <div className="rounded border border-white/80 bg-white p-3.5">
                    <dt className="font-mono font-bold text-[#047857]">CLAIM</dt>
                    <dd className="mt-1 text-slate-800 font-medium">{workbook.cerExemplar.claim}</dd>
                  </div>
                  <div className="rounded border border-white/80 bg-white p-3.5">
                    <dt className="font-mono font-bold text-[#0F1E3A]">EVIDENCE</dt>
                    <dd className="mt-1 text-slate-700">{workbook.cerExemplar.evidence}</dd>
                  </div>
                  <div className="rounded border border-white/80 bg-white p-3.5">
                    <dt className="font-mono font-bold text-[#047857]">REASONING</dt>
                    <dd className="mt-1 text-slate-700">{workbook.cerExemplar.reasoning}</dd>
                  </div>
                  <div className="rounded border border-white/80 bg-white p-3.5">
                    <dt className="font-mono font-bold text-[#0F1E3A]">UNANSWERED QUESTION</dt>
                    <dd className="mt-1 italic text-slate-700">{workbook.cerExemplar.unansweredQuestion}</dd>
                  </div>
                </dl>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
