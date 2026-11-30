import { Link } from "react-router-dom";
import { CategoryIcon } from "../icons.jsx";
import { categories } from "../lib.js";

export default function Categories() {
  return (
    <main className="wrap page-pad">
      <h1>Categories</h1>
      <p className="meta">Pick a category to see what sellers in your state are offering.</p>
      <div className="cat-grid">
        {categories.map((c) => (
          <Link key={c} to={`/category/${encodeURIComponent(c)}`} className="cat-tile">
            <CategoryIcon name={c} />
            <span>{c}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
