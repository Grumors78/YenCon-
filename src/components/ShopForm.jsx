import { useRef, useState } from "react";
import { api, uploadImage } from "../api.js";
import { colorFor, towns, thumb } from "../lib.js";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

// The shop details form. Used to open a shop (Sell tab) and to edit it later (Shop settings).
// onSaved(response, logoUrl) runs after the server accepts the details.
export default function ShopForm({
  shop,
  onSaved,
  submitLabel = "Save changes",
  savedMessage = "Changes saved.",
  showVerification = false,
  splitDesktop = false,
}) {
  const fileRef = useRef(null);
  const [logo, setLogo] = useState({ url: shop?.logo || "", file: null });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  function onLogo(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!TYPES.includes(file.type)) return setError("Only JPG, PNG or WebP images are allowed.");
    if (file.size > 5 * 1024 * 1024) return setError("The logo must be under 5MB.");
    setError("");
    setLogo({ url: URL.createObjectURL(file), file });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setError("");
    setDone(false);
    setBusy(true);
    try {
      const logoUrl = logo.file ? await uploadImage(logo.file) : logo.url;
      const res = await api("/vendors/me", {
        method: "PUT",
        body: {
          shop: f.get("shop"),
          description: f.get("description"),
          town: f.get("town"),
          whatsapp: f.get("whatsapp"),
          logo: logoUrl,
        },
      });
      await onSaved?.(res, logoUrl);
      setLogo({ url: logoUrl, file: null });
      setDone(true);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  const initial = ((shop?.shop || "Y").trim()[0] || "Y").toUpperCase();

  return (
    <form className={"form" + (splitDesktop ? " form-grid-2 shop-form-split" : "")} onSubmit={onSubmit} onChange={() => setDone(false)}>
      <div className="form-col-side">
        <div className="logo-picker">
          {logo.url ? (
            <img className="logo-preview" src={logo.file ? logo.url : thumb(logo.url, 150)} alt="Shop logo preview" />
          ) : (
            <div className="shop-logo" style={{ background: colorFor(shop?.shop || "Yen Con") }} aria-hidden="true">
              {initial}
            </div>
          )}
          <div className="logo-picker-meta">
            <input
              ref={fileRef}
              className="sr-only"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={onLogo}
              disabled={busy}
            />
            <button type="button" className="act-pill" disabled={busy} onClick={() => fileRef.current?.click()}>
              Change logo
            </button>
            <span className="field-hint">A square image works best.</span>
          </div>
        </div>

        {showVerification && (
          <div className="verify-row">
            <strong>Verification</strong>
            <span className={"status " + (shop?.verified ? "ok" : "out")}>
              {shop?.verified ? "Verified" : "Pending review"}
            </span>
          </div>
        )}
      </div>

      <div className="form-col-main">
        <label>
          Shop name
          <input name="shop" required minLength={2} maxLength={60} placeholder="Your shop name" defaultValue={shop?.shop} />
        </label>

        <div className="form-pair">
          <label>
            Town
            <select name="town" required defaultValue={shop?.town || ""}>
              <option value="" disabled>Choose your town</option>
              {towns.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>

          <label>
            WhatsApp number
            <input
              name="whatsapp"
              required
              inputMode="numeric"
              pattern="[0-9+ ]{10,16}"
              placeholder="2348012345678"
              defaultValue={shop?.whatsapp}
            />
          </label>
        </div>
        <span className="field-hint">Customers chat with you on WhatsApp. Use the country code, with no plus sign.</span>

        <label>
          About your shop
          <textarea name="description" rows={4} maxLength={300} placeholder="Tell buyers what you sell..." defaultValue={shop?.description} />
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn full" type="submit" disabled={busy}>{busy ? "Saving…" : submitLabel}</button>
        {done && <p className="form-ok" role="status">{savedMessage}</p>}
      </div>
    </form>
  );
}
