/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Loader2,
  Lock,
  MapPin,
  MessageSquare,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import {
  buildOrderConfirmationFromApi,
  confirmStripeDuckSession,
  DUCK_CATEGORIES,
  DuckBasketItem,
  DuckCategory,
  DuckHouseBootstrapPayload,
  DuckListing,
  DuckOrderConfirmation,
  fetchDuckHouseBootstrap,
  formatDimensionsCompact,
  formatDuckUsd,
  GuestDuckListing,
  loadLocalDuckBasket,
  saveLocalDuckBasket,
} from '../data/duckHouseData';
import {
  DuckPondPost,
  isHostCaretakingUnlocked,
  mergeLiveAndStarterPondPosts,
  STARTER_POND_POSTS,
  subscribeHostSession,
} from '../data/duckPondData';
import {
  DuckCollectorDestination,
  DuckCollectorHeader,
} from '../components/DuckCollectorHeader';
import { DuckBoothManagerDrawer } from '../components/DuckBoothManagerDrawer';
import { DuckCheckoutModal } from '../components/DuckCheckoutModal';
import { DuckGuestPostModal } from '../components/DuckGuestPostModal';
import { DuckDealSheetModal } from '../components/DuckDealSheetModal';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckHouseViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

type StorefrontTab = 'verified' | 'community';
type CategoryFilter = 'All Ducks' | DuckCategory;

interface LightboxMedia {
  title: string;
  subtitle: string;
  price: number;
  imageUrl: string;
}

function readInitialDuckTabFromUrl(): StorefrontTab {
  if (typeof window === 'undefined') return 'verified';
  const params = new URLSearchParams(window.location.search);
  return params.get('tab') === 'board' ? 'community' : 'verified';
}

