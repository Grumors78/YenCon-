import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { ProductDetailSkeleton } from "../components/Skeletons.jsx";
import { naira, colorFor, thumb, CONDITION_LABELS, DELIVERY_LABELS } from "../lib.js";
import { useFetch } from "../useFetch.js";
import { Icon } from "../icons.jsx";
import SaveButton from "../components/SaveButton.jsx";
import ShareButton from "../components/ShareButton.jsx";
import { usePageSeo } from "../seo.js";

export default function Product() {
  const { id } = useParams();
  const { data, error, loading } = useFetch(`/products/${id}`);
  const product = data?.product;
  const related = useFetch(product ? `/products?category=${encodeURIComponent(product.category)}&limit=5` : null);
  const [pic, setPic] = useState(0);
  useEffect(() => setPic(0), [id]);

  const productReady = !loading && !error && Boolean(product);
  const seoPrice = productReady ? naira(product.price) : "";
  const seoShop = productReady ? product.vendor?.shop || "" : "";
  const seoTown = productReady ? product.vendor?.town?.trim() || "" : "";
  usePageSeo(
    productReady
      ? {
          title: `${product.title} - ${seoPrice}${seoShop ? ` | ${seoShop}` : ""} | Yen Con`,
          description: `Buy ${product.title} for ${seoPrice}${seoShop ? ` from ${seoShop}` : ""}${seoTown ? ` in ${seoTown}` : ""}, Bayelsa State on Yen Con.`,
        }
      : { noindex: !loading && (Boolean(error) || !product) }
  );

  if (loading) return <ProductDetailSkeleton />;
  if (error || !product) {
    return (
      <main className="wrap empty">
        <h1>Product not found</h1>
        <p>{error || "It may have been removed by the vendor."}</p>
        <Link className="btn" to="/">Back to home</Link>
      </main>
    );
  }

  const v = product.vendor;
  const text = encodeURIComponent(`Hi ${v.shop}, I saw "${product.title}" on Yen Con. Is it available?`);
  const more = (related.data?.items || []).filter((p) => p.id !== product.id).slice(0, 4);
  const conditionLabel = CONDITION_LABELS[product.condition] || "";
  const deliveryLabel = DELIVERY_LABELS[product.delivery] || "";
  const specs = [
    ["Condition", conditionLabel],
    ["Brand", product.brand?.trim()],
    ["Subcategory", product.subcategory?.trim()],
    ["Delivery", deliveryLabel],
  ].filter(([, val]) => Boolean(val));
  const shopLocation = [v.area?.trim(), v.town?.trim()].filter(Boolean).join(", ");
  const callNumber = v.callNumber?.trim() || "";
  const callHref = callNumber.replace(/[^0-9+]/g, "");

  return (
    <main className="wrap detail product-page">
      <div className="detail-grid">
        <div className="detail-gallery">
          <div className="detail-img" style={{ background: colorFor(product.title) }}>
            {product.images[pic] ? <img src={thumb(product.images[pic], 900)} alt={product.title} /> : <span aria-hidden="true">{product.title[0]}</span>}
            <SaveButton id={product.id} className="save-btn big" size={22} />
          </div>
          {product.images.length > 1 && (
            <div className="thumbs">
              {product.images.map((u, i) => (
                <button key={u} className={i === pic ? "on" : ""} onClick={() => setPic(i)} aria-label={`Photo ${i + 1}`}>
                  <img src={thumb(u, 120)} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="detail-info">
          <h1>{product.title}</h1>
          <div className="price-row">
            <p className="price big num">{naira(product.price)}</p>
            {product.priceType === "negotiable" && <span className="price-note">Negotiable</span>}
          </div>
          <div className="tags">
            <span className="pill">{product.category}</span>
            {product.subcategory?.trim() && <span className="pill pill-muted">{product.subcategory}</span>}
            {product.soldOut ? <span className="pill bad">Sold out</span> : <span className="pill ok">In stock</span>}
          </div>
          {product.description && (
            <section className="about">
              <h2>About this item</h2>
              <p>{product.description}</p>
            </section>
          )}
          {specs.length > 0 && (
            <dl className="detail-specs">
              {specs.map(([label, val]) => (
                <div key={label} className="spec-item">
                  <dt>{label}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="shop-card">
            <Link to={`/vendor/${v.id}`} className="shop-card-main">
              {v.logo ? <img className="logo-preview" src={thumb(v.logo, 120)} alt="" /> : <div className="shop-logo" aria-hidden="true">{v.shop[0]}</div>}
              <span className="shop-card-text">
                <span className="shop-card-name">{v.shop}{v.verified && <span className="vtag"><Icon name="check" size={13} /> Verified</span>}</span>
                {shopLocation && <span className="meta loc"><Icon name="pin" size={13} /> {shopLocation}</span>}
              </span>
              <span className="chev"><Icon name="right" size={20} /></span>
            </Link>
            {callNumber && callHref && (
              <a className="act-pill shop-call-btn" href={`tel:${callHref}`}>
                <Icon name="phone" size={15} /> Call
              </a>
            )}
          </div>
          <p className="meta">Agree on price, delivery and payment directly with the vendor.</p>
          <div className="action-bar">
            <SaveButton id={product.id} className="save-btn" size={22} />
            <ShareButton
              type="product"
              id={product.id}
              title={product.title}
              text={`Check out "${product.title}" (${naira(product.price)}) on Yen Con`}
              iconOnly
              className="share-btn"
              size={20}
            />
            <a className="btn wa" href={`https://wa.me/${v.whatsapp}?text=${text}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={20} /> Chat on WhatsApp to order</a>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section className="detail-more">
          <div className="section-head">
            <h2 className="section-title">More in {product.category}</h2>
            <Link to={`/category/${encodeURIComponent(product.category)}`} className="section-link dt-only">
              <span>See all</span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <div className="grid">{more.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </main>
  );
}
