/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Lock,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  X,
  ZoomIn,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import {
  DUCK_CATEGORIES,
  DUCK_HOUSE_API_URL,
  DuckBasketItem,
  DuckCategory,
  DuckListing,
  DuckOrderConfirmation,
  fetchLiveDuckInventory,
  formatDuckUsd,
  getWeightTierShortLabel,
  loadLocalDuckBasket,
  loadLocalDuckInventory,
  saveLocalDuckBasket,
  saveLocalDuckInventory,
  STARTER_DUCK_LISTINGS,
} from '../data/duckHouseData';
import { DuckBoothManagerDrawer } from '../components/DuckBoothManagerDrawer';
import { DuckCheckoutModal } from '../components/DuckCheckoutModal';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';

interface DuckHouseViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
}

type CategoryFilter = 'All Ducks' | DuckCategory;

export const DuckHouseView: React.FC<DuckHouseViewProps> = ({ onNavigate }) => {
  const isLiveBackend = Boolean(DUCK_HOUSE_API_URL);

  const [ducks, setDucks] = useState<DuckListing[]>(() => loadLocalDuckInventory());
  const [basket, setBasket] = useState<DuckBasketItem[]>(() => loadLocalDuckBasket());
  const [cardQuantities, setCardQuantities] = useState<Record<string, number>>({});

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Ducks');
  const [inStockOnly, setInStockOnly] = useState(false);

  const [boothOpen, setBoothOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [lightboxDuck, setLightboxDuck] = useState<DuckListing | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [livePaidOrderBanner, setLivePaidOrderBanner] = useState<string | null>(null);

  // Sync inventory with live backend if configured, and handle ?order_status=paid&order_id=... return
  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams(window.location.search);
    const orderStatus = params.get('order_status');
    const returnedOrderId = params.get('order_id');

    if (orderStatus === 'paid' && returnedOrderId) {
      setLivePaidOrderBanner(returnedOrderId);
      setBasket([]);
      saveLocalDuckBasket([]);
      // Clean return query params without leaving /ducks
      window.history.replaceState(null, '', '/ducks');
    }

    if (isLiveBackend) {
      fetchLiveDuckInventory().then((live) => {
        if (!cancelled && live && live.length > 0) {
          setDucks(live);
          saveLocalDuckInventory(live);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [isLiveBackend]);

  // Persist local inventory & basket cleanly
  useEffect(() => {
    saveLocalDuckInventory(ducks);
  }, [ducks]);

  useEffect(() => {
    saveLocalDuckBasket(basket);
  }, [basket]);

  // Escape key closes lightbox cleanly
  useEffect(() => {
    if (!lightboxDuck) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxDuck(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxDuck]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? '' : curr));
    }, 2800);
  };

  // Total active in-stock count in basket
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
      showToast(`Added ${qtyToAdd}× ${duck.title} to your basket — bundle ducks to save on shipping!`);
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
    // Clamp basket entries if stock dropped below current basket qty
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

  const handleResetSamples = () => {
    setDucks(STARTER_DUCK_LISTINGS);
    setBasket([]);
    setCardQuantities({});
    showToast('Starter sample ducks restored.');
  };

  const handleCompleteDemoOrder = (
    _order: DuckOrderConfirmation,
    purchasedQuantities: Record<string, number>
  ) => {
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
    setBasket([]);
    setCardQuantities({});
  };

  const totalAvailableDucks = useMemo(
    () => ducks.reduce((sum, d) => sum + d.qtyAvailable, 0),
    [ducks]
  );

  const hasStarterSamples = useMemo(() => ducks.some((d) => d.isStarterDemo), [ducks]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#143036]">
      {/* Warm Deep Teal-Pond Storefront Header */}
      <header className="border-b border-[#0A3A40] bg-[#0E4B52] text-white">
        <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#FCD475]">
                <span>Phoenix, AZ Community Collector Booth</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {totalAvailableDucks} Duck{totalAvailableDucks === 1 ? '' : 's'} Ready to Ship
                </span>
              </div>
              <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white text-balance">
                Sandra&rsquo;s Duck Trading House
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#D8ECEE] sm:text-base">
                Community Duck Finds — Local Retail Rescues, Fair Collector Prices &amp; Low-Cost Tracked Shipping.
              </p>
            </div>

            {/* Primary Basket CTA + Discreet Booth Manager */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F4A91E] px-5 py-2.5 text-sm font-bold text-[#143036] shadow-sm transition-colors hover:bg-[#E59912] cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Basket ({basketCount}) · Checkout</span>
              </button>

              <button
                type="button"
                onClick={() => setBoothOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                <Lock className="h-3.5 w-3.5 text-[#FCD475] shrink-0" aria-hidden="true" />
                <span>Sandra&rsquo;s Booth Manager</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Live Payment Return Banner (for Stripe / PayPal return URLs) */}
      {livePaidOrderBanner && (
        <div className="border-b border-emerald-200 bg-emerald-50">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm text-emerald-950 sm:px-6 lg:px-8">
            <p className="font-medium">
              Order <strong className="font-mono">#{livePaidOrderBanner}</strong> is confirmed and paid! Inventory below has been refreshed automatically.
            </p>
            <button
              type="button"
              onClick={() => setLivePaidOrderBanner(null)}
              className="text-xs font-semibold text-emerald-800 underline underline-offset-4 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Search & Category Filter Controls */}
      <section className="sticky top-0 z-20 border-b border-[#E4DAC3] bg-[#FAF6EE]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1240px] px-4 py-3.5 sm:px-6 lg:px-8 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647B7F]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ducks by theme, store, costume..."
                aria-label="Search ducks by theme, store, or costume"
                className="w-full rounded-xl border border-[#D8CCB3] bg-white py-2.5 pl-10 pr-4 text-sm text-[#143036] placeholder:text-[#7A8F93] focus:border-[#0E4B52] focus:outline-none"
              />
            </div>

            {/* In Stock Only Toggle + Combined Shipping Reminder */}
            <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
              <span className="hidden items-center gap-1.5 text-xs font-medium text-[#4C6469] md:inline-flex">
                <Package className="h-3.5 w-3.5 text-[#0E4B52]" aria-hidden="true" />
                <span>Combine 2–5 ducks into 1 box to save on USPS shipping</span>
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

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter ducks by category"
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
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

      {/* Main Retail Duck Catalog Grid */}
      <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {hasStarterSamples && !isLiveBackend && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6D6B3] bg-white px-4 py-3 text-xs text-[#4C6469]">
            <p>
              <strong className="text-[#143036]">Starter Sample Shelf:</strong> These 6 demo ducks are ready for testing and can be edited or replaced anytime inside{' '}
              <button
                type="button"
                onClick={() => setBoothOpen(true)}
                className="font-semibold text-[#0E4B52] underline underline-offset-4 hover:text-[#09363C] cursor-pointer"
              >
                Sandra&rsquo;s Booth Manager
              </button>
              .
            </p>
            <span className="font-mono text-[11px] tabular-nums text-[#6B8084]">
              Showing {filteredDucks.length} of {ducks.length} ducks
            </span>
          </div>
        )}

        {filteredDucks.length === 0 ? (
          <div className="rounded-2xl border border-[#DFD5BE] bg-white px-6 py-14 text-center">
            <h2 className="font-display text-xl font-bold text-[#143036]">
              No Ducks Match Those Filters Yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4C6469]">
              Try clearing your search or switching back to All Ducks to see every collector rescue currently on Sandra&rsquo;s shelf.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All Ducks');
                setInStockOnly(false);
              }}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0E4B52] px-5 py-2 text-sm font-semibold text-white hover:bg-[#09363C] cursor-pointer"
            >
              Show All Ducks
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
                  {/* Square 1:1 High-Clarity Photo Frame with Zoom Lightbox */}
                  <button
                    type="button"
                    onClick={() => setLightboxDuck(duck)}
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

                    {/* Stock Status Indicator */}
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

                    {/* Subtle Zoom Hint */}
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#143036] opacity-80 shadow-xs transition-opacity group-hover:opacity-100"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>

                    {/* Muted Slate Sold Out Scrim */}
                    {isSoldOut && (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-900/35">
                        <span className="rounded-lg bg-slate-900/90 px-4 py-1.5 font-display text-sm font-bold tracking-wide text-white">
                          Claimed / Sold Out
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      {/* Clean Metadata Line (Category · Weight Class) */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5A7175]">
                        <span className="text-[#0E4B52] font-semibold">{duck.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {getWeightTierShortLabel(duck.weightTier)} · {duck.weightOz.toFixed(1)} oz
                        </span>
                      </div>

                      {/* Title + Bold Price */}
                      <div className="mt-2 flex items-start justify-between gap-3">
                        <h2 className="font-display text-lg font-bold leading-snug text-[#143036]">
                          {duck.title}
                        </h2>
                        <span className="shrink-0 font-mono text-xl font-bold tabular-nums text-[#0E4B52]">
                          {formatDuckUsd(duck.price)}
                        </span>
                      </div>

                      {/* Collector Description (2–3 concise lines) */}
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4C6469]">
                        {duck.description}
                      </p>
                    </div>

                    {/* Quantity Selector + Buy / Add to Basket Controls */}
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
                            {/* Inline Qty Stepper (1 to qtyAvailable) */}
                            <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#D8CCB3] bg-[#FAF6EE]">
                              <button
                                type="button"
                                onClick={() => handleSetCardQty(duck, selectedQty - 1)}
                                disabled={selectedQty <= 1}
                                aria-label={`Decrease quantity for ${duck.title}`}
                                className="inline-flex h-[44px] w-9 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-35 cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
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
                                className="inline-flex h-[44px] w-9 items-center justify-center text-[#143036] hover:bg-[#ECE3CE] disabled:opacity-35 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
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
                              className="font-semibold text-[#0E4B52] underline decoration-[#0E4B52]/40 underline-offset-4 hover:text-[#09363C] cursor-pointer"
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
          className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-xl border border-[#0A3A40] bg-[#0E4B52] px-4 py-3 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-4 w-4 shrink-0 text-[#FCD475]" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage('');
              setCheckoutOpen(true);
            }}
            className="ml-1 rounded-md bg-[#F4A91E] px-2.5 py-1 text-xs font-bold text-[#143036] hover:bg-[#E59912] cursor-pointer whitespace-nowrap"
          >
            View Basket
          </button>
        </div>
      )}

      {/* Zoom-on-Tap / Click Photo Lightbox */}
      {lightboxDuck && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2529]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Close-up photo of ${lightboxDuck.title}`}
          onClick={() => setLightboxDuck(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#DFD5BE] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxDuck(null)}
              aria-label="Close photo zoom"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4B52]/90 text-white hover:bg-[#09363C] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="aspect-square w-full bg-[#F4EFE4]">
              {lightboxDuck.imageUrl ? (
                <img
                  src={resolveAssetUrl(lightboxDuck.imageUrl)}
                  alt={lightboxDuck.title}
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
                <p className="text-xs font-semibold text-[#0E4B52]">{lightboxDuck.category}</p>
                <h3 className="truncate font-display text-lg font-bold text-[#143036]">
                  {lightboxDuck.title}
                </h3>
              </div>
              <span className="font-mono text-lg font-bold tabular-nums text-[#0E4B52]">
                {formatDuckUsd(lightboxDuck.price)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Sandra's Booth Manager Drawer */}
      <DuckBoothManagerDrawer
        isOpen={boothOpen}
        onClose={() => setBoothOpen(false)}
        ducks={ducks}
        onSaveDuck={handleSaveDuckFromManager}
        onAdjustStock={handleAdjustStock}
        onDeleteDuck={handleDeleteDuck}
        onResetSamples={handleResetSamples}
      />

      {/* 3-Step Buyer Checkout Modal */}
      <DuckCheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        ducks={ducks}
        basket={basket}
        onUpdateBasketQty={handleUpdateBasketQty}
        onRemoveBasketItem={handleRemoveBasketItem}
        onCompleteDemoOrder={handleCompleteDemoOrder}
      />
    </div>
  );
};
