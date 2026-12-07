import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { ProductGridSkeleton } from "../components/Skeletons.jsx";
import { CategoryIcon } from "../icons.jsx";
import { categories, towns } from "../lib.js";
import { useFetch } from "../useFetch.js";

export default function Category() {
  const { name } = useParams();
  const valid = categories.includes(name);
  const [town, setTown] = useState("");
  const [page, setPage] = useState(1);
  useEffect(() => { setPage(1); setTown(""); }, [name]);

  const params = new URLSearchParams({ page, category: name });
  if (town) params.set("town", town);
  const { data, error, loading, reload } = useFetch(valid ? `/products?${params}` : null);
  const items = data?.items || [];

  if (!valid) {
    return (
      <main className="wrap empty">
        <h1>Category not found</h1>
        <Link className="btn" to="/categories">See all categories</Link>
      </main>
    );
  }

  return (
    <main className="wrap page-pad">
      <Link to="/categories" className="back">All categories</Link>
      <div className="cat-head">
        <CategoryIcon name={name} />
        <h1>{name}</h1>
      </div>
      <div className="toolbar-row">
        <select aria-label="Town" value={town} onChange={(e) => { setTown(e.target.value); setPage(1); }}>
          <option value="">All towns</option>
          {towns.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      {error ? (
        <div className="empty"><h3>Could not load products</h3><p>{error}</p><button className="btn" onClick={reload}>Try again</button></div>
      ) : loading && !data ? (
        <ProductGridSkeleton />
      ) : items.length === 0 ? (
        <div className="empty"><h3>Nothing here yet</h3><p>No {name.toLowerCase()} products{town ? ` in ${town}` : ""} right now. Check back soon.</p></div>
      ) : (
        <>
          <h2 className="section-title">{data.total} {data.total === 1 ? "product" : "products"}</h2>
          <div className={"grid" + (loading ? " busy" : "")} aria-busy={loading}>{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          {data.pages > 1 && (
            <div className="pager">
              <button className="chip" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
              <span className="meta">Page {data.page} of {data.pages}</span>
              <button className="chip" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
