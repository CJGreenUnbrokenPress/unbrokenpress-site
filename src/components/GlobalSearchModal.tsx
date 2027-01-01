import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { getAllSearchableItems, SearchableItem, ViewId } from '../data/catalogData';
import { COOKIE_NAMES, getJsonCookie, setJsonCookie } from '../utils/cookies';
import { useLanguageFilter } from '../context/LanguageFilterContext';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (view: ViewId, itemId: string) => void;
}

const CATEGORY_FILTERS = [
  'All Products',
  'Techno-Thriller',
  'Epic Fantasy',
  'Prequel Chronicles',
  'Nonfiction (Clanker)',
  'Coloring & Companions',
  'K–12 Science & POs',
  'Edición en Español',
  'Deutsche Ausgabe',
  'Édition Française',
  'Interactive Games',
] as const;

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Products');
  const [recentQueries, setRecentQueries] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const { languageFilter, setLanguageFilter, isFiltered, uiCopy } = useLanguageFilter();

  const visibleCategoryFilters = useMemo<readonly (typeof CATEGORY_FILTERS)[number][]>(() => {
    if (languageFilter === 'es') {
      return CATEGORY_FILTERS.filter(
        (cat) => cat === 'All Products' || cat === 'Edición en Español'
      );
    }
    if (languageFilter === 'de') {
      return CATEGORY_FILTERS.filter(
        (cat) => cat === 'All Products' || cat === 'Deutsche Ausgabe'
      );
    }
    if (languageFilter === 'fr') {
      return CATEGORY_FILTERS.filter(
        (cat) => cat === 'All Products' || cat === 'Édition Française'
      );
    }
    if (languageFilter === 'en') {
      return CATEGORY_FILTERS.filter(
        (cat) =>
          cat !== 'Edición en Español' &&
          cat !== 'Deutsche Ausgabe' &&
          cat !== 'Édition Française'
      );
    }
    return CATEGORY_FILTERS;
  }, [languageFilter]);

  useEffect(() => {
    if (!visibleCategoryFilters.includes(selectedCategory as (typeof CATEGORY_FILTERS)[number])) {
      setSelectedCategory('All Products');
    }
  }, [visibleCategoryFilters, selectedCategory]);

  const allItems = useMemo(() => {
    const base = getAllSearchableItems();
    if (languageFilter === 'all') return base;
    if (languageFilter === 'es') return base.filter((item) => item.language === 'es');
    if (languageFilter === 'de') return base.filter((item) => item.language === 'de');
    if (languageFilter === 'fr') return base.filter((item) => item.language === 'fr');
    return base.filter(
      (item) => item.language !== 'es' && item.language !== 'de' && item.language !== 'fr'
    );
  }, [languageFilter]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedCategory('All Products');
      setActiveIndex(0);
      return;
    }
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const saved = getJsonCookie<{ items?: string[] }>(COOKIE_NAMES.recentSearches, {});
    setRecentQueries(Array.isArray(saved.items) ? saved.items.slice(0, 4) : []);
    setActiveIndex(0);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.requestAnimationFrame(() => previousFocus?.focus());
    };
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Products' || item.category === selectedCategory;
      const matchesQuery = !q || item.keywords.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [allItems, query, selectedCategory]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedCategory]);

  const handleChoose = (item: SearchableItem) => {
    const term = query.trim();
    if (term.length >= 2) {
      const next = [term, ...recentQueries.filter((q) => q.toLowerCase() !== term.toLowerCase())].slice(
        0,
        4
      );
      setRecentQueries(next);
      setJsonCookie(COOKIE_NAMES.recentSearches, { items: next }, 60);
    }
    onSelectResult(item.view, item.id);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (results.length === 0) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => {
          const next = (prev + 1) % results.length;
          resultsContainerRef.current
            ?.querySelector<HTMLElement>(`[data-search-index="${next}"]`)
            ?.scrollIntoView({ block: 'nearest' });
          return next;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => {
          const next = (prev - 1 + results.length) % results.length;
          resultsContainerRef.current
            ?.querySelector<HTMLElement>(`[data-search-index="${next}"]`)
            ?.scrollIntoView({ block: 'nearest' });
          return next;
        });
      } else if (e.key === 'Enter' && document.activeElement === inputRef.current) {
        const chosen = results[activeIndex];
        if (chosen) {
          e.preventDefault();
          handleChoose(chosen);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, results, activeIndex, query, recentQueries]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-14 pb-8 backdrop-blur-sm sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search Unbroken Press catalog"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-white/15 bg-[#12141A] text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={uiCopy.labels.searchPlaceholder}
            aria-autocomplete="list"
            aria-activedescendant={
              results[activeIndex] ? `search-option-${activeIndex}` : undefined
            }
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-[#0E1015] px-4 py-2.5">
          {visibleCategoryFilters.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-zinc-950'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Recent Searches (Cookie-Backed) */}
        {!query.trim() && recentQueries.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#101219] px-4 py-2 text-xs">
            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span>Recent:</span>
            </span>
            {recentQueries.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-amber-200 hover:border-amber-400/50 hover:text-white cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div
          ref={resultsContainerRef}
          role="listbox"
          aria-label="Catalog search results"
          className="max-h-[55vh] overflow-y-auto divide-y divide-white/8"
        >
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-zinc-200">
                {uiCopy.labels.searchNoMatchesPrefix} "{query}".
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                {languageFilter === 'es'
                  ? 'Prueba con La Marca Firme, Port Eylisia, Terciopelo y Hierro, Clanker o prefijo ISBN 979-8.'
                  : languageFilter === 'de'
                    ? 'Versuche Das Ungebrochene Mal, Port Eylisia, Samt und Eisen, Clanker oder ISBN 979-8.'
                    : languageFilter === 'fr'
                      ? 'Essayez La Marque Indélébile, Port-Eylisia, Velours et Fer, Clanker ou ISBN 979-8.'
                      : 'Try searching by series name, prequel number (0.00–0.16), grade level (6th, 7th, 8th), ISBN prefix 979-8, or game title.'}
              </p>
              {isFiltered && (
                <button
                  type="button"
                  onClick={() => setLanguageFilter('all')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition-colors cursor-pointer"
                >
                  <span>{uiCopy.actions.switchToAllLanguages}</span>
                </button>
              )}
            </div>
          ) : (
            results.map((item, idx) => {
              const isHighlighted = idx === activeIndex;
              return (
                <button
                  key={`${item.view}-${item.id}`}
                  id={`search-option-${idx}`}
                  data-search-index={idx}
                  role="option"
                  aria-selected={isHighlighted}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleChoose(item)}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                    isHighlighted ? 'bg-amber-500/12' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400">
                      <span>{item.imprint}</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="font-mono text-zinc-400">{item.meta}</span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-zinc-400">{item.subtitle}</p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isHighlighted ? 'translate-x-0.5 text-amber-400' : 'text-zinc-500'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0E1015] px-4 py-2.5 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular-nums">
              {uiCopy.labels.showingResults} {results.length} / {allItems.length}
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={() => setLanguageFilter('all')}
                className="rounded border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                {uiCopy.actions.switchToAllLanguages}
              </button>
            )}
          </div>
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
        </div>
      </div>
    </div>
  );
};
