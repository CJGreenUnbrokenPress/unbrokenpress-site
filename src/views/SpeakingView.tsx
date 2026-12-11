/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Maximize2,
  Send,
  X,
} from 'lucide-react';
import {
  AUDIENCE_SIZE_OPTIONS,
  BOOK_BUNDLE_OPTIONS,
  BOOK_BUNDLE_YES_OPTION,
  CONTRACTING_METHOD_OPTIONS,
  EVENT_TYPE_OPTIONS,
  HONORARIUM_BUDGET_OPTIONS,
  KEYNOTE_TOPIC_OPTIONS,
  PRESENTATION_FORMAT_OPTIONS,
  PROCUREMENT_TRUST_ITEMS,
  SIGNATURE_KEYNOTES,
  SPEAKER_BIOS,
  SPEAKER_ONE_SHEET_PDF_URL,
  SPEAKER_ONE_SHEET_PREVIEW_IMG_URL,
  SPEAKING_INQUIRY_EMAIL,
  SPEAKING_WEBHOOK_URL,
} from '../data/speakingData';
import { ViewId } from '../data/catalogData';
import { DisclosurePanel } from '../components/DisclosurePanel';

interface SpeakingViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

interface SpeakingFormState {
  // 1. Organization & Planner Details
  organizationName: string;
  contactNameRole: string;
  workEmail: string;
  directPhone: string;
  organizationWebsite: string;

  // 2. Event Logistics & Format
  eventType: string;
  proposedDates: string;
  eventLocation: string;
  audienceSize: string;
  presentationFormat: string;

  // 3. Topic & Book Bundle Preferences
  preferredTopic: string;
  bookBundleInterest: string;

  // 4. Honorarium Budget & Purchasing Path
  budgetRange: string;
  contractingMethod: string;
  eventThemeNotes: string;
}

const INITIAL_SPEAKING_FORM: SpeakingFormState = {
  organizationName: '',
  contactNameRole: '',
  workEmail: '',
  directPhone: '',
  organizationWebsite: '',
  eventType: '',
  proposedDates: '',
  eventLocation: '',
  audienceSize: AUDIENCE_SIZE_OPTIONS[1],
  presentationFormat: '',
  preferredTopic: '',
  bookBundleInterest: '',
  budgetRange: '',
  contractingMethod: CONTRACTING_METHOD_OPTIONS[0],
  eventThemeNotes: '',
};

type SpeakingFormErrors = Partial<Record<keyof SpeakingFormState, string>>;

