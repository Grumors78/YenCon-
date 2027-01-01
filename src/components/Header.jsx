import { Link, useLocation } from "react-router-dom";
import BackButton from "./BackButton.jsx";
import Avatar from "./Avatar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotifications } from "../context/NotificationsContext.jsx";
import { hasInlineHeader, isHomePage, normalizePath } from "../nav.js";

// Home displays the Yen Con logo and account avatar trigger.
// Categories, Ads, Sell, and all inner screens display the circular back button from the mockups.
export default function Header() {
  const { pathname } = useLocation();
  const { user, shopLogo } = useAuth();
  const { unread } = useNotifications();
  if (normalizePath(pathname) === "/search" || hasInlineHeader(pathname)) return null;
  const home = isHomePage(pathname);

  if (home) {
    return (
      <header className="header home-header">
        <div className="wrap">
          <Link to="/" className="logo" aria-label="Yen Con home">
            <img src="/logo.png?v=3" alt="Yen Con" />
          </Link>
          <Link
            to="/account"
            className="avatar-link"
            aria-label={user ? `Account (${user.name})` : "Log in or view account"}
          >
            <Avatar user={user} logo={shopLogo} />
            {unread > 0 && <span className="dot" aria-hidden="true" />}
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="header inner-page-header">
      <div className="wrap">
        <BackButton />
      </div>
    </header>
  );
}
