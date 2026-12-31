/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  type LucideIcon,
  MapPin,
  Search,
  Sparkles,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import { SITE_ORIGIN } from '../data/routeMeta';
import { EcHartLink } from '../components/EcHartLink';
import {
  WIKI_CANON_ENTRIES,
  WIKI_CATEGORIES,
  WikiCategory,
  WikiEntry,
} from '../data/wikiData';

interface WikiViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

const CATEGORY_META: Record<
  WikiCategory,
  {
    badgeClasses: string;
    icon: LucideIcon;
  }
> = {
  Characters: {
    badgeClasses: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
    icon: Users,
  },
  'Locations & Factions': {
    badgeClasses: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
    icon: MapPin,
  },
  'Terms & Craft': {
    badgeClasses: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
    icon: Wrench,
  },
};

export const WikiView: React.FC<WikiViewProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | WikiCategory>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [allExpanded, setAllExpanded] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<'All' | WikiCategory, number> = {
      All: WIKI_CANON_ENTRIES.length,
      Characters: 0,
      'Locations & Factions': 0,
      'Terms & Craft': 0,
    };
    for (const entry of WIKI_CANON_ENTRIES) {
      counts[entry.category] += 1;
    }
    return counts;
  }, []);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WIKI_CANON_ENTRIES.filter((entry) => {
      if (activeCategory !== 'All' && entry.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.aliases.some((alias) => alias.toLowerCase().includes(q)) ||
        entry.category.toLowerCase().includes(q) ||
        entry.spoilerFreeCanon.toLowerCase().includes(q) ||
        entry.authorCommentary.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const toggleEntry = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? allExpanded),
    }));
  };

  const handleToggleAllCommentary = () => {
    const next = !allExpanded;
    setAllExpanded(next);
    const nextMap: Record<string, boolean> = {};
    for (const entry of WIKI_CANON_ENTRIES) {
      nextMap[entry.id] = next;
    }
    setExpandedIds(nextMap);
  };

  const definedTermSetJsonLd = useMemo(() => {
    const graph = {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      '@id': `${SITE_ORIGIN}/wiki#codex`,
      name: 'The Unbroken Press Universe Lore Wiki & Canon Codex',
      description:
        'Official spoiler-free Universe Lore Wiki for The Unbroken Mark by CJ Green — 59 verified characters, locations, factions, and worldbuilding terms from Book One: Unbroken, Uncrowned.',
      url: `${SITE_ORIGIN}/wiki`,
      inLanguage: 'en',
      creator: {
        '@id': `${SITE_ORIGIN}/#author`,
      },
      publisher: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
      hasDefinedTerm: WIKI_CANON_ENTRIES.map((entry) => ({
        '@type': 'DefinedTerm',
        '@id': `${SITE_ORIGIN}/wiki#${entry.slug}`,
        name: entry.name,
        ...(entry.aliases.length > 0 ? { alternateName: entry.aliases } : {}),
        termCode: entry.category,
        description: entry.spoilerFreeCanon,
        url: `${SITE_ORIGIN}/wiki#${entry.slug}`,
        inDefinedTermSet: `${SITE_ORIGIN}/wiki#codex`,
      })),
    };
    return JSON.stringify(graph);
  }, []);

  const renderEntryCard = (entry: WikiEntry) => {
    const meta = CATEGORY_META[entry.category];
    const CategoryIcon = meta.icon;
    const isExpanded = expandedIds[entry.id] ?? allExpanded;

    return (
      <article
        key={entry.id}
        id={entry.slug}
        className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#12151C] p-5 transition-colors hover:border-amber-500/35 scroll-mt-24"
      >
        <div>
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${meta.badgeClasses}`}
            >
              <CategoryIcon className="h-3 w-3" aria-hidden={true} />
              <span>{entry.category}</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              {entry.bookTag}
            </span>
          </div>

          {/* Entry Name & Aliases */}
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white">
            {entry.name}
          </h3>

          {entry.aliases.length > 0 && (
            <dl className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Also known as:
              </dt>
              {entry.aliases.map((alias) => (
                <dd
                  key={alias}
                  className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-amber-200/90"
                >
                  {alias}
                </dd>
              ))}
            </dl>
          )}

          {/* Spoiler-Free Canon Description */}
          <dl className="mt-3.5">
            <dt className="sr-only">Spoiler-Free Canon Description</dt>
            <dd className="text-sm leading-relaxed text-zinc-300">
              {entry.spoilerFreeCanon}
            </dd>
          </dl>
        </div>

        {/* Expandable Author's Commentary */}
        <div className="mt-4 border-t border-white/10 pt-3">
          <button
            type="button"
            onClick={() => toggleEntry(entry.id)}
            aria-expanded={isExpanded}
            className="inline-flex w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[#F5C451] hover:text-amber-300 cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Author&apos;s Commentary · CJ Green</span>
            </span>
            {isExpanded ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>

          {isExpanded && (
            <div className="mt-2.5 rounded-lg border border-amber-500/20 bg-[#0B0D12] p-3.5 text-xs leading-relaxed text-zinc-300">
              <p>{entry.authorCommentary}</p>
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="bg-[#0C0D10] text-zinc-100">
      {/* Structured Data for Search Engines & AI Knowledge Graphs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: definedTermSetJsonLd }}
      />

      {/* Hero Section */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#141720] via-[#101218] to-[#0C0D10] py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Unbroken Press Official Canon Codex · Spoiler-Free</span>
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            The Unbroken Press Universe Lore Wiki
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Explore the official, spoiler-free encyclopedic codex for{' '}
            <strong className="text-white">The Unbroken Mark</strong> — seeded directly from CJ
            Green&apos;s locked <em className="text-amber-200">Book One: Unbroken, Uncrowned</em>{' '}
            X-Ray Canon Guide. Every character, location, faction, and working-class trade term
            includes behind-the-scenes Author&apos;s Commentary with zero late-book or sequel
            spoilers.
          </p>

          {/* Key Canon Badges & Primary Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
              {WIKI_CANON_ENTRIES.length} Verified Canon Entries
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
              100% Spoiler-Free (Book 1 Safe)
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
              Includes Author&apos;s Commentary
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="https://www.amazon.com/dp/B0HKGK33L7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-400"
            >
              <span>Read Book 1: Unbroken, Uncrowned on Amazon</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('vault')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/20 cursor-pointer"
            >
              <span>Explore Free Prequel Vault</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Sticky Search & Category Filter Controls */}
      <section className="sticky top-0 z-20 border-b border-white/10 bg-[#0C0D10]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1240px] px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative flex-1 max-w-xl">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search characters, aliases (e.g. Izzy, Brother Grim), places, or craft terms..."
                aria-label="Search Universe Lore Wiki"
                className="min-h-[42px] w-full rounded-md border border-white/15 bg-[#12151C] pl-10 pr-9 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Category Pills + Commentary Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              {WIKI_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                        : 'border-white/15 bg-[#12151C] text-zinc-300 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {category}{' '}
                    <span className="font-mono text-[11px] opacity-75">
                      ({categoryCounts[category]})
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleToggleAllCommentary}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
              >
                {allExpanded ? 'Collapse All Commentary' : 'Expand All Commentary'}
              </button>
            </div>
          </div>

          <p className="mt-2.5 font-mono text-[11px] text-zinc-400">
            Showing <span className="text-amber-300">{filteredEntries.length}</span> of{' '}
            {WIKI_CANON_ENTRIES.length} canon entries
            {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
          </p>
        </div>
      </section>

      {/* Main Canon Entries Grid */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {filteredEntries.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#12151C] p-10 text-center">
              <p className="font-display text-lg font-semibold text-white">
                No canon entries matched your search.
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                Try searching for a character name, alias like &ldquo;Brother Grim&rdquo; or
                &ldquo;Izzy,&rdquo; or reset the category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-400 cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredEntries.map(renderEntryCard)}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="border-t border-white/10 bg-[#101218] py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#191C26] via-[#12151C] to-[#0D1016] p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C451]">
                  Step Off the Dry Porch · Begin the Saga
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Ready to Meet the Founding Crew on the Iron Ridge?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Start <strong className="text-white">Book One: Unbroken, Uncrowned</strong>{' '}
                  (Kindle+, Paperback, Hardcover, or Unabridged Audible narrated by{' '}
                  <EcHartLink onNavigate={onNavigate} />) or
                  claim two free standalone prequel novellas—<em>The Spill at the High Seam</em> and{' '}
                  <em>The Law of the Haul</em>—directly in the Free Reader Vault.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[270px]">
                <a
                  href="https://www.amazon.com/dp/B0HKGK33L7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-400"
                >
                  <span>Unbroken, Uncrowned on Amazon</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('vault')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-amber-400/40 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/20 cursor-pointer"
                >
                  <span>Open the Free Prequel Vault</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('fiction')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                >
                  <span>Browse All Series &amp; 10-Book Roadmap</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
