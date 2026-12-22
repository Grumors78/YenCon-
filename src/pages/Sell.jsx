import { Link, Navigate, useNavigate } from "react-router-dom";
import ShopForm from "../components/ShopForm.jsx";
import HeroBagArt from "../components/HeroBagArt.jsx";
import { Icon } from "../icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";

// The Sell tab. Everyone has the same kind of account, and opening a shop is what makes you a seller.
export default function Sell() {
  const { user, loading, updateUser, setShopLogo } = useAuth();
  const navigate = useNavigate();

  if (loading) return <main className="wrap page-pad"><p className="state">Loading…</p></main>;

  if (!user) {
    return (
      <main className="sell-landing">
        <section className="sell-hero">
          <div className="wrap sell-hero-inner">
            <div className="sell-hero-copy">
              <div className="sell-ic" aria-hidden="true">
                <Icon name="store" size={28} />
              </div>
              <h1>Sell on Yen Con</h1>
              <p>Open a free shop and reach buyers across your state. They contact you directly on WhatsApp.</p>
              <div className="sell-actions sell-actions-inline">
                <Link className="btn sell-btn-light" to="/signup" state={{ from: "/sell" }}>Create a free account</Link>
                <Link className="btn sell-btn-outline" to="/login" state={{ from: "/sell" }}>I already have an account</Link>
              </div>
            </div>
            <HeroBagArt />
          </div>
        </section>
        <div className="wrap sell-body">
          <ul className="perks">
            <li className="perk">
              <span className="perk-ic" aria-hidden="true"><Icon name="plus" size={20} /></span>
              <span><strong>Set up in minutes</strong><span>Add your shop details and your first product.</span></span>
            </li>
            <li className="perk">
              <span className="perk-ic" aria-hidden="true"><Icon name="chat" size={20} /></span>
              <span><strong>Chat on WhatsApp</strong><span>Customers message you straight from your listing.</span></span>
            </li>
            <li className="perk">
              <span className="perk-ic" aria-hidden="true"><Icon name="shield" size={20} /></span>
              <span><strong>Get verified</strong><span>A verified badge builds trust with new buyers.</span></span>
            </li>
          </ul>
          <div className="sell-actions sell-actions-mobile">
            <Link className="btn" to="/signup" state={{ from: "/sell" }}>Create a free account</Link>
            <Link className="btn ghost" to="/login" state={{ from: "/sell" }}>I already have an account</Link>
          </div>
        </div>
      </main>
    );
  }

  if (user.role === "vendor") return <Navigate to="/dashboard" replace />;

  if (user.role !== "customer") {
    return (
      <main className="wrap page-pad sell">
        <h1>Sell on Yen Con</h1>
        <p className="meta">Admin accounts can't sell. Use a regular account to open a shop.</p>
      </main>
    );
  }

  return (
    <main className="wrap page-pad sell">
      <div className="dash-head sell-head">
        <h1>Start selling</h1>
        <p className="meta">Tell buyers about your shop. You can change all of this later.</p>
      </div>
      <ShopForm
        splitDesktop
        submitLabel="Open my shop"
        onSaved={(res, logoUrl) => {
          updateUser(res.user);
          setShopLogo(logoUrl);
          navigate("/dashboard/products/new", { replace: true });
        }}
      />
    </main>
  );
}
