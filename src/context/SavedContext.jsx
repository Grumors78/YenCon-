import { createContext, useContext, useEffect, useState } from "react";
import { api, getToken } from "../api.js";
import { useAuth } from "./AuthContext.jsx";

const SavedContext = createContext(null);
const KEY = "yencon-saved"; // saves made while logged out; they live on this device only

const readGuest = () => {
  try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; }
};
const writeGuest = (ids) => {
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* storage unavailable */ }
};

// Logged-in people: saves are kept on their account, so they follow them to every device.
// Logged-out visitors: saves stay on this device, and join the account when they log in.
export function SavedProvider({ children }) {
  const { user, loading } = useAuth();
  const userId = user?.id;
  const [ids, setIds] = useState(() => (getToken() ? [] : readGuest())); // newest first
  const [ready, setReady] = useState(() => !getToken()); // false while the account's list is still loading

  useEffect(() => {
    if (loading) return;
    if (!userId) { setIds(readGuest()); setReady(true); return; }
    let live = true;
    const guest = readGuest();
    api("/saved/merge", { method: "POST", body: { ids: guest } }) // adds the guest saves, answers with the full list
      .then((d) => {
        if (!live) return;
        setIds(d.ids);
        if (guest.length) writeGuest([]); // now safely on the account
      })
      .catch(() => {})
      .finally(() => live && setReady(true));
    return () => { live = false; };
  }, [userId, loading]);

  const toggle = (id) => {
    const had = ids.includes(id);
    const next = had ? ids.filter((x) => x !== id) : [id, ...ids];
    setIds(next);
    if (!userId) return writeGuest(next);
    api(`/saved/${id}`, { method: had ? "DELETE" : "PUT" }).catch(() => setIds(ids)); // didn't go through: put it back
  };

  return <SavedContext.Provider value={{ ids, toggle, ready }}>{children}</SavedContext.Provider>;
}

export const useSaved = () => useContext(SavedContext);
