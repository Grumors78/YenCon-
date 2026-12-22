import { useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { ProductGridSkeleton } from "../components/Skeletons.jsx";
import { useFetch } from "../useFetch.js";

export default function Ads() {
  const [page, setPage] = useState(1);
  const { data, error, loading, reload } = useFetch(`/products?promoted=1&page=${page}`);
  // Only show items the server marks as promoted, so ordinary products never appear here by mistake.
  const items = (data?.items || []).filter((p) => p.promoted === true);

  return (
    <main className="wrap page-pad ads-page">
      <div className="ads-header-row">
        <div>
          <h1>Ads</h1>
          <p className="meta">Featured products from sellers in your state.</p>
        </div>
        <section className="ad-note dt-ad-note">
          <h2>Want your product featured?</h2>
          <p>Reach more buyers across Bayelsa. Contact the Yen Con team to get your best products shown here.</p>
        </section>
      </div>

      {error ? (
        <div className="empty"><h3>Could not load ads</h3><p>{error}</p><button className="btn" onClick={reload}>Try again</button></div>
      ) : loading && !data ? (
        <ProductGridSkeleton count={4} />
      ) : items.length === 0 ? (
        <div className="empty"><h3>No ads right now</h3><p>Featured products will show up here. Check back soon.</p></div>
      ) : (
        <>
          <div className="grid">{items.map((p) => <ProductCard key={p.id} product={p} badge="Ad" />)}</div>
          {data.pages > 1 && (
            <div className="pager">
              <button className="chip" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
              <span className="meta num">Page {data.page} of {data.pages}</span>
              <button className="chip" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          )}
        </>
      )}

      <section className="ad-note mobile-only-note">
        <h2>Want your product featured?</h2>
        <p>Sellers can have their best products shown here to reach more buyers. Contact the Yen Con team to get yours featured.</p>
      </section>
    </main>
  );
}
