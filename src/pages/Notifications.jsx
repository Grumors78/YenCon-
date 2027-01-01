import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import BackButton from "../components/BackButton.jsx";
import { Icon, NotificationIcon } from "../icons.jsx";
import { timeAgo } from "../lib.js";
import { useNotifications } from "../context/NotificationsContext.jsx";

export default function Notifications() {
  const navigate = useNavigate();
  const { setUnread } = useNotifications();
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  function load() {
    setError("");
    api("/notifications")
      .then((d) => {
        setItems(d.items);
        setUnread(d.unread);
      })
      .catch((e) => setError(e.message));
  }
  useEffect(load, []);

  const dropUnread = () => setUnread((n) => Math.max(0, n - 1));

  async function open(n) {
    if (!n.read) {
      setItems((list) => list.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
      dropUnread();
      api(`/notifications/${n.id}/read`, { method: "PATCH" }).catch(() => {});
    }
    if (/^\/(?!\/)/.test(n.link)) navigate(n.link); // only pages inside this site
  }
  async function remove(n) {
    setItems((list) => list.filter((x) => x.id !== n.id));
    if (!n.read) dropUnread();
    api(`/notifications/${n.id}`, { method: "DELETE" }).catch(() => {});
  }
  async function markAll() {
    setItems((list) => list.map((x) => ({ ...x, read: true })));
    setUnread(0);
    api("/notifications/read-all", { method: "POST" }).catch(() => {});
  }
  async function clearAll() {
    if (!window.confirm("Delete all your notifications?")) return;
    setItems([]);
    setUnread(0);
    api("/notifications", { method: "DELETE" }).catch(() => {});
  }

  const hasUnread = items?.some((n) => !n.read);

  return (
    <main className="wrap page-pad notes-page">
      <div className="notes-head">
        <div className="inline-page-head">
          <BackButton />
          <h1>Notifications</h1>
        </div>
        {items && items.length > 0 && (
          <div className="notes-actions">
            {hasUnread && <button type="button" className="chip" onClick={markAll}>Mark all as read</button>}
            <button type="button" className="chip" onClick={clearAll}>Clear all</button>
          </div>
        )}
      </div>
      {error ? (
        <p className="form-error" role="alert">
          {error} <button className="chip" onClick={load}>Try again</button>
        </p>
      ) : items === null ? (
        <div role="status" aria-label="Loading notifications">
          {[0, 1, 2, 3].map((i) => <div key={i} className="skel skel-note-row" />)}
        </div>
      ) : items.length === 0 ? (
        <div className="empty">
          <h3>No notifications yet</h3>
          <p>We'll tell you here when a product you saved drops in price, or when something changes with your shop.</p>
          <Link className="btn" to="/">Browse products</Link>
        </div>
      ) : (
        <ul className="notes">
            {items.map((n) => (
              <li key={n.id} className={"note" + (n.read ? "" : " unread")}>
                <button type="button" className="note-main" onClick={() => open(n)}>
                  <NotificationIcon type={n.type} />
                  <span className="note-text">
                    <strong>{n.title}</strong>
                    {n.body && <span>{n.body}</span>}
                    <span className="meta">{timeAgo(n.createdAt)}</span>
                  </span>
                  {!n.read && <span className="note-dot" aria-label="Unread" />}
                </button>
                <button
                  type="button"
                  className="note-x"
                  onClick={() => remove(n)}
                  aria-label={`Delete notification: ${n.title}`}
                >
                  <Icon name="close" size={16} />
                </button>
              </li>
            ))}
          </ul>
      )}
    </main>
  );
}
