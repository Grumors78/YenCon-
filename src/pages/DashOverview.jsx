import { Link, useOutletContext } from "react-router-dom";
import { Icon } from "../icons.jsx";
import { colorFor, thumb } from "../lib.js";

export default function DashOverview() {
  const { shop, items } = useOutletContext();

  if (!shop) {
    return (
      <>
        <h1>Welcome to Yen Con</h1>
        <p className="meta">Set up your shop profile first, then you can add products.</p>
        <Link className="btn full" to="/dashboard/profile">Set up my shop</Link>
      </>
    );
  }

  const stats = shop.stats || {};
  const viewsThisWeek = stats.viewsThisWeek ?? items.reduce((s, p) => s + (p.views || 0), 0);
  const savesCount = stats.saves ?? 0;
  const chatsCount = stats.whatsappChats ?? 0;
  const topProducts = [...items]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 3);

  return (
    <>
      <div className="dash-topbar-row">
        <div className="dash-head">
          <h1>Seller dashboard</h1>
          <p className="meta">{shop.shop}{shop.verified ? " · Verified" : ""}</p>
        </div>
        <Link className="btn dash-primary-cta" to="/dashboard/products/new">
          <Icon name="plus" size={18} /> Add a product
        </Link>
      </div>

      {!shop.verified && (
        <div className="verify-banner" role="status">
          <span className="verify-banner-ic" aria-hidden="true">
            <Icon name="clock" size={18} />
          </span>
          <div>
            <strong>Verification pending</strong>
            <p>Our team will review your shop and add the verified badge soon.</p>
          </div>
        </div>
      )}

      <div className="stats">
        <div className="stat">
          <strong className="num">{items.length}</strong>
          <span>Products</span>
        </div>
        <div className="stat">
          <strong className="num">{viewsThisWeek}</strong>
          <span>Views this week</span>
        </div>
        <div className="stat">
          <strong className="num">{savesCount}</strong>
          <span>Saves</span>
        </div>
        <div className="stat">
          <strong className="num">{chatsCount}</strong>
          <span>WhatsApp chats</span>
        </div>
      </div>

      <section className="top-products">
        <h2 className="section-title">Top products</h2>
        {topProducts.length === 0 ? (
          <div className="dash-empty-card">
            <p className="meta">Your most-viewed products will appear here once you list items.</p>
          </div>
        ) : (
          <ul className="top-list">
            {topProducts.map((p) => (
              <li key={p.id}>
                <Link to={`/dashboard/products/${p.id}/edit`} className="top-item">
                  {p.images?.[0] ? (
                    <img className="thumb sm" src={thumb(p.images[0], 120)} alt="" />
                  ) : (
                    <div className="thumb sm initial" style={{ background: colorFor(p.title) }} aria-hidden="true">
                      {p.title[0]}
                    </div>
                  )}
                  <span className="top-item-text">
                    <strong>{p.title}</strong>
                    <span className="meta num">{p.views || 0} {(p.views || 0) === 1 ? "view" : "views"}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
