import { Link, NavLink, useLocation } from "react-router-dom";
import { Icon } from "../icons.jsx";
import { useSaved } from "../context/SavedContext.jsx";

const MARKETPLACE_LINKS = [
  { to: "/", label: "Home", icon: "home", end: true },
  { to: "/categories", label: "Categories", icon: "categories" },
  { to: "/ads", label: "Ads", icon: "ads" },
  { to: "/sell", label: "Sell", icon: "sell" },
];

const DASHBOARD_LINKS = [
  { to: "/dashboard", label: "Overview", icon: "chart", end: true },
  { to: "/dashboard/products", label: "Products", icon: "box", end: true },
  { to: "/dashboard/products/new", label: "Add product", icon: "sell", end: true },
  { to: "/dashboard/profile", label: "Shop settings", icon: "store", end: true },
];

export default function DesktopSidebar({ collapsed, vendorShopId }) {
  const { pathname } = useLocation();
  const { ids } = useSaved();
  const isDashboard = pathname.startsWith("/dashboard");
  const links = isDashboard ? DASHBOARD_LINKS : MARKETPLACE_LINKS;

  return (
    <aside className={"dt-sidebar" + (collapsed ? " is-collapsed" : "")} aria-label="Sidebar navigation">
      <div className="dt-brand-row">
        <Link to="/" className="dt-brand-link" aria-label="Yen Con home" title={collapsed ? "Yen Con" : undefined}>
          {collapsed ? (
            <span className="dt-monogram" aria-hidden="true">Y</span>
          ) : (
            <span className="dt-wordmark">
              <span className="dt-wm-yen">Yen</span>
              <span className="dt-wm-con">Con</span>
            </span>
          )}
        </Link>
      </div>

      <nav className="dt-nav-group" aria-label={isDashboard ? "Seller dashboard" : "Marketplace"}>
        {!collapsed && (
          <div className="dt-nav-label">{isDashboard ? "Seller dashboard" : "Marketplace"}</div>
        )}
        <ul className="dt-nav-list">
          {links.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) => "dt-nav-item" + (isActive ? " active" : "")}
              >
                <Icon name={item.icon} size={20} className="dt-nav-ic" />
                {!collapsed && <span className="dt-nav-text">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="dt-sidebar-bottom">
        {isDashboard ? (
          <ul className="dt-nav-list">
            {vendorShopId && (
              <li>
                <Link
                  to={`/vendor/${vendorShopId}`}
                  title={collapsed ? "View public shop" : undefined}
                  aria-label={collapsed ? "View public shop" : undefined}
                  className="dt-nav-item dt-nav-muted"
                >
                  <Icon name="external" size={19} className="dt-nav-ic" />
                  {!collapsed && <span className="dt-nav-text">View public shop</span>}
                </Link>
              </li>
            )}
            <li>
              <Link
                to="/"
                title={collapsed ? "Back to marketplace" : undefined}
                aria-label={collapsed ? "Back to marketplace" : undefined}
                className="dt-nav-item dt-nav-muted"
              >
                <Icon name="back" size={19} className="dt-nav-ic" />
                {!collapsed && <span className="dt-nav-text">Marketplace</span>}
              </Link>
            </li>
          </ul>
        ) : (
          <ul className="dt-nav-list">
            <li>
              <NavLink
                to="/saved"
                title={collapsed ? "Saved items" : undefined}
                aria-label={collapsed ? "Saved items" : undefined}
                className={({ isActive }) => "dt-nav-item dt-nav-muted" + (isActive ? " active" : "")}
              >
                <Icon name="heart" size={19} className="dt-nav-ic" />
                {!collapsed && (
                  <span className="dt-nav-text">
                    Saved items
                    {ids.length > 0 && <span className="dt-nav-count num">{ids.length}</span>}
                  </span>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/support"
                title={collapsed ? "Help & support" : undefined}
                aria-label={collapsed ? "Help & support" : undefined}
                className={({ isActive }) => "dt-nav-item dt-nav-muted" + (isActive ? " active" : "")}
              >
                <Icon name="help" size={19} className="dt-nav-ic" />
                {!collapsed && <span className="dt-nav-text">Help &amp; support</span>}
              </NavLink>
            </li>
          </ul>
        )}
      </div>
    </aside>
  );
}
