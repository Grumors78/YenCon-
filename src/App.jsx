import { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation, useNavigationType } from "react-router-dom";
import Header from "./components/Header.jsx";
import TabBar from "./components/TabBar.jsx";
import DesktopSidebar from "./components/DesktopSidebar.jsx";
import DesktopTopBar from "./components/DesktopTopBar.jsx";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import Vendor from "./pages/Vendor.jsx";
import Auth from "./pages/Auth.jsx";
import Saved from "./pages/Saved.jsx";
import Notifications from "./pages/Notifications.jsx";
import Support from "./pages/Support.jsx";
import Categories from "./pages/Categories.jsx";
import Category from "./pages/Category.jsx";
import Search from "./pages/Search.jsx";
import Ads from "./pages/Ads.jsx";
import Sell from "./pages/Sell.jsx";
import Account from "./pages/Account.jsx";
import AccountPassword from "./pages/AccountPassword.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import DashboardLayout from "./pages/DashboardLayout.jsx";
import DashOverview from "./pages/DashOverview.jsx";
import DashProducts from "./pages/DashProducts.jsx";
import DashAddProduct from "./pages/DashAddProduct.jsx";
import DashProfile from "./pages/DashProfile.jsx";
import { SavedProvider } from "./context/SavedContext.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { NotificationsProvider } from "./context/NotificationsContext.jsx";
import RequireRole from "./components/RequireRole.jsx";
import CartLoader from "./components/CartLoader.jsx";
import { NoIndex, usePageSeo } from "./seo.js";

const SIDEBAR_KEY = "yencon.sidebarCollapsed";

function AuthTransitionOverlay() {
  const { authTransition } = useAuth();
  if (!authTransition) return null;
  return <CartLoader overlay label={authTransition.label} sublabel={authTransition.sublabel} />;
}

function NotFound() {
  usePageSeo({ noindex: true });
  return (
    <main className="wrap empty">
      <h1>Page not found</h1>
      <p>This page is not built yet or the link is wrong.</p>
      <Link className="btn" to="/">Back to home</Link>
    </main>
  );
}

// A new page opens at the top. (Going back keeps the browser's own scroll position.)
function ScrollToTop() {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => { if (type !== "POP") window.scrollTo(0, 0); }, [pathname, type]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try { return window.localStorage.getItem(SIDEBAR_KEY) === "1"; } catch { return false; }
  });
  const [vendorShopId, setVendorShopId] = useState(null);

  useEffect(() => {
    try { window.localStorage.setItem(SIDEBAR_KEY, sidebarCollapsed ? "1" : "0"); } catch {}
  }, [sidebarCollapsed]);

  const normalized = pathname.replace(/\/+$/, "") || "/";
  const isDashboard = normalized.startsWith("/dashboard");

  return (
    <div className={"app-shell" + (sidebarCollapsed ? " is-collapsed" : "") + (isDashboard ? " is-dashboard" : "")}>
      <ScrollToTop />
      <DesktopSidebar collapsed={sidebarCollapsed} vendorShopId={vendorShopId} />
      <div className="app-content">
        <DesktopTopBar
          collapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((v) => !v)}
        />
        <Header />
        <div className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/vendor/:id" element={<Vendor />} />
            <Route path="/saved" element={<NoIndex><Saved /></NoIndex>} />
            <Route path="/notifications" element={<NoIndex><RequireRole roles={["customer", "vendor", "admin"]}><Notifications /></RequireRole></NoIndex>} />
            <Route path="/support" element={<Support />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/category/:name" element={<Category />} />
            <Route path="/ads" element={<Ads />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/account" element={<NoIndex><Account /></NoIndex>} />
            <Route path="/account/password" element={<NoIndex><RequireRole roles={["customer", "vendor", "admin"]}><AccountPassword /></RequireRole></NoIndex>} />
            <Route path="/login" element={<NoIndex><Auth mode="login" /></NoIndex>} />
            <Route path="/signup" element={<NoIndex><Auth mode="signup" /></NoIndex>} />
            <Route path="/forgot-password" element={<NoIndex><ForgotPassword /></NoIndex>} />
            <Route path="/reset-password" element={<NoIndex><ResetPassword /></NoIndex>} />
            <Route
              path="/dashboard"
              element={
                <NoIndex>
                  <RequireRole roles={["vendor"]} fallback="/sell">
                    <DashboardLayout onShopLoaded={setVendorShopId} />
                  </RequireRole>
                </NoIndex>
              }
            >
              <Route index element={<DashOverview />} />
              <Route path="products" element={<DashProducts />} />
              <Route path="products/new" element={<DashAddProduct />} />
              <Route path="products/:id/edit" element={<DashAddProduct />} />
              <Route path="profile" element={<DashProfile />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <TabBar />
      </div>
      <AuthTransitionOverlay />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SavedProvider>
        <NotificationsProvider>
          <AppShell />
        </NotificationsProvider>
      </SavedProvider>
    </AuthProvider>
  );
}
