import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, getToken } from "../api.js";
import { useAuth } from "./AuthContext.jsx";

const NotificationsContext = createContext({ unread: 0, setUnread() {}, refresh() {} });

// Keeps the unread count for the red dot and badge up to date: on login, when the tab comes back into view, and every few minutes.
export function NotificationsProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [unread, setUnread] = useState(0);

  const refresh = useCallback(async () => {
    if (!getToken()) return;
    try { setUnread((await api("/notifications/unread-count")).unread); } catch { /* try again next time */ }
  }, []);

  useEffect(() => {
    if (!userId) { setUnread(0); return; }
    refresh();
    const check = () => { if (document.visibilityState === "visible") refresh(); };
    const timer = setInterval(check, 3 * 60 * 1000);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("focus", check);
    };
  }, [userId, refresh]);

  return <NotificationsContext.Provider value={{ unread, setUnread, refresh }}>{children}</NotificationsContext.Provider>;
}

export const useNotifications = () => useContext(NotificationsContext);
