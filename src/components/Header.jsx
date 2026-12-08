import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Avatar from "./Avatar.jsx";
import { useNotifications } from "../context/NotificationsContext.jsx";

// Just the logo and the profile picture. Everything else lives on the profile page.
export default function Header() {
  const { user, shopLogo } = useAuth();
  const { unread } = useNotifications();
  return (
    <header className="header">
      <div className="wrap">
        <Link to="/" className="logo" aria-label="Yen Con home"><img src="/logo.png" alt="Yen Con" width="158" height="34" /></Link>
        <Link to="/account" className="avatar-link" aria-label={user ? (unread > 0 ? `Your profile and settings, ${unread} unread notifications` : "Your profile and settings") : "Log in or sign up"}>
          <Avatar user={user} logo={shopLogo} />
          {unread > 0 && <span className="dot" aria-hidden="true" />}
        </Link>
      </div>
    </header>
  );
}
