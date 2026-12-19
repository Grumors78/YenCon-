import { Link } from "react-router-dom";
import { naira, colorFor, thumb } from "../lib.js";
import { Icon } from "../icons.jsx";
import SaveButton from "./SaveButton.jsx";

export default function ProductCard({ product, badge }) {
  const v = product.vendor;
  const photo = product.images[0];
  return (
    <div className={"pcard" + (product.soldOut ? " sold" : "")}>
      <Link to={`/product/${product.id}`} className="pcard-link">
        <div className="pimg" style={{ background: colorFor(product.title) }}>
          {photo ? <img src={thumb(photo, 400)} alt={product.title} loading="lazy" /> : <span aria-hidden="true">{product.title[0]}</span>}
        </div>
        <div className="pbody">
          <h3>{product.title}</h3>
          <span className="price num">{naira(product.price)}</span>
          {badge && <span className="tag ad">{badge}</span>}
          {product.soldOut && <span className="tag">Sold out</span>}
          {v && <span className="meta shop-line">{v.shop} · {v.town}</span>}
          {v?.verified && <span className="vtag"><Icon name="check" size={12} /> Verified</span>}
        </div>
      </Link>
      <SaveButton id={product.id} />
    </div>
  );
}
