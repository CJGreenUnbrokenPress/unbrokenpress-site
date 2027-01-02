/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GraduationCap,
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
  getEntryHubTab,
  getEntryProperty,
  WIKI_CANON_ENTRIES,
  WIKI_CATEGORIES,
  WIKI_PROPERTIES,
  WikiCategory,
  WikiEntry,
  WikiHubTab,
  WikiProperty,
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
    badgeClasses: 'border-sky-400/35 bg-sky-500/10 text-sky-300',
    icon: MapPin,
  },
  'Terms & Craft': {
    badgeClasses: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
    icon: Wrench,
  },
};

const HUB_TABS: {
  id: WikiHubTab;
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: LucideIcon;
  accentBorder: string;
  accentBg: string;
  accentText: string;
  targetView: ViewId;
  targetLabel: string;
}[] = [
  {
    id: 'universe',
    title: 'Unbroken Press Universe',
    shortTitle: 'Unbroken Press Universe',
    subtitle:
      '100% spoiler-safe lore, worlds, factions & reading order across The Unbroken Mark, Stone Zero, Foundation Stones, Star-Iron Span, Port Eylisia & The Gilded Ledger.',
    icon: BookOpen,
    accentBorder: 'border-amber-400',
    accentBg: 'bg-amber-500/15',
    accentText: 'text-amber-300',
    targetView: 'fiction',
    targetLabel: 'Explore Fiction & Worlds',
  },
  {
    id: 'clanker',
    title: 'Hey Clanker! AI & Tech Wiki',
    shortTitle: 'Hey Clanker! AI & Tech',
    subtitle:
      'Pop-science AI literacy concepts, whiteboard episodes, The Strawberry Test, The Martingale Cliff, Prompt Engineering (25 Questions) & Companion Guides.',
    icon: Bot,
    accentBorder: 'border-yellow-300',
    accentBg: 'bg-yellow-400/15',
    accentText: 'text-yellow-300',
    targetView: 'nonfiction',
    targetLabel: 'Explore The Clanker Series',
  },
  {
    id: 'classroom',
    title: 'Nonfiction & Classroom Wiki',
    shortTitle: 'Nonfiction & Classroom',
    subtitle:
      'Unbroken Learning pedagogy by CJ GREEN & SANDRA GREEN — CER science inquiry, 4-language ELL scaffolding, 180-Day Math Fluency stress-free philosophy & IEP/504 caregiver advocacy.',
    icon: GraduationCap,
    accentBorder: 'border-emerald-400',
    accentBg: 'bg-emerald-500/15',
    accentText: 'text-emerald-300',
    targetView: 'learning',
    targetLabel: 'Explore Unbroken Learning',
  },
];

const UNIVERSE_SUBPROPERTIES: WikiProperty[] = [
  'unbroken-mark',
  'port-eylisia',
  'gilded-ledger',
];

