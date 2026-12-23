import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api, getToken, setToken } from "../api.js";

const AuthContext = createContext(null);
const AUTH_ROUTES = new Set(["/login", "/signup", "/forgot-password", "/reset-password"]);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const locationRef = useRef(location);
  locationRef.current = location;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!getToken());
  const [shopLogo, setShopLogo] = useState(""); // sellers: their shop logo doubles as the profile picture
  const [authTransition, setAuthTransition] = useState(null); // { label, sublabel } shown right after login/signup
  const timerRef = useRef(null);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  // On 401 from an authenticated request, clear token & send the user to log in.
  useEffect(() => {
    const onUnauthorized = () => {
      if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
      setAuthTransition(null);
      setToken(null);
      setUser(null);
      setShopLogo("");
      const curPath = locationRef.current.pathname;
      if (!AUTH_ROUTES.has(curPath)) {
        navigate("/login", { replace: true, state: { from: curPath + locationRef.current.search } });
      }
    };
    window.addEventListener("yencon:unauthorized", onUnauthorized);
    return () => window.removeEventListener("yencon:unauthorized", onUnauthorized);
  }, [navigate]);

  // Restore the session on page load.
  useEffect(() => {
    if (!getToken()) return;
    api("/auth/me")
      .then((d) => setUser(d.user))
      .catch((e) => { if (e.status === 401 || e.status === 403) setToken(null); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (user?.role !== "vendor") { setShopLogo(""); return; }
    let live = true;
    api("/vendors/me").then((d) => live && setShopLogo(d.vendor?.logo || "")).catch(() => {});
    return () => { live = false; };
  }, [user?.id, user?.role]);

  const finish = (d) => { setToken(d.token); setUser(d.user); return d.user; };
  const showEntering = (nextUser) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setAuthTransition({
      label: nextUser?.role === "vendor" ? "Loading your shop…" : "Welcome to Yen Con",
      sublabel: "Getting everything ready for you",
    });
    timerRef.current = setTimeout(() => {
      setAuthTransition(null);
      timerRef.current = null;
    }, 1200);
  };

  const value = {
    user,
    loading,
    authTransition,
    shopLogo,
    setShopLogo,
    updateUser: (u) => setUser(u),
    login: async (login, password) => {
      const next = finish(await api("/auth/login", { method: "POST", body: { login, password } }));
      showEntering(next);
      return next;
    },
    signup: async (fields) => {
      const next = finish(await api("/auth/signup", { method: "POST", body: fields }));
      showEntering(next);
      return next;
    },
    changePassword: async (currentPassword, newPassword) =>
      finish(await api("/auth/change-password", { method: "POST", body: { currentPassword, newPassword } })),
    logout: () => {
      if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
      setAuthTransition(null);
      setToken(null);
      setUser(null);
    },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
