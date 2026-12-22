import { useCallback, useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { api } from "../api.js";
import CartLoader from "../components/CartLoader.jsx";
import { Icon } from "../icons.jsx";

export default function DashboardLayout({ onShopLoaded }) {
  const [shop, setShop] = useState(undefined); // undefined = still loading, null = no shop yet
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const [s, p] = await Promise.all([api("/vendors/me"), api("/products/mine")]);
      setShop(s.vendor);
      onShopLoaded?.(s.vendor?.id || null);
      setItems(p.items);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, [onShopLoaded]);
  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    document.body.classList.add("has-dashnav");
    return () => document.body.classList.remove("has-dashnav");
  }, []);

  const links = [
    ["/dashboard", "Overview", "chart"],
    ["/dashboard/products", "Products", "box"],
    ["/dashboard/products/new", "Add", "sell"],
    ["/dashboard/profile", "Shop", "store"],
  ];

  return (
    <div className="dash">
      <section className="dash-main">
        {error ? (
          <div className="empty"><h3>Could not load your shop</h3><p>{error}</p><button className="btn" onClick={load}>Try again</button></div>
        ) : shop === undefined ? (
          <CartLoader label="Loading your shop…" />
        ) : (
          <Outlet context={{ shop, items, reload: load }} />
        )}
      </section>
      <nav className="dash-nav" aria-label="Vendor dashboard">
        {links.map(([to, label, icon]) => (
          <NavLink key={to} to={to} end={to === "/dashboard" || to === "/dashboard/products/new" || to === "/dashboard/profile" || to === "/dashboard/products"}>
            <span className="tab-pill"><Icon name={icon} size={21} /></span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
