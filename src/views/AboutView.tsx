/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, Feather, Handshake, Headphones, Mail } from 'lucide-react';
import { STUDIO_INFO, ViewId } from '../data/catalogData';
import { PartnerBadgeType, partnerSpotlights } from '../data/vaultData';
import { BrandMark } from '../components/BrandMark';
import { GuildLanternIcon } from '../components/ForgeIcons';
import { DisclosurePanel } from '../components/DisclosurePanel';
import { PartnerInquiryModal, PartnerInquiryType } from '../components/PartnerInquiryModal';
import { EcHartLink, renderTextWithEcHartLinks } from '../components/EcHartLink';

interface AboutViewProps {
  onNavigate: (view: ViewId) => void;
}

function getPartnerBadgeClass(badgeType: PartnerBadgeType): string {
  if (badgeType === 'Collaborator') {
    return 'border-amber-400/45 bg-amber-500/15 text-amber-200';
  }
  if (badgeType === 'Friend Pick') {
    return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200';
  }
  if (badgeType === 'Partner Spotlight') {
    return 'border-sky-400/40 bg-sky-500/15 text-sky-200';
  }
  return 'border-purple-400/40 bg-purple-500/15 text-purple-200';
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [partnerModalType, setPartnerModalType] = useState<PartnerInquiryType>(
    'Newsletter / Website Swap'
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const gmailDirectUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO_INFO.email)}`;
  const gmailTradeSheetUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${encodeURIComponent('Bookstore / Library Wholesale Inquiry')}`;

  const activePartnerSpotlights = partnerSpotlights.filter((item) => item.active);

  const openPartnerModal = (type: PartnerInquiryType) => {
    setPartnerModalType(type);
    setPartnerModalOpen(true);
  };
  return (
    <div className="bg-[#0C0D10] text-zinc-100">
      {/* Studio Overview Header */}
      <section className="border-b border-white/10 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-amber-400">
            <BrandMark className="h-5 w-5" accentColor="#E5A13B" />
            <span>Unbroken Press LLC · Phoenix, Arizona</span>
          </div>
          <h1 className="mt-3 w-full text-center font-display text-[clamp(2.1rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Built by Educators.</span>
            <span className="block text-amber-400">Forged by Craftspeople.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base">
            An independent Phoenix publishing house, sequential art studio, browser game developer, and K–12 educational publisher with <strong className="text-white">120+ live IngramSpark print titles</strong> across EN, ES, DE &amp; FR—including our first live French edition (<em>Les Héros de l’Arche Vivante</em>), 10 active K–12 state science editions, and the 3-Volume Bilingual PBIS Playbook Series.
          </p>
        </div>
      </section>

      {/* Founders & Kintsugi Philosophy Section */}
      <section className="border-b border-white/10 py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Core Brand Philosophy (Kintsugi) & Bilingual Creed */}
          <div className="mb-10 rounded-lg border border-amber-500/25 bg-[#14161B] p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Core Philosophy · Kintsugi
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-white">
              “Unbroken” Does Not Mean Never Broken—It Means Repaired.
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded border border-white/10 bg-[#0E1015] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                  Flagship Creed (English)
                </p>
                <p className="mt-1 font-display text-sm italic text-amber-100">
                  {STUDIO_INFO.creed}
                </p>
              </div>
              <div className="rounded border border-white/10 bg-[#0E1015] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                  Credo Oficial (Español · La Marca Firme)
                </p>
                <p className="mt-1 font-display text-sm italic text-amber-100">
                  {STUDIO_INFO.creedEs}
                </p>
              </div>
              <div className="rounded border border-white/10 bg-[#0E1015] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-300">
                  Credo Officiel (Français · La Marque Indélébile)
                </p>
                <p className="mt-1 font-display text-sm italic text-amber-100">
                  « Les seigneurs bâtissent des trônes. Nous soutenons le plafond. Aucun être vivant n’est un gravat pour un autre. »
                </p>
              </div>
            </div>

            <DisclosurePanel
              label="Read Our Kintsugi Ethos"
              variant="dark"
              className="mt-4"
            >
              <p className="rounded-md border border-white/10 bg-[#0D0F15] p-4 text-sm leading-relaxed text-zinc-300">
                {STUDIO_INFO.kintsugiPhilosophy}
              </p>
            </DisclosurePanel>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Founding Members · Husband-and-Wife Arizona Educator Partnership
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Meet the Founders
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
                <strong className="text-white">Unbroken Press LLC</strong> and{' '}
                <strong className="text-white">Unbroken Learning</strong> are built by a dedicated{' '}
                <strong className="text-amber-300">husband-and-wife Arizona educator partnership</strong>—bringing together{' '}
                <strong className="text-white">50+ combined years</strong> of classroom teaching, curriculum craft, and real-world leadership.
              </p>
            </div>
            <span className="inline-flex shrink-0 self-start rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200 sm:self-auto">
              UNBROKEN LEARNING ▪ CJ GREEN &amp; SANDRA GREEN
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* CJ GREEN */}
            <article className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-6">
              <div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                    Founder &amp; Managing Publisher
                  </span>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200">
                    2025 Teacher of the Year
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] text-zinc-300">
                    AZ State-Certified K–12 Educator
                  </span>
                  <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
                    IBPA Proud Member
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                  CJ GREEN (Cameron Green)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Arizona State-Certified K–12 Educator, <strong className="text-white">2025 Teacher of the Year</strong> &amp; Teacher of the Month award recipient, and Founder &amp; Managing Publisher of <strong className="text-white">Unbroken Press LLC</strong> &amp; <strong className="text-white">Unbroken Learning</strong>. Partnering with his wife and co-founder <strong className="text-white">Sandra Green</strong>—combining 50+ years of classroom teaching and real-world leadership—he also writes <em>The Unbroken Mark</em>, <em>The Port Eylisia Trilogy</em>, <em>The Gilded Ledger</em>, and <em>The Clanker Series</em>.
                </p>

                <ul className="mt-3.5 grid grid-cols-1 gap-1.5 text-xs text-zinc-300 sm:grid-cols-2">
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-amber-300">SNHU · 4.0 Perfect A GPA</span>
                    <span className="block text-[11px] text-zinc-400">Southern New Hampshire University</span>
                  </li>
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-amber-300">University of Arizona</span>
                    <span className="block text-[11px] text-zinc-400">Alumnus</span>
                  </li>
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-amber-300">Pacific Christian College</span>
                    <span className="block text-[11px] text-zinc-400">Now Hope International University</span>
                  </li>
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-amber-300">25+ Years Leadership</span>
                    <span className="block text-[11px] text-zinc-400">Real-World Ops &amp; Science Instruction</span>
                  </li>
                </ul>
              </div>

              <DisclosurePanel
                label="Full Bio & Credentials"
                variant="dark"
                className="mt-4"
              >
                <div className="space-y-2.5 rounded-md border border-white/10 bg-[#0D0F15] p-3.5 text-xs leading-relaxed text-zinc-300">
                  <p>
                    CJ GREEN (Cameron Green) is an Arizona State-Certified K–12 Educator, <strong className="text-zinc-100">2025 Teacher of the Year</strong> and Teacher of the Month honoree, and the Founder &amp; Managing Publisher of Unbroken Press LLC and Unbroken Learning (an Independent Book Publishers Association — IBPA — Proud Member).
                  </p>
                  <p className="text-zinc-400">
                    Drawing on 25+ years of real-world operational leadership and classroom science instruction—and academic training at Southern New Hampshire University (graduating with a <strong className="text-zinc-200">4.0 Perfect A GPA</strong>), the University of Arizona, and Pacific Christian College (now Hope International University)—he partners side-by-side with his wife and co-founder Sandra Green to build 56-jurisdiction science Flip-Books, Bilingual ELL curriculum, K–12 sub plans, browser learning games, and independent fiction &amp; nonfiction.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                    <a
                      href="/author"
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        onNavigate('author');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-[11px] font-semibold text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/25 hover:text-white"
                    >
                      <Feather className="h-3 w-3" aria-hidden="true" />
                      <span>Read Author Spotlight: CJ GREEN →</span>
                    </a>
                  </div>
                </div>
              </DisclosurePanel>
            </article>

            {/* Sandra Green */}
            <article className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-6">
              <div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                    Co-Founder &amp; Curriculum Partner
                  </span>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200">
                    34 Years Teaching Experience
                  </span>
                  <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
                    5-Star TpT · Cre-8-ed 2 Teach
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                  Sandra Green
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Veteran Arizona educator with <strong className="text-white">34 years of classroom teaching experience</strong>, founder of the established, <strong className="text-white">5-star top-rated Teachers Pay Teachers sister storefront <em>Cre-8-ed 2 Teach</em></strong>, and Co-Author &amp; Curriculum Partner across the entire <strong className="text-white">Unbroken Learning</strong> catalog alongside her husband, <strong className="text-white">CJ GREEN</strong>.
                </p>

                <ul className="mt-3.5 grid grid-cols-1 gap-1.5 text-xs text-zinc-300 sm:grid-cols-2">
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-amber-300">34 Years in the Classroom</span>
                    <span className="block text-[11px] text-zinc-400">Veteran Arizona Educator</span>
                  </li>
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-emerald-300">Cre-8-ed 2 Teach (5.0 ★)</span>
                    <span className="block text-[11px] text-zinc-400">Top-Rated TpT Sister Storefront</span>
                  </li>
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-amber-300">56-Jurisdiction Co-Author</span>
                    <span className="block text-[11px] text-zinc-400">Science Flip-Books &amp; Teacher&rsquo;s Editions</span>
                  </li>
                  <li className="rounded border border-white/8 bg-[#0E1015] px-2.5 py-1.5">
                    <span className="font-semibold text-amber-300">Bilingual ELL &amp; Sub Plans</span>
                    <span className="block text-[11px] text-zinc-400">K–12 Dual-Tone Classroom Curriculum</span>
                  </li>
                </ul>
              </div>

              <DisclosurePanel
                label="Full Bio, TpT Legacy & Curriculum Credits"
                variant="dark"
                className="mt-4"
              >
                <div className="space-y-2.5 rounded-md border border-white/10 bg-[#0D0F15] p-3.5 text-xs leading-relaxed text-zinc-300">
                  <p>
                    With <strong className="text-zinc-100">34 years of classroom teaching experience</strong>, Sandra Green is the founder of the established, <strong className="text-zinc-100">5-star top-rated Teachers Pay Teachers sister storefront <em>Cre-8-ed 2 Teach</em></strong> (5.0 ★ across 540+ verified teacher reviews and 95 classroom-tested math resources) and Co-Founder &amp; Curriculum Partner of Unbroken Press LLC and Unbroken Learning.
                  </p>
                  <p className="text-zinc-400">
                    Under <strong className="text-zinc-200">UNBROKEN LEARNING ▪ CJ GREEN &amp; SANDRA GREEN</strong>, she co-authors the nationwide 56-jurisdiction <em className="text-zinc-200">2-in-1 Reversible Science Flip-Books</em>, 192-page <em className="text-zinc-200">Teacher&rsquo;s Editions</em>, <em className="text-zinc-200">Bilingual EN/ES ELL Science Packs</em>, <em className="text-zinc-200">CER Data &amp; Bell-Ringer Collections</em>, and <em className="text-zinc-200">K–12 Dual-Tone Emergency Sub Plans</em>—engineered for real classroom pacing, Title I accessibility, and ESA homeschool families.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                    <a
                      href="https://www.teacherspayteachers.com/store/cre-8-ed-2-teach"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-[11px] font-semibold text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/25 hover:text-white"
                    >
                      <span>Visit Cre-8-ed 2 Teach on TpT (5.0 ★)</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a
                      href="/ducks"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('ducks');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold text-amber-200 transition-colors hover:border-amber-300/60 hover:bg-amber-500/20 hover:text-amber-100"
                    >
                      <span aria-hidden="true">🦆</span>
                      <span>Visit Sandra&rsquo;s Duck Pond &amp; Trading Post →</span>
                    </a>
                  </div>
                </div>
              </DisclosurePanel>
            </article>
          </div>
        </div>
      </section>

      {/* Wholesale Distribution & Trade Ordering */}
      <section className="border-b border-white/10 py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-white/10 bg-[#14161B] p-6 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Bookstore, School &amp; Library Trade
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                  Global Wholesale &amp; Institutional Ordering
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  All Unbroken Press print editions carry registered Bowker ISBNs and are available globally via IngramSpark, Amazon, Audible, Barnes &amp; Noble, and direct school POs.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('learning')}
                  className="rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  Open School PO Calculator
                </button>
                <a
                  href={gmailTradeSheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-100 whitespace-nowrap hover:border-amber-400/50 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Trade Sheet (Gmail)</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-zinc-200 whitespace-nowrap hover:border-amber-400/50 transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <DisclosurePanel
              label="Wholesale Specs, Bowker ISBN Prefix & Media Fact Sheet"
              variant="dark"
              className="mt-5 border-t border-white/10 pt-4"
            >
              <dl className="grid grid-cols-1 gap-3.5 rounded-md border border-white/10 bg-[#0D0F15] p-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="text-zinc-500">Legal Entity</dt>
                  <dd className="mt-0.5 font-medium text-zinc-200">{STUDIO_INFO.companyName}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Headquarters</dt>
                  <dd className="mt-0.5 font-medium text-zinc-200">{STUDIO_INFO.location}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Dun &amp; Bradstreet D-U-N-S® Number</dt>
                  <dd className="mt-0.5 font-mono text-amber-300">15-254-5514 <span className="text-zinc-400">(152545514)</span></dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Arizona Corporation Commission (ACC) Entity ID</dt>
                  <dd className="mt-0.5 font-mono text-amber-300">25141590</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Primary NAICS Code</dt>
                  <dd className="mt-0.5 font-mono text-zinc-200">513130 <span className="font-sans text-zinc-400">(Book Publishers)</span></dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Bowker ISBN Prefix</dt>
                  <dd className="mt-0.5 font-mono text-amber-300">{STUDIO_INFO.bowkerPrefix}</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Wholesale Network</dt>
                  <dd className="mt-0.5 font-medium text-zinc-200">Ingram Content Group / IngramSpark</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Press &amp; Rights Desk</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Tax / Vendor Documentation</dt>
                  <dd className="mt-0.5 font-medium leading-relaxed text-zinc-200">
                    Signed IRS Form W-9 furnished upon School District PO or Corporate Vendor onboarding
                  </dd>
                </div>
                <div className="sm:col-span-2 lg:col-span-3 border-t border-white/10 pt-3">
                  <dt className="text-zinc-500">School &amp; Institutional Procurement</dt>
                  <dd className="mt-0.5 font-medium leading-relaxed text-zinc-200">
                    School District PO &amp; W-9 Ready • Arizona ESA / ClassWallet Educational Materials Vendor (Itemized Invoice &amp; DirectPay Ready)
                  </dd>
                </div>
              </dl>
            </DisclosurePanel>
          </div>
        </div>
      </section>

      {/* Friends of the Forge, Collaborators & Indie Book Spotlights (Relocated from Free Vault) */}
      <section
        id="friends-of-the-forge"
        className="border-b border-white/10 py-12"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <GuildLanternIcon className="h-4 w-4 text-amber-400" />
                <span>Collaborators, Author Swaps &amp; Indie Spotlights</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Friends of the Forge &amp; Indie Book Spotlights
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-zinc-300">
                Trusted narrators, indie author collaborators, friend picks, and clearly labeled sponsored spotlights—kept separate from our 100% free BookFunnel Vault.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openPartnerModal('Newsletter / Website Swap')}
              className="inline-flex items-center gap-2 self-start rounded-md border border-amber-400/45 bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-500 hover:text-zinc-950 cursor-pointer sm:self-auto"
            >
              <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book an Author Swap or Spotlight</span>
            </button>
          </div>

          {/* Author Spotlight: CJ GREEN & Featured Narrator: EC Hart */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Author Spotlight: CJ GREEN */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#C99E4C]/50 bg-gradient-to-r from-[#1A150E] via-[#13161E] to-[#10131B] p-5 sm:p-6">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                  <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Author Spotlight: CJ GREEN · Founder of Unbroken Press</span>
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#FAF6EE]">
                  Meet CJ GREEN — Educator, Coach &amp; Storyteller
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  Read the personal story behind Unbroken Press—how loss and giving back led to the classroom, why writing became a meaningful creative outlet, his three virtues for happiness, and the community-first heart behind his books.
                </p>
              </div>
              <div>
                <a
                  href="/author"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('author');
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold text-[#090A0D] whitespace-nowrap transition-colors hover:bg-[#FAD67A]"
                >
                  <span>Read Author Spotlight →</span>
                </a>
              </div>
            </div>

            {/* Featured Narrator Editorial Spotlight Card (EC Hart) */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#C99E4C]/50 bg-gradient-to-r from-[#1A150E] via-[#13161E] to-[#10131B] p-5 sm:p-6">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C451]">
                  <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Featured Narrator: <EcHartLink onNavigate={onNavigate} /> · Voice of The Unbroken Mark
                  </span>
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#FAF6EE]">
                  Read Our Editorial Spotlight on <EcHartLink onNavigate={onNavigate} />
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  Discover the voice behind <em className="text-amber-100">The Unbroken Mark</em>—his path from karaoke &amp; audio drama to ACX audiobooks, spoiler-free booth highlights, craft advice, <em>Valmont</em> Season 3, and direct booking links.
                </p>
              </div>
              <div>
                <a
                  href="/narrator/ec-hart"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('narrator-ec-hart');
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold text-[#090A0D] whitespace-nowrap transition-colors hover:bg-[#FAD67A]"
                >
                  <span>Read the Editorial Profile →</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {activePartnerSpotlights.map((partner) => (
              <article
                key={partner.id}
                className="flex flex-col justify-between rounded-xl border border-amber-500/25 bg-[#14161B] p-5 sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getPartnerBadgeClass(partner.badgeType)}`}
                    >
                      {partner.badgeType}
                    </span>
                    <span className="text-xs font-medium text-zinc-400">{partner.genre}</span>
                  </div>

                  <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
                    {partner.imageUrl && (
                      <div className="w-24 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#0B0D12] sm:w-28">
                        <img
                          src={partner.imageUrl}
                          alt={`${partner.title} by ${partner.authorOrCreator}`}
                          loading="lazy"
                          className="aspect-[2/3] h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-xl font-bold text-white">
                        {renderTextWithEcHartLinks(partner.title, { onNavigate })}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-amber-300">
                        {renderTextWithEcHartLinks(partner.authorOrCreator, { onNavigate })}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                        {renderTextWithEcHartLinks(partner.description, { onNavigate })}
                      </p>

                      {partner.promoHighlights && partner.promoHighlights.length > 0 && (
                        <ul className="mt-3 space-y-1.5 text-xs text-zinc-300">
                          {partner.promoHighlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                                aria-hidden="true"
                              />
                              <span>{renderTextWithEcHartLinks(highlight, { onNavigate })}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                  {(partner.id === 'partner-ec-hart' || partner.id === 'ec-hart-collaborator') && (
                    <a
                      href="/narrator/ec-hart"
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        onNavigate('narrator-ec-hart');
                      }}
                      className="inline-flex items-center gap-2 rounded-md bg-[#F5C451] px-4 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-[#FAD67A]"
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Read the Editorial Profile →</span>
                    </a>
                  )}
                  <a
                    href={partner.targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-bold transition-colors ${
                      partner.id === 'partner-ec-hart' || partner.id === 'ec-hart-collaborator'
                        ? 'border border-amber-400/45 bg-amber-500/12 text-amber-200 hover:bg-amber-500/22'
                        : 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                    }`}
                  >
                    {partner.id === 'partner-ec-hart' || partner.id === 'ec-hart-collaborator' ? (
                      <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{partner.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {partner.secondaryLinks?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}

            {/* Author Swap & Sponsored Spotlight Inquiry Card */}
            <article className="flex flex-col justify-between rounded-xl border border-dashed border-amber-400/35 bg-[#12141A] p-5 sm:p-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  Indie Author Guild &amp; Sponsored Panels
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                  Swap Newsletters or Feature Your Indie Release
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Are you a fantasy, sci-fi, LitRPG, or pop-science indie author? Request a mutual newsletter/site swap, suggest a Friend Pick, or inquire about a clearly labeled Sponsored Indie Spotlight panel here on the Unbroken Press Partner Desk.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => openPartnerModal('Newsletter / Website Swap')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-400 cursor-pointer"
                >
                  <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Author Swap</span>
                </button>
                <button
                  type="button"
                  onClick={() => openPartnerModal('Sponsored Indie Spotlight Panel')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
                >
                  <span>Sponsored Spotlight Info</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Direct Contact & Social Hub */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Direct Channels
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white">
            Connect With Unbroken Press
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-amber-400/50">
              <div>
                <p className="text-xs text-amber-400">Direct Studio Email</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {STUDIO_INFO.email}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400">
                  School POs, W-9 requests, wholesale orders, and media inquiries.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={gmailDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/15 border border-amber-400/40 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400/50 transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
                >
                  <Mail className="h-3 w-3" aria-hidden="true" />
                  <span>Mail App</span>
                </a>
              </div>
            </div>

            <a
              href={STUDIO_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">Facebook Page</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {STUDIO_INFO.facebookHandle}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Cover reveals, rapid-release countdowns, and educator updates.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Follow on Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">Instagram</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {STUDIO_INFO.instagramHandle}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Behind-the-scenes book art, author reels, and studio milestones.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Follow on Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={STUDIO_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">YouTube Channel</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {STUDIO_INFO.youtubeHandle}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400">
                  The Clanker Files whiteboard breakdowns, trailers, and science explainers.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Visit YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={STUDIO_INFO.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">Pinterest</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {STUDIO_INFO.pinterestHandle}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Fantasy worldboards, science flip-book visuals, and book pins.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Browse Pinterest</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={STUDIO_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#14161B] p-5 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">TikTok</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {STUDIO_INFO.tiktokHandle}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Quick-hit BookTok reels, Clanker AI humor, and dark fantasy lore clips.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Watch on TikTok</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <PartnerInquiryModal
        isOpen={partnerModalOpen}
        defaultType={partnerModalType}
        onClose={() => setPartnerModalOpen(false)}
      />
    </div>
  );
};
