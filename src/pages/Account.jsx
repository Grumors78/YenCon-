import { Link, useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar.jsx";
import { Icon } from "../icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useSaved } from "../context/SavedContext.jsx";
import { useNotifications } from "../context/NotificationsContext.jsx";

const ROLES = { customer: "Member", vendor: "Seller", admin: "Admin" };

// Opens when someone taps the profile picture on Home.
export default function Account() {
  const { user, loading, shopLogo, logout } = useAuth();
  const { ids } = useSaved();
  const { unread } = useNotifications();
  const navigate = useNavigate();
  const savedLabel = ids.length ? `Saved items (${ids.length})` : "Saved items";

  if (loading) return <main className="wrap profile"><p className="state">Loading…</p></main>;

  if (!user) {
    return (
      <main className="wrap profile">
        <div className="profile-intro">
          <p className="profile-eyebrow">Your account</p>
          <h1>Welcome to Yen Con</h1>
          <p className="profile-sub">Log in or create an account.</p>
        </div>

        <div className="profile-grid">
          <div className="profile-col-side">
            <section className="profile-hero-card">
              <div className="profile-hero-copy">
                <h2>Make Yen Con yours</h2>
                <p className="meta">Save products and return to the listings you like.</p>
              </div>
              <div className="profile-actions">
                <Link className="btn" to="/login">Log in</Link>
                <Link className="btn ghost profile-secondary-btn" to="/signup">Create account</Link>
              </div>
            </section>
          </div>

          <div className="profile-col-main">
            <section className="menu-card">
              <h2 className="menu-title">Account</h2>
              <ul className="menu menu-pills">
                <li>
                  <Link to="/saved">
                    <span className="menu-row-lead">
                      <Icon name="heart" size={18} className="menu-ic" />
                      <span>{savedLabel}</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
                <li>
                  <Link to="/support">
                    <span className="menu-row-lead">
                      <Icon name="chat" size={18} className="menu-ic" />
                      <span>Help &amp; support</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
              </ul>
            </section>

            <section className="menu-card">
              <h2 className="menu-title">Sell</h2>
              <ul className="menu menu-pills">
                <li>
                  <Link to="/sell">
                    <span className="menu-row-lead">
                      <Icon name="store" size={18} className="menu-ic" />
                      <span>Sell on Yen Con</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap profile profile-signed-in">
      <div className="profile-grid">
        <div className="profile-col-side">
          <div className="profile-head sheet-profile-head">
            <Avatar user={user} logo={shopLogo} big />
            <div className="sheet-profile-meta">
              <h1>{user.name}</h1>
              <p className="meta">{user.email || user.phone}</p>
              <span className="role-tag">{ROLES[user.role]}</span>
            </div>
          </div>

          <ul className="menu menu-danger dt-logout-card">
            <li>
              <button
                type="button"
                className="danger"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Log out
              </button>
            </li>
          </ul>
        </div>

        <div className="profile-col-main">
          <div className="sheet-menu-group">
            <h2 className="menu-title sheet-menu-title">Account</h2>
            <ul className="menu sheet-menu">
              <li>
                <Link to="/notifications">
                  <span className="sheet-menu-label">
                    Notifications
                    {unread > 0 && <span className="badge num">{unread > 99 ? "99+" : unread}</span>}
                  </span>
                </Link>
              </li>
              <li><Link to="/saved">{savedLabel}</Link></li>
              <li><Link to="/support">Help &amp; support</Link></li>
              <li><Link to="/account/password">Change password</Link></li>
            </ul>
          </div>

          {user.role === "vendor" && (
            <div className="sheet-menu-group">
              <h2 className="menu-title sheet-menu-title">Your shop</h2>
              <ul className="menu sheet-menu">
                <li><Link to="/dashboard">Seller dashboard</Link></li>
                <li><Link to="/dashboard/products/new">Add a product</Link></li>
                <li><Link to="/dashboard/products">My products</Link></li>
                <li><Link to="/dashboard/profile">Shop settings</Link></li>
              </ul>
            </div>
          )}

          {user.role === "customer" && (
            <div className="sheet-menu-group">
              <h2 className="menu-title sheet-menu-title">Sell</h2>
              <ul className="menu sheet-menu">
                <li><Link to="/sell">Start selling</Link></li>
              </ul>
            </div>
          )}

          <ul className="menu menu-danger mobile-logout-card sheet-logout-card">
            <li>
              <button
                type="button"
                className="danger"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Log out
              </button>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
