import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { STUDIO_INFO, ViewId } from '../data/catalogData';
import { BrandMark } from '../components/BrandMark';

interface AboutViewProps {
  onNavigate: (view: ViewId) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#0C0D10] text-zinc-100">
      {/* Studio Overview Header */}
      <section className="border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 text-xs font-medium text-amber-400">
            <BrandMark className="h-6 w-6" accentColor="#E5A13B" />
            <span>Unbroken Press LLC · Phoenix, Arizona</span>
          </div>
          <h1 className="mt-4 w-full text-center font-display text-[clamp(2.25rem,5.6vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            <span className="block">Built by Educators.</span>
            <span className="block text-amber-400">Forged by Craftspeople.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-base italic leading-relaxed text-zinc-200 sm:text-lg">
            Unbroken Press LLC is an independent multimedia publishing house, sequential art studio, browser game developer, and K–12 educational publisher operating out of Phoenix, Arizona. Every story, workbook, and interactive tool is built on one principle: clarity, rigor, and dignity for the people doing the work.
          </p>
        </div>
      </section>

      {/* Founders & Kintsugi Philosophy Section */}
      <section className="border-b border-white/10 py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Core Brand Philosophy (Kintsugi) & Bilingual Creed */}
          <div className="mb-12 rounded-md border border-amber-500/25 bg-[#14161B] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-amber-400">
              Core Brand Philosophy · Kintsugi
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl">
              “Unbroken” Does Not Mean Never Broken—It Means Repaired.
            </h2>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-zinc-300">
              {STUDIO_INFO.kintsugiPhilosophy}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 md:grid-cols-2">
              <div className="rounded border border-white/10 bg-[#0E1015] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                  Flagship Creed (English)
                </p>
                <p className="mt-1.5 font-display text-sm italic leading-relaxed text-amber-100">
                  {STUDIO_INFO.creed}
                </p>
              </div>
              <div className="rounded border border-white/10 bg-[#0E1015] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                  Credo Oficial (Español · La Marca Firme)
                </p>
                <p className="mt-1.5 font-display text-sm italic leading-relaxed text-amber-100">
                  {STUDIO_INFO.creedEs}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs font-medium text-amber-400">Leadership &amp; Founding Members</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
            Meet the Founders
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* CJ Green */}
            <article className="rounded-md border border-white/10 bg-[#14161B] p-6 sm:p-8">
              <p className="text-xs font-medium text-amber-400">
                Founder · Author · Science Educator &amp; Game Designer
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                CJ Green (Cameron Green)
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                CJ Green is a certified Arizona seventh- and eighth-grade Title I public school science teacher in Phoenix, Arizona, a 25-year veteran of high-volume restaurant kitchens and Ecolab commercial dish and hospital laundry service, a 48,000-mile / 192-National-Park-unit traveler, and the founder of Unbroken Press.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Having earned a degree in theology from Pacific Christian College and his bachelor&rsquo;s and teaching certification degrees from Southern New Hampshire University, he writes gritty working-class fantasy (<em className="text-zinc-200">The Unbroken Mark</em> and <em className="text-zinc-200">The Gilded Ledger</em>), Socratic nonfiction (<em className="text-zinc-200">The Clanker Series</em>), browser strategy/science games, and classroom learning tools alongside his wife, Sandra Green.
              </p>
            </article>

            {/* Sandra Green */}
            <article className="rounded-md border border-white/10 bg-[#14161B] p-6 sm:p-8">
              <p className="text-xs font-medium text-amber-400">
                Co-Member · Veteran Mathematics Educator &amp; Curriculum Co-Author
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Sandra Green
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                A 30+ year veteran sixth-grade mathematics teacher and co-member of Unbroken Press LLC dedicated to building practical, frustration-free problem-solving tools for middle-school learners and working teachers.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Co-author of the <em className="text-zinc-200">Unbroken Press™ Arizona Science 2-in-1 Reversible Flip-Books</em>, the expanded 192-page <em className="text-zinc-200">Master Teacher&rsquo;s Guides</em>, and the <em className="text-zinc-200">Middle School Mathematics Problem-Solving &amp; Formula Vault</em> editions for Grades 6–8—engineered for classroom pacing, Title I accessibility, and Arizona ESA families.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Wholesale Distribution & Trade Ordering */}
      <section className="border-b border-white/10 py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-amber-400">
                Bookstore, School &amp; Library Trade Distribution
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                Global Wholesale &amp; Institutional Ordering
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                All Unbroken Press LLC print editions carry official, publisher-owned <strong className="text-white">Bowker ISBNs</strong> under our registered publisher prefix (<span className="font-mono text-amber-300">979-8-953160-xx-x</span>).
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Independent bookstores, university buyers, public libraries, and international retailers can order Unbroken Press paperbacks, hardcovers, and workbooks globally through <strong className="text-white">Ingram Content Group / IngramSpark</strong>, as well as direct retail channels including <strong className="text-white">Amazon</strong>, <strong className="text-white">Audible (ACX)</strong>, <strong className="text-white">Barnes &amp; Noble</strong>, and <strong className="text-white">Bookshop.org</strong>.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('learning')}
                  className="rounded-md bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  Open School PO &amp; Quote Calculator
                </button>
                <a
                  href={`mailto:${STUDIO_INFO.email}?subject=Bookstore%20%2F%20Library%20Wholesale%20Inquiry`}
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-100 whitespace-nowrap hover:border-amber-400/50 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Trade Catalog Sheet</span>
                </a>
              </div>
            </div>

            {/* Press & Media Fact Sheet */}
            <div className="rounded-md border border-white/10 bg-[#14161B] p-6 lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-white">
                Studio &amp; Media Fact Sheet
              </h3>
              <dl className="mt-4 divide-y divide-white/8 text-xs">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Legal Entity</dt>
                  <dd className="text-right text-zinc-200">{STUDIO_INFO.companyName}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Headquarters</dt>
                  <dd className="text-right text-zinc-200">{STUDIO_INFO.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Bowker ISBN Prefix</dt>
                  <dd className="font-mono text-right text-amber-300">979-8-953160-xx-x</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Wholesale Network</dt>
                  <dd className="text-right text-zinc-200">Ingram Content Group / IngramSpark</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">School Procurement</dt>
                  <dd className="text-right text-zinc-200">Direct POs · W-9 · AZ ESA / ClassWallet</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Press &amp; Rights Desk</dt>
                  <dd className="text-right">
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact & Social Hub */}
      <section className="py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-amber-400">Direct Channels</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
            Connect With Unbroken Press
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="group flex flex-col justify-between rounded-md border border-white/10 bg-[#14161B] p-6 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">Direct Studio Email</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {STUDIO_INFO.email}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  School POs, signed W-9 requests, bookstore wholesale inquiries, podcast interviews, and rights licensing.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Direct Email</span>
              </span>
            </a>

            <a
              href={STUDIO_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-md border border-white/10 bg-[#14161B] p-6 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">YouTube Channel</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {STUDIO_INFO.youtubeHandle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Home of The Clanker Files whiteboard breakdowns, science explainers, and behind-the-scenes studio dispatches.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Visit YouTube Channel</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={STUDIO_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-md border border-white/10 bg-[#14161B] p-6 transition-colors hover:border-amber-400/50"
            >
              <div>
                <p className="text-xs text-amber-400">Facebook Community</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {STUDIO_INFO.facebookHandle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  Cover reveals, rapid-release countdowns for The Unbroken Mark, and Arizona educator updates.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Follow on Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
