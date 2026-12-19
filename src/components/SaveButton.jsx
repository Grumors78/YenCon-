import { Icon } from "../icons.jsx";
import { useSaved } from "../context/SavedContext.jsx";

// Clean SVG heart toggle. Saves the product to the account (or to this device when logged out).
export default function SaveButton({ id, className = "save-btn", size = 18 }) {
  const { ids, toggle } = useSaved();
  const saved = ids.includes(id);
  return (
    <button
      type="button"
      className={className + (saved ? " on" : "")}
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved items" : "Save for later"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
    >
      <Icon name="heart" size={size} filled={saved} />
    </button>
  );
}
