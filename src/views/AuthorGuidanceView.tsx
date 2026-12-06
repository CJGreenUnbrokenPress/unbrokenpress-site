/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from 'lucide-react';
import {
  AI_DISCLOSURE_OPTIONS,
  AUTHOR_INTAKE_EMAIL,
  AUTHOR_INTAKE_WEBHOOK_URL,
  COLLABORATION_WAYS,
  COVER_VISUALS_OPTIONS,
  EDITING_SO_FAR_OPTIONS,
  FORMAT_OPTIONS,
  GENRE_OPTIONS,
  HELP_NEEDED_OPTIONS,
  ISBN_CHECKIN_OPTIONS,
  JOURNEY_STAGE_OPTIONS,
  MANUSCRIPT_STAGE_OPTIONS,
  RESIDENT_WEBPAGE_HELP_LABEL,
  TIMEFRAME_OPTIONS,
} from '../data/authorGuidanceData';
import { ViewId } from '../data/catalogData';
import { DisclosurePanel } from '../components/DisclosurePanel';

interface AuthorGuidanceViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

interface FormState {
  // 1. A Little About You
  name: string;
  penAndPressName: string;
  email: string;
  phoneAndTimes: string;
  cityState: string;
  journeyStage: string;

  // 2. What Are You Working On?
  workingTitle: string;
  genre: string;
  formats: string[];
  wordOrPageCount: string;
  bookSummary: string;

  // 3. How Much Work Have You Done So Far?
  manuscriptStage: string;
  editingSoFar: string[];
  coverVisuals: string;

  // 4. How Could a Friendly Partner Best Help You?
  helpNeeded: string[];
  residentHeading: string;
  residentBookCount: string;

  // 5. Independent Ownership & ISBN Check-In
  isbnCheckIn: string;

  // 6. Original Work & Platform Disclosure Check
  originalWorkConfirmed: boolean;
  aiDisclosure: string;

  // 7. Timing, Patience & Your #1 Question
  timeframe: string;
  scheduleUnderstood: boolean;
  biggestQuestion: string;
}

const INITIAL_FORM_STATE: FormState = {
  name: '',
  penAndPressName: '',
  email: '',
  phoneAndTimes: '',
  cityState: '',
  journeyStage: '',
  workingTitle: '',
  genre: '',
  formats: [],
  wordOrPageCount: '',
  bookSummary: '',
  manuscriptStage: '',
  editingSoFar: [],
  coverVisuals: '',
  helpNeeded: [],
  residentHeading: '',
  residentBookCount: '',
  isbnCheckIn: '',
  originalWorkConfirmed: false,
  aiDisclosure: '',
  timeframe: TIMEFRAME_OPTIONS[1],
  scheduleUnderstood: false,
  biggestQuestion: '',
};

type FormErrors = Partial<Record<keyof FormState, string>>;

