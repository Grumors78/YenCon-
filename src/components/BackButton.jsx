import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../icons.jsx";

// Circular back button used on Categories and every inner screen.
// Navigates back in history when available, otherwise falls back to Home.
export default function BackButton() {
  const navigate = useNavigate();
  const { key } = useLocation();
  return (
    <button
      type="button"
      className="back-btn"
      aria-label="Go back"
      onClick={() => (key !== "default" ? navigate(-1) : navigate("/"))}
    >
      <Icon name="back" size={20} />
    </button>
  );
}
