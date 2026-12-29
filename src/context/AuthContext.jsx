import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api, getToken, setToken } from "../api.js";

const AuthContext = createContext(null);
const AUTH_ROUTES = new Set(["/login", "/signup", "/forgot-password", "/reset-password"]);
const IDLE_KEY = "yencon-seen";
const IDLE_LIMIT = 30 * 60 * 1000;
const IDLE_CHECK_MS = 30 * 1000;

function readSeen() {
  try {
    const n = Number(localStorage.getItem(IDLE_KEY));
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

function writeSeen(ts = Date.now()) {
  try { localStorage.setItem(IDLE_KEY, String(ts)); } catch { /* storage unavailable */ }
}

function clearSeen() {
  try { localStorage.removeItem(IDLE_KEY); } catch { /* storage unavailable */ }
}

function isIdleExpired() {
  const last = readSeen();
  return last > 0 && Date.now() - last >= IDLE_LIMIT;
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const locationRef = useRef(location);
  locationRef.current = location;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!getToken() && !isIdleExpired());
  const [shopLogo, setShopLogo] = useState(""); // sellers: their shop logo doubles as the profile picture
  const [authTransition, setAuthTransition] = useState(null); // { label, sublabel } shown right after login/signup
  const timerRef = useRef(null);
  const lastWriteRef = useRef(0);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  // On 401 from an authenticated request (or idle timeout), clear token & send the user to log in.
  useEffect(() => {
    const onUnauthorized = () => {
      if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
      setAuthTransition(null);
      setToken(null);
      clearSeen();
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

  // Restore the session on page load, clearing expired tokens before calling /auth/me.
  useEffect(() => {
    if (!getToken()) return;
    if (isIdleExpired()) {
      setToken(null);
      clearSeen();
      setLoading(false);
      return;
    }
    const now = Date.now();
    writeSeen(now);
    lastWriteRef.current = now;
    api("/auth/me")
      .then((d) => setUser(d.user))
      .catch((e) => {
        if (e.status === 401 || e.status === 403) {
          setToken(null);
          clearSeen();
        }
      })
      .finally(() => setLoading(false));
  }, []);

  // Monitor inactivity while signed in.
  useEffect(() => {
    if (!user) return;
    const checkExpiry = () => {
      if (!getToken()) return false;
      if (isIdleExpired()) {
        window.dispatchEvent(new Event("yencon:unauthorized"));
        return true;
      }
      return false;
    };
    const onActivity = () => {
      if (checkExpiry()) return;
      const now = Date.now();
      if (now - lastWriteRef.current >= 1000) {
        writeSeen(now);
        lastWriteRef.current = now;
      }
    };
    const onVisibility = () => {
      if (checkExpiry()) return;
      const now = Date.now();
      writeSeen(now);
      lastWriteRef.current = now;
    };

    const interval = setInterval(checkExpiry, IDLE_CHECK_MS);
    window.addEventListener("pointerdown", onActivity, { passive: true });
    window.addEventListener("keydown", onActivity);
    window.addEventListener("scroll", onActivity, { passive: true, capture: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      clearInterval(interval);
      window.removeEventListener("pointerdown", onActivity);
      window.removeEventListener("keydown", onActivity);
      window.removeEventListener("scroll", onActivity, { capture: true });
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [user]);

  useEffect(() => {
    if (user?.role !== "vendor") { setShopLogo(""); return; }
    let live = true;
    api("/vendors/me").then((d) => live && setShopLogo(d.vendor?.logo || "")).catch(() => {});
    return () => { live = false; };
  }, [user?.id, user?.role]);

  const finish = (d) => {
    setToken(d.token);
    const now = Date.now();
    writeSeen(now);
    lastWriteRef.current = now;
    setUser(d.user);
    return d.user;
  };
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
      clearSeen();
      setUser(null);
    },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
