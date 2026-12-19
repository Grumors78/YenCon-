import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CategoryIcon } from "../icons.jsx";
import { api } from "../api.js";
import { categories } from "../lib.js";

export default function Categories() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    let live = true;
    api("/products/counts")
      .then((d) => live && setCounts(d?.counts || {}))
      .catch(() => {
        if (live) setCounts({});
      });
    return () => {
      live = false;
    };
  }, []);

  return (
    <main className="wrap page-pad categories-page">
      <h1>Categories</h1>
      <p className="meta">Find what you need from sellers across your state.</p>
      <div className="cat-grid">
        {categories.map((c) => {
          const n = counts[c] || 0;
          return (
            <Link key={c} to={`/category/${encodeURIComponent(c)}`} className="cat-tile">
              <span className="cat-ic">
                <CategoryIcon name={c} />
              </span>
              <span className="cat-tile-text">
                <strong>{c}</strong>
                <span className="cat-count">
                  {n} {n === 1 ? "product" : "products"}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
