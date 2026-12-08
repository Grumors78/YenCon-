import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../icons.jsx";

// Goes back to the page the person came from. If they opened this page straight from a link (nothing to go back to),
// it goes to the home page instead of leaving the site.
export default function BackButton() {
  const navigate = useNavigate();
  const { key } = useLocation();
  return (
    <button type="button" className="back-btn" aria-label="Go back" onClick={() => (key === "default" ? navigate("/") : navigate(-1))}>
      <Icon name="back" />
    </button>
  );
}
