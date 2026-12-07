/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Camera, MapPin, Pin, Plus, Trash2 } from 'lucide-react';
import { ViewId } from '../data/catalogData';
import {
  DuckBasketItem,
  DuckHouseBootstrapPayload,
  DuckListing,
  DuckOrderConfirmation,
  fetchDuckHouseBootstrap,
  GuestDuckListing,
  loadLocalDuckBasket,
  moderateLivePondItem,
  saveLocalDuckBasket,
} from '../data/duckHouseData';
import {
  DuckPondPost,
  getInMemoryHostSession,
  isHostCaretakingUnlocked,
  loadMyPondReactions,
  mergeLiveAndStarterPondPosts,
  MyPondReactionsMap,
  POND_CATEGORIES,
  PondComment,
  PondFilterCategory,
  PondReactionKey,
  PondSortMode,
  saveMyPondReactions,
  STARTER_POND_POSTS,
  subscribeHostSession,
  syncPondReactionToggle,
  WISHLIST_RIBBON_THRESHOLD,
} from '../data/duckPondData';
import {
  DuckCollectorDestination,
  DuckCollectorHeader,
} from '../components/DuckCollectorHeader';
import { DuckPondUploadModal } from '../components/DuckPondUploadModal';
import { DuckPondLightboxModal } from '../components/DuckPondLightboxModal';
import { DuckBoothManagerDrawer } from '../components/DuckBoothManagerDrawer';
import { DuckCheckoutModal } from '../components/DuckCheckoutModal';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckPondViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

const FILTER_OPTIONS: PondFilterCategory[] = ['All Paddlings', ...POND_CATEGORIES];

const SORT_OPTIONS: { id: PondSortMode; label: string }[] = [
  { id: 'newest', label: 'Newest Splashes' },
  { id: 'most-loved', label: 'Most Loved' },
  { id: 'wishlist', label: 'Top Wish-List Cuties' },
];