export const WikiView: React.FC<WikiViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<WikiHubTab>('universe');
  const [activeSubProperty, setActiveSubProperty] = useState<'all' | WikiProperty>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | WikiCategory>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [allExpanded, setAllExpanded] = useState(false);

  const tabCounts = useMemo(() => {
    const counts: Record<WikiHubTab, number> = {
      universe: 0,
      clanker: 0,
      classroom: 0,
    };
    for (const entry of WIKI_CANON_ENTRIES) {
      counts[getEntryHubTab(entry)] += 1;
    }
    return counts;
  }, []);

  const propertyCounts = useMemo(() => {
    const counts: Record<WikiProperty, number> = {
      'unbroken-mark': 0,
      'port-eylisia': 0,
      'gilded-ledger': 0,
      'clanker-series': 0,
      'unbroken-learning': 0,
    };
    for (const entry of WIKI_CANON_ENTRIES) {
      counts[getEntryProperty(entry)] += 1;
    }
    return counts;
  }, []);

  const tabScopedEntries = useMemo(() => {
    const inTab = WIKI_CANON_ENTRIES.filter((entry) => getEntryHubTab(entry) === activeTab);
    if (activeTab === 'universe' && activeSubProperty !== 'all') {
      return inTab.filter((entry) => getEntryProperty(entry) === activeSubProperty);
    }
    return inTab;
  }, [activeTab, activeSubProperty]);

  const categoryCounts = useMemo(() => {
    const counts: Record<'All' | WikiCategory, number> = {
      All: tabScopedEntries.length,
      Characters: 0,
      'Locations & Factions': 0,
      'Terms & Craft': 0,
    };
    for (const entry of tabScopedEntries) {
      counts[entry.category] += 1;
    }
    return counts;
  }, [tabScopedEntries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tabScopedEntries.filter((entry) => {
      if (activeCategory !== 'All' && entry.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.series.toLowerCase().includes(q) ||
        entry.bookTag.toLowerCase().includes(q) ||
        entry.aliases.some((alias) => alias.toLowerCase().includes(q)) ||
        entry.category.toLowerCase().includes(q) ||
        entry.spoilerFreeCanon.toLowerCase().includes(q) ||
        entry.authorCommentary.toLowerCase().includes(q)
      );
    });
  }, [tabScopedEntries, activeCategory, searchQuery]);

  const activeTabMeta = HUB_TABS.find((t) => t.id === activeTab) || HUB_TABS[0];

  const handleSelectTab = (tab: WikiHubTab) => {
    setActiveTab(tab);
    setActiveSubProperty('all');
    setActiveCategory('All');
  };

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
      name: 'Unbroken Press Lore & Knowledge Wiki',
      description: `Official 100% spoiler-free Lore & Knowledge Wiki for Unbroken Press LLC by CJ GREEN & SANDRA GREEN — ${WIKI_CANON_ENTRIES.length} verified entries across the Unbroken Press Universe, Hey Clanker! AI & Tech Wiki, and Unbroken Learning Nonfiction & Classroom Wiki.`,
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
    const propMeta = WIKI_PROPERTIES.find((p) => p.id === getEntryProperty(entry));
    const isLearningEntry = getEntryProperty(entry) === 'unbroken-learning';

    return (
      <article
        key={entry.id}
        id={entry.slug}
        className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#12151C] p-5 transition-colors hover:border-amber-500/35 scroll-mt-24"
      >
        <div>
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {propMeta && (
                <span
                  className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${propMeta.badgeClasses}`}
                >
                  {propMeta.shortLabel}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${meta.badgeClasses}`}
              >
                <CategoryIcon className="h-3 w-3" aria-hidden={true} />
                <span>{entry.category}</span>
              </span>
            </div>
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
              <span>
                {isLearningEntry
                  ? 'Educator Note · CJ GREEN & SANDRA GREEN'
                  : "Author's Commentary · CJ GREEN"}
              </span>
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
            <span>Unbroken Press Official Lore &amp; Knowledge Wiki · 100% Spoiler-Free</span>
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Unbroken Press Lore &amp; Knowledge Wiki
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            One fast, spoiler-safe reference hub spanning three pillars of{' '}
            <strong className="text-white">Unbroken Press LLC</strong> by{' '}
            <strong className="text-amber-200">CJ GREEN &amp; SANDRA GREEN</strong> — the{' '}
            <em>Unbroken Press Fiction Universe</em>, the <em>Hey Clanker! AI &amp; Tech Wiki</em>,
            and the <em>Unbroken Learning Nonfiction &amp; Classroom Wiki</em>.
          </p>

          {/* Key Canon Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
              {WIKI_CANON_ENTRIES.length} Verified Entries
            </span>
            <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-200">
              3 Dedicated Knowledge Wings
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
              100% Spoiler-Safe
            </span>
          </div>

          {/* 3 Primary Hub Tab Cards */}
          <div
            role="tablist"
            aria-label="Unbroken Press Lore & Knowledge Wiki sections"
            className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-3"
          >
            {HUB_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`flex flex-col items-start justify-between rounded-xl border p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? `${tab.accentBorder} ${tab.accentBg} shadow-[0_0_0_1px_rgba(245,196,81,0.3)]`
                      : 'border-white/10 bg-[#12151C] hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider ${tab.accentText}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tab {idx + 1}</span>
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-200">
                        {tabCounts[tab.id]} entries
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-display text-lg font-bold text-white">
                      {tab.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {tab.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sticky Sub-Filter, Search & Category Controls */}
      <section className="sticky top-16 z-20 border-b border-white/10 bg-[#0C0D10]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1240px] px-4 py-4 sm:px-6 lg:px-8">
          {/* Compact 3-Tab Switcher + Universe Sub-World Filter */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {HUB_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(tab.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'border-amber-400 bg-amber-500 text-zinc-950'
                        : 'border-white/15 bg-[#12151C] text-zinc-300 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {tab.shortTitle}{' '}
                    <span className="font-mono text-[11px] opacity-80">
                      ({tabCounts[tab.id]})
                    </span>
                  </button>
                );
              })}
            </div>

            {activeTab === 'universe' && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSubProperty('all')}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    activeSubProperty === 'all'
                      ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                      : 'border-white/15 bg-[#12151C] text-zinc-400 hover:text-white'
                  }`}
                >
                  All Worlds ({tabCounts.universe})
                </button>
                {UNIVERSE_SUBPROPERTIES.map((propId) => {
                  const meta = WIKI_PROPERTIES.find((p) => p.id === propId)!;
                  const isActive = activeSubProperty === propId;
                  return (
                    <button
                      key={propId}
                      type="button"
                      onClick={() => setActiveSubProperty(propId)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                          : 'border-white/15 bg-[#12151C] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {meta.shortLabel} ({propertyCounts[propId]})
                    </button>
                  );
                })}
              </div>
            )}
          </div>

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
                placeholder={
                  activeTab === 'universe'
                    ? 'Search Universe lore (e.g. Grimslam, Stone Zero, Star-Iron Span, Port Eylisia, Zevira)...'
                    : activeTab === 'clanker'
                      ? 'Search AI & Tech Wiki (e.g. Strawberry Test, Martingale Cliff, 25 Questions, Clanker)...'
                      : 'Search Classroom Wiki (e.g. CER, ELL, 180-Day Math Fluency, IEP/504, PBIS)...'
                }
                aria-label="Search Unbroken Press Lore & Knowledge Wiki"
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
              {WIKI_CATEGORIES.filter((cat) => cat === 'All' || categoryCounts[cat] > 0).map(
                (category) => {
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
                }
              )}

              <button
                type="button"
                onClick={handleToggleAllCommentary}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
              >
                {allExpanded ? 'Collapse All Notes' : 'Expand All Notes'}
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] text-zinc-400">
              Showing <span className="text-amber-300">{filteredEntries.length}</span> of{' '}
              {tabScopedEntries.length} entries in{' '}
              <span className="text-zinc-200">{activeTabMeta.title}</span>
              {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
            </p>
            <button
              type="button"
              onClick={() => onNavigate(activeTabMeta.targetView)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <span>{activeTabMeta.targetLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Wiki Entries Grid */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {filteredEntries.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#12151C] p-10 text-center">
              <p className="font-display text-lg font-semibold text-white">
                No wiki entries matched your search in this tab.
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                Try switching tabs above or resetting your search and category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveSubProperty('all');
                  setActiveCategory('All');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-400 cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : activeTab === 'universe' && activeSubProperty === 'all' && !searchQuery.trim() ? (
            <div className="space-y-14">
              {UNIVERSE_SUBPROPERTIES.map((propId) => {
                const prop = WIKI_PROPERTIES.find((p) => p.id === propId)!;
                const propEntries = filteredEntries.filter(
                  (e) => getEntryProperty(e) === propId
                );
                if (propEntries.length === 0) return null;
                return (
                  <div key={prop.id} id={`wiki-${prop.id}`} className="scroll-mt-36">
                    <div className="mb-6 flex flex-col gap-2 border-b border-white/10 pb-3.5 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${prop.badgeClasses}`}
                        >
                          {propEntries.length} Spoiler-Safe Entries
                        </span>
                        <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                          {prop.label}
                        </h2>
                        <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                          {prop.tagline}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(prop.targetView)}
                        className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer whitespace-nowrap sm:self-auto"
                      >
                        <span>Explore {prop.shortLabel} Series</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {propEntries.map(renderEntryCard)}
                    </div>
                  </div>
                );
              })}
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
                  Step Off the Dry Porch · Explore Every Wing
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Ready to Dive Deeper Into Unbroken Press?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Start <strong className="text-white">Book One: Unbroken, Uncrowned</strong>{' '}
                  (narrated on Audible by <EcHartLink onNavigate={onNavigate} />), explore{' '}
                  <em>Hey Clanker!</em> AI literacy guides, or browse{' '}
                  <strong className="text-emerald-300">Unbroken Learning</strong> classroom
                  workbooks and ESA-eligible editions.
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
                  <span>Open the Free Reader Vault</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('learning')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-emerald-400/35 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
                >
                  <span>Explore Unbroken Learning &amp; ESA Storefront</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