export const AuthorGuidanceView: React.FC<AuthorGuidanceViewProps> = ({
  onNavigate,
}) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'sent' | 'skipped'>('idle');
  const formTopRef = useRef<HTMLDivElement>(null);
  const thankYouRef = useRef<HTMLDivElement>(null);

  const wantsResidentWebpage = form.helpNeeded.includes(RESIDENT_WEBPAGE_HELP_LABEL);

  const toggleArrayField = (
    field: 'formats' | 'editingSoFar' | 'helpNeeded',
    value: string
  ) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      const next = exists
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value];
      return { ...prev, [field]: next };
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const formattedInquiryNote = useMemo(() => {
    const lines: string[] = [
      'UNBROKEN PRESS · FELLOW AUTHOR COLLABORATION INQUIRY',
      '================================================================',
      '',
      '1. A LITTLE ABOUT YOU',
      `Name: ${form.name.trim() || '(Not provided)'}`,
      `Author Pen Name / Independent Press Name: ${form.penAndPressName.trim() || '(Not provided)'}`,
      `Email: ${form.email.trim() || '(Not provided)'}`,
      `Phone & Best Days/Times for a 30-Min Chat: ${form.phoneAndTimes.trim() || '(Not provided)'}`,
      `City & State: ${form.cityState.trim() || '(Not provided)'}`,
      `Publishing Journey: ${form.journeyStage || '(Not selected)'}`,
      '',
      '2. WHAT ARE YOU WORKING ON?',
      `Working Title & Subtitle: ${form.workingTitle.trim() || '(Not provided)'}`,
      `Genre or Book Type: ${form.genre || '(Not selected)'}`,
      `Formats Hoped For: ${form.formats.length ? form.formats.join(', ') : '(None selected)'}`,
      `Approximate Word Count (or Page/Illustration Count): ${form.wordOrPageCount.trim() || '(Not provided)'}`,
      'About the Book:',
      form.bookSummary.trim() || '(Not provided)',
      '',
      '3. HOW MUCH WORK HAVE YOU DONE SO FAR?',
      `Current Stage: ${form.manuscriptStage || '(Not selected)'}`,
      `Editing So Far: ${form.editingSoFar.length ? form.editingSoFar.join(', ') : '(None selected)'}`,
      `Cover & Interior Visuals: ${form.coverVisuals || '(Not selected)'}`,
      '',
      '4. HOW COULD A FRIENDLY PARTNER BEST HELP YOU?',
      ...(form.helpNeeded.length
        ? form.helpNeeded.map((item) => `- ${item}`)
        : ['- (None selected)']),
    ];

    if (wantsResidentWebpage) {
      lines.push(
        `Resident Page Press Name / Author Heading: ${form.residentHeading.trim() || '(Not provided yet)'}`,
        `Starting Book Count for Resident Page: ${form.residentBookCount.trim() || '(Not provided yet)'}`
      );
    }

    lines.push(
      '',
      '5. INDEPENDENT OWNERSHIP & ISBN CHECK-IN',
      form.isbnCheckIn || '(Not selected)',
      '',
      '6. ORIGINAL WORK & PLATFORM DISCLOSURE CHECK',
      `Original Work Confirmed: ${form.originalWorkConfirmed ? 'Yes, confirmed original or properly licensed.' : 'Not confirmed'}`,
      `AI Tool Disclosure Check-In: ${form.aiDisclosure || '(Not selected)'}`,
      '',
      '7. TIMING, PATIENCE & YOUR #1 QUESTION',
      `Ideal Timeframe: ${form.timeframe || '(Not selected)'}`,
      `Schedule Understanding Confirmed: ${form.scheduleUnderstood ? 'Yes, understood with zero hard feelings if calendar is full.' : 'Not confirmed'}`,
      'Where I Have Felt Most Stuck / What to Talk About:',
      form.biggestQuestion.trim() || '(Not provided)'
    );

    return lines.join('\n');
  }, [form, wantsResidentWebpage]);

  const emailSubject = `Fellow Author Inquiry - ${form.workingTitle.trim() || 'New Book Project'}`;
  const mailtoUrl = `mailto:${AUTHOR_INTAKE_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(formattedInquiryNote)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    AUTHOR_INTAKE_EMAIL
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(formattedInquiryNote)}`;

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please share your name so we know who we are writing back to.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please include your email address so we can reply personally.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'That email address looks slightly off. Please double-check it.';
    }
    if (!form.journeyStage) {
      nextErrors.journeyStage = 'Please choose the option that best describes where you are right now.';
    }
    if (!form.workingTitle.trim()) {
      nextErrors.workingTitle = 'Please share your working title (a placeholder title is completely fine!).';
    }
    if (!form.genre) {
      nextErrors.genre = 'Please pick the closest genre or book type from the list.';
    }
    if (form.formats.length === 0) {
      nextErrors.formats = 'Please check at least one format you are hoping to create.';
    }
    if (!form.wordOrPageCount.trim()) {
      nextErrors.wordOrPageCount = 'A rough ballpark word count or page count helps us prepare.';
    }
    if (!form.bookSummary.trim()) {
      nextErrors.bookSummary = 'Please share 2 or 3 friendly sentences about what you are writing.';
    }
    if (!form.manuscriptStage) {
      nextErrors.manuscriptStage = 'Please let us know what stage your draft or files are in.';
    }
    if (!form.coverVisuals) {
      nextErrors.coverVisuals = 'Please pick the closest option for your cover and interior visuals.';
    }
    if (form.helpNeeded.length === 0) {
      nextErrors.helpNeeded = 'Please check at least one way a friendly partner could help.';
    }
    if (!form.isbnCheckIn) {
      nextErrors.isbnCheckIn = 'Please select one of the ISBN check-in options so we know where to start.';
    }
    if (!form.originalWorkConfirmed) {
      nextErrors.originalWorkConfirmed =
        'Please confirm this project is your own original or properly licensed work.';
    }
    if (!form.aiDisclosure) {
      nextErrors.aiDisclosure =
        'Please pick the option that fits best so we can help with the right KDP disclosure box.';
    }
    if (!form.scheduleUnderstood) {
      nextErrors.scheduleUnderstood =
        'Please check this box so we know we are on the same friendly page about our press schedule.';
    }
    if (!form.biggestQuestion.trim()) {
      nextErrors.biggestQuestion =
        'Please let us know where you have felt most stuck or what you would love to talk through.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const foundErrors = validateForm();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      const firstKey = Object.keys(foundErrors)[0];
      const targetEl = document.getElementById(`field-${firstKey}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setErrors({});
    setSubmitted(true);

    // Optional non-blocking webhook submission when AUTHOR_INTAKE_WEBHOOK_URL is configured
    if (AUTHOR_INTAKE_WEBHOOK_URL) {
      setWebhookStatus('sent');
      fetch(AUTHOR_INTAKE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submittedAt: new Date().toISOString(),
          recipient: AUTHOR_INTAKE_EMAIL,
          subject: emailSubject,
          ...form,
          formattedNote: formattedInquiryNote,
        }),
      }).catch(() => {
        // Non-blocking fallback: mailto and clipboard backup remain available
      });
    } else {
      setWebhookStatus('skipped');
    }

    // Trigger pre-addressed mailto link cleanly without window.open
    const mailAnchor = document.createElement('a');
    mailAnchor.href = mailtoUrl;
    mailAnchor.style.display = 'none';
    document.body.appendChild(mailAnchor);
    mailAnchor.click();
    document.body.removeChild(mailAnchor);

    window.setTimeout(() => {
      thankYouRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleCopyNote = async () => {
    try {
      await navigator.clipboard.writeText(formattedInquiryNote);
    } catch {
      // Fallback for restricted clipboard environments
      const tempArea = document.createElement('textarea');
      tempArea.value = formattedInquiryNote;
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
    setCopiedNote(true);
    window.setTimeout(() => setCopiedNote(false), 2600);
  };

  const inputBaseClass =
    'mt-2 block w-full min-h-[44px] rounded-md border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-400 transition-colors focus:border-[#C99E4C] focus:outline-none focus:ring-2 focus:ring-[#C99E4C]/30';

  const errorCount = Object.keys(errors).length;

  return (
    <div className="bg-[#0F172A] text-[#F8FAFC]">
      {/* =====================================================================
          SECTION 1: WARM WELCOME & HEARTFELT SCHEDULE CAVEAT
      ===================================================================== */}
      <section className="border-b border-[#334155]">
        <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <p className="text-xs font-medium tracking-[0.14em] text-[#C99E4C]">
            UNBROKEN PRESS · FELLOW AUTHOR COLLABORATION
          </p>

          <h1 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#F8FAFC] text-balance">
            Stuck on Your First Book and Looking for a Friendly Ear?
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Not a sales pitch—just an open neighborly door for fellow indie writers seeking honest
            KDP, IngramSpark, and ISBN pointers, starting with a free 30-minute chat whenever our
            working press schedule has an opening.
          </p>

          {/* Quiet navigation anchors */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C99E4C] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] cursor-pointer whitespace-nowrap"
            >
              <span>Jump to Friendly Inquiry Form</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('partners', 'your-press-name')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#334155] bg-[#162033] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#C99E4C]/70 hover:text-[#C99E4C] cursor-pointer whitespace-nowrap"
            >
              <span>Preview a Resident Partner Press Page</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <DisclosurePanel
            variant="ledger"
            label="Read Our Full Welcome Letter, Honest Schedule Note & Free 30-Min Chat"
            openLabel="Hide Welcome Letter & Schedule Note"
            className="mt-6"
          >
            <div className="space-y-4 text-sm leading-[1.8] text-slate-200">
              <p>
                This page is not a sales pitch, and we are definitely not a big commercial service
                company. It is simply an open neighborly door for fellow new writers who have been
                trying to figure out independent publishing on their own, have not been able to find
                honest help elsewhere, and wish they had a friendly ear and a collaborative partner
                to walk alongside them.
              </p>
              <p>
                Building Unbroken Press from scratch has brought our family a ton of genuine
                publishing joy, and it also taught us plenty of technical lessons the hard way: from
                trim sizes, mirrored gutters, full-bleed cover wraps, and Bowker ISBNs to getting
                books cleanly onto Amazon KDP and IngramSpark. Our mission is to try to do as much
                good as we possibly can with what we have learned.
              </p>
              <div className="rounded-md border border-[#334155] border-l-2 border-l-[#C99E4C] bg-[#162033] p-5">
                <h2 className="font-display text-base font-semibold text-[#C99E4C] sm:text-lg">
                  An Honest, Friendly Note About Our Time (Please Read First!)
                </h2>
                <p className="mt-2 text-sm leading-[1.78] text-slate-200">
                  Please forgive us in advance: Unbroken Press is a very busy working press with a
                  full slate of books, family commitments, and classroom life, so we can only step in
                  to offer hands-on help when our schedule allows. Even so, please reach out and ask
                  anyway! We read every note personally, and whenever we have the breathing room,
                  nothing makes us happier than offering a friendly ear, sharing what works, and
                  helping you grow your own catalog.
                </p>
              </div>
              <div className="rounded-md border border-[#334155] bg-[#162033]/65 px-5 py-4">
                <p className="text-xs font-semibold tracking-wide text-[#C99E4C]">
                  How Every Conversation Begins
                </p>
                <p className="mt-1.5 text-sm leading-[1.75] text-slate-200">
                  Whenever our schedule has an opening, everything starts with a Free 30-Minute
                  Friendly Chat before any commitment is ever made or accepted. We just listen to what
                  you are building, share honest pointers, and see together whether we are a natural
                  fit.
                </p>
              </div>
            </div>
          </DisclosurePanel>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: SIMPLE, TRANSPARENT WAYS WE CAN COLLABORATE
      ===================================================================== */}
      <section className="border-b border-[#334155] bg-[#0F172A]">
        <div className="mx-auto max-w-[960px] px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C99E4C]">
              OPEN-BOOK COLLABORATION OPTIONS
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl text-balance">
              Simple, Transparent Ways We Can Collaborate (When Time Allows)
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-slate-300">
              If we hop on our free half-hour chat and decide together that you would like ongoing
              help (and our calendar has room to give your book the care it deserves), we keep
              everything simple, transparent, and 100% focused on keeping you in full ownership of
              your work:
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {COLLABORATION_WAYS.map((way) => (
              <article
                key={way.id}
                className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-7"
              >
                <div className="flex flex-col gap-1.5 border-b border-[#334155] pb-4">
                  <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                    {way.numberLabel}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                    {way.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#C99E4C] tabular-nums">
                    {way.rateLine}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-200 line-clamp-2">
                  {way.description}
                </p>

                <DisclosurePanel
                  variant="ledger"
                  label="Full Details, Ownership Promise & Ground Rules"
                  openLabel="Hide Details"
                  className="mt-4"
                >
                  <div className="space-y-4 border-t border-[#334155] pt-4">
                    <p className="text-sm leading-[1.8] text-slate-200">
                      {way.description}
                    </p>

                    {way.ownershipPromise && (
                      <p className="text-sm font-medium text-[#F8FAFC]">
                        Ownership Promise:{' '}
                        <span className="font-normal text-slate-300">{way.ownershipPromise}</span>
                      </p>
                    )}

                    {way.ownershipNoteTitle && way.ownershipNoteBody && (
                      <div className="rounded-md border border-[#334155] border-l-2 border-l-[#C99E4C] bg-[#0F172A]/80 p-4">
                        <p className="text-sm font-semibold text-[#C99E4C]">
                          {way.ownershipNoteTitle}
                        </p>
                        <p className="mt-1.5 text-sm leading-[1.78] text-slate-200">
                          {way.ownershipNoteBody}
                        </p>
                      </div>
                    )}

                    {way.groundRules && (
                      <div className="border-t border-[#334155] pt-4">
                        <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                          Friendly Ground Rules
                        </p>
                        <ul className="mt-2.5 space-y-2.5 text-sm leading-[1.75] text-slate-200">
                          {way.groundRules.map((rule, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C99E4C]"
                                aria-hidden="true"
                              />
                              <span>{rule}</span>
                            </li>
                          ))}
                        </ul>

                        {way.examplePartnerSlug && (
                          <div className="mt-4 pt-1">
                            <button
                              type="button"
                              onClick={() => onNavigate('partners', way.examplePartnerSlug)}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C99E4C] underline underline-offset-4 hover:text-[#E5C37C] cursor-pointer"
                            >
                              <span>See example Resident Press URL: unbrokenpress.com/partners/your-press-name</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </DisclosurePanel>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: COLLABORATIVE AUTHOR & PARTNER PRESS INQUIRY FORM
      ===================================================================== */}
      <section ref={formTopRef} className="scroll-mt-20 bg-[#0F172A]">
        <div className="mx-auto max-w-[920px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C99E4C]">
              START A CONVERSATION
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl text-balance">
              Collaborative Author &amp; Partner Press Inquiry Form
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-slate-300">
              Even if you are brand-new or unsure what kind of help you need, please feel welcome
              to send this in. Sharing specific details helps us prepare before we talk, and even
              when our press schedule is tight, we will write back honestly to let you know our
              current availability.
            </p>
          </div>

          {/* Warm Thank-You Confirmation State */}
          {submitted && (
            <div
              ref={thankYouRef}
              className="mt-8 scroll-mt-24 rounded-md border border-[#C99E4C]/60 bg-[#162033] p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                    Thank You for Reaching Out, {form.name.trim()}!
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.8] text-slate-200">
                    Your inquiry note is ready and addressed to{' '}
                    <span className="font-medium text-[#C99E4C]">{AUTHOR_INTAKE_EMAIL}</span>. We
                    read every single inquiry personally and will reply as soon as our classroom
                    and press schedules allow. If your default email app did not pop open
                    automatically, you can click one of the email buttons below or copy your
                    neatly formatted note in one click.
                  </p>
                  {webhookStatus === 'sent' && (
                    <p className="mt-2 text-xs text-slate-400">
                      A copy was also forwarded automatically to our inquiry inbox.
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
                  onClick={handleCopyNote}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C99E4C]/60 bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:bg-[#1E293B] cursor-pointer whitespace-nowrap"
                >
                  {copiedNote ? (
                    <>
                      <Check className="h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                      <span>Copied My Inquiry Note</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                      <span>Copy My Inquiry Note</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 border-t border-[#334155] pt-5">
                <p className="text-xs font-medium text-slate-400">
                  Preview of Your Formatted Inquiry Note (All 7 Sections):
                </p>
                <pre className="mt-2.5 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-md border border-[#334155] bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-200">
                  {formattedInquiryNote}
                </pre>
              </div>
            </div>
          )}

          {/* Validation Summary Banner (Gentle, Non-Alarmist) */}
          {errorCount > 0 && (
            <div
              role="alert"
              className="mt-8 rounded-md border border-[#C99E4C]/70 bg-[#162033] p-4 text-sm text-[#F8FAFC]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E4C]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#C99E4C]">
                    Just {errorCount === 1 ? '1 quick detail' : `${errorCount} quick details`} left
                    before sending:
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    We highlighted the missing fields gently below so you can fill them in at your
                    own pace.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-8">
            {/* ---------------------------------------------------------------
                FORM SECTION 1: A LITTLE ABOUT YOU
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">1. A Little About You</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                  Section 1 of 7
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  1. A Little About You
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div id="field-name">
                  <label htmlFor="ag-name" className="block text-sm font-medium text-[#F8FAFC]">
                    Your Name <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="ag-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your first and last name"
                    className={inputBaseClass}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ag-pen-press"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    Author Pen Name &amp; Your Independent Press Name
                  </label>
                  <input
                    id="ag-pen-press"
                    type="text"
                    value={form.penAndPressName}
                    onChange={(e) => updateField('penAndPressName', e.target.value)}
                    placeholder="If you have one or are dreaming one up!"
                    className={inputBaseClass}
                  />
                </div>

                <div id="field-email">
                  <label htmlFor="ag-email" className="block text-sm font-medium text-[#F8FAFC]">
                    Email Address <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="ag-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className={inputBaseClass}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ag-city-state"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    City &amp; State
                  </label>
                  <input
                    id="ag-city-state"
                    type="text"
                    value={form.cityState}
                    onChange={(e) => updateField('cityState', e.target.value)}
                    placeholder="e.g., Phoenix, AZ"
                    className={inputBaseClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="ag-phone" className="block text-sm font-medium text-[#F8FAFC]">
                    Phone Number &amp; Best Days/Times for a Friendly 30-Minute Chat (Optional)
                  </label>
                  <input
                    id="ag-phone"
                    type="text"
                    value={form.phoneAndTimes}
                    onChange={(e) => updateField('phoneAndTimes', e.target.value)}
                    placeholder="Optional phone number and your easiest weekday evenings or weekends"
                    className={inputBaseClass}
                  />
                </div>
              </div>

              <div id="field-journeyStage" className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">
                  Where Are You on Your Publishing Journey?{' '}
                  <span className="text-[#C99E4C]">*</span>
                </p>
                <div className="mt-3 space-y-2.5">
                  {JOURNEY_STAGE_OPTIONS.map((option) => {
                    const checked = form.journeyStage === option;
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
                          name="journeyStage"
                          value={option}
                          checked={checked}
                          onChange={() => updateField('journeyStage', option)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span className="leading-relaxed">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.journeyStage && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.journeyStage}</p>
                )}
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                FORM SECTION 2: WHAT ARE YOU WORKING ON?
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">2. What Are You Working On?</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                  Section 2 of 7
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  2. What Are You Working On?
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div id="field-workingTitle" className="sm:col-span-2">
                  <label htmlFor="ag-title" className="block text-sm font-medium text-[#F8FAFC]">
                    Working Title &amp; Subtitle <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="ag-title"
                    type="text"
                    required
                    value={form.workingTitle}
                    onChange={(e) => updateField('workingTitle', e.target.value)}
                    placeholder="Your book title (or working placeholder title)"
                    className={inputBaseClass}
                  />
                  {errors.workingTitle && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.workingTitle}</p>
                  )}
                </div>

                <div id="field-genre">
                  <label htmlFor="ag-genre" className="block text-sm font-medium text-[#F8FAFC]">
                    Genre or Book Type <span className="text-[#C99E4C]">*</span>
                  </label>
                  <select
                    id="ag-genre"
                    required
                    value={form.genre}
                    onChange={(e) => updateField('genre', e.target.value)}
                    className={inputBaseClass}
                  >
                    <option value="">Choose a genre or book type...</option>
                    {GENRE_OPTIONS.map((genre) => (
                      <option key={genre} value={genre}>
                        {genre}
                      </option>
                    ))}
                  </select>
                  {errors.genre && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.genre}</p>
                  )}
                </div>

                <div id="field-wordOrPageCount">
                  <label htmlFor="ag-length" className="block text-sm font-medium text-[#F8FAFC]">
                    Approximate Word Count (or Page/Illustration Count){' '}
                    <span className="text-[#C99E4C]">*</span>
                  </label>
                  <input
                    id="ag-length"
                    type="text"
                    required
                    value={form.wordOrPageCount}
                    onChange={(e) => updateField('wordOrPageCount', e.target.value)}
                    placeholder="e.g., 75,000 words or 120 illustrated pages"
                    className={inputBaseClass}
                  />
                  {errors.wordOrPageCount && (
                    <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.wordOrPageCount}</p>
                  )}
                </div>
              </div>

              <div id="field-formats" className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">
                  Formats You Hope to Create <span className="text-[#C99E4C]">*</span>
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {FORMAT_OPTIONS.map((fmt) => {
                    const checked = form.formats.includes(fmt);
                    return (
                      <label
                        key={fmt}
                        className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-md border px-3.5 py-2.5 text-sm transition-colors ${
                          checked
                            ? 'border-[#C99E4C] bg-[#0F172A] text-[#F8FAFC]'
                            : 'border-[#334155] bg-[#0F172A]/60 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleArrayField('formats', fmt)}
                          className="h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span>{fmt}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.formats && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.formats}</p>
                )}
              </div>

              <div id="field-bookSummary" className="mt-6">
                <label htmlFor="ag-summary" className="block text-sm font-medium text-[#F8FAFC]">
                  Tell Us About Your Book in 2 or 3 Friendly Sentences{' '}
                  <span className="text-[#C99E4C]">*</span>
                </label>
                <p className="mt-1 text-xs text-slate-400">
                  What is it about, and what made you excited to write it?
                </p>
                <textarea
                  id="ag-summary"
                  required
                  rows={4}
                  value={form.bookSummary}
                  onChange={(e) => updateField('bookSummary', e.target.value)}
                  placeholder="Share the heart of your book in your own everyday words..."
                  className={inputBaseClass}
                />
                {errors.bookSummary && (
                  <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.bookSummary}</p>
                )}
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                FORM SECTION 3: HOW MUCH WORK HAVE YOU DONE SO FAR?
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">3. How Much Work Have You Done So Far?</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                  Section 3 of 7
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  3. How Much Work Have You Done So Far?
                </h3>
              </div>

              <div id="field-manuscriptStage" className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">
                  Current Stage <span className="text-[#C99E4C]">*</span>
                </p>
                <div className="mt-3 space-y-2.5">
                  {MANUSCRIPT_STAGE_OPTIONS.map((option) => {
                    const checked = form.manuscriptStage === option;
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
                          name="manuscriptStage"
                          value={option}
                          checked={checked}
                          onChange={() => updateField('manuscriptStage', option)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span className="leading-relaxed">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.manuscriptStage && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.manuscriptStage}</p>
                )}
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">Editing So Far</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {EDITING_SO_FAR_OPTIONS.map((item) => {
                    const checked = form.editingSoFar.includes(item);
                    return (
                      <label
                        key={item}
                        className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-md border px-3.5 py-2.5 text-sm transition-colors ${
                          checked
                            ? 'border-[#C99E4C] bg-[#0F172A] text-[#F8FAFC]'
                            : 'border-[#334155] bg-[#0F172A]/60 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleArrayField('editingSoFar', item)}
                          className="h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div id="field-coverVisuals" className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">
                  Cover &amp; Interior Visuals <span className="text-[#C99E4C]">*</span>
                </p>
                <div className="mt-3 space-y-2.5">
                  {COVER_VISUALS_OPTIONS.map((option) => {
                    const checked = form.coverVisuals === option;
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
                          name="coverVisuals"
                          value={option}
                          checked={checked}
                          onChange={() => updateField('coverVisuals', option)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span className="leading-relaxed">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.coverVisuals && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.coverVisuals}</p>
                )}
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                FORM SECTION 4: HOW COULD A FRIENDLY PARTNER BEST HELP YOU?
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">
                4. How Could a Friendly Partner Best Help You?
              </legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                  Section 4 of 7
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  4. How Could a Friendly Partner Best Help You? (Check Any That Fit)
                </h3>
              </div>

              <div id="field-helpNeeded" className="mt-6 space-y-2.5">
                {HELP_NEEDED_OPTIONS.map((option) => {
                  const checked = form.helpNeeded.includes(option);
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
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArrayField('helpNeeded', option)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                      />
                      <span className="leading-relaxed">{option}</span>
                    </label>
                  );
                })}
                {errors.helpNeeded && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.helpNeeded}</p>
                )}
              </div>

              {/* Conditional Fields for Cooperative Resident Webpage */}
              {wantsResidentWebpage && (
                <div className="mt-6 rounded-md border border-[#C99E4C]/45 bg-[#0F172A]/85 p-5">
                  <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                    Cooperative Resident Webpage Details
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ag-resident-heading"
                        className="block text-sm font-medium text-[#F8FAFC]"
                      >
                        What Press Name or Author Heading would you love at the top of your page?
                      </label>
                      <input
                        id="ag-resident-heading"
                        type="text"
                        value={form.residentHeading}
                        onChange={(e) => updateField('residentHeading', e.target.value)}
                        placeholder="e.g., Desert Pine Press or Jane Doe Books"
                        className={inputBaseClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ag-resident-books"
                        className="block text-sm font-medium text-[#F8FAFC]"
                      >
                        How many books would you be starting with on your page?
                      </label>
                      <input
                        id="ag-resident-books"
                        type="text"
                        value={form.residentBookCount}
                        onChange={(e) => updateField('residentBookCount', e.target.value)}
                        placeholder="e.g., 1 debut novel, or 3 books in a series"
                        className={inputBaseClass}
                      />
                    </div>
                  </div>
                </div>
              )}
            </fieldset>

            {/* ---------------------------------------------------------------
                FORM SECTION 5: INDEPENDENT OWNERSHIP & ISBN CHECK-IN
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">5. Independent Ownership &amp; ISBN Check-In</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                  Section 5 of 7
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  5. Independent Ownership &amp; ISBN Check-In
                </h3>
              </div>

              <div id="field-isbnCheckIn" className="mt-6 space-y-2.5">
                {ISBN_CHECKIN_OPTIONS.map((option) => {
                  const checked = form.isbnCheckIn === option;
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
                        name="isbnCheckIn"
                        value={option}
                        checked={checked}
                        onChange={() => updateField('isbnCheckIn', option)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                      />
                      <span className="leading-relaxed">{option}</span>
                    </label>
                  );
                })}
                {errors.isbnCheckIn && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.isbnCheckIn}</p>
                )}
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                FORM SECTION 6: ORIGINAL WORK & PLATFORM DISCLOSURE CHECK
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">6. Original Work &amp; Platform Disclosure Check</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                  Section 6 of 7
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  6. Original Work &amp; Platform Disclosure Check
                </h3>
              </div>

              <div id="field-originalWorkConfirmed" className="mt-6">
                <label
                  className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-md border px-4 py-3.5 text-sm transition-colors ${
                    form.originalWorkConfirmed
                      ? 'border-[#C99E4C] bg-[#0F172A] text-[#F8FAFC]'
                      : 'border-[#334155] bg-[#0F172A]/60 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.originalWorkConfirmed}
                    onChange={(e) => updateField('originalWorkConfirmed', e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                  />
                  <span className="leading-relaxed">
                    I confirm this project is my own original work (or properly licensed) with no
                    plagiarized text, unlicensed lyrics, or borrowed trademarked characters.{' '}
                    <span className="text-[#C99E4C]">*</span>
                  </span>
                </label>
                {errors.originalWorkConfirmed && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.originalWorkConfirmed}</p>
                )}
              </div>

              <div id="field-aiDisclosure" className="mt-6">
                <p className="text-sm font-medium text-[#F8FAFC]">
                  AI Tool Check-In <span className="text-[#C99E4C]">*</span>
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Helps us make sure you check the right Amazon KDP disclosure box!
                </p>
                <div className="mt-3 space-y-2.5">
                  {AI_DISCLOSURE_OPTIONS.map((option) => {
                    const checked = form.aiDisclosure === option;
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
                          name="aiDisclosure"
                          value={option}
                          checked={checked}
                          onChange={() => updateField('aiDisclosure', option)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                        />
                        <span className="leading-relaxed">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.aiDisclosure && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.aiDisclosure}</p>
                )}
              </div>
            </fieldset>

            {/* ---------------------------------------------------------------
                FORM SECTION 7: TIMING, PATIENCE & YOUR #1 QUESTION
            --------------------------------------------------------------- */}
            <fieldset className="rounded-md border border-[#334155] bg-[#162033] p-6 sm:p-8">
              <legend className="sr-only">7. Timing, Patience &amp; Your #1 Question</legend>
              <div className="border-b border-[#334155] pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C99E4C]">
                  Section 7 of 7
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  7. Timing, Patience &amp; Your #1 Question
                </h3>
              </div>

              <div className="mt-6">
                <label htmlFor="ag-timeframe" className="block text-sm font-medium text-[#F8FAFC]">
                  Ideal Timeframe
                </label>
                <select
                  id="ag-timeframe"
                  value={form.timeframe}
                  onChange={(e) => updateField('timeframe', e.target.value)}
                  className={inputBaseClass}
                >
                  {TIMEFRAME_OPTIONS.map((tf) => (
                    <option key={tf} value={tf}>
                      {tf}
                    </option>
                  ))}
                </select>
              </div>

              <div id="field-scheduleUnderstood" className="mt-6">
                <label
                  className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-md border px-4 py-3.5 text-sm transition-colors ${
                    form.scheduleUnderstood
                      ? 'border-[#C99E4C] bg-[#0F172A] text-[#F8FAFC]'
                      : 'border-[#334155] bg-[#0F172A]/60 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.scheduleUnderstood}
                    onChange={(e) => updateField('scheduleUnderstood', e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#C99E4C]"
                  />
                  <span className="leading-relaxed">
                    I understand Unbroken Press is a busy working press that helps fellow authors
                    as schedule time allows, and there are zero hard feelings if your current
                    calendar is full! <span className="text-[#C99E4C]">*</span>
                  </span>
                </label>
                {errors.scheduleUnderstood && (
                  <p className="mt-2 text-xs text-[#E5C37C]">{errors.scheduleUnderstood}</p>
                )}
              </div>

              <div id="field-biggestQuestion" className="mt-6">
                <label htmlFor="ag-question" className="block text-sm font-medium text-[#F8FAFC]">
                  Where have you felt most stuck, and what would be most helpful to talk about if
                  we can hop on a call? <span className="text-[#C99E4C]">*</span>
                </label>
                <textarea
                  id="ag-question"
                  required
                  rows={5}
                  value={form.biggestQuestion}
                  onChange={(e) => updateField('biggestQuestion', e.target.value)}
                  placeholder="Tell us the biggest question or technical speed bump on your mind right now..."
                  className={inputBaseClass}
                />
                {errors.biggestQuestion && (
                  <p className="mt-1.5 text-xs text-[#E5C37C]">{errors.biggestQuestion}</p>
                )}
              </div>
            </fieldset>

            {/* Submit Bar */}
            <div className="flex flex-col gap-4 rounded-md border border-[#334155] bg-[#162033] p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-lg text-xs leading-relaxed text-slate-300">
                Clicking below prepares a clean, pre-addressed note to{' '}
                <span className="font-medium text-[#F8FAFC]">{AUTHOR_INTAKE_EMAIL}</span> with all
                seven sections neatly organized, plus a one-click copy backup.
              </p>

              <button
                type="submit"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#C99E4C] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D8B268] cursor-pointer whitespace-nowrap"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Friendly Inquiry</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
