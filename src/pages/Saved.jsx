import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { ProductGridSkeleton } from "../components/Skeletons.jsx";
import { api } from "../api.js";
import { useSaved } from "../context/SavedContext.jsx";

export default function Saved() {
  const { ids, ready } = useSaved();
  const [items, setItems] = useState(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!ready) return;
    let live = true;
    // A product the vendor deleted just drops out of the list.
    Promise.all(ids.map((id) => api(`/products/${id}`).then((d) => d.product).catch(() => null)))
      .then((list) => live && setItems(list.filter(Boolean)));
    return () => {
      live = false;
    };
  }, [key, ready]);

  const count = items?.length ?? 0;

  return (
    <main className="wrap page-pad saved-page">
      <div className="inline-page-head">
        <BackButton />
        <h1>Saved items</h1>
      </div>
      <p className="meta saved-sub">
        {!ready || items === null
          ? "Loading your saved items…"
          : count > 0
            ? `${count} ${count === 1 ? "product" : "products"} you saved. They sync to your account on every device.`
            : "Products you save appear here and sync to your account on every device."}
      </p>

      {!ready || items === null ? (
        <ProductGridSkeleton count={Math.min(Math.max(ids.length, 2), 8)} />
      ) : items.length ? (
        <div className="grid">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="empty">
          <h3>Nothing saved yet</h3>
          <p>Tap the heart icon on any product to keep it here.</p>
          <Link className="btn" to="/">Browse products</Link>
        </div>
      )}
    </main>
  );
}
