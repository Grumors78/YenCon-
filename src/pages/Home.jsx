import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import TownDropdown from "../components/TownDropdown.jsx";
import HeroBagArt from "../components/HeroBagArt.jsx";
import { Icon } from "../icons.jsx";
import { ProductGridSkeleton } from "../components/Skeletons.jsx";
import { categories, towns } from "../lib.js";
import { useFetch } from "../useFetch.js";

export default function Home() {
  const navigate = useNavigate();
  const [town, setTown] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const params = new URLSearchParams({ page });
  if (town) params.set("town", town);
  if (category) params.set("category", category);
  const { data, error, loading, reload } = useFetch(`/products?${params}`);
  const items = data?.items || [];
  const isDefaultFeed = !town && !category && page === 1;

  const pick = (setter) => (v) => { setter(v); setPage(1); };
  const openSearch = () => {
    const dest = town ? `/search?town=${encodeURIComponent(town)}` : "/search";
    navigate(dest, { state: { focus: true } });
  };

  return (
    <main className="home-page">
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1>Buy from vendors in your own state</h1>
            <p>Browse real products, then chat with the seller on WhatsApp to order.</p>
            <div className="search">
              <button
                type="button"
                className="search-field search-trigger"
                aria-label="Search products or shops"
                onClick={openSearch}
              >
                <Icon name="search" size={20} />
                <span className="search-placeholder">Search products or shops</span>
              </button>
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

        {error ? (
          <div className="empty"><h3>Could not load products</h3><p>{error}</p><button className="btn" onClick={reload}>Try again</button></div>
        ) : loading && !data ? (
          <ProductGridSkeleton />
        ) : items.length === 0 ? (
          <div className="empty"><h3>No products found</h3><p>Try another town or category, or browse all items.</p></div>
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
