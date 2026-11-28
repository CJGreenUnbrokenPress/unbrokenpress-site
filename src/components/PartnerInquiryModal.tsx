import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Handshake,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/catalogData';

export type PartnerInquiryType =
  | 'Newsletter / Website Swap'
  | 'Friend Pick Suggestion'
  | 'Sponsored Indie Spotlight Panel';

interface PartnerInquiryModalProps {
  isOpen: boolean;
  defaultType?: PartnerInquiryType;
  onClose: () => void;
}

const INQUIRY_TYPES: { id: PartnerInquiryType; label: string; hint: string }[] = [
  {
    id: 'Newsletter / Website Swap',
    label: 'Author Swap',
    hint: 'Mutual promo between indie authors',
  },
  {
    id: 'Sponsored Indie Spotlight Panel',
    label: 'Sponsored Spotlight',
    hint: 'Featured book panel (labeled)',
  },
  {
    id: 'Friend Pick Suggestion',
    label: 'Friend Pick / Creator',
    hint: 'Collaborator or creator feature',
  },
];

export const PartnerInquiryModal: React.FC<PartnerInquiryModalProps> = ({
  isOpen,
  defaultType = 'Newsletter / Website Swap',
  onClose,
}) => {
  const [inquiryType, setInquiryType] = useState<PartnerInquiryType>(defaultType);
  const [authorName, setAuthorName] = useState('');
  const [email, setEmail] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [bookUrl, setBookUrl] = useState('');
  const [targetWindow, setTargetWindow] = useState('');
  const [hook, setHook] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setInquiryType(defaultType);
      setError('');
      setCopied(false);
    }
  }, [isOpen, defaultType]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subjectLine = `[Unbroken Press ${inquiryType}] ${bookTitle.trim() || 'Indie Book Spotlight'} — ${authorName.trim() || 'Author Inquiry'}`;

  const formattedBody = [
    'Hi CJ & Sandra,',
    '',
    `I'm reaching out through the Unbroken Press Free Vault & Friends page regarding a ${inquiryType}.`,
    '',
    `Author / Creator Name: ${authorName.trim()}`,
    `Reply Email: ${email.trim()}`,
    `Inquiry Type: ${inquiryType}`,
    `Book / Project Title: ${bookTitle.trim()}`,
    `Genre / Category: ${genre.trim() || 'Not specified'}`,
    `Amazon / BookFunnel / Profile Link: ${bookUrl.trim() || 'Not provided yet'}`,
    `Preferred Month / Promo Window: ${targetWindow.trim() || 'Flexible'}`,
    '',
    '2-Sentence Book Hook & Notes:',
    hook.trim(),
    '',
    'Thank you!',
  ].join('\n');

  const mailtoHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(formattedBody)}`;

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim()) {
      setError('Please enter your name or pen name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address so CJ & Sandra can reply.');
      return;
    }
    if (!bookTitle.trim()) {
      setError('Please enter your book or creator project title.');
      return;
    }
    if (!hook.trim()) {
      setError('Please add a brief 1–2 sentence hook or description.');
      return;
    }
    if (!agreed) {
      setError('Please confirm the transparent labeling checkbox before continuing.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${STUDIO_INFO.email}\nSubject: ${subjectLine}\n\n${formattedBody}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCopied(false);
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-inquiry-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-amber-500/35 bg-[#12151D] text-zinc-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#0E1016] px-6 py-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Friends of the Forge · Partner Desk</span>
            </p>
            <h2
              id="partner-inquiry-title"
              className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
            >
              Author Swap &amp; Indie Spotlight Inquiry
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close partner inquiry form"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6">
          {submitted ? (
            <div className="space-y-5">
              <div className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Your Inquiry Is Formatted &amp; Ready to Send to {STUDIO_INFO.email}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                  Choose your preferred way to send it below—Gmail Web works directly in your
                  browser with no desktop mail app required, or copy the formatted message in one
                  click.
                </p>
              </div>

              {/* 3 Reliable Send Actions */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-3 text-xs font-bold text-zinc-950 whitespace-nowrap transition-colors hover:bg-amber-400"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send via Gmail Web</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-400/45 bg-amber-500/10 px-4 py-3 text-xs font-semibold text-amber-200 whitespace-nowrap transition-colors hover:bg-amber-500/20 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Default Mail App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-zinc-100 whitespace-nowrap transition-colors hover:border-white/35 hover:bg-white/10 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Inquiry Text</span>
                    </>
                  )}
                </button>
              </div>

              {/* Preview Box */}
              <div className="rounded-lg border border-white/10 bg-[#0B0D12] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Message Preview (To: {STUDIO_INFO.email})
                </p>
                <p className="mt-1.5 font-mono text-xs text-amber-300">Subject: {subjectLine}</p>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-300">
                  {formattedBody}
                </pre>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-medium text-zinc-400 underline hover:text-white cursor-pointer"
                >
                  ← Edit Form Details
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Inquiry Type Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  1. What would you like to arrange?
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {INQUIRY_TYPES.map((opt) => {
                    const active = inquiryType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setInquiryType(opt.id)}
                        className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-amber-400 bg-amber-500/15 text-white'
                            : 'border-white/10 bg-[#0B0D12] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        <span className="block text-xs font-bold">{opt.label}</span>
                        <span className="mt-0.5 block text-[11px] text-zinc-400">{opt.hint}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="partner-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Your Name / Pen Name *
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g., Jane Doe"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Your Email Address *
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="author@yourdomain.com"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Book Title & Genre */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="partner-title"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Book or Project Title *
                  </label>
                  <input
                    id="partner-title"
                    type="text"
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    placeholder="Title & Series Name"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-genre"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Genre / Category
                  </label>
                  <input
                    id="partner-genre"
                    type="text"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    placeholder="e.g., Epic Fantasy, Sci-Fi, Non-Fiction"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* URL & Target Window */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="partner-url"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Amazon / BookFunnel / Website Link
                  </label>
                  <input
                    id="partner-url"
                    type="url"
                    value={bookUrl}
                    onChange={(e) => setBookUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-window"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Preferred Promo / Swap Window
                  </label>
                  <input
                    id="partner-window"
                    type="text"
                    value={targetWindow}
                    onChange={(e) => setTargetWindow(e.target.value)}
                    placeholder="e.g., Dec 2026 or Jan 2027"
                    className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Book Hook */}
              <div>
                <label htmlFor="partner-hook" className="block text-xs font-medium text-zinc-300">
                  Short 2-Sentence Hook &amp; Swap / Spotlight Details *
                </label>
                <textarea
                  id="partner-hook"
                  rows={3}
                  value={hook}
                  onChange={(e) => setHook(e.target.value)}
                  placeholder="Tell readers what makes your book or creative project unforgettable, plus your newsletter/swap details if applicable..."
                  className="mt-1.5 w-full rounded-md border border-white/15 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              {/* Transparency Confirmation */}
              <label className="flex items-start gap-2.5 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#0B0D12] accent-amber-500"
                />
                <span>
                  I understand Unbroken Press clearly labels all Collaborator, Friend Pick, Partner
                  Spotlight, and Sponsored Indie Ad panels for full reader transparency.
                </span>
              </label>

              {error && (
                <p className="text-xs font-medium text-rose-400" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <p className="text-[11px] text-zinc-400">
                  Direct desk: <span className="font-mono text-zinc-300">{STUDIO_INFO.email}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:bg-white/5 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-400 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prepare Inquiry to Send</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
