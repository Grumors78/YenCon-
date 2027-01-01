import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import { api } from "../api.js";
import { Icon } from "../icons.jsx";
import { naira, colorFor, thumb } from "../lib.js";
import ShareButton from "../components/ShareButton.jsx";

export default function DashProducts() {
  const { items, reload } = useOutletContext();
  const [error, setError] = useState("");
  const soldOutCount = items.filter((p) => p.soldOut).length;

  async function run(fn) {
    setError("");
    try {
      await fn();
      await reload();
    } catch (e) {
      setError(e.message);
    }
  }

  const toggleSold = (p) =>
    run(() =>
      api(`/products/${p.id}`, {
        method: "PUT",
        body: {
          title: p.title,
          description: p.description,
          price: p.price,
          category: p.category,
          ...(p.subcategory !== undefined ? { subcategory: p.subcategory } : {}),
          ...(p.brand !== undefined ? { brand: p.brand } : {}),
          ...(p.condition !== undefined ? { condition: p.condition } : {}),
          ...(p.priceType !== undefined ? { priceType: p.priceType } : {}),
          ...(p.delivery !== undefined ? { delivery: p.delivery } : {}),
          images: p.images,
          soldOut: !p.soldOut,
        },
      })
    );

  const remove = (p) =>
    window.confirm(`Delete "${p.title}"?`) && run(() => api(`/products/${p.id}`, { method: "DELETE" }));

  return (
    <>
      <div className="dash-topbar-row">
        <div className="dash-head">
          <div className="inline-page-head">
            <BackButton />
            <h1>My products</h1>
          </div>
          <p className="meta num dash-sub">
            {items.length} {items.length === 1 ? "product" : "products"} · {soldOutCount} sold out
          </p>
        </div>
        <Link className="btn dash-primary-cta" to="/dashboard/products/new">
          Add product
        </Link>
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      {items.length === 0 ? (
        <div className="empty">
          <h3>No products yet</h3>
          <p>Add your first product so customers can find you.</p>
        </div>
      ) : (
        <div className="rows-shell">
          <div className="rows-table-head dt-only" aria-hidden="true">
            <span>Product</span>
            <span>Category</span>
            <span>Price</span>
            <span>Status</span>
            <span className="align-right">Actions</span>
          </div>
          <ul className="rows">
            {items.map((p) => {
              const statusClass = p.hidden ? "hidden" : p.soldOut ? "out" : "ok";
              const statusLabel = p.hidden ? "Hidden by Yen Con" : p.soldOut ? "Sold out" : "Visible";
              return (
                <li key={p.id} className="row">
                  <div className="row-main">
                    {p.images?.[0] ? (
                      <img className="thumb" src={thumb(p.images[0], 140)} alt="" />
                    ) : (
                      <div className="thumb initial" style={{ background: colorFor(p.title) }} aria-hidden="true">
                        {p.title[0]}
                      </div>
                    )}
                    <div className="row-info">
                      <strong>{p.title}</strong>
                      <span className="price num mobile-row-meta">{naira(p.price)}</span>
                      <span className={`status mobile-row-meta ${statusClass}`}>{statusLabel}</span>
                    </div>
                  </div>
                  <div className="row-cell dt-only row-cat">{p.category}</div>
                  <div className="row-cell dt-only price num">{naira(p.price)}</div>
                  <div className="row-cell dt-only">
                    <span className={`status ${statusClass}`}>{statusLabel}</span>
                  </div>
                  <div className="row-actions">
                    <Link className="act-pill" to={`/dashboard/products/${p.id}/edit`}>Edit</Link>
                    <button type="button" className="act-pill" onClick={() => toggleSold(p)}>
                      {p.soldOut ? "Back in stock" : "Mark sold out"}
                    </button>
                    <ShareButton
                      type="product"
                      id={p.id}
                      title={p.title}
                      text={`Check out "${p.title}" (${naira(p.price)}) on Yen Con`}
                      label="Share"
                      className="act-pill act-share"
                      size={14}
                    />
                    <button
                      type="button"
                      className="act-trash"
                      aria-label={`Delete ${p.title}`}
                      onClick={() => remove(p)}
                    >
                      <Icon name="trash" size={18} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
