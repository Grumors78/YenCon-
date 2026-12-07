import { useEffect, useState } from "react";

// Grey placeholder shapes shown while data loads. They match the real cards, so nothing jumps when the products arrive.

// On the free hosting plan the server sleeps when nobody has used it for a while and takes up to a minute to wake.
function SlowNote() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(t);
  }, []);
  return slow ? <p className="skel-note">Waking up the server. The first visit can take up to a minute.</p> : null;
}

export function ProductCardSkeleton() {
  return (
    <div className="pcard skel-card" aria-hidden="true">
      <div className="pimg skel" />
      <div className="pbody">
        <span className="skel skel-line" style={{ width: "82%" }} />
        <span className="skel skel-line" style={{ width: "38%" }} />
        <span className="skel skel-line sm" style={{ width: "64%" }} />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div role="status" aria-label="Loading products">
      <SlowNote />
      <div className="grid">
        {Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} />)}
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <main className="wrap detail" role="status" aria-label="Loading product">
      <span className="skel skel-line" style={{ width: 140, marginBottom: 14 }} />
      <div className="detail-grid">
        <div className="detail-img skel" />
        <div className="detail-info">
          <span className="skel skel-line lg" style={{ width: "72%" }} />
          <span className="skel skel-line lg" style={{ width: "30%" }} />
          <span className="skel skel-line" style={{ width: "100%" }} />
          <span className="skel skel-line" style={{ width: "88%" }} />
          <span className="skel skel-btn" />
        </div>
      </div>
      <SlowNote />
    </main>
  );
}

export function ShopHeadSkeleton() {
  return <div className="skel skel-head" aria-hidden="true" />;
}
