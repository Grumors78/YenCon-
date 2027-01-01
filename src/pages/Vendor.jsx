import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { ProductGridSkeleton, ShopHeadSkeleton } from "../components/Skeletons.jsx";
import { colorFor, thumb } from "../lib.js";
import { Icon } from "../icons.jsx";
import { useFetch } from "../useFetch.js";
import ShareButton from "../components/ShareButton.jsx";
import { usePageSeo } from "../seo.js";

export default function Vendor() {
  const { id } = useParams();
  const shop = useFetch(`/vendors/${id}`);
  const prods = useFetch(`/products?vendor=${id}&limit=40`);
  const v = shop.data?.vendor;

  const vendorReady = !shop.loading && !shop.error && Boolean(v);
  const seoTown = vendorReady ? v.town?.trim() || "" : "";
  usePageSeo(
    vendorReady
      ? {
          title: `${v.shop}${seoTown ? ` in ${seoTown}` : ""} | Yen Con`,
          description: `Shop products and services from ${v.shop}${seoTown ? ` in ${seoTown}` : ""}, Bayelsa State on Yen Con.`,
        }
      : { noindex: !shop.loading && (Boolean(shop.error) || !v) }
  );

  if (shop.loading) {
    return (
      <main className="wrap detail">
        <ShopHeadSkeleton />
        <ProductGridSkeleton count={4} />
      </main>
    );
  }
  if (shop.error || !v) {
    return (
      <main className="wrap empty">
        <h1>Shop not found</h1>
        <Link className="btn" to="/">Back to home</Link>
      </main>
    );
  }

  const items = prods.data?.items || [];
  const text = encodeURIComponent(`Hi ${v.shop}, I found your shop on Yen Con.`);
  const shopLocation = [v.area?.trim(), v.town?.trim()].filter(Boolean).join(", ");
  const callNumber = v.callNumber?.trim() || "";
  const callHref = callNumber.replace(/[^0-9+]/g, "");

  return (
    <main className="wrap detail">
      <section className="shop-head">
        <div className="shop-head-main">
          <div className="shop-id">
            {v.logo ? (
              <img className="logo-preview" src={thumb(v.logo, 140)} alt="" />
            ) : (
              <div className="shop-logo" style={{ background: colorFor(v.shop) }} aria-hidden="true">
                {v.shop[0]}
              </div>
            )}
            <div className="shop-id-text">
              <h1>{v.shop}</h1>
              {v.verified && (
                <span className="vtag">
                  <Icon name="check" size={14} /> Verified seller
                </span>
              )}
              <p className="meta loc num">
                <Icon name="pin" size={14} /> {shopLocation}
                {!prods.loading && ` · ${items.length} ${items.length === 1 ? "product" : "products"}`}
              </p>
            </div>
          </div>
          {v.description && <p className="shop-desc">{v.description}</p>}
        </div>
        <div className="shop-head-actions">
          <a className="btn wa shop-wa-btn" href={`https://wa.me/${v.whatsapp}?text=${text}`} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" size={18} /> Chat with seller
          </a>
          {callNumber && callHref && (
            <a className="btn ghost shop-share-btn shop-call-action" href={`tel:${callHref}`}>
              <Icon name="phone" size={18} /> Call
            </a>
          )}
          <ShareButton
            type="shop"
            id={v.id}
            title={v.shop}
            text={`Check out ${v.shop} on Yen Con`}
            label="Share shop"
            className="btn ghost shop-share-btn"
            size={18}
          />
        </div>
      </section>

      <h2 className="section-title">Products from {v.shop}</h2>
      {prods.loading ? (
        <ProductGridSkeleton count={4} />
      ) : items.length === 0 ? (
        <div className="empty">
          <h3>No products yet</h3>
          <p>{v.shop} has not listed any products yet.</p>
        </div>
      ) : (
        <div className="grid">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  );
}
