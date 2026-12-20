import { useEffect } from "react";
import { Routes, Route, Link, useLocation, useNavigationType } from "react-router-dom";
import Header from "./components/Header.jsx";
import TabBar from "./components/TabBar.jsx";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import Vendor from "./pages/Vendor.jsx";
import Auth from "./pages/Auth.jsx";
import Saved from "./pages/Saved.jsx";
import Notifications from "./pages/Notifications.jsx";
import Support from "./pages/Support.jsx";
import Categories from "./pages/Categories.jsx";
import Category from "./pages/Category.jsx";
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

function AuthTransitionOverlay() {
  const { authTransition } = useAuth();
  if (!authTransition) return null;
  return <CartLoader overlay label={authTransition.label} sublabel={authTransition.sublabel} />;
}

function NotFound() {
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

export default function App() {
  return (
    <AuthProvider>
    <SavedProvider>
    <NotificationsProvider>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/vendor/:id" element={<Vendor />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/notifications" element={<RequireRole roles={["customer", "vendor", "admin"]}><Notifications /></RequireRole>} />
        <Route path="/support" element={<Support />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:name" element={<Category />} />
        <Route path="/ads" element={<Ads />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/account" element={<Account />} />
        <Route path="/account/password" element={<RequireRole roles={["customer", "vendor", "admin"]}><AccountPassword /></RequireRole>} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<RequireRole roles={["vendor"]} fallback="/sell"><DashboardLayout /></RequireRole>}>
          <Route index element={<DashOverview />} />
          <Route path="products" element={<DashProducts />} />
          <Route path="products/new" element={<DashAddProduct />} />
          <Route path="products/:id/edit" element={<DashAddProduct />} />
          <Route path="profile" element={<DashProfile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <TabBar />
      <AuthTransitionOverlay />
    </NotificationsProvider>
    </SavedProvider>
    </AuthProvider>
  );
}
