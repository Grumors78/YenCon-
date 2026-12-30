import { Link, useLocation } from "react-router-dom";
import Avatar from "./Avatar.jsx";
import { Icon } from "../icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotifications } from "../context/NotificationsContext.jsx";

function getBreadcrumbs(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") return [{ label: "Marketplace", to: "/" }, { label: "Home" }];
  if (path === "/search") return [{ label: "Marketplace", to: "/" }, { label: "Search" }];
  if (path === "/categories") return [{ label: "Marketplace", to: "/" }, { label: "Categories" }];
  if (path.startsWith("/category/")) {
    const name = decodeURIComponent(path.slice("/category/".length));
    return [
      { label: "Marketplace", to: "/" },
      { label: "Categories", to: "/categories" },
      { label: name },
    ];
  }
  if (path.startsWith("/product/")) return [{ label: "Marketplace", to: "/" }, { label: "Product" }];
  if (path.startsWith("/vendor/")) return [{ label: "Marketplace", to: "/" }, { label: "Shop" }];
  if (path === "/ads") return [{ label: "Marketplace", to: "/" }, { label: "Ads" }];
  if (path === "/sell") return [{ label: "Marketplace", to: "/" }, { label: "Sell" }];
  if (path === "/saved") return [{ label: "Marketplace", to: "/" }, { label: "Saved items" }];
  if (path === "/support") return [{ label: "Marketplace", to: "/" }, { label: "Help & support" }];
  if (path === "/account") return [{ label: "Marketplace", to: "/" }, { label: "Account" }];
  if (path === "/account/password") {
    return [
      { label: "Account", to: "/account" },
      { label: "Change password" },
    ];
  }
  if (path === "/notifications") {
    return [
      { label: "Account", to: "/account" },
      { label: "Notifications" },
    ];
  }
  if (path === "/login") return [{ label: "Marketplace", to: "/" }, { label: "Log in" }];
  if (path === "/signup") return [{ label: "Marketplace", to: "/" }, { label: "Create account" }];
  if (path === "/forgot-password") return [{ label: "Account", to: "/login" }, { label: "Forgot password" }];
  if (path === "/reset-password") return [{ label: "Account", to: "/login" }, { label: "Reset password" }];

  if (path === "/dashboard") return [{ label: "Seller dashboard", to: "/dashboard" }, { label: "Overview" }];
  if (path === "/dashboard/products") return [{ label: "Seller dashboard", to: "/dashboard" }, { label: "Products" }];
  if (path === "/dashboard/products/new") return [{ label: "Seller dashboard", to: "/dashboard" }, { label: "Add product" }];
  if (path.endsWith("/edit")) return [{ label: "Seller dashboard", to: "/dashboard" }, { label: "Products", to: "/dashboard/products" }, { label: "Edit product" }];
  if (path === "/dashboard/profile") return [{ label: "Seller dashboard", to: "/dashboard" }, { label: "Shop settings" }];

  return [{ label: "Marketplace", to: "/" }, { label: "Page" }];
}

export default function DesktopTopBar({ collapsed, onToggleSidebar }) {
  const { pathname } = useLocation();
  const { user, shopLogo } = useAuth();
  const { unread } = useNotifications();
  const crumbs = getBreadcrumbs(pathname);

  return (
    <header className="dt-topbar">
      <div className="dt-topbar-left">
        <button
          type="button"
          className="dt-toggle-btn"
          onClick={onToggleSidebar}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Icon name={collapsed ? "sidebarExpand" : "sidebarCollapse"} size={18} />
        </button>

        <nav className="dt-crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <span key={`${c.label}-${idx}`} className="dt-crumb-item">
                {idx > 0 && <span className="dt-crumb-sep" aria-hidden="true">/</span>}
                {isLast || !c.to ? (
                  <span className="dt-crumb-current" aria-current={isLast ? "page" : undefined}>{c.label}</span>
                ) : (
                  <Link to={c.to} className="dt-crumb-link">{c.label}</Link>
                )}
              </span>
            );
          })}
        </nav>
      </div>

      <div className="dt-topbar-right">
        <Link
          to="/account"
          className="avatar-link dt-avatar-link"
          aria-label={user ? `Account (${user.name})` : "Log in or view account"}
          title={user ? user.name : "Account"}
        >
          <Avatar user={user} logo={shopLogo} />
          {unread > 0 && <span className="dot" aria-hidden="true" />}
        </Link>
      </div>
    </header>
  );
}