export const DuckPondView: React.FC<DuckPondViewProps> = ({ onNavigate }) => {
  const [posts, setPosts] = useState<DuckPondPost[]>(() => STARTER_POND_POSTS);
  const [myReactions, setMyReactions] = useState<MyPondReactionsMap>(() =>
    loadMyPondReactions()
  );
  const [activeFilter, setActiveFilter] = useState<PondFilterCategory>('All Paddlings');
  const [sortMode, setSortMode] = useState<PondSortMode>('newest');

  const [uploadOpen, setUploadOpen] = useState(false);
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);
  const [boothOpen, setBoothOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Shared live shelf / board / basket state for the unified sunny header & modals
  const [ducks, setDucks] = useState<DuckListing[]>([]);
  const [guestDucks, setGuestDucks] = useState<GuestDuckListing[]>([]);
  const [basket, setBasket] = useState<DuckBasketItem[]>(() => loadLocalDuckBasket());
  const [hostUnlocked, setHostUnlocked] = useState<boolean>(() => isHostCaretakingUnlocked());
  const [toastMsg, setToastMsg] = useState('');

  const applyBootstrap = useCallback((bootstrap: DuckHouseBootstrapPayload) => {
    setDucks(bootstrap.shelfDucks);
    setGuestDucks(bootstrap.guestFinds);
    setPosts(mergeLiveAndStarterPondPosts(bootstrap.rawPondPosts));
  }, []);

  useEffect(() => {
    return subscribeHostSession(() => {
      setHostUnlocked(isHostCaretakingUnlocked());
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchDuckHouseBootstrap()
      .then((data) => {
        if (!cancelled) applyBootstrap(data);
      })
      .catch(() => {
        // Keep starter inspiration cards displayed warmly if offline
      });
    return () => {
      cancelled = true;
    };
  }, [applyBootstrap]);

  useEffect(() => {
    saveMyPondReactions(myReactions);
  }, [myReactions]);

  useEffect(() => {
    saveLocalDuckBasket(basket);
  }, [basket]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  const basketCount = useMemo(() => {
    return basket.reduce((sum, entry) => {
      const duck = ducks.find((d) => d.id === entry.duckId);
      if (!duck || duck.qtyAvailable <= 0) return sum;
      return sum + Math.min(duck.qtyAvailable, entry.quantity);
    }, 0);
  }, [basket, ducks]);

  const visibleGuestCount = useMemo(
    () => guestDucks.filter((g) => g.approved).length,
    [guestDucks]
  );

  const displayedPosts = useMemo(() => {
    const filtered =
      activeFilter === 'All Paddlings'
        ? posts
        : posts.filter((p) => p.category === activeFilter);

    return [...filtered].sort((a, b) => {
      // Pinned posts by Sandra float cheerfully to the top of The Duck Pond
      if (Boolean(a.pinned) !== Boolean(b.pinned)) {
        return a.pinned ? -1 : 1;
      }
      if (sortMode === 'most-loved') {
        const totalA = a.reactions.cute + a.reactions.envy + a.reactions.waddle;
        const totalB = b.reactions.cute + b.reactions.envy + b.reactions.waddle;
        return totalB - totalA;
      }
      if (sortMode === 'wishlist') {
        if (b.reactions.envy !== a.reactions.envy) {
          return b.reactions.envy - a.reactions.envy;
        }
        return b.reactions.cute - a.reactions.cute;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [posts, activeFilter, sortMode]);

  const activeLightboxPost = useMemo(
    () => posts.find((p) => p.id === activeLightboxId) || null,
    [posts, activeLightboxId]
  );

  const handleSelectDestination = (dest: DuckCollectorDestination) => {
    if (dest === 'pond') return;
    if (dest === 'board') {
      onNavigate('ducks', 'board');
      return;
    }
    onNavigate('ducks');
  };

  const handleToggleReaction = (postId: string, key: PondReactionKey) => {
    const alreadyActive = Boolean(myReactions[postId]?.[key]);
    const delta: 1 | -1 = alreadyActive ? -1 : 1;

    setMyReactions((prev) => ({
      ...prev,
      [postId]: {
        ...(prev[postId] || {}),
        [key]: !alreadyActive,
      },
    }));

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const nextCount = Math.max(0, post.reactions[key] + delta);
        return {
          ...post,
          reactions: {
            ...post.reactions,
            [key]: nextCount,
          },
        };
      })
    );

    void syncPondReactionToggle(postId, key, delta);
  };

  const handleCreatedPost = (post: DuckPondPost, bootstrap?: DuckHouseBootstrapPayload) => {
    if (bootstrap) {
      applyBootstrap(bootstrap);
    } else {
      setPosts((prev) => [post, ...prev]);
    }
    setActiveFilter('All Paddlings');
    setSortMode('newest');
    showToast(`Welcome to The Duck Pond, ${post.collectorName}! Your photo is now floating!`);
  };

  const handleAddComment = (
    postId: string,
    comment: PondComment,
    bootstrap?: DuckHouseBootstrapPayload
  ) => {
    if (bootstrap) {
      applyBootstrap(bootstrap);
      return;
    }
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );
  };

  const handleTogglePinPost = (postId: string) => {
    const target = posts.find((p) => p.id === postId);
    const nextPinned = !target?.pinned;

    // Optimistic update
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, pinned: nextPinned } : post))
    );

    if (postId.startsWith('pond_')) {
      const adminToken = getInMemoryHostSession().adminToken;
      if (!adminToken) return;
      void moderateLivePondItem(adminToken, { id: postId, pinned: nextPinned }).then((res) => {
        if (res.ok && res.bootstrap) {
          applyBootstrap(res.bootstrap);
        } else if (!res.ok) {
          showToast(res.error || 'Could not update pin state on server.');
        }
      });
    }
  };

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    if (activeLightboxId === postId) {
      setActiveLightboxId(null);
    }

    if (postId.startsWith('pond_')) {
      const adminToken = getInMemoryHostSession().adminToken;
      if (!adminToken) return;
      void moderateLivePondItem(adminToken, { id: postId, removePost: true }).then((res) => {
        if (res.ok && res.bootstrap) {
          applyBootstrap(res.bootstrap);
        } else if (!res.ok) {
          showToast(res.error || 'Could not remove pond post on server.');
        }
      });
    }
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: post.comments.filter((c) => c.id !== commentId) }
          : post
      )
    );

    if (postId.startsWith('pond_')) {
      const adminToken = getInMemoryHostSession().adminToken;
      if (!adminToken) return;
      void moderateLivePondItem(adminToken, {
        id: postId,
        removeCommentId: commentId,
      }).then((res) => {
        if (res.ok && res.bootstrap) {
          applyBootstrap(res.bootstrap);
        } else if (!res.ok) {
          showToast(res.error || 'Could not remove comment on server.');
        }
      });
    }
  };

  // Shared shelf/checkout handlers so header Basket & Booth Manager work seamlessly on /ducks/pond/
  const handleUpdateBasketQty = (duckId: string, nextQty: number) => {
    const duck = ducks.find((d) => d.id === duckId);
    if (!duck) return;
    if (nextQty <= 0) {
      setBasket((prev) => prev.filter((item) => item.duckId !== duckId));
      return;
    }
    const clamped = Math.min(duck.qtyAvailable, nextQty);
    setBasket((prev) =>
      prev.map((item) => (item.duckId === duckId ? { ...item, quantity: clamped } : item))
    );
  };

  const handleRemoveBasketItem = (duckId: string) => {
    setBasket((prev) => prev.filter((item) => item.duckId !== duckId));
  };

  const handleCompleteOrder = (
    _order: DuckOrderConfirmation,
    purchasedQuantities: Record<string, number>,
    bootstrap?: DuckHouseBootstrapPayload
  ) => {
    if (bootstrap) {
      applyBootstrap(bootstrap);
    } else {
      setDucks((prev) =>
        prev.map((duck) => {
          const bought = purchasedQuantities[duck.id] || 0;
          if (!bought) return duck;
          return { ...duck, qtyAvailable: Math.max(0, duck.qtyAvailable - bought) };
        })
      );
    }
    setBasket([]);
    saveLocalDuckBasket([]);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#FAF6EE] text-[#143036]">
      {/* Unified Sunny 3-Pill Collector Header */}
      <DuckCollectorHeader
        activeDestination="pond"
        onSelectDestination={handleSelectDestination}
        shelfCount={ducks.length}
        boardCount={visibleGuestCount}
        pondCount={posts.length}
        basketCount={basketCount}
        onOpenCheckout={() => setCheckoutOpen(true)}
        onOpenBoothManager={() => setBoothOpen(true)}
        isHostUnlocked={hostUnlocked}
      />

      {/* Wholesome Pond Showcase Hero Banner */}
      <section className="border-b border-[#DCE4D9] bg-gradient-to-b from-[#FFFDF7] via-[#FAF6EE] to-[#EEF6F2]/80">
        <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#0F766E]">
                A Paddling on Water · A Waddle on Land · 100% Family-Friendly
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.015em] text-[#143036] text-balance">
                The Duck Pond Showcase
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3D595F] sm:text-base">
                Come float on the Pond — share photos of your favorite rubber ducks, cozy shelves,
                and happy little paddlings!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F4A91E] px-5 py-3 text-sm font-bold text-[#143036] shadow-sm transition-colors hover:bg-[#E59912] cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Share Your Duck Family</span>
              </button>
            </div>
          </div>

          {/* Filter Pills + Sort Controls */}
          <div className="mt-6 flex flex-col gap-3 border-t border-[#E6DCC4] pt-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter Duck Pond photos by category"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
            >
              {FILTER_OPTIONS.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(cat)}
                    className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0F766E] text-white shadow-xs'
                        : 'border border-[#DDD1B8] bg-white text-[#27484E] hover:border-[#0F766E]/60 hover:text-[#0F766E]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Sort Segmented Pills */}
            <div
              role="group"
              aria-label="Sort Duck Pond showcase"
              className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-[#DFD5BE] bg-white p-1 shrink-0"
            >
              {SORT_OPTIONS.map((opt) => {
                const active = sortMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSortMode(opt.id)}
                    className={`min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#F4A91E] text-[#143036] shadow-2xs'
                        : 'text-[#4C6469] hover:text-[#143036]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Pinterest Masonry Showcase Grid */}
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {hostUnlocked && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F5C563] bg-[#FFF8E6] px-4 py-3 text-xs text-[#5C3D0A]">
            <p>
              <strong>Sandra&rsquo;s Host Caretaking Active:</strong> Use the 1-tap{' '}
              <strong>Pin to Top of Pond</strong> or <strong>Remove</strong> controls on any card
              or inside any photo&rsquo;s Kind Notes viewer.
            </p>
            <button
              type="button"
              onClick={() => setBoothOpen(true)}
              className="font-bold text-[#0E4B52] underline underline-offset-4 hover:text-[#09363C] cursor-pointer whitespace-nowrap"
            >
              Open Pond Caretaking Drawer
            </button>
          </div>
        )}

        {displayedPosts.length === 0 ? (
          <div className="rounded-2xl border border-[#DFD5BE] bg-white px-6 py-14 text-center space-y-3">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F6F4] text-[#0F766E]">
              <Camera className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#143036]">
              No Paddlings in This Category Yet!
            </h3>
            <p className="mx-auto max-w-md text-sm text-[#4C6469]">
              Be the very first neighbor to share a cozy photo in {activeFilter}, or browse All
              Paddlings.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] hover:bg-[#E59912] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Share Your Duck Family</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('All Paddlings')}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#D4C7AD] bg-white px-4 py-2.5 text-sm font-semibold text-[#143036] hover:border-[#0F766E] cursor-pointer"
              >
                Show All Paddlings
              </button>
            </div>
          </div>
        ) : (
          /* True Pinterest-Style Multi-Column Masonry Grid — Natural Aspect Ratios Preserved */
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
            {displayedPosts.map((post) => {
              const mine = myReactions[post.id] || {};
              const isWishlistFavorite = post.reactions.envy >= WISHLIST_RIBBON_THRESHOLD;
              const noteCount = post.comments.length;

              return (
                <article
                  key={post.id}
                  className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-[#E4DAC3] bg-white shadow-[0_3px_14px_rgba(14,75,82,0.06)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(14,75,82,0.12)]"
                >
                  {/* Natural Aspect Ratio Clickable Photo */}
                  <button
                    type="button"
                    onClick={() => setActiveLightboxId(post.id)}
                    aria-label={`Open full photo and kind notes for ${post.collectorName}`}
                    className="group relative block w-full overflow-hidden bg-[#F4EFE4] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F766E]"
                  >
                    {post.imageUrl ? (
                      <img
                        src={resolveAssetUrl(post.imageUrl)}
                        alt={`${post.collectorName}'s duck family — ${post.category}`}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#E8F6F4] to-[#FAF2DC] p-6 text-center">
                        <span className="font-display text-lg font-bold text-[#0F766E]">
                          {post.collectorName}
                        </span>
                        <span className="mt-1 text-xs text-[#5A7175]">{post.category}</span>
                      </div>
                    )}

                    {/* Top Floating Ribbons: Pinned by Sandra + 🌟 Pond Wish-List Favorite */}
                    {(post.pinned || isWishlistFavorite) && (
                      <div className="pointer-events-none absolute left-2.5 top-2.5 right-2.5 flex flex-wrap gap-1.5">
                        {post.pinned && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#0E4B52]/95 px-2.5 py-1 text-[11px] font-bold text-[#FDE68A] shadow-xs">
                            <span aria-hidden="true">📌</span>
                            <span>Pinned by Sandra</span>
                          </span>
                        )}
                        {isWishlistFavorite && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C563] bg-[#FEF3C7]/95 px-2.5 py-1 text-[11px] font-bold text-[#78350F] shadow-xs">
                            <span aria-hidden="true">🌟</span>
                            <span>Pond Wish-List Favorite</span>
                          </span>
                        )}
                      </div>
                    )}
                  </button>

                  {/* Card Details */}
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <h3 className="font-display text-base font-bold leading-snug text-[#143036]">
                          {post.collectorName}
                        </h3>
                        {post.paddlingCount && post.paddlingCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF6DC] px-2 py-0.5 text-[11px] font-bold text-[#78350F] tabular-nums">
                            <span aria-hidden="true">🦆</span>
                            <span>{post.paddlingCount} Ducks in My Paddling!</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium text-[#5A7175]">
                        <span className="font-semibold text-[#0F766E]">{post.category}</span>
                        {post.cityState && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-0.5">
                              <MapPin className="h-3 w-3 text-[#D97706]" aria-hidden="true" />
                              {post.cityState}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Heartwarming Story Caption */}
                    <p className="text-xs leading-relaxed text-[#355359]">{post.story}</p>

                    {/* 3 Joyful Toggleable Reaction Buttons */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      <button
                        type="button"
                        aria-pressed={Boolean(mine.cute)}
                        onClick={() => handleToggleReaction(post.id, 'cute')}
                        className={`inline-flex min-h-[44px] items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          mine.cute
                            ? 'border-[#D97706] bg-[#FEF3C7] text-[#78350F]'
                            : 'border-[#E5DAC2] bg-[#FAF6EE]/70 text-[#27484E] hover:border-[#D97706]/60'
                        }`}
                      >
                        <span aria-hidden="true">💛</span>
                        <span>So Cute!</span>
                        <span className="font-mono tabular-nums">{post.reactions.cute}</span>
                      </button>

                      <button
                        type="button"
                        aria-pressed={Boolean(mine.envy)}
                        onClick={() => handleToggleReaction(post.id, 'envy')}
                        title="Ooh, adding this cutie to my wish list!"
                        className={`inline-flex min-h-[44px] items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          mine.envy
                            ? 'border-[#C2410C] bg-[#FFEDD5] text-[#7C2D12]'
                            : 'border-[#E5DAC2] bg-[#FAF6EE]/70 text-[#27484E] hover:border-[#C2410C]/60'
                        }`}
                      >
                        <span aria-hidden="true">🤩</span>
                        <span>Sweet Duck Envy!</span>
                        <span className="font-mono tabular-nums">{post.reactions.envy}</span>
                      </button>

                      <button
                        type="button"
                        aria-pressed={Boolean(mine.waddle)}
                        onClick={() => handleToggleReaction(post.id, 'waddle')}
                        className={`inline-flex min-h-[44px] items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          mine.waddle
                            ? 'border-[#0F766E] bg-[#CCFBF1] text-[#115E59]'
                            : 'border-[#E5DAC2] bg-[#FAF6EE]/70 text-[#27484E] hover:border-[#0F766E]/60'
                        }`}
                      >
                        <span aria-hidden="true">🦆</span>
                        <span>Happy Waddle!</span>
                        <span className="font-mono tabular-nums">{post.reactions.waddle}</span>
                      </button>
                    </div>

                    {/* Kind Neighborly Notes Trigger */}
                    <div className="border-t border-[#F0E7D5] pt-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveLightboxId(post.id)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#F4EFE4]/85 px-3 py-2 text-xs font-bold text-[#0E4B52] transition-colors hover:bg-[#E7F4F2] cursor-pointer"
                      >
                        <span aria-hidden="true">💬</span>
                        <span className="tabular-nums">
                          {noteCount} Kind Note{noteCount === 1 ? '' : 's'} · Add Yours
                        </span>
                      </button>
                    </div>

                    {/* 1-Tap Sandra Host Caretaking Controls */}
                    {hostUnlocked && (
                      <div className="flex items-center justify-between gap-2 border-t border-[#F5DFA8] pt-2.5">
                        <button
                          type="button"
                          onClick={() => handleTogglePinPost(post.id)}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#0E4B52] px-3 py-2 text-xs font-bold text-white hover:bg-[#09363C] cursor-pointer whitespace-nowrap"
                        >
                          <Pin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{post.pinned ? 'Unpin' : 'Pin to Top'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post.id)}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
                        >
                          <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Subtle Bottom Footer Credit */}
      <footer className="border-t border-[#E4DAC3] bg-[#F4EFE4] py-6 text-center text-xs text-[#5A7175]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-2 px-4">
          <span>Hosted with love by Unbroken Press</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1 font-semibold text-[#0E4B52] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Main Site</span>
          </button>
        </div>
      </footer>

      {/* Cheerful Pond Toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-40 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-xl border border-[#0D5952] bg-[#0F766E] px-4 py-3 text-center text-xs font-bold text-white shadow-xl"
        >
          {toastMsg}
        </div>
      )}

      {/* Share Your Duck Family Uploader Modal */}
      <DuckPondUploadModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onCreatedPost={handleCreatedPost}
      />

      {/* Full-Size Photo & Kind Notes Lightbox Modal */}
      <DuckPondLightboxModal
        post={activeLightboxPost}
        myReactions={myReactions}
        isHostUnlocked={hostUnlocked}
        onClose={() => setActiveLightboxId(null)}
        onToggleReaction={handleToggleReaction}
        onAddComment={handleAddComment}
        onTogglePinPost={handleTogglePinPost}
        onDeletePost={handleDeletePost}
        onDeleteComment={handleDeleteComment}
      />

      {/* Sandra's Booth Manager Drawer (Defaults to Pond Caretaking Tab Here) */}
      <DuckBoothManagerDrawer
        isOpen={boothOpen}
        onClose={() => setBoothOpen(false)}
        ducks={ducks}
        guestDucks={guestDucks}
        pondPosts={posts}
        initialTab="pond"
        onApplyBootstrap={applyBootstrap}
        onSaveDuck={(savedDuck, isEdit) =>
          setDucks((prev) =>
            isEdit
              ? prev.map((d) => (d.id === savedDuck.id ? savedDuck : d))
              : [savedDuck, ...prev]
          )
        }
        onAdjustStock={(duckId, nextQty) =>
          setDucks((prev) =>
            prev.map((d) => (d.id === duckId ? { ...d, qtyAvailable: nextQty } : d))
          )
        }
        onDeleteDuck={(duckId) => {
          setDucks((prev) => prev.filter((d) => d.id !== duckId));
          setBasket((prev) => prev.filter((b) => b.duckId !== duckId));
        }}
        onToggleApproveGuestDuck={(guestId, approved) =>
          setGuestDucks((prev) =>
            prev.map((g) => (g.id === guestId ? { ...g, approved } : g))
          )
        }
        onToggleClaimedGuestDuck={(guestId, claimed) =>
          setGuestDucks((prev) =>
            prev.map((g) => (g.id === guestId ? { ...g, claimed } : g))
          )
        }
        onDeleteGuestDuck={(guestId) =>
          setGuestDucks((prev) => prev.filter((g) => g.id !== guestId))
        }
        onTogglePinPondPost={handleTogglePinPost}
        onDeletePondPost={handleDeletePost}
      />

      {/* Basket Checkout Modal (Accessible Directly from Unified Header) */}
      <DuckCheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        ducks={ducks}
        basket={basket}
        onUpdateBasketQty={handleUpdateBasketQty}
        onRemoveBasketItem={handleRemoveBasketItem}
        onCompleteOrder={handleCompleteOrder}
      />
    </div>
  );
};
