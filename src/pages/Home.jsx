import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import TownDropdown from "../components/TownDropdown.jsx";
import HeroBagArt from "../components/HeroBagArt.jsx";
import { Icon } from "../icons.jsx";
import { ProductGridSkeleton } from "../components/Skeletons.jsx";
import { api } from "../api.js";
import { categories, colorFor, thumb, towns } from "../lib.js";
import { useFetch } from "../useFetch.js";

export default function Home() {
  const [query, setQuery] = useState("");
  const [q, setQ] = useState("");
  const [town, setTown] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [shops, setShops] = useState([]);

  // Wait until the visitor stops typing before searching.
  useEffect(() => {
    const t = setTimeout(() => { setQ(query.trim()); setPage(1); }, 350);
    return () => clearTimeout(t);
  }, [query]);

  // Search verified shops when there is search text; failures never break product results.
  useEffect(() => {
    if (!q) {
      setShops([]);
      return;
    }
    let live = true;
    const url = `/vendors?q=${encodeURIComponent(q)}${town ? `&town=${encodeURIComponent(town)}` : ""}`;
    api(url)
      .then((d) => {
        if (live) setShops(Array.isArray(d?.vendors) ? d.vendors : []);
      })
      .catch(() => {
        if (live) setShops([]);
      });
    return () => { live = false; };
  }, [q, town]);

  const params = new URLSearchParams({ page });
  if (q) params.set("q", q);
  if (town) params.set("town", town);
  if (category) params.set("category", category);
  const { data, error, loading, reload } = useFetch(`/products?${params}`);
  const items = data?.items || [];
  const isDefaultFeed = !q && !town && !category && page === 1;

  const pick = (setter) => (v) => { setter(v); setPage(1); };

  return (
    <main className="home-page">
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1>Buy from vendors in your own state</h1>
            <p>Browse real products, then chat with the seller on WhatsApp to order.</p>
            <div className="search">
              <label className="search-field">
                <Icon name="search" size={20} />
                <input
                  type="search"
                  placeholder="Search products or shops"
                  aria-label="Search products or shops"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <TownDropdown towns={towns} value={town} onChange={pick(setTown)} />
            </div>
          </div>
          <HeroBagArt />
        </div>
      </section>

      <div className="wrap home-feed">
        <div className="chips" role="group" aria-label="Categories">
          {["All", ...categories].map((c) => {
            const value = c === "All" ? "" : c;
            return (
              <button key={c} className={"chip" + (value === category ? " active" : "")} onClick={() => pick(setCategory)(value)}>{c}</button>
            );
          })}
        </div>

        {q && shops.length > 0 && (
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
          <div className="empty"><h3>Could not load products</h3><p>{error}</p><button className="btn" onClick={reload}>Try again</button></div>
        ) : loading && !data ? (
          <ProductGridSkeleton />
        ) : items.length === 0 ? (
          <div className="empty"><h3>No products found</h3><p>Try another town or category, or clear your search.</p></div>
        ) : (
          <>
            <div className="section-head">
              <h2 className="section-title">
                {isDefaultFeed ? "Fresh from sellers" : `${data.total} ${data.total === 1 ? "product" : "products"}`}
              </h2>
              <Link to="/categories" className="section-link dt-only">
                <span>See all</span>
                <Icon name="arrowRight" size={16} />
              </Link>
            </div>
            <div className={"grid" + (loading ? " busy" : "")} aria-busy={loading}>{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            {data.pages > 1 && (
              <div className="pager">
                <button className="chip" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
                <span className="meta num">Page {data.page} of {data.pages}</span>
                <button className="chip" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
