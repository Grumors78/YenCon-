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
    <main className="wrap profile">
      <div className="profile-intro">
        <p className="profile-eyebrow">Your account</p>
        <h1>{user.name}</h1>
        <p className="profile-sub">Manage your saved items and account settings.</p>
      </div>

      <div className="profile-grid">
        <div className="profile-col-side">
          <section className="profile-hero-card is-signed-in">
            <div className="profile-head">
              <Avatar user={user} logo={shopLogo} big />
              <div>
                <h2 className="profile-card-name">{ROLES[user.role]} account</h2>
                <p className="meta">{user.email || user.phone}</p>
                <span className="role-tag">{ROLES[user.role]}</span>
              </div>
            </div>
          </section>

          <section className="menu-card dt-logout-card">
            <ul className="menu menu-pills menu-danger">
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
          </section>
        </div>

        <div className="profile-col-main">
          <section className="menu-card">
            <h2 className="menu-title">Account</h2>
            <ul className="menu menu-pills">
              <li>
                <Link to="/notifications">
                  <span className="menu-row-lead">
                    <Icon name="bell" size={18} className="menu-ic" />
                    <span>
                      Notifications
                      {unread > 0 && <span className="badge num">{unread > 99 ? "99+" : unread}</span>}
                    </span>
                  </span>
                  <Icon name="arrowRight" size={18} className="menu-arrow" />
                </Link>
              </li>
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
              <li>
                <Link to="/account/password">
                  <span className="menu-row-lead">
                    <Icon name="shield" size={18} className="menu-ic" />
                    <span>Change password</span>
                  </span>
                  <Icon name="arrowRight" size={18} className="menu-arrow" />
                </Link>
              </li>
            </ul>
          </section>

          {user.role === "vendor" && (
            <section className="menu-card">
              <h2 className="menu-title">Your shop</h2>
              <ul className="menu menu-pills">
                <li>
                  <Link to="/dashboard">
                    <span className="menu-row-lead">
                      <Icon name="store" size={18} className="menu-ic" />
                      <span>Seller dashboard</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard/products/new">
                    <span className="menu-row-lead">
                      <Icon name="plus" size={18} className="menu-ic" />
                      <span>Add a product</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard/products">
                    <span className="menu-row-lead">
                      <Icon name="box" size={18} className="menu-ic" />
                      <span>My products</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard/profile">
                    <span className="menu-row-lead">
                      <Icon name="profile" size={18} className="menu-ic" />
                      <span>Shop settings</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
              </ul>
            </section>
          )}

          {user.role === "customer" && (
            <section className="menu-card">
              <h2 className="menu-title">Sell</h2>
              <ul className="menu menu-pills">
                <li>
                  <Link to="/sell">
                    <span className="menu-row-lead">
                      <Icon name="store" size={18} className="menu-ic" />
                      <span>Start selling</span>
                    </span>
                    <Icon name="arrowRight" size={18} className="menu-arrow" />
                  </Link>
                </li>
              </ul>
            </section>
          )}

          <section className="menu-card mobile-logout-card">
            <ul className="menu menu-pills menu-danger">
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
          </section>
        </div>
      </div>
    </main>
  );
}
