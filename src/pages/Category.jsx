import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { ProductGridSkeleton } from "../components/Skeletons.jsx";
import { Icon } from "../icons.jsx";
import { categories, towns } from "../lib.js";
import { useFetch } from "../useFetch.js";
import { usePageSeo } from "../seo.js";

export default function Category() {
  const { name } = useParams();
  const valid = categories.includes(name);
  const [town, setTown] = useState("");
  const [page, setPage] = useState(1);
  useEffect(() => {
    setPage(1);
    setTown("");
  }, [name]);

  usePageSeo(
    valid
      ? {
          title: `${name} in Bayelsa State | Yen Con`,
          description: `Browse ${name.toLowerCase()} from local vendors in Bayelsa State on Yen Con.`,
        }
      : { noindex: true }
  );

  const params = new URLSearchParams({ page, category: name });
  if (town) params.set("town", town);
  const { data, error, loading, reload } = useFetch(valid ? `/products?${params}` : null);
  const items = data?.items || [];
  const total = data?.total ?? 0;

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
      <div className="inline-page-head cat-head">
        <BackButton />
        <h1>{name}</h1>
      </div>

      <div className="toolbar-row between">
        <span className="meta count-label">
          {loading && !data ? "Loading…" : `${total} ${total === 1 ? "product" : "products"}`}
        </span>
        <label className="town-pill light">
          <Icon name="pin" size={16} />
          <select
            aria-label="Town"
            value={town}
            onChange={(e) => {
              setTown(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All towns</option>
            {towns.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <Icon name="chevron" size={15} />
        </label>
      </div>

      {error ? (
        <div className="empty">
          <h3>Could not load products</h3>
          <p>{error}</p>
          <button className="btn" onClick={reload}>Try again</button>
        </div>
      ) : loading && !data ? (
        <ProductGridSkeleton />
      ) : items.length === 0 ? (
        <div className="empty">
          <h3>Nothing here yet</h3>
          <p>No {name.toLowerCase()} products{town ? ` in ${town}` : ""} right now. Check back soon.</p>
        </div>
      ) : (
        <>
          <div className={"grid" + (loading ? " busy" : "")} aria-busy={loading}>
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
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