export const DuckHouseView: React.FC<DuckHouseViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<StorefrontTab>(() => readInitialDuckTabFromUrl());
  const [ducks, setDucks] = useState<DuckListing[]>([]);
  const [guestDucks, setGuestDucks] = useState<GuestDuckListing[]>([]);
  const [pondPosts, setPondPosts] = useState<DuckPondPost[]>(() => STARTER_POND_POSTS);
  const [loadingBootstrap, setLoadingBootstrap] = useState(true);
  const [bootstrapError, setBootstrapError] = useState('');

  const [basket, setBasket] = useState<DuckBasketItem[]>(() => loadLocalDuckBasket());
  const [cardQuantities, setCardQuantities] = useState<Record<string, number>>({});
  const [hostUnlocked, setHostUnlocked] = useState<boolean>(() => isHostCaretakingUnlocked());

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Ducks');
  const [inStockOnly, setInStockOnly] = useState(false);

  const [communitySearch, setCommunitySearch] = useState('');

  const [boothOpen, setBoothOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [guestPostOpen, setGuestPostOpen] = useState(false);
  const [inquiryTarget, setInquiryTarget] = useState<GuestDuckListing | null>(null);
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);
  const [toastMessage, setToastMessage] = useState('');

  // Stripe redirect return confirmation flow (?stripe_session_id=...)
  const [confirmingStripeOrder, setConfirmingStripeOrder] = useState(false);
  const [stripeConfirmError, setStripeConfirmError] = useState('');
  const [externalConfirmation, setExternalConfirmation] = useState<DuckOrderConfirmation | null>(
    null
  );

  const applyBootstrap = useCallback((bootstrap: DuckHouseBootstrapPayload) => {
    setDucks(bootstrap.shelfDucks);
    setGuestDucks(bootstrap.guestFinds);
    setPondPosts(mergeLiveAndStarterPondPosts(bootstrap.rawPondPosts));
  }, []);

  useEffect(() => {
    return subscribeHostSession(() => {
      setHostUnlocked(isHostCaretakingUnlocked());
    });
  }, []);

  // Keep ?tab=board synced on browser back/forward navigation
  useEffect(() => {
    const syncTabFromUrl = () => {
      setActiveTab(readInitialDuckTabFromUrl());
    };
    window.addEventListener('popstate', syncTabFromUrl);
    return () => window.removeEventListener('popstate', syncTabFromUrl);
  }, []);

  // Live Google Sheet bootstrap + Stripe Checkout return confirmation (?stripe_session_id=...)
  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams(window.location.search);
    const stripeSessionId = params.get('stripe_session_id');
    const stripeCanceled = params.get('stripe_canceled') || params.get('canceled');

    const loadInitialBootstrap = async () => {
      try {
        const data = await fetchDuckHouseBootstrap();
        if (!cancelled) {
          applyBootstrap(data);
          setBootstrapError('');
        }
      } catch (err) {
        if (!cancelled) {
          setBootstrapError(
            err instanceof Error
              ? err.message
              : 'Could not load live inventory right now. Please refresh shortly.'
          );
        }
      } finally {
        if (!cancelled) setLoadingBootstrap(false);
      }
    };

    if (stripeSessionId && stripeSessionId.trim()) {
      setConfirmingStripeOrder(true);
      setStripeConfirmError('');
      const cleanSessionId = stripeSessionId.trim();

      confirmStripeDuckSession(cleanSessionId)
        .then(async (res) => {
          if (cancelled) return;
          window.history.replaceState(null, '', '/ducks');
          if (!res.ok) {
            setStripeConfirmError(
              res.error || 'We could not confirm your Stripe session automatically.'
            );
            await loadInitialBootstrap();
            return;
          }

          setBasket([]);
          saveLocalDuckBasket([]);
          setCardQuantities({});

          if (res.bootstrap) {
            applyBootstrap(res.bootstrap);
            setLoadingBootstrap(false);
          } else {
            await loadInitialBootstrap();
          }

          const confirmedOrder = buildOrderConfirmationFromApi(res.order, 'stripe', {
            orderId: cleanSessionId.slice(-10).toUpperCase(),
          });
          setExternalConfirmation(confirmedOrder);
          setCheckoutOpen(true);
        })
        .finally(() => {
          if (!cancelled) setConfirmingStripeOrder(false);
        });
    } else {
      if (stripeCanceled) {
        window.history.replaceState(null, '', '/ducks');
        setToastMessage('Checkout canceled — your ducks are still waiting in your basket!');
      }
      void loadInitialBootstrap();
    }

    return () => {
      cancelled = true;
    };
  }, [applyBootstrap]);

  useEffect(() => {
    saveLocalDuckBasket(basket);
  }, [basket]);

  useEffect(() => {
    if (!lightboxMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxMedia]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? '' : curr));
    }, 3200);
  };

  const basketCount = useMemo(() => {
    return basket.reduce((sum, entry) => {
      const duck = ducks.find((d) => d.id === entry.duckId);
      if (!duck || duck.qtyAvailable <= 0) return sum;
      return sum + Math.min(duck.qtyAvailable, entry.quantity);
    }, 0);
  }, [basket, ducks]);

  const filteredDucks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ducks.filter((duck) => {
      if (activeCategory !== 'All Ducks' && duck.category !== activeCategory) {
        return false;
      }
      if (inStockOnly && duck.qtyAvailable <= 0) {
        return false;
      }
      if (!q) return true;
      return (
        duck.title.toLowerCase().includes(q) ||
        duck.category.toLowerCase().includes(q) ||
        duck.description.toLowerCase().includes(q)
      );
    });
  }, [ducks, activeCategory, inStockOnly, searchQuery]);

  const visibleGuestDucks = useMemo(() => {
    const q = communitySearch.trim().toLowerCase();
    return guestDucks.filter((g) => {
      if (!g.approved) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.retailStoreFound.toLowerCase().includes(q) ||
        g.city.toLowerCase().includes(q) ||
        g.state.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
      );
    });
  }, [guestDucks, communitySearch]);

  const getSelectedCardQty = (duck: DuckListing): number => {
    if (duck.qtyAvailable <= 0) return 0;
    const raw = cardQuantities[duck.id] ?? 1;
    return Math.max(1, Math.min(duck.qtyAvailable, raw));
  };

  const handleSetCardQty = (duck: DuckListing, nextQty: number) => {
    const clamped = Math.max(1, Math.min(duck.qtyAvailable, nextQty));
    setCardQuantities((prev) => ({ ...prev, [duck.id]: clamped }));
  };

  const handleAddToBasket = (duck: DuckListing, openCheckoutImmediately = false) => {
    if (duck.qtyAvailable <= 0) return;
    const qtyToAdd = getSelectedCardQty(duck);

    setBasket((prev) => {
      const existing = prev.find((item) => item.duckId === duck.id);
      if (existing) {
        const mergedQty = Math.min(duck.qtyAvailable, existing.quantity + qtyToAdd);
        return prev.map((item) =>
          item.duckId === duck.id ? { ...item, quantity: mergedQty } : item
        );
      }
      return [...prev, { duckId: duck.id, quantity: Math.min(duck.qtyAvailable, qtyToAdd) }];
    });

    if (openCheckoutImmediately) {
      setCheckoutOpen(true);
    } else {
      showToast(
        `Added ${qtyToAdd}× ${duck.title} to your basket — bundle ducks to save on shipping!`
      );
    }
  };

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

  const handleSaveDuckFromManager = (savedDuck: DuckListing, isEdit: boolean) => {
    setDucks((prev) => {
      if (isEdit) {
        return prev.map((d) => (d.id === savedDuck.id ? savedDuck : d));
      }
      return [savedDuck, ...prev];
    });
  };

  const handleAdjustStock = (duckId: string, nextQty: number) => {
    setDucks((prev) =>
      prev.map((d) => (d.id === duckId ? { ...d, qtyAvailable: nextQty } : d))
    );
    setBasket((prev) =>
      prev
        .map((item) =>
          item.duckId === duckId
            ? { ...item, quantity: Math.min(nextQty, item.quantity) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleDeleteDuck = (duckId: string) => {
    setDucks((prev) => prev.filter((d) => d.id !== duckId));
    setBasket((prev) => prev.filter((item) => item.duckId !== duckId));
  };

  const handleSubmittedGuestDuck = (
    listing: GuestDuckListing,
    bootstrap?: DuckHouseBootstrapPayload
  ) => {
    if (bootstrap) {
      applyBootstrap(bootstrap);
    } else {
      setGuestDucks((prev) => [listing, ...prev]);
    }
    setActiveTab('community');
    window.history.replaceState(null, '', '/ducks?tab=board');
  };

  const handleToggleApproveGuestDuck = (guestId: string, approved: boolean) => {
    setGuestDucks((prev) =>
      prev.map((g) => (g.id === guestId ? { ...g, approved } : g))
    );
  };

  const handleToggleClaimedGuestDuck = (guestId: string, claimed: boolean) => {
    setGuestDucks((prev) =>
      prev.map((g) => (g.id === guestId ? { ...g, claimed } : g))
    );
  };

  const handleDeleteGuestDuck = (guestId: string) => {
    setGuestDucks((prev) => prev.filter((g) => g.id !== guestId));
  };

  const handleTogglePinPondPost = (postId: string) => {
    setPondPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, pinned: !p.pinned } : p))
    );
  };

  const handleDeletePondPost = (postId: string) => {
    setPondPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const handleSelectDestination = (dest: DuckCollectorDestination) => {
    if (dest === 'pond') {
      onNavigate('duck-pond');
      return;
    }
    if (dest === 'board') {
      setActiveTab('community');
      if (`${window.location.pathname}${window.location.search}` !== '/ducks?tab=board') {
        window.history.pushState(null, '', '/ducks?tab=board');
      }
      return;
    }
    setActiveTab('verified');
    if (`${window.location.pathname}${window.location.search}` !== '/ducks') {
      window.history.pushState(null, '', '/ducks');
    }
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
          return {
            ...duck,
            qtyAvailable: Math.max(0, duck.qtyAvailable - bought),
          };
        })
      );
    }
    setBasket([]);
    saveLocalDuckBasket([]);
    setCardQuantities({});
  };

  const totalApprovedGuests = useMemo(
    () => guestDucks.filter((g) => g.approved).length,
    [guestDucks]
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#FAF6EE] text-[#143036]">
      {/* Unified Sunny 3-Pill Collector Header */}
      <DuckCollectorHeader
        activeDestination={activeTab === 'verified' ? 'shelf' : 'board'}
        onSelectDestination={handleSelectDestination}
        shelfCount={ducks.length}
        boardCount={totalApprovedGuests}
        pondCount={pondPosts.length}
        basketCount={basketCount}
        onOpenCheckout={() => setCheckoutOpen(true)}
        onOpenBoothManager={() => setBoothOpen(true)}
        isHostUnlocked={hostUnlocked}
      />

      {/* Stripe Confirmation Error Alert (if any) */}
      {stripeConfirmError && (
        <div className="border-b border-rose-200 bg-rose-50">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm text-rose-900 sm:px-6 lg:px-8">
            <p className="font-medium">{stripeConfirmError}</p>
            <button
              type="button"
              onClick={() => setStripeConfirmError('')}
              className="text-xs font-semibold text-rose-800 underline underline-offset-4 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Live Bootstrap Connection Notice (if offline) */}
      {bootstrapError && (
        <div className="border-b border-amber-300 bg-amber-50">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-amber-950 sm:px-6 lg:px-8">
            <p className="font-medium">{bootstrapError}</p>
            <button
              type="button"
              onClick={() => {
                setLoadingBootstrap(true);
                setBootstrapError('');
                fetchDuckHouseBootstrap()
                  .then((data) => applyBootstrap(data))
                  .catch((err) =>
                    setBootstrapError(
                      err instanceof Error ? err.message : 'Unable to refresh live shelf.'
                    )
                  )
                  .finally(() => setLoadingBootstrap(false));
              }}
              className="font-bold text-[#0E4B52] underline underline-offset-4 cursor-pointer"
            >
              Retry Live Sync
            </button>
          </div>
        </div>
      )}

      {activeTab === 'verified' ? (
        <>
          {/* TAB 1: SANDRA'S VERIFIED SHELF — SEARCH & CATEGORY FILTERS */}
          <section className="sticky top-0 z-20 border-b border-[#E4DAC3] bg-[#FAF6EE]/95 backdrop-blur-md">
            <div className="mx-auto max-w-[1240px] px-4 py-3.5 sm:px-6 lg:px-8 space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647B7F]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Sandra's Trading Post ducks..."
                    aria-label="Search Sandra's Trading Post ducks"
                    className="min-h-[44px] w-full rounded-xl border border-[#D8CCB3] bg-white py-2.5 pl-10 pr-4 text-base text-[#143036] placeholder:text-[#7A8F93] focus:border-[#0E4B52] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                  <span className="hidden items-center gap-1.5 text-xs font-medium text-[#4C6469] md:inline-flex">
                    <Package className="h-3.5 w-3.5 text-[#0E4B52]" aria-hidden="true" />
                    <span>Bundle 2–5 ducks into 1 auto-packed box for lowest live Shippo rates</span>
                  </span>

                  <label className="inline-flex cursor-pointer items-center gap-2.5 select-none text-xs font-semibold text-[#143036]">
                    <span>In Stock Only</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={inStockOnly}
                      onClick={() => setInStockOnly((v) => !v)}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        inStockOnly ? 'bg-[#0E4B52]' : 'bg-[#CFC3A9]'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                          inStockOnly ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </label>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter verified ducks by category"
                className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
              >
                {(['All Ducks', ...DUCK_CATEGORIES] as CategoryFilter[]).map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat)}
                      className={`min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#0E4B52] text-white shadow-xs'
                          : 'border border-[#DDD1B8] bg-white text-[#2F4B50] hover:border-[#0E4B52]/50 hover:text-[#0E4B52]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Verified Retail Duck Catalog Grid (Strictly Real Google Sheet Inventory) */}
          <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
            {loadingBootstrap ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#DFD5BE] bg-white px-6 py-16 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#0E4B52]" aria-hidden="true" />
                <p className="font-display text-lg font-bold text-[#143036]">
                  Loading Sandra&rsquo;s Trading Post…
                </p>
                <p className="text-xs text-[#5A7175]">
                  Checking live stock straight from Sandra&rsquo;s Duck Pond &amp; Trading Post.
                </p>
              </div>
            ) : ducks.length === 0 ? (
              /* Warm, Cheerful Empty-Shelf Card (Zero Fake Demo Ducks in Live Mode) */
              <div className="mx-auto max-w-2xl rounded-2xl border-2 border-[#E8CE90] bg-gradient-to-b from-[#FFFDF7] via-white to-[#F4FAF7] px-6 py-12 text-center shadow-sm sm:px-10">
                <div
                  aria-hidden="true"
                  className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FEF3C7] text-3xl shadow-xs"
                >
                  🦆
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#143036] sm:text-3xl">
                  Sandra is Freshly Stocking the Trading Post! 🦆✨
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#4C6469] sm:text-base">
                  Check back soon, float over to The Duck Pond Showcase, or unlock Sandra&rsquo;s
                  Post Manager to add ducks.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectDestination('pond')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0D5F59] cursor-pointer"
                  >
                    <span>Float Over to The Duck Pond</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectDestination('board')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#92400E] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#78350F] cursor-pointer"
                  >
                    <span>Browse Neighborly Trading Board</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBoothOpen(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D4C7AD] bg-[#FFF8E6] px-5 py-2.5 text-sm font-bold text-[#143036] transition-colors hover:border-[#0E4B52] cursor-pointer"
                  >
                    <Lock className="h-4 w-4 text-[#0E4B52]" aria-hidden="true" />
                    <span>Unlock Sandra&rsquo;s Post Manager</span>
                  </button>
                </div>
              </div>
            ) : filteredDucks.length === 0 ? (
              <div className="rounded-2xl border border-[#DFD5BE] bg-white px-6 py-14 text-center">
                <h2 className="font-display text-xl font-bold text-[#143036]">
                  No Trading Post Ducks Match Those Filters
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#4C6469]">
                  Clear your search or switch back to All Ducks to browse Sandra&rsquo;s full
                  Trading Post.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All Ducks');
                    setInStockOnly(false);
                  }}
                  className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0E4B52] px-5 py-2 text-sm font-semibold text-white hover:bg-[#09363C] cursor-pointer"
                >
                  Show All Trading Post Ducks
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDucks.map((duck) => {
                  const isSoldOut = duck.qtyAvailable <= 0;
                  const isLastOne = duck.qtyAvailable === 1;
                  const selectedQty = getSelectedCardQty(duck);
                  const inBasketQty =
                    basket.find((b) => b.duckId === duck.id)?.quantity ?? 0;

                  return (
                    <article
                      key={duck.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DAC3] bg-white shadow-[0_2px_10px_rgba(14,75,82,0.05)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(14,75,82,0.1)]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxMedia({
                            title: duck.title,
                            subtitle: `${duck.category} · Verified by Sandra`,
                            price: duck.price,
                            imageUrl: duck.imageUrl,
                          })
                        }
                        aria-label={`Zoom photo of ${duck.title}`}
                        className="relative aspect-square w-full overflow-hidden bg-[#F4EFE4] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E4B52]"
                      >
                        {duck.imageUrl ? (
                          <img
                            src={resolveAssetUrl(duck.imageUrl)}
                            alt={duck.title}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                              isSoldOut ? 'grayscale opacity-65' : ''
                            }`}
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F4EFE4] to-[#EAE1CD] p-6 text-center">
                            <span className="font-display text-lg font-bold text-[#0E4B52]">
                              {duck.title}
                            </span>
                            <span className="text-xs text-[#5A7175]">Photo Coming Soon</span>
                          </div>
                        )}

                        <span
                          className={`absolute left-3 top-3 rounded-lg px-2.5 py-1 text-xs font-bold shadow-xs ${
                            isSoldOut
                              ? 'bg-slate-800/90 text-white'
                              : isLastOne
                                ? 'bg-[#D97706] text-white'
                                : 'bg-emerald-700/95 text-white'
                          }`}
                        >
                          {isSoldOut
                            ? 'Sold Out'
                            : isLastOne
                              ? 'Only 1 Left!'
                              : `${duck.qtyAvailable} Available`}
                        </span>

                        <span
                          aria-hidden="true"
                          className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#143036] opacity-80 shadow-xs transition-opacity group-hover:opacity-100"
                        >
                          <ZoomIn className="h-4 w-4" />
                        </span>

                        {isSoldOut && (
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/35">
                            <span className="rounded-lg bg-slate-900/90 px-4 py-1.5 font-display text-sm font-bold tracking-wide text-white">
                              Claimed / Sold Out
                            </span>
                          </div>
                        )}
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5A7175]">
                            <span className="text-[#0E4B52] font-semibold">{duck.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {duck.weightOz.toFixed(1)} oz ·{' '}
                              {formatDimensionsCompact(duck.lengthIn, duck.widthIn, duck.heightIn)}
                            </span>
                          </div>

                          <div className="mt-2 flex items-start justify-between gap-3">
                            <h2 className="font-display text-lg font-bold leading-snug text-[#143036]">
                              {duck.title}
                            </h2>
                            <span className="shrink-0 font-mono text-xl font-bold tabular-nums text-[#0E4B52]">
                              {formatDuckUsd(duck.price)}
                            </span>
                          </div>

                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4C6469]">
                            {duck.description}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-[#EFE7D6] pt-4 space-y-2.5">
                          {isSoldOut ? (
                            <button
                              type="button"
                              disabled
                              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500 cursor-not-allowed"
                            >
                              Claimed / Sold Out
                            </button>
                          ) : (
                            <>
                              <div className="flex items-center gap-2.5">
                                <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#D8CCB3] bg-[#FAF6EE]">
                                  <button
                                    type="button"
                                    onClick={() => handleSetCardQty(duck, selectedQty - 1)}
                                    disabled={selectedQty <= 1}
                                    aria-label={`Decrease quantity for ${duck.title}`}
                                    className="inline-flex h-[44px] w-11 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-35 cursor-pointer"
                                  >
                                    <Minus className="h-4 w-4" aria-hidden="true" />
                                  </button>
                                  <span
                                    aria-label="Selected quantity"
                                    className="min-w-[2rem] text-center font-mono text-sm font-bold tabular-nums text-[#143036]"
                                  >
                                    {selectedQty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleSetCardQty(duck, selectedQty + 1)}
                                    disabled={selectedQty >= duck.qtyAvailable}
                                    aria-label={`Increase quantity for ${duck.title}`}
                                    className="inline-flex h-[44px] w-11 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-35 cursor-pointer"
                                  >
                                    <Plus className="h-4 w-4" aria-hidden="true" />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleAddToBasket(duck, false)}
                                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F4A91E] px-4 py-2.5 text-sm font-bold text-[#143036] transition-colors hover:bg-[#E59912] cursor-pointer whitespace-nowrap"
                                >
                                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                                  <span>Add to Basket</span>
                                </button>
                              </div>

                              <div className="flex items-center justify-between gap-2 text-xs">
                                <button
                                  type="button"
                                  onClick={() => handleAddToBasket(duck, true)}
                                  className="inline-flex min-h-[44px] items-center font-semibold text-[#0E4B52] underline decoration-[#0E4B52]/40 underline-offset-4 hover:text-[#09363C] cursor-pointer"
                                >
                                  Buy Duck Now →
                                </button>
                                {inBasketQty > 0 && (
                                  <span className="font-mono text-[11px] font-semibold text-emerald-700 tabular-nums">
                                    {inBasketQty} in basket
                                  </span>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>
        </>
      ) : (
        /* TAB 2: COMMUNITY DUCK BULLETIN BOARD (NEIGHBORLY DUCK FINDS) */
        <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-7 sm:px-6 lg:px-8 space-y-6">
          {/* Mandatory High-Contrast Community Bulletin Board Caveat Banner */}
          <div
            role="note"
            aria-label="Neighborly Trading Board Caveat"
            className="rounded-2xl border-2 border-[#D97706] bg-[#FFF4D6] p-5 text-[#451A03] shadow-xs"
          >
            <div className="flex items-start gap-3.5">
              <AlertTriangle
                className="mt-0.5 h-6 w-6 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed">
                <strong className="font-bold text-[#3D1602]">
                  Neighborly Trading Board Caveat:
                </strong>{' '}
                Guest listings below are posted independently by fellow collectors—NOT inspected,
                held, or verified by Sandra&rsquo;s Duck Pond &amp; Trading Post or Unbroken Press
                LLC. Sandra cannot guarantee item condition, pricing, or fulfillment and is not
                responsible for independent member-to-member transactions. Please communicate
                clearly and use buyer-protected payment options (such as PayPal Goods &amp;
                Services) when purchasing from fellow collectors.
              </p>
            </div>
          </div>

          {/* Community Search + Post Local Duck Find CTA */}
          <div className="flex flex-col gap-3 rounded-2xl border border-[#E5C98B] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F6526]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={communitySearch}
                onChange={(e) => setCommunitySearch(e.target.value)}
                placeholder="Search guest finds by duck, store, or city..."
                aria-label="Search community guest finds"
                className="min-h-[44px] w-full rounded-xl border border-[#DFC48F] bg-[#FAF6EE]/70 py-2.5 pl-10 pr-4 text-base text-[#143036] placeholder:text-[#8A7556] focus:border-[#92400E] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setGuestPostOpen(true)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#92400E] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#78350F] cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Post Your Local Duck Find</span>
            </button>
          </div>

          {/* Guest Duck Cards Grid */}
          {loadingBootstrap ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#E5C98B] bg-white px-6 py-14 text-center">
              <Loader2 className="h-7 w-7 animate-spin text-[#92400E]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#143036]">
                Loading Neighborly Trading Board…
              </p>
            </div>
          ) : visibleGuestDucks.length === 0 ? (
            <div className="rounded-2xl border border-[#E5C98B] bg-white px-6 py-14 text-center space-y-3">
              <h2 className="font-display text-xl font-bold text-[#143036]">
                {guestDucks.length === 0
                  ? 'Be the First Neighbor to Post a Local Duck Find!'
                  : 'No Community Guest Finds Match Right Now'}
              </h2>
              <p className="mx-auto max-w-md text-sm text-[#4C6469]">
                Spotted an awesome duck at your local Target, Five Below, or road-trip stop? Share
                it with fellow collectors!
              </p>
              <button
                type="button"
                onClick={() => setGuestPostOpen(true)}
                className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#92400E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#78350F] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Post Your Local Duck Find</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleGuestDucks.map((guest) => (
                <article
                  key={guest.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5C98B] bg-white shadow-[0_2px_10px_rgba(146,64,14,0.06)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(146,64,14,0.12)]"
                >
                  {/* Zoomable Square Photo */}
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxMedia({
                        title: guest.title,
                        subtitle: `Unverified Guest Post · ${guest.city}, ${guest.state}`,
                        price: guest.price,
                        imageUrl: guest.imageUrl,
                      })
                    }
                    aria-label={`Zoom photo of ${guest.title}`}
                    className="relative aspect-square w-full overflow-hidden bg-[#FAF2E0] text-left cursor-pointer"
                  >
                    {guest.imageUrl ? (
                      <img
                        src={resolveAssetUrl(guest.imageUrl)}
                        alt={guest.title}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          guest.claimed ? 'grayscale opacity-65' : ''
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FAF2E0] to-[#F3E2BE] p-6 text-center">
                        <span className="font-display text-lg font-bold text-[#92400E]">
                          {guest.title}
                        </span>
                        <span className="text-xs text-[#7C4D12]">Collector Photo Pending</span>
                      </div>
                    )}

                    {/* Required Unverified Neighbor Post Amber Pill */}
                    <span className="absolute left-3 top-3 rounded-full border border-amber-300 bg-amber-100/95 px-3 py-1 text-xs font-bold text-[#78350F] shadow-xs">
                      {guest.claimed ? 'Claimed' : 'Unverified Neighbor Post'}
                    </span>

                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#143036] opacity-80 shadow-xs transition-opacity group-hover:opacity-100"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#7C4D12]">
                        <span className="font-semibold text-[#92400E]">
                          {guest.retailStoreFound}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#143036]">
                          <MapPin className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                          {guest.city}, {guest.state}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-[#5A7175]">
                          Qty {guest.qtyAvailable}
                        </span>
                      </div>

                      <div className="mt-2 flex items-start justify-between gap-3">
                        <h2 className="font-display text-lg font-bold leading-snug text-[#143036]">
                          {guest.title}
                        </h2>
                        <span className="shrink-0 font-mono text-xl font-bold tabular-nums text-[#92400E]">
                          {formatDuckUsd(guest.price)}
                        </span>
                      </div>

                      {guest.openToSandra && (
                        <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#0E4B52]/20 bg-[#0E4B52]/[0.06] px-2.5 py-1 text-xs font-semibold text-[#0E4B52]">
                          <Sparkles
                            className="h-3.5 w-3.5 shrink-0 text-[#D97706]"
                            aria-hidden="true"
                          />
                          <span>Open to Selling/Trading with Sandra!</span>
                        </div>
                      )}

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4C6469]">
                        {guest.description}
                      </p>
                    </div>

                    {/* Deal Sheet Inquiry CTA ONLY — strictly NO direct checkout button */}
                    <div className="mt-5 border-t border-[#F0E3C7] pt-4 space-y-2">
                      {guest.claimed ? (
                        <button
                          type="button"
                          disabled
                          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500 cursor-not-allowed"
                        >
                          Already Claimed
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setInquiryTarget(guest)}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#92400E] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#78350F] cursor-pointer whitespace-nowrap"
                        >
                          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Send Clear Buy / Trade Inquiry</span>
                        </button>
                      )}
                      <p className="text-center text-[11px] text-[#6B7D80]">
                        Posted by {guest.facebookName} · Private Deal Sheet relay (no direct site
                        checkout)
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      )}

      {/* Subtle Bottom Footer Credit */}
      <footer className="border-t border-[#E4DAC3] bg-[#F4EFE4] py-6 text-center text-xs text-[#5A7175]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-2 px-4">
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

      {/* Basket Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-2.5 rounded-xl border border-[#0A3A40] bg-[#0E4B52] px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-4 w-4 shrink-0 text-[#FCD475]" aria-hidden="true" />
          <span className="line-clamp-2">{toastMessage}</span>
          {basketCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setToastMessage('');
                setCheckoutOpen(true);
              }}
              className="ml-1 inline-flex min-h-[36px] shrink-0 items-center rounded-md bg-[#F4A91E] px-2.5 py-1 text-xs font-bold text-[#143036] hover:bg-[#E59912] cursor-pointer whitespace-nowrap"
            >
              View Basket
            </button>
          )}
        </div>
      )}

      {/* Stripe Order Confirmation Loading Modal */}
      {confirmingStripeOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2529]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Confirming your duck order"
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#DFD5BE] bg-[#FAF6EE] p-6 text-center shadow-2xl space-y-3">
            <Loader2 className="mx-auto h-9 w-9 animate-spin text-[#0E4B52]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#143036]">
              Confirming your duck order...
            </h2>
            <p className="text-xs leading-relaxed text-[#4C6469]">
              Verifying your Stripe payment, updating Sandra&rsquo;s Trading Post inventory, and
              preparing your receipt.
            </p>
          </div>
        </div>
      )}

      {/* Zoom-on-Tap / Click Photo Lightbox */}
      {lightboxMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2529]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Close-up photo of ${lightboxMedia.title}`}
          onClick={() => setLightboxMedia(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#DFD5BE] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxMedia(null)}
              aria-label="Close photo zoom"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4B52]/90 text-white hover:bg-[#09363C] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="aspect-square w-full bg-[#F4EFE4]">
              {lightboxMedia.imageUrl ? (
                <img
                  src={resolveAssetUrl(lightboxMedia.imageUrl)}
                  alt={lightboxMedia.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-[#5A7175]">
                  No photo uploaded yet
                </div>
              )}
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0E4B52]">{lightboxMedia.subtitle}</p>
                <h3 className="truncate font-display text-lg font-bold text-[#143036]">
                  {lightboxMedia.title}
                </h3>
              </div>
              <span className="font-mono text-lg font-bold tabular-nums text-[#0E4B52]">
                {formatDuckUsd(lightboxMedia.price)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Sandra's Booth Manager Drawer (Live Passcode + 4-Step Wizard + Moderation + Pond Caretaking) */}
      <DuckBoothManagerDrawer
        isOpen={boothOpen}
        onClose={() => setBoothOpen(false)}
        ducks={ducks}
        guestDucks={guestDucks}
        pondPosts={pondPosts}
        initialTab={activeTab === 'community' ? 'moderation' : 'shelf'}
        onApplyBootstrap={applyBootstrap}
        onSaveDuck={handleSaveDuckFromManager}
        onAdjustStock={handleAdjustStock}
        onDeleteDuck={handleDeleteDuck}
        onToggleApproveGuestDuck={handleToggleApproveGuestDuck}
        onToggleClaimedGuestDuck={handleToggleClaimedGuestDuck}
        onDeleteGuestDuck={handleDeleteGuestDuck}
        onTogglePinPondPost={handleTogglePinPondPost}
        onDeletePondPost={handleDeletePondPost}
      />

      {/* 3-Step Buyer Checkout Modal (Live Shippo + Stripe + PayPal/Venmo) */}
      <DuckCheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        ducks={ducks}
        basket={basket}
        onUpdateBasketQty={handleUpdateBasketQty}
        onRemoveBasketItem={handleRemoveBasketItem}
        onCompleteOrder={handleCompleteOrder}
        externalConfirmation={externalConfirmation}
        onClearExternalConfirmation={() => setExternalConfirmation(null)}
      />

      {/* Community Bulletin Board: Post Local Duck Find Modal */}
      <DuckGuestPostModal
        isOpen={guestPostOpen}
        onClose={() => setGuestPostOpen(false)}
        onSubmittedGuestDuck={handleSubmittedGuestDuck}
      />

      {/* Community Bulletin Board: Structured Deal Sheet Inquiry Modal */}
      <DuckDealSheetModal guestDuck={inquiryTarget} onClose={() => setInquiryTarget(null)} />
    </div>
  );
};
