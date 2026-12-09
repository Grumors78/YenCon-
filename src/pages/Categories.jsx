import { Link } from "react-router-dom";
import { CategoryIcon } from "../icons.jsx";
import { categories } from "../lib.js";

export default function Categories() {
  return (
    <main className="wrap page-pad">
      <h1>Categories</h1>
      <p className="meta">Find what you need from sellers across your state.</p>
      <div className="cat-grid">
        {categories.map((c) => (
          <Link key={c} to={`/category/${encodeURIComponent(c)}`} className="cat-tile">
            <span className="cat-ic"><CategoryIcon name={c} /></span>
            <span>{c}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
