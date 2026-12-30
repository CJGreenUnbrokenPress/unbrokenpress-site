/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';
import {
  SANDRA_TPT_CATALOG,
  SANDRA_TPT_STORE,
  SandraTptProduct,
} from '../data/sandraTptCatalog';

type FilterTabId =
  | 'featured'
  | 'all'
  | 'freebies'
  | 'mega-bundles'
  | 'full-reviews'
  | 'tool-kits'
  | 'grade-7-editable'
  | 'ppt-smart';

function parseReviewCount(rating: string): number {
  const match = rating.match(/\((\d+)\)/);
  return match ? parseInt(match[1], 10) : 0;
}

function filterMatches(item: SandraTptProduct, tab: FilterTabId): boolean {
  switch (tab) {
    case 'featured':
      return item.featured || parseReviewCount(item.rating) >= 10;
    case 'all':
      return true;
    case 'freebies':
      return item.isFree;
    case 'mega-bundles':
      return item.category === 'Mega Bundle';
    case 'full-reviews':
      return item.category === 'Full Review';
    case 'tool-kits':
      return item.category === 'Student Tool Kit';
    case 'grade-7-editable':
      return item.gradeTrack === 'Grade 7' || /editable/i.test(item.title);
    case 'ppt-smart':
      return (
        item.category === 'PPT & SMART Bundle' ||
        item.category === 'Topic Lesson' ||
        /ppt|smart/i.test(item.title)
      );
    default:
      return true;
  }
}

const SandraProductThumb: React.FC<{ product: SandraTptProduct }> = ({ product }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !product.thumbUrl) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1E3A] via-[#1B335E] to-[#047857] p-3 text-center text-white">
        <BookOpen className="h-6 w-6 text-amber-300" aria-hidden="true" />
        <span className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-200">
          {product.gradeTrack} · {product.module}
        </span>
        <span className="mt-0.5 text-[11px] font-semibold leading-tight text-white/90 line-clamp-2">
          {product.category}
        </span>
      </div>
    );
  }

  return (
    <img
      src={product.thumbUrl}
      alt={product.title}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
};

