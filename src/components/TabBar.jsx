import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Icon } from "../icons.jsx";

const TABS = [
  { to: "/", label: "Home", icon: "home", end: true },
  { to: "/categories", label: "Categories", icon: "categories", also: "/category/" },
  { to: "/ads", label: "Ads", icon: "ads" },
  { to: "/account", label: "Profile", icon: "profile" },
];

// The bottom navigation bar, like most phone apps. The seller dashboard has its own bar, so it hides there.
export default function TabBar() {
  const { pathname } = useLocation();
  const show = !pathname.startsWith("/dashboard");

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
            <NavLink to={t.to} end={t.end} className={({ isActive }) => (isActive || (t.also && pathname.startsWith(t.also)) ? "active" : "")}>
              <Icon name={t.icon} />
              <span>{t.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