export const SpeakingView: React.FC<SpeakingViewProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<SpeakingFormState>(INITIAL_SPEAKING_FORM);
  const [errors, setErrors] = useState<SpeakingFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedRequest, setCopiedRequest] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'sent' | 'skipped'>('idle');
  const [oneSheetZoomOpen, setOneSheetZoomOpen] = useState(false);

  const keynotesRef = useRef<HTMLElement>(null);
  const bookingFormRef = useRef<HTMLElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!oneSheetZoomOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOneSheetZoomOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [oneSheetZoomOpen]);

  const updateField = <K extends keyof SpeakingFormState>(
    key: K,
    value: SpeakingFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const scrollToFormWithPreset = (preset?: {
    topic?: string;
    bundle?: string;
  }) => {
    if (preset?.topic) {
      updateField('preferredTopic', preset.topic);
    }
    if (preset?.bundle) {
      updateField('bookBundleInterest', preset.bundle);
    }
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const structuredEventBrief = useMemo(() => {
    const lines: string[] = [
      'UNBROKEN PRESS SPEAKERS BUREAU · KEYNOTE BOOKING & AVAILABILITY INQUIRY',
      '========================================================================',
      '',
      '1. ORGANIZATION & PLANNER DETAILS',
      `Organization / School District / Company: ${form.organizationName.trim() || '(Not provided)'}`,
      `Contact Name & Title/Role: ${form.contactNameRole.trim() || '(Not provided)'}`,
      `Work Email: ${form.workEmail.trim() || '(Not provided)'}`,
      `Direct Phone: ${form.directPhone.trim() || '(Not provided)'}`,
      `Organization Website: ${form.organizationWebsite.trim() || '(Not provided)'}`,
      '',
      '2. EVENT LOGISTICS & FORMAT',
      `Event Type: ${form.eventType || '(Not selected)'}`,
      `Proposed Event Date(s) / Window: ${form.proposedDates.trim() || '(Not provided)'}`,
      `Event Location & Venue Type: ${form.eventLocation.trim() || '(Not provided)'}`,
      `Estimated Audience Size: ${form.audienceSize || '(Not selected)'}`,
      `Preferred Presentation Format: ${form.presentationFormat || '(Not selected)'}`,
      '',
      '3. TOPIC & BOOK BUNDLE PREFERENCES',
      `Preferred Keynote Topic: ${form.preferredTopic || '(Not selected)'}`,
      `All-Staff / Attendee Book Bundle Interest: ${form.bookBundleInterest || '(Not selected)'}`,
      '',
      '4. HONORARIUM BUDGET & PURCHASING PATH',
      `Allocated Speaking Honorarium Budget Range: ${form.budgetRange || '(Not selected)'}`,
      `Payment / Contracting Method: ${form.contractingMethod || '(Not selected)'}`,
      'Event Theme, Audience & Desired Takeaways:',
      form.eventThemeNotes.trim() || '(Not provided)',
      '',
      'Vendor Credentials: Unbroken Press LLC (Phoenix, AZ) • D-U-N-S®: 15-254-5514 • AZ ACC ID: 25141590 • Bowker ISBN Prefix: 979-8-953160 • Signed W-9 Ready',
    ];
    return lines.join('\n');
  }, [form]);

  const emailSubject = `Keynote Speaking Inquiry - ${
    form.organizationName.trim() || 'Organization'
  } (${form.proposedDates.trim() || 'Target Date'})`;

  const mailtoUrl = `mailto:${SPEAKING_INQUIRY_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(structuredEventBrief)}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SPEAKING_INQUIRY_EMAIL
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(structuredEventBrief)}`;

  const validateForm = (): SpeakingFormErrors => {
    const nextErrors: SpeakingFormErrors = {};

    if (!form.organizationName.trim()) {
      nextErrors.organizationName = 'Please enter your organization, school district, or company name.';
    }
    if (!form.contactNameRole.trim()) {
      nextErrors.contactNameRole = 'Please include your name and title or role.';
    }
    if (!form.workEmail.trim()) {
      nextErrors.workEmail = 'Please enter your work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid work email address.';
    }
    if (!form.directPhone.trim()) {
      nextErrors.directPhone = 'Please include a direct phone number for scheduling follow-up.';
    }
    if (!form.eventType) {
      nextErrors.eventType = 'Please select your event type.';
    }
    if (!form.proposedDates.trim()) {
      nextErrors.proposedDates = 'Please share your proposed event date(s) or target month.';
    }
    if (!form.eventLocation.trim()) {
      nextErrors.eventLocation = 'Please enter the event city, state, and venue type (or Virtual).';
    }
    if (!form.presentationFormat) {
      nextErrors.presentationFormat = 'Please choose your preferred presentation format.';
    }
    if (!form.preferredTopic) {
      nextErrors.preferredTopic = 'Please choose a preferred keynote topic or custom theme.';
    }
    if (!form.bookBundleInterest) {
      nextErrors.bookBundleInterest = 'Please indicate whether you would like book bundle pricing.';
    }
    if (!form.budgetRange) {
      nextErrors.budgetRange = 'Please select an honorarium budget range or formal quote tier.';
    }
    if (!form.eventThemeNotes.trim()) {
      nextErrors.eventThemeNotes =
        'Please share a few lines about your event theme, audience, and goals.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const foundErrors = validateForm();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      const firstKey = Object.keys(foundErrors)[0];
      const targetEl = document.getElementById(`speaking-field-${firstKey}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setErrors({});
    setSubmitted(true);

    // Optional non-blocking JSON POST when SPEAKING_WEBHOOK_URL is configured
    if (SPEAKING_WEBHOOK_URL) {
      setWebhookStatus('sent');
      fetch(SPEAKING_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submittedAt: new Date().toISOString(),
          recipient: SPEAKING_INQUIRY_EMAIL,
          subject: emailSubject,
          ...form,
          structuredEventBrief,
        }),
      }).catch(() => {
        // Non-blocking fallback: mailto and clipboard backup remain ready
      });
    } else {
      setWebhookStatus('skipped');
    }

    // Open pre-addressed mailto cleanly without window.open
    const mailAnchor = document.createElement('a');
    mailAnchor.href = mailtoUrl;
    mailAnchor.style.display = 'none';
    document.body.appendChild(mailAnchor);
    mailAnchor.click();
    document.body.removeChild(mailAnchor);

    window.setTimeout(() => {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleCopyProposalRequest = async () => {
    try {
      await navigator.clipboard.writeText(structuredEventBrief);
    } catch {
      const tempArea = document.createElement('textarea');
      tempArea.value = structuredEventBrief;
      tempArea.style.position = 'fixed';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore
      }
      document.body.removeChild(tempArea);
    }
    setCopiedRequest(true);
    window.setTimeout(() => setCopiedRequest(false), 2600);
  };

  const inputBaseClass =
    'mt-2 block w-full min-h-[44px] rounded-md border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-400 transition-colors focus:border-[#C99E4C] focus:outline-none focus:ring-2 focus:ring-[#C99E4C]/30';

  const errorCount = Object.keys(errors).length;

  return (
    <div className="bg-[#0F172A] text-[#F8FAFC]">
      {/* =====================================================================
          SECTION 1: EXECUTIVE HERO & THE CO-PRESENTING DUO ADVANTAGE
      ===================================================================== */}
      <section className="border-b border-[#334155]">
        <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
              UNBROKEN PRESS SPEAKERS BUREAU · SCHOOL DISTRICTS, CONFERENCES &amp; CORPORATE KICKOFFS
            </p>

            <h1 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.1] tracking-tight text-[#F8FAFC] text-balance">
              Real Voices From the Arena: 60-Minute Keynotes on Human-First AI, Resilient
              Culture &amp; Shared Work.
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Active Arizona educators and publishers CJ and Sandra Green deliver co-presented
              keynotes built on real classrooms, 25 years of operations, and practical Monday-morning tools.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToFormWithPreset()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C99E4C] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] cursor-pointer whitespace-nowrap"
              >
                <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Check Date Availability &amp; Request Proposal</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  keynotesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#162033] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#C99E4C] hover:text-[#C99E4C] cursor-pointer whitespace-nowrap"
              >
                <span>Explore Signature Keynotes</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={SPEAKER_ONE_SHEET_PDF_URL}
                download="CJ_and_Sandra_Green_Speaker_One_Sheet_Unbroken_Press.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C99E4C]/55 bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#C99E4C] transition-colors hover:border-[#C99E4C] hover:bg-[#162033] whitespace-nowrap"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Speaker One-Sheet (PDF)</span>
              </a>
            </div>
          </div>

          {/* 4-Column Procurement Trust Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#334155] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCUREMENT_TRUST_ITEMS.map((item, idx) => (
              <div
                key={item}
                className="rounded-md border border-[#334155] bg-[#162033] px-4 py-3"
              >
                <p className="font-mono text-[11px] font-semibold text-[#C99E4C] tabular-nums">
                  0{idx + 1}
                </p>
                <p className="mt-1 text-xs font-medium leading-snug text-[#F8FAFC] sm:text-sm">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-md border border-[#C99E4C]/30 bg-[#162033]/80 px-4 py-2.5">
            <p className="font-mono text-[11px] leading-relaxed text-slate-200">
              <strong className="font-semibold text-[#C99E4C]">Vendor Credentials:</strong>{' '}
              Unbroken Press LLC (Phoenix, AZ) • D-U-N-S®: 15-254-5514 • AZ ACC ID: 25141590 • Bowker ISBN Prefix: 979-8-953160 • Signed W-9 Ready
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: THREE SIGNATURE 60-MINUTE KEYNOTE PROGRAMS
      ===================================================================== */}
      <section ref={keynotesRef} className="scroll-mt-20 border-b border-[#334155] bg-[#0F172A]">
        <div className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
              OPENING CONVOCATIONS · IN-SERVICE PLENARIES · CORPORATE KICKOFFS
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold text-[#F8FAFC] sm:text-4xl text-balance">
              Three Signature 60-Minute Keynote Programs
            </h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-slate-300">
              Every presentation is delivered live with authentic classroom and operations stories,
              sharp humor, and zero recycled slide decks. Choose our co-presented husband-and-wife
              duo format or solo keynote delivery.
            </p>
          </div>

          <div className="mt-10 space-y-7">
            {SIGNATURE_KEYNOTES.map((keynote) => (
              <article
                key={keynote.id}
                className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-2 border-b border-[#334155] pb-5 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-3xl">
                    <p className="font-mono text-xs font-semibold tracking-wider text-[#C99E4C]">
                      {keynote.numberLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[#F8FAFC] sm:text-[26px]">
                      &ldquo;{keynote.title}&rdquo;
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToFormWithPreset({ topic: keynote.topicOptionValue })
                    }
                    className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-md border border-[#C99E4C]/65 bg-[#0F172A] px-4 py-2 text-xs font-semibold text-[#C99E4C] transition-colors hover:bg-[#C99E4C] hover:text-[#0F172A] cursor-pointer whitespace-nowrap lg:self-auto"
                  >
                    <span>Inquire About This Keynote</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-xs font-medium leading-relaxed text-slate-300 sm:text-sm">
                  <span className="font-semibold text-[#C99E4C]">Best For: </span>
                  {keynote.bestFor}
                </p>

                <DisclosurePanel
                  variant="ledger"
                  label="Program Overview & Audience Takeaways"
                  openLabel="Hide Overview & Takeaways"
                  className="mt-4"
                >
                  <div className="grid grid-cols-1 gap-6 border-t border-[#334155] pt-4 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="text-xs font-semibold tracking-wider text-slate-400">
                        Program Overview
                      </p>
                      <p className="mt-2 text-sm leading-[1.8] text-slate-200">
                        {keynote.overview}
                      </p>
                    </div>

                    <div className="border-t border-[#334155] pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                      <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                        Audience Takeaways
                      </p>
                      <ul className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-200">
                        {keynote.takeaways.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[#C99E4C]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </DisclosurePanel>
              </article>
            ))}
          </div>

          {/* Decision-Maker Printable Speaker One-Sheet Card */}
          <div className="mt-10 rounded-md border border-[#C99E4C]/50 bg-[#162033] p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
              <div className="lg:col-span-4 xl:col-span-3">
                <button
                  type="button"
                  onClick={() => setOneSheetZoomOpen(true)}
                  className="group relative block w-full overflow-hidden rounded-sm border border-[#334155] bg-white p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-colors hover:border-[#C99E4C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C99E4C]"
                  aria-label="Inspect full-screen preview of the CJ and Sandra Green Speaker One-Sheet"
                >
                  <div className="aspect-[17/22] w-full bg-white">
                    <img
                      src={SPEAKER_ONE_SHEET_PREVIEW_IMG_URL}
                      alt="CJ and Sandra Green Executive Speaker One-Sheet (Unbroken Press LLC)"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1 rounded-sm border border-[#C99E4C]/50 bg-[#0F172A]/90 px-2 py-1 text-[11px] font-semibold text-[#F8FAFC] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-[#C99E4C]" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                </button>
              </div>

              <div className="lg:col-span-8 xl:col-span-9">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
                  DECISION-MAKER COMMITTEE PACKET · 1-PAGE PRINT-READY PDF
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                  Share Our 1-Page Executive Speaker One-Sheet With Your Team
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  A crisp single-page summary with all three 60-minute keynotes, dual speaker bios, W-9 / PO readiness, and bulk book bundle options for your planning committee.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={SPEAKER_ONE_SHEET_PDF_URL}
                    download="CJ_and_Sandra_Green_Speaker_One_Sheet_Unbroken_Press.pdf"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C99E4C] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download 1-Page One-Sheet (PDF)</span>
                  </a>

                  <a
                    href={SPEAKER_ONE_SHEET_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#C99E4C] hover:text-[#C99E4C] whitespace-nowrap"
                  >
                    <span>Open PDF in New Tab</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setOneSheetZoomOpen(true)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#C99E4C] hover:text-[#F8FAFC] cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                    <span>Preview Full Screen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: MEET YOUR SPEAKERS & HONEST CALENDAR NOTE
      ===================================================================== */}
      <section className="border-b border-[#334155] bg-[#0F172A]">
        <div className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
              THE CO-PRESENTING DUO ADVANTAGE
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
              Meet Your Speakers
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {SPEAKER_BIOS.map((speaker) => (
              <article
                key={speaker.name}
                className="flex flex-col justify-between rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#C99E4C]">
                    {speaker.roleLine}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F8FAFC]">
                    {speaker.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200 line-clamp-2">
                    {speaker.bio}
                  </p>
                  <DisclosurePanel
                    variant="ledger"
                    label="Read Full Speaker Bio"
                    openLabel="Hide Full Bio"
                    className="mt-3.5"
                  >
                    <p className="text-sm leading-[1.8] text-slate-200">
                      {speaker.bio}
                    </p>
                  </DisclosurePanel>
                </div>
              </article>
            ))}
          </div>

          {/* Warm Availability Caveat Banner */}
          <div className="mt-7 rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#C99E4C]">
                  HONEST SCHEDULING NOTE
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                  Active Classroom Teachers — Peak Windows &amp; Flexible Holds
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Peak availability includes July/August Back-to-School Convocations, Fall &amp; Spring Breaks, January Kickoffs, weekends, and Phoenix-area dates.
                </p>
                <DisclosurePanel
                  variant="ledger"
                  label="Read Full Scheduling Note"
                  openLabel="Hide Scheduling Note"
                  className="mt-3"
                >
                  <p className="text-sm leading-[1.8] text-slate-200">
                    Speaking at opening convocations, district PD days, and annual business kickoffs
                    is something we genuinely love and are eager to do! Because we are both active
                    classroom teachers during the school year and run a busy publishing schedule, our
                    travel calendar can be tight during instructional weeks. Even if your event falls
                    during a busy month, please submit an inquiry below so we can check our calendar
                    and see how we can make it work!
                  </p>
                </DisclosurePanel>
              </div>

              <button
                type="button"
                onClick={() => scrollToFormWithPreset()}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-md bg-[#C99E4C] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] cursor-pointer whitespace-nowrap lg:self-center"
              >
                <span>Submit Hold-Date Inquiry</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: ALL-STAFF BOOK BUNDLE ENHANCEMENT CALLOUT
      ===================================================================== */}
      <section className="border-b border-[#334155] bg-[#162033]/55">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="rounded-md border border-[#C99E4C]/45 bg-[#162033] p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
                  ALL-STAFF BOOK BUNDLES · PO &amp; W-9 READY
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                  Send Every Attendee Home With the Book in Hand
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Pair any keynote with discounted bulk copies of <em className="text-[#F8FAFC]">Don&apos;t Blame the Clanker</em>, <em className="text-[#F8FAFC]">Hey Clanker?</em>, or <em className="text-[#F8FAFC]">Unbroken Learning</em> flipbooks plus a post-keynote author signing.
                </p>
                <DisclosurePanel
                  variant="ledger"
                  label="PO, W-9 & Title II-A Itemization Details"
                  openLabel="Hide PO Details"
                  className="mt-3.5"
                >
                  <p className="text-sm leading-[1.8] text-slate-200">
                    Unbroken Press LLC accepts school district Purchase Orders (POs), provides a
                    current W-9, and can itemize speaking honoraria and instructional book bundles
                    separately to align cleanly with Title II-A, Title IV-A, or corporate L&amp;D
                    budgets.
                  </p>
                </DisclosurePanel>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <button
                  type="button"
                  onClick={() =>
                    scrollToFormWithPreset({ bundle: BOOK_BUNDLE_YES_OPTION })
                  }
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#C99E4C] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] cursor-pointer whitespace-nowrap lg:w-auto"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Include Bulk Book Pricing</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('learning')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#334155] bg-[#0F172A] px-5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#C99E4C] hover:text-[#C99E4C] cursor-pointer whitespace-nowrap lg:w-auto"
                >
                  <span>View Unbroken Learning PO Desk</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: EVENT AVAILABILITY & SPEAKER BOOKING INQUIRY FORM
      ===================================================================== */}
      <section ref={bookingFormRef} className="scroll-mt-20 bg-[#0F172A]">
        <div className="mx-auto max-w-[960px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C99E4C]">
              HOLD-DATE &amp; PROPOSAL REQUEST
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold text-[#F8FAFC] sm:text-4xl text-balance">
              Event Availability &amp; Speaker Booking Inquiry
            </h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-slate-300">
              Share your target date, audience details, and event goals below. Unbroken Press LLC
              will reply promptly with calendar availability, a current W-9, and a formal written
              quote for speaking and optional all-staff book bundles.
            </p>
          </div>

          {/* Executive Confirmation Card */}
          {submitted && (
            <div
              ref={confirmationRef}
              className="mt-8 scroll-mt-24 rounded-md border border-[#C99E4C]/65 bg-[#162033] p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                    SPEAKING PROPOSAL REQUEST PREPARED
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                    Thank You, {form.contactNameRole.trim()}!
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.8] text-slate-200">
                    Your structured event brief for{' '}
                    <strong className="text-[#F8FAFC]">{form.organizationName.trim()}</strong> is
                    addressed to{' '}
                    <span className="font-medium text-[#C99E4C]">{SPEAKING_INQUIRY_EMAIL}</span>.
                    Unbroken Press LLC responds promptly with calendar availability, a current W-9,
                    and a tailored honorarium and book-bundle quote. If your email client did not
                    open automatically, use the buttons below or copy your proposal request in one
                    click.
                  </p>
                  {webhookStatus === 'sent' && (
                    <p className="mt-2 text-xs text-slate-400">
                      A copy was also transmitted to the Unbroken Press speaking desk.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoUrl}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C99E4C] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open Email App to Send</span>
                </a>

                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#C99E4C] whitespace-nowrap"
                >
                  <span>Open in Gmail Web</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyProposalRequest}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C99E4C]/60 bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:bg-[#1E293B] cursor-pointer whitespace-nowrap"
                >
                  {copiedRequest ? (
                    <>
                      <Check className="h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                      <span>Copied Proposal Request</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                      <span>Copy Proposal Request</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 border-t border-[#334155] pt-5">
                <p className="text-xs font-medium text-slate-400">
                  Structured Event Brief Preview:
                </p>
                <pre className="mt-2.5 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-md border border-[#334155] bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-200">
                  {structuredEventBrief}
                </pre>
              </div>
            </div>
          )}

          {/* Validation Summary */}
          {errorCount > 0 && (
            <div
              role="alert"
              className="mt-8 rounded-md border border-[#C99E4C]/70 bg-[#162033] p-4 text-sm text-[#F8FAFC]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#C99E4C]">
                    Please complete {errorCount === 1 ? '1 required field' : `${errorCount} required fields`}{' '}
                    highlighted below before submitting.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-8">
            {/* ---------------------------------------------------------------
                SECTION 1: ORGANIZATION & PLANNER DETAILS
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">1. Organization &amp; Planner Details</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#C99E4C]">
                  PART 1 OF 4
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  1. Organization &amp; Planner Details
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div id="speaking-field-organizationName" className="sm:col-span-2">
                  <label
                    htmlFor="sp-org-name"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    Organization / School District / Company Name{' '}
                    <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="sp-org-name"
                    type="text"
                    required
                    value={form.organizationName}
                    onChange={(e) => updateField('organizationName', e.target.value)}
                    placeholder="e.g., Mesa Public Schools, Arizona Science Teachers Association, or Acme Corp"
                    className={inputBaseClass}
                  />
                  {errors.organizationName && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.organizationName}</p>
                  )}
                </div>

                <div id="speaking-field-contactNameRole" className="sm:col-span-2">
                  <label
                    htmlFor="sp-contact-role"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    Contact Name &amp; Title/Role <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="sp-contact-role"
                    type="text"
                    required
                    value={form.contactNameRole}
                    onChange={(e) => updateField('contactNameRole', e.target.value)}
                    placeholder="e.g., Dr. Elena Martinez, Director of Curriculum / VP of HR / Event Chair"
                    className={inputBaseClass}
                  />
                  {errors.contactNameRole && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.contactNameRole}</p>
                  )}
                </div>

                <div id="speaking-field-workEmail">
                  <label htmlFor="sp-email" className="block text-sm font-medium text-[#F8FAFC]">
                    Work Email Address <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="sp-email"
                    type="email"
                    required
                    value={form.workEmail}
                    onChange={(e) => updateField('workEmail', e.target.value)}
                    placeholder="name@organization.org"
                    className={inputBaseClass}
                  />
                  {errors.workEmail && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.workEmail}</p>
                  )}
                </div>

                <div id="speaking-field-directPhone">
                  <label htmlFor="sp-phone" className="block text-sm font-medium text-[#F8FAFC]">
                    Direct Phone Number <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="sp-phone"
                    type="tel"
                    required
                    value={form.directPhone}
                    onChange={(e) => updateField('directPhone', e.target.value)}
                    placeholder="(602) 555-0190"
                    className={inputBaseClass}
                  />
                  {errors.directPhone && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.directPhone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="sp-website" className="block text-sm font-medium text-[#F8FAFC]">
                    Organization Website (Optional)
                  </label>
                  <input
                    id="sp-website"
                    type="url"
                    value={form.organizationWebsite}
                    onChange={(e) => updateField('organizationWebsite', e.target.value)}
                    placeholder="https://www.yourorganization.org"
                    className={inputBaseClass}
                  />
                </div>
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                SECTION 2: EVENT LOGISTICS & FORMAT
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">2. Event Logistics &amp; Format</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#C99E4C]">
                  PART 2 OF 4
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  2. Event Logistics &amp; Format
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div id="speaking-field-eventType" className="sm:col-span-2">
                  <label
                    htmlFor="sp-event-type"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    Event Type <span className="text-[#C99E4C]">*</span>
                  </label>
                  <select
                    id="sp-event-type"
                    required
                    value={form.eventType}
                    onChange={(e) => updateField('eventType', e.target.value)}
                    className={inputBaseClass}
                  >
                    <option value="">Select an event type...</option>
                    {EVENT_TYPE_OPTIONS.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.eventType}</p>
                  )}
                </div>

                <div id="speaking-field-proposedDates">
                  <label htmlFor="sp-dates" className="block text-sm font-medium text-[#F8FAFC]">
                    Proposed Event Date(s) or Target Month/Window{' '}
                    <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="sp-dates"
                    type="text"
                    required
                    value={form.proposedDates}
                    onChange={(e) => updateField('proposedDates', e.target.value)}
                    placeholder="e.g., July 28, 2027 or Early January 2027"
                    className={inputBaseClass}
                  />
                  {errors.proposedDates && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.proposedDates}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="sp-audience" className="block text-sm font-medium text-[#F8FAFC]">
                    Estimated Audience Size
                  </label>
                  <select
                    id="sp-audience"
                    value={form.audienceSize}
                    onChange={(e) => updateField('audienceSize', e.target.value)}
                    className={inputBaseClass}
                  >
                    {AUDIENCE_SIZE_OPTIONS.map((sizeOption) => (
                      <option key={sizeOption} value={sizeOption}>
                        {sizeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div id="speaking-field-eventLocation" className="sm:col-span-2">
                  <label htmlFor="sp-location" className="block text-sm font-medium text-[#F8FAFC]">
                    Event Location (City, State &amp; Venue Type, or Virtual){' '}
                    <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="sp-location"
                    type="text"
                    required
                    value={form.eventLocation}
                    onChange={(e) => updateField('eventLocation', e.target.value)}
                    placeholder="e.g., Phoenix, AZ (High School Auditorium) or Virtual Livestream"
                    className={inputBaseClass}
                  />
                  {errors.eventLocation && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.eventLocation}</p>
                  )}
                </div>
              </div>

              <div id="speaking-field-presentationFormat" className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">
                  Preferred Presentation Format <span className="text-[#C99E4C]">*</span>
                </p>
                <div className="mt-3 space-y-2.5">
                  {PRESENTATION_FORMAT_OPTIONS.map((option) => {
                    const checked = form.presentationFormat === option;
                    return (
                      <label
                        key={option}
                        className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-md border px-4 py-3 text-sm transition-colors ${
                          checked
                            ? 'border-[#C99E4C] bg-[#0F172A] text-[#F8FAFC]'
                            : 'border-[#334155] bg-[#0F172A]/60 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="presentationFormat"
                          value={option}
                          checked={checked}
                          onChange={() => updateField('presentationFormat', option)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span className="leading-relaxed">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.presentationFormat && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.presentationFormat}</p>
                )}
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                SECTION 3: TOPIC & BOOK BUNDLE PREFERENCES
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">3. Topic &amp; Book Bundle Preferences</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#C99E4C]">
                  PART 3 OF 4
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  3. Topic &amp; Book Bundle Preferences
                </h3>
              </div>

              <div id="speaking-field-preferredTopic" className="mt-6">
                <label htmlFor="sp-topic" className="block text-sm font-medium text-[#F8FAFC]">
                  Preferred Keynote Topic <span className="text-[#C99E4C]">*</span>
                </label>
                <select
                  id="sp-topic"
                  required
                  value={form.preferredTopic}
                  onChange={(e) => updateField('preferredTopic', e.target.value)}
                  className={inputBaseClass}
                >
                  <option value="">Select a keynote topic...</option>
                  {KEYNOTE_TOPIC_OPTIONS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                {errors.preferredTopic && (
                  <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.preferredTopic}</p>
                )}
              </div>

              <div id="speaking-field-bookBundleInterest" className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">
                  All-Staff / Attendee Book Bundle Interest{' '}
                  <span className="text-[#C99E4C]">*</span>
                </p>
                <div className="mt-3 space-y-2.5">
                  {BOOK_BUNDLE_OPTIONS.map((option) => {
                    const checked = form.bookBundleInterest === option;
                    return (
                      <label
                        key={option}
                        className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-md border px-4 py-3 text-sm transition-colors ${
                          checked
                            ? 'border-[#C99E4C] bg-[#0F172A] text-[#F8FAFC]'
                            : 'border-[#334155] bg-[#0F172A]/60 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name="bookBundleInterest"
                          value={option}
                          checked={checked}
                          onChange={() => updateField('bookBundleInterest', option)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span className="leading-relaxed">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.bookBundleInterest && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.bookBundleInterest}</p>
                )}
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                SECTION 4: HONORARIUM BUDGET & PURCHASING PATH
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">4. Honorarium Budget &amp; Purchasing Path</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#C99E4C]">
                  PART 4 OF 4
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  4. Honorarium Budget &amp; Purchasing Path
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div id="speaking-field-budgetRange" className="sm:col-span-2">
                  <label htmlFor="sp-budget" className="block text-sm font-medium text-[#F8FAFC]">
                    Allocated Speaking Honorarium Budget Range (excludes out-of-area travel){' '}
                    <span className="text-[#C99E4C]">*</span>
                  </label>
                  <select
                    id="sp-budget"
                    required
                    value={form.budgetRange}
                    onChange={(e) => updateField('budgetRange', e.target.value)}
                    className={inputBaseClass}
                  >
                    <option value="">Select an honorarium tier...</option>
                    {HONORARIUM_BUDGET_OPTIONS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                  {errors.budgetRange && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.budgetRange}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="sp-contracting"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    Payment / Contracting Method
                  </label>
                  <select
                    id="sp-contracting"
                    value={form.contractingMethod}
                    onChange={(e) => updateField('contractingMethod', e.target.value)}
                    className={inputBaseClass}
                  >
                    {CONTRACTING_METHOD_OPTIONS.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div id="speaking-field-eventThemeNotes" className="mt-6">
                <label htmlFor="sp-notes" className="block text-sm font-medium text-[#F8FAFC]">
                  Tell us about your event theme, who will be in the seats, and what you want your
                  people saying as they walk out of the room!{' '}
                  <span className="text-[#C99E4C]">*</span>
                </label>
                <textarea
                  id="sp-notes"
                  required
                  rows={5}
                  value={form.eventThemeNotes}
                  onChange={(e) => updateField('eventThemeNotes', e.target.value)}
                  placeholder="Share your annual theme, audience makeup (teachers, district leaders, operations staff, executives), and key goals for the day..."
                  className={inputBaseClass}
                />
                {errors.eventThemeNotes && (
                  <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.eventThemeNotes}</p>
                )}
              </div>
            </fieldset>

            {/* Submit Bar */}
            <div className="flex flex-col gap-4 rounded-md border border-[#334155] bg-[#162033] p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-lg text-xs leading-relaxed text-slate-300">
                Submitting opens a structured event brief addressed to{' '}
                <span className="font-medium text-[#F8FAFC]">{SPEAKING_INQUIRY_EMAIL}</span> and
                gives you a one-click copy backup for your procurement team.
              </p>

              <button
                type="submit"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#C99E4C] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] cursor-pointer whitespace-nowrap"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Request Date Availability &amp; Speaking Proposal</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* =====================================================================
          SPEAKER ONE-SHEET FULL-SCREEN PREVIEW LIGHTBOX
      ===================================================================== */}
      {oneSheetZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="CJ and Sandra Green Executive Speaker One-Sheet Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setOneSheetZoomOpen(false)}
        >
          <div
            className="relative max-h-[94vh] w-full max-w-3xl rounded-md border border-[#C99E4C]/55 bg-[#0F172A] p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#C99E4C]">
                  UNBROKEN PRESS SPEAKERS BUREAU · 1-PAGE EXECUTIVE SUMMARY
                </p>
                <p className="truncate font-display text-base font-semibold text-[#F8FAFC]">
                  CJ &amp; Sandra Green Speaker One-Sheet
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOneSheetZoomOpen(false)}
                aria-label="Close one-sheet preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#334155] text-[#F8FAFC] hover:border-[#C99E4C] hover:text-[#C99E4C] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[72vh] items-center justify-center overflow-hidden rounded-sm bg-white p-2">
              <img
                src={SPEAKER_ONE_SHEET_PREVIEW_IMG_URL}
                alt="CJ and Sandra Green Speaker One-Sheet"
                referrerPolicy="no-referrer"
                className="max-h-[69vh] w-auto object-contain"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#334155] pt-3">
              <p className="text-xs text-slate-300">
                Print-ready US Letter (8.5&quot; x 11&quot;) PDF for committees and district buyers.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={SPEAKER_ONE_SHEET_PDF_URL}
                  download="CJ_and_Sandra_Green_Speaker_One_Sheet_Unbroken_Press.pdf"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#C99E4C] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#D8B268] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={SPEAKER_ONE_SHEET_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#334155] bg-[#162033] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#C99E4C] transition-colors whitespace-nowrap"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C99E4C]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
