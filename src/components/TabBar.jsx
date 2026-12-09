import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Icon } from "../icons.jsx";
import { isMainPage } from "../nav.js";

const TABS = [
  { to: "/", label: "Home", icon: "home", end: true },
  { to: "/categories", label: "Categories", icon: "categories" },
  { to: "/ads", label: "Ads", icon: "ads" },
  { to: "/sell", label: "Sell", icon: "sell" },
];

// The bottom navigation bar, like most phone apps. It only shows on the four main pages; every other page has a back arrow instead.
export default function TabBar() {
  const { pathname } = useLocation();
  const show = isMainPage(pathname);

  useEffect(() => {
    document.body.classList.toggle("has-tabbar", show);
    return () => document.body.classList.remove("has-tabbar");
  }, [show]);

  if (!show) return null;
  return (
    <nav className="tabbar" aria-label="Main">
      <ul>
        {TABS.map((t) => (
          <li key={t.to}>
            <NavLink to={t.to} end={t.end} className={({ isActive }) => (isActive ? "active" : "")}>
              <span className="tab-pill"><Icon name={t.icon} size={22} /></span>
              <span>{t.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
