import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { ProductGridSkeleton } from "../components/Skeletons.jsx";
import { Icon } from "../icons.jsx";
import { api } from "../api.js";
import {
  categories,
  colorFor,
  CONDITIONS,
  CONDITION_LABELS,
  SUBCATEGORIES,
  thumb,
  TOWNS,
} from "../lib.js";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
];

const EMPTY_FILTERS = {
  category: "",
  subcategory: "",
  town: "",
  condition: "",
  minPrice: "",
  maxPrice: "",
};

function buildProductQuery(filters, page) {
  const qs = new URLSearchParams();
  if (filters.q) qs.set("q", filters.q);
  if (filters.category) qs.set("category", filters.category);
  if (filters.subcategory) qs.set("subcategory", filters.subcategory);
  if (filters.town) qs.set("town", filters.town);
  if (filters.condition) qs.set("condition", filters.condition);
  if (filters.minPrice) qs.set("minPrice", filters.minPrice);
  if (filters.maxPrice) qs.set("maxPrice", filters.maxPrice);
  if (filters.sort) qs.set("sort", filters.sort);
  qs.set("page", String(page));
  return qs.toString();
}

export default function Search() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef(null);
  const reqIdRef = useRef(0);

  const urlQ = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const subcategory = searchParams.get("subcategory") || "";
  const town = searchParams.get("town") || "";
  const condition = searchParams.get("condition") || "";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const rawSort = searchParams.get("sort") || "newest";
  const sort = SORT_OPTIONS.some((o) => o.value === rawSort) ? rawSort : "newest";

  const filters = useMemo(
    () => ({ q: urlQ, category, subcategory, town, condition, minPrice, maxPrice, sort }),
    [urlQ, category, subcategory, town, condition, minPrice, maxPrice, sort]
  );
  const filterKey = JSON.stringify(filters);

  const activeFilterCount = [category, subcategory, town, condition, minPrice, maxPrice].filter(Boolean).length;

  const [input, setInput] = useState(urlQ);
  const [shops, setShops] = useState([]);

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [loadMoreError, setLoadMoreError] = useState("");
  const [retryTick, setRetryTick] = useState(0);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [sheetError, setSheetError] = useState("");

  // Keep input synced when Back/Forward or external link changes URL q.
  useEffect(() => {
    setInput(urlQ);
  }, [urlQ]);

  // Focus input when opened from the home search bar (or on an empty search screen).
  useEffect(() => {
    if (location.state?.focus || (!urlQ && activeFilterCount === 0)) {
      inputRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounce typing by 300ms and replace the current history entry.
  useEffect(() => {
    const trimmed = input.trim();
    if (trimmed === urlQ) return;
    const t = setTimeout(() => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (trimmed) next.set("q", trimmed);
          else next.delete("q");
          return next;
        },
        { replace: true }
      );
    }, 300);
    return () => clearTimeout(t);
  }, [input, urlQ, setSearchParams]);

  // Fetch products (page 1) whenever any search param changes; ignore stale responses.
  useEffect(() => {
    const reqId = ++reqIdRef.current;
    setItems([]);
    setPage(1);
    setPages(1);
    setTotal(0);
    setLoading(true);
    setLoadingMore(false);
    setError("");
    setLoadMoreError("");

    const qs = buildProductQuery(filters, 1);
    api(`/products?${qs}`)
      .then((d) => {
        if (reqId !== reqIdRef.current) return;
        const nextItems = Array.isArray(d?.items) ? d.items : [];
        setItems(nextItems);
        setPage(Number(d?.page) || 1);
        setPages(Number(d?.pages) || 1);
        setTotal(Number(d?.total) ?? nextItems.length);
      })
      .catch((e) => {
        if (reqId !== reqIdRef.current) return;
        setError(e.message || "Could not load products.");
      })
      .finally(() => {
        if (reqId !== reqIdRef.current) return;
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterKey, retryTick]);

  // Fetch matching verified shops when q has text; failures must not break product results.
  useEffect(() => {
    if (!urlQ) {
      setShops([]);
      return;
    }
    let live = true;
    const url = `/vendors?q=${encodeURIComponent(urlQ)}${town ? `&town=${encodeURIComponent(town)}` : ""}`;
    api(url)
      .then((d) => {
        if (live) setShops(Array.isArray(d?.vendors) ? d.vendors : []);
      })
      .catch(() => {
        if (live) setShops([]);
      });
    return () => { live = false; };
  }, [urlQ, town, retryTick]);

  // Lock body scroll and close bottom sheet on Escape.
  useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  function onSubmitSearch(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed === urlQ) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (trimmed) next.set("q", trimmed);
        else next.delete("q");
        return next;
      },
      { replace: true }
    );
  }

  function onSortChange(e) {
    const val = e.target.value;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (val && val !== "newest") next.set("sort", val);
      else next.delete("sort");
      return next;
    });
  }

  function openSheet() {
    setDraft({ category, subcategory, town, condition, minPrice, maxPrice });
    setSheetError("");
    setSheetOpen(true);
  }

  function applyFilters(e) {
    e.preventDefault();
    const minVal = draft.minPrice.trim();
    const maxVal = draft.maxPrice.trim();
    if (minVal && maxVal && Number(minVal) > Number(maxVal)) {
      setSheetError("Minimum price cannot be higher than maximum price.");
      return;
    }
    setSheetError("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      const subOptions = draft.category ? SUBCATEGORIES[draft.category] || [] : [];
      const entries = {
        category: draft.category,
        subcategory: subOptions.length > 0 ? draft.subcategory : "",
        town: draft.town,
        condition: draft.condition,
        minPrice: minVal,
        maxPrice: maxVal,
      };
      for (const [k, v] of Object.entries(entries)) {
        if (v) next.set(k, v);
        else next.delete(k);
      }
      return next;
    });
    setSheetOpen(false);
  }

  function clearFilters(includeQuery = false) {
    setSheetError("");
    setDraft(EMPTY_FILTERS);
    if (includeQuery) setInput("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const k of Object.keys(EMPTY_FILTERS)) next.delete(k);
      if (includeQuery) next.delete("q");
      return next;
    });
    setSheetOpen(false);
  }

  function loadMore() {
    if (loading || loadingMore || page >= pages) return;
    const nextPage = page + 1;
    const reqId = reqIdRef.current;
    setLoadingMore(true);
    setLoadMoreError("");

    const qs = buildProductQuery(filters, nextPage);
    api(`/products?${qs}`)
      .then((d) => {
        if (reqId !== reqIdRef.current) return;
        const incoming = Array.isArray(d?.items) ? d.items : [];
        setItems((cur) => {
          const seen = new Set(cur.map((x) => x.id));
          return [...cur, ...incoming.filter((x) => !seen.has(x.id))];
        });
        setPage(Number(d?.page) || nextPage);
        setPages(Number(d?.pages) || pages);
        if (d?.total !== undefined) setTotal(Number(d.total));
      })
      .catch((e) => {
        if (reqId !== reqIdRef.current) return;
        setLoadMoreError(e.message || "Could not load more products.");
      })
      .finally(() => {
        if (reqId !== reqIdRef.current) return;
        setLoadingMore(false);
      });
  }

  const draftSubOptions = draft.category ? SUBCATEGORIES[draft.category] || [] : [];
  const hasShops = Boolean(urlQ && shops.length > 0);
  const showNoResults = !loading && !error && items.length === 0 && !hasShops;

  return (
    <div className="search-page">
      <header className="search-page-header">
        <div className="wrap search-page-header-inner">
          <BackButton />
          <form className="search-page-form" role="search" onSubmit={onSubmitSearch}>
            <Icon name="search" size={18} className="search-page-ic" />
            <input
              ref={inputRef}
              type="search"
              placeholder="Search products or shops"
              aria-label="Search products or shops"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            {input && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Clear search"
                onClick={() => {
                  setInput("");
                  inputRef.current?.focus();
                }}
              >
                <Icon name="close" size={16} />
              </button>
            )}
          </form>
        </div>
      </header>

      <main className="wrap search-page-body">
        <div className="search-controls">
          <span className="meta num search-count">
            {loading && !error
              ? "Loading…"
              : `${total} ${total === 1 ? "result" : "results"}`}
          </span>

          <div className="search-ctrl-group">
            <label className="search-sort-wrap">
              <span className="sr-only">Sort products</span>
              <select
                className="search-ctrl-select"
                aria-label="Sort products"
                value={sort}
                onChange={onSortChange}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <Icon name="chevron" size={15} className="search-sort-chev" />
            </label>

            <button
              type="button"
              className={"search-ctrl-btn" + (activeFilterCount > 0 ? " active" : "")}
              onClick={openSheet}
              aria-haspopup="dialog"
              aria-expanded={sheetOpen}
            >
              <Icon name="filter" size={16} />
              <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            </button>
          </div>
        </div>

        {hasShops && (
          <section className="shop-results" aria-label="Matching shops">
            <div className="section-head">
              <h2 className="section-title">Shops</h2>
            </div>
            <div className="shop-grid">
              {shops.map((v) => {
                const loc = [v.area?.trim(), v.town?.trim()].filter(Boolean).join(", ");
                return (
                  <Link key={v.id} to={`/vendor/${v.id}`} className="shop-card">
                    {v.logo ? (
                      <img className="logo-preview" src={thumb(v.logo, 120)} alt="" />
                    ) : (
                      <div className="shop-logo" style={{ background: colorFor(v.shop) }} aria-hidden="true">
                        {v.shop[0]}
                      </div>
                    )}
                    <span className="shop-card-text">
                      <span className="shop-card-name">
                        {v.shop}
                        {v.verified && (
                          <span className="vtag"><Icon name="check" size={13} /> Tier 1</span>
                        )}
                      </span>
                      {loc && <span className="meta loc"><Icon name="pin" size={13} /> {loc}</span>}
                    </span>
                    <span className="chev"><Icon name="right" size={20} /></span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {error ? (
          <div className="empty">
            <h3>Could not load products</h3>
            <p>{error}</p>
            <button type="button" className="btn" onClick={() => setRetryTick((t) => t + 1)}>
              Retry
            </button>
          </div>
        ) : loading ? (
          <ProductGridSkeleton count={6} />
        ) : showNoResults ? (
          <div className="empty">
            <h3>No results</h3>
            <p>Try a different search term or adjust your filters.</p>
            <button
              type="button"
              className="btn"
              onClick={() => clearFilters(activeFilterCount === 0 && Boolean(urlQ))}
            >
              Clear filters
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="empty">
            <h3>No matching products</h3>
            <p>Check the shops above, or clear your filters to see more products.</p>
            {activeFilterCount > 0 && (
              <button type="button" className="btn" onClick={() => clearFilters(false)}>
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <>
            {hasShops && (
              <div className="section-head">
                <h2 className="section-title">Products</h2>
              </div>
            )}
            <div className="grid">
              {items.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
            {page < pages && (
              <div className="search-load-more">
                {loadMoreError && <p className="form-error" role="alert">{loadMoreError}</p>}
                <button
                  type="button"
                  className="btn ghost load-more-btn"
                  disabled={loadingMore}
                  onClick={loadMore}
                >
                  {loadingMore ? "Loading…" : "Load more"}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {sheetOpen && (
        <div
          className="sheet-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSheetOpen(false);
          }}
        >
          <div
            className="sheet-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-sheet-title"
          >
            <div className="sheet-handle" aria-hidden="true" />
            <div className="sheet-head">
              <h2 id="filter-sheet-title">Filters</h2>
              <button
                type="button"
                className="sheet-close-btn"
                aria-label="Close filters"
                onClick={() => setSheetOpen(false)}
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <form className="sheet-body form" onSubmit={applyFilters}>
              <label>
                Category
                <select
                  value={draft.category}
                  onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value, subcategory: "" }))}
                >
                  <option value="">All categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              {draftSubOptions.length > 0 && (
                <label>
                  Subcategory
                  <select
                    value={draft.subcategory}
                    onChange={(e) => setDraft((d) => ({ ...d, subcategory: e.target.value }))}
                  >
                    <option value="">All subcategories</option>
                    {draftSubOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              )}

              <label>
                LGA
                <select
                  value={draft.town}
                  onChange={(e) => setDraft((d) => ({ ...d, town: e.target.value }))}
                >
                  <option value="">All LGAs</option>
                  {TOWNS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>

              <label>
                Condition
                <select
                  value={draft.condition}
                  onChange={(e) => setDraft((d) => ({ ...d, condition: e.target.value }))}
                >
                  <option value="">Any condition</option>
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>{CONDITION_LABELS[c]}</option>
                  ))}
                </select>
              </label>

              <div className="form-pair sheet-price-pair">
                <label>
                  Min price (₦)
                  <input
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    placeholder="0"
                    value={draft.minPrice}
                    onChange={(e) => setDraft((d) => ({ ...d, minPrice: e.target.value }))}
                  />
                </label>

                <label>
                  Max price (₦)
                  <input
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    placeholder="Any"
                    value={draft.maxPrice}
                    onChange={(e) => setDraft((d) => ({ ...d, maxPrice: e.target.value }))}
                  />
                </label>
              </div>

              {sheetError && <p className="form-error" role="alert">{sheetError}</p>}

              <div className="sheet-actions">
                <button type="button" className="btn ghost" onClick={() => clearFilters(false)}>
                  Clear
                </button>
                <button type="submit" className="btn">
                  Apply
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
