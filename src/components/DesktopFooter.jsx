import { Link } from "react-router-dom";

export default function DesktopFooter() {
  return (
    <footer className="dt-footer">
      <div className="dt-footer-inner">
        <p className="dt-footer-copy">
          © {new Date().getFullYear()} Yen Con · Local vendors across Bayelsa State
        </p>
        <nav className="dt-footer-links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/ads">Ads</Link>
          <Link to="/sell">Sell</Link>
          <Link to="/saved">Saved</Link>
          <Link to="/support">Help &amp; support</Link>
        </nav>
      </div>
    </footer>
  );
}
