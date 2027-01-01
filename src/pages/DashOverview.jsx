import { Link, useOutletContext } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import { Icon } from "../icons.jsx";
import { naira, colorFor, thumb } from "../lib.js";
import ShareButton, { ShareLinkBox } from "../components/ShareButton.jsx";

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

  const inStockCount = items.filter((p) => !p.soldOut && !p.hidden).length;
  const soldOutCount = items.filter((p) => p.soldOut).length;
  const promotedCount = items.filter((p) => p.promoted).length;
  const recentProducts = [...items]
    .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
    .slice(0, 3);

  return (
    <>
      <div className="dash-topbar-row">
        <div className="dash-head">
          <div className="inline-page-head">
            <BackButton />
            <h1>Seller dashboard</h1>
          </div>
          <p className="meta dash-sub">{shop.shop}{shop.verified ? " · Verified" : ""}</p>
        </div>
        <Link className="btn dash-primary-cta" to="/dashboard/products/new">
          Add a product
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
          <strong className="num">{inStockCount}</strong>
          <span>In stock</span>
        </div>
        <div className="stat">
          <strong className="num">{soldOutCount}</strong>
          <span>Sold out</span>
        </div>
        <div className="stat">
          <strong className="num">{promotedCount}</strong>
          <span>Promoted</span>
        </div>
      </div>

      <section className="top-products">
        <h2 className="section-title">Top products</h2>
        {recentProducts.length === 0 ? (
          <div className="dash-empty-card">
            <p className="meta">Your products will appear here once you list items.</p>
          </div>
        ) : (
          <ul className="top-list">
            {recentProducts.map((p) => {
              const statusClass = p.hidden ? "hidden" : p.soldOut ? "out" : "ok";
              const statusLabel = p.hidden ? "Hidden by Yen Con" : p.soldOut ? "Sold out" : "In stock";
              return (
                <li key={p.id} className="top-item-row">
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
                      <span className="meta num">
                        {naira(p.price)} · <span className={`status ${statusClass}`}>{statusLabel}</span>
                      </span>
                    </span>
                  </Link>
                  <ShareButton
                    type="product"
                    id={p.id}
                    title={p.title}
                    text={`Check out "${p.title}" (${naira(p.price)}) on Yen Con`}
                    label="Share"
                    className="act-pill act-share"
                    size={14}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <ShareLinkBox
        type="shop"
        id={shop.id}
        title={shop.shop}
        description="Share this link on WhatsApp or social media so buyers can jump straight to your shop."
        previewTo={`/vendor/${shop.id}`}
      />
    </>
  );
}
