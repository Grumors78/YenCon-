import { useEffect, useRef, useState } from "react";
import { Icon } from "../icons.jsx";

// Translucent frosted pill town selector styled for the blue hero section.
// Renders a custom accessible popover menu so it looks sharp across every browser and phone.
export default function TownDropdown({ towns, value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const options = [{ value: "", label: "All towns" }, ...towns.map((t) => ({ value: t, label: t }))];
  const currentLabel = value || "All towns";
  const isFiltered = Boolean(value);

  return (
    <div className="town-dd" ref={rootRef}>
      <button
        type="button"
        className={"town-pill hero-town" + (open ? " open" : "") + (isFiltered ? " selected" : "")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Filter by town: ${currentLabel}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="pin" size={16} />
        <span className="town-dd-label">{currentLabel}</span>
        <Icon name="chevron" size={15} className="town-dd-chev" />
      </button>

      {open && (
        <ul className="town-menu" role="listbox" aria-label="Choose town">
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={opt.value || "all"} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={"town-opt" + (active ? " active" : "")}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span>{opt.label}</span>
                  {active && <Icon name="check" size={16} />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
