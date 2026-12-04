import { Link, Navigate, useNavigate } from "react-router-dom";
import ShopForm from "../components/ShopForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

// The Sell tab. Everyone has the same kind of account, and opening a shop is what makes you a seller.
export default function Sell() {
  const { user, loading, updateUser, setShopLogo } = useAuth();
  const navigate = useNavigate();

  if (loading) return <main className="wrap page-pad"><p className="state">Loading…</p></main>;

  if (!user) {
    return (
      <main className="wrap page-pad sell">
        <h1>Sell on Yen Con</h1>
        <p className="meta">Reach buyers in your state. Set up a free shop, add your products with photos, and let buyers chat with you on WhatsApp.</p>
        <div className="profile-actions">
          <Link className="btn" to="/login" state={{ from: "/sell" }}>Log in</Link>
          <Link className="btn ghost" to="/signup" state={{ from: "/sell" }}>Create account</Link>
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
      <h1>Start selling</h1>
      <p className="meta">Tell buyers about your shop. You can change all of this later.</p>
      <ShopForm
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
