import { useLocation } from "react-router-dom";
import BackButton from "./BackButton.jsx";
import { isMainPage } from "../nav.js";

// The home screen uses its own hero area. Inner screens get a compact
// back-to-home control instead of the full global header.
export default function Header() {
  const { pathname } = useLocation();
  if (isMainPage(pathname)) return null;

  return (
    <header className="header inner-page-header">
      <div className="wrap">
        <div className="header-left">
          <BackButton />
          <span className="header-back-label">Back to home</span>
        </div>
      </div>
    </header>
  );
}