export const SandraTptShowcase: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTabId>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(12);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const tabCounts = useMemo(() => {
    const tabs: FilterTabId[] = [
      'featured',
      'all',
      'freebies',
      'mega-bundles',
      'full-reviews',
      'tool-kits',
      'grade-7-editable',
      'ppt-smart',
    ];
    const counts = {} as Record<FilterTabId, number>;
    for (const tab of tabs) {
      counts[tab] = SANDRA_TPT_CATALOG.filter((item) => filterMatches(item, tab)).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = SANDRA_TPT_CATALOG.filter((item) => {
      if (!q && !filterMatches(item, activeFilter)) return false;
      if (q && activeFilter !== 'featured' && !filterMatches(item, activeFilter)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.gradeTrack.toLowerCase().includes(q) ||
        item.module.toLowerCase().includes(q) ||
        item.grades.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q)
      );
    });

    if (activeFilter === 'featured' && !q) {
      return [...base].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return parseReviewCount(b.rating) - parseReviewCount(a.rating);
      });
    }
    return base;
  }, [activeFilter, searchQuery]);

  const displayedProducts = filteredProducts.slice(0, visibleLimit);
  const hasMore = displayedProducts.length < filteredProducts.length;
  const isShowingAll =
    filteredProducts.length > 12 && displayedProducts.length >= filteredProducts.length;

  const FILTER_PILLS: { id: FilterTabId; label: string }[] = [
    { id: 'featured', label: 'Featured & Best Sellers' },
    { id: 'all', label: `All (${SANDRA_TPT_CATALOG.length})` },
    { id: 'freebies', label: `Freebies (${tabCounts.freebies})` },
    { id: 'mega-bundles', label: `Mega Bundles (${tabCounts['mega-bundles']})` },
    { id: 'full-reviews', label: `Full Reviews (${tabCounts['full-reviews']})` },
    { id: 'tool-kits', label: `Student Tool Kits (${tabCounts['tool-kits']})` },
    { id: 'grade-7-editable', label: `Grade 7 Editable (${tabCounts['grade-7-editable']})` },
    { id: 'ppt-smart', label: `PPT & SMART Lessons (${tabCounts['ppt-smart']})` },
  ];

  const handleSelectFilter = (tab: FilterTabId) => {
    setActiveFilter(tab);
    setVisibleLimit(12);
  };

  return (
    <div
      id="sandra-tpt-catalog"
      className="scroll-mt-24 rounded-lg border-2 border-[#0F1E3A]/15 bg-[#F8FAFC] p-6 sm:p-8 shadow-xs"
    >
      {/* Profile & Trust Header */}
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#047857] bg-[#0F1E3A] shadow-xs sm:h-20 sm:w-20">
            {!avatarFailed ? (
              <img
                src={SANDRA_TPT_STORE.avatarUrl}
                alt="Sandra Green — Cre-8-ed 2 Teach on Teachers Pay Teachers"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-display text-xl font-bold text-amber-300">
                SG
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#047857]">
              Middle School Math · Unbroken Learning Family Hub
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#0F1E3A] sm:text-3xl">
              {SANDRA_TPT_STORE.educatorName} —{' '}
              <span className="text-[#047857]">{SANDRA_TPT_STORE.storeName}</span>
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
              {SANDRA_TPT_STORE.approachSummary}
            </p>
            <p className="mt-1 text-xs text-slate-500">{SANDRA_TPT_STORE.educationLine}</p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
          <a
            href={SANDRA_TPT_STORE.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0F1E3A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1B335E] transition-colors whitespace-nowrap"
          >
            <span>Visit Cre-8-ed 2 Teach on TpT</span>
            <ExternalLink className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('freebies');
              setSearchQuery('');
              setVisibleLimit(12);
            }}
            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Browse {SANDRA_TPT_STORE.freebieCount} Free Math Downloads</span>
          </button>
        </div>
      </div>

      {/* Trust Badges Strip */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-xs font-bold text-amber-900">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
          <span>
            {SANDRA_TPT_STORE.ratingDisplay} ({SANDRA_TPT_STORE.reviewCount} Reviews)
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#0F1E3A]">
          <Users className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
          <span>{SANDRA_TPT_STORE.followersCount}+ Followers</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-900">
          <BookOpen className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
          <span>{SANDRA_TPT_STORE.totalProducts} Classroom-Tested Resources</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs font-semibold text-sky-900">
          <Award className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
          <span>{SANDRA_TPT_STORE.experienceBadge}</span>
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
          {SANDRA_TPT_STORE.honorBadge}
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
          Engage NY &amp; Eureka Math (Grades 5–8)
        </span>
      </div>

      {/* Search & Filter Bar */}
      <div className="mt-6 space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(12);
              }}
              placeholder="Search 95 math resources by module, grade, or topic..."
              aria-label="Search Sandra Green Cre-8-ed 2 Teach catalog"
              className="min-h-[42px] w-full rounded-md border border-slate-300 bg-white pl-9 pr-9 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#047857] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setVisibleLimit(12);
                }}
                aria-label="Clear catalog search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="font-mono text-xs font-medium text-slate-600 tabular-nums">
            Showing <strong className="text-[#0F1E3A]">{displayedProducts.length}</strong> of{' '}
            <strong className="text-[#0F1E3A]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'resource' : 'resources'}
            {activeFilter === 'featured' && !searchQuery.trim()
              ? ` (${SANDRA_TPT_CATALOG.length} total in store)`
              : ''}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_PILLS.map((pill) => {
            const isActive = activeFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => handleSelectFilter(pill.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#047857] bg-[#047857] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F1E3A] hover:text-[#0F1E3A]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Cards Grid */}
      {displayedProducts.length === 0 ? (
        <div className="mt-6 rounded-md border border-slate-200 bg-white p-8 text-center">
          <p className="font-display text-lg font-semibold text-[#0F1E3A]">
            No math resources matched &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Try searching &ldquo;Module 1&rdquo;, &ldquo;Tool Kit&rdquo;, &ldquo;Grade 7&rdquo;,
            &ldquo;SMART&rdquo;, or &ldquo;Free&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
              setVisibleLimit(12);
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46] cursor-pointer"
          >
            Show All {SANDRA_TPT_CATALOG.length} Resources
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-md border border-slate-200 bg-white shadow-xs transition-all hover:border-[#047857]/60 hover:shadow-sm"
            >
              <div>
                {/* Thumbnail Header */}
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-100"
                >
                  <SandraProductThumb product={product} />
                  <div className="absolute left-2 top-2 flex flex-wrap items-center gap-1">
                    {product.featured && (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-400 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-950 shadow-xs">
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                        Featured
                      </span>
                    )}
                    <span className="rounded bg-[#0F1E3A]/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-xs">
                      {product.category}
                    </span>
                  </div>
                  <span
                    className={`absolute right-2 top-2 rounded px-2 py-0.5 font-mono text-xs font-extrabold tabular-nums shadow-xs ${
                      product.isFree
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white/95 text-[#0F1E3A]'
                    }`}
                  >
                    {product.price}
                  </span>
                </a>

                {/* Card Body */}
                <div className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                    <span className="font-mono font-semibold text-[#047857]">
                      Grades {product.grades}
                      {product.module !== 'General' ? ` · ${product.module}` : ''}
                    </span>
                    {product.rating !== '—' && (
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-amber-700 tabular-nums">
                        <Star
                          className="h-3 w-3 fill-amber-400 text-amber-500"
                          aria-hidden="true"
                        />
                        {product.rating}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-[#0F1E3A] line-clamp-2">
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#047857] transition-colors"
                    >
                      {product.title}
                    </a>
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {product.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-2.5">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between text-xs font-bold text-[#047857] hover:text-[#065F46]"
                >
                  <span>{product.isFree ? 'Download Free on TpT' : 'View on TpT'}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Show More / Show All Controls */}
      {(hasMore || isShowingAll) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-slate-200 pt-5">
          {hasMore && (
            <>
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 12)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0F1E3A] hover:border-[#047857] hover:text-[#047857] transition-colors cursor-pointer"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                <span>
                  Load 12 More ({filteredProducts.length - displayedProducts.length} remaining)
                </span>
              </button>
              <button
                type="button"
                onClick={() => setVisibleLimit(filteredProducts.length)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#0F1E3A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1B335E] transition-colors cursor-pointer"
              >
                <span>Show All {filteredProducts.length} Resources</span>
              </button>
            </>
          )}
          {isShowingAll && (
            <button
              type="button"
              onClick={() => {
                setVisibleLimit(12);
                document.getElementById('sandra-tpt-catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#0F1E3A] hover:text-[#0F1E3A] transition-colors cursor-pointer"
            >
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
              <span>Collapse to Top 12</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
