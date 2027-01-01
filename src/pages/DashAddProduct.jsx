import { useRef, useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import { api, uploadImage } from "../api.js";
import { Icon } from "../icons.jsx";
import {
  categories,
  CONDITIONS,
  CONDITION_LABELS,
  PRICE_TYPES,
  PRICE_TYPE_LABELS,
  DELIVERY,
  DELIVERY_LABELS,
  SUBCATEGORIES,
} from "../lib.js";

const MAX_PHOTOS = 5;
const MAX_MB = 5;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

// Used for both "Add a product" and "Edit product" (when the address has an id).
export default function DashAddProduct() {
  const { shop, items, reload } = useOutletContext();
  const { id } = useParams();
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const editing = id ? items.find((p) => p.id === id) : null;

  const [photos, setPhotos] = useState(() => (editing ? editing.images.map((url) => ({ url, file: null })) : []));
  const [available, setAvailable] = useState(() => (editing ? !editing.soldOut : true));
  const [category, setCategory] = useState(() => editing?.category || "");
  const [subcategory, setSubcategory] = useState(() => editing?.subcategory || "");
  const [descLen, setDescLen] = useState(() => (editing?.description || "").length);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (id && !editing) {
    return (
      <>
        <h1>Product not found</h1>
        <Link className="btn full" to="/dashboard/products">Back to products</Link>
      </>
    );
  }
  if (!shop) {
    return (
      <>
        <div className="dash-head">
          <h1>Add a product</h1>
          <p className="meta">Set up your shop profile before adding products.</p>
        </div>
        <Link className="btn full" to="/dashboard/profile">Set up my shop</Link>
      </>
    );
  }

  const subOptions = category && category !== "Other" ? SUBCATEGORIES[category] || [] : [];

  function onCategoryChange(e) {
    setCategory(e.target.value);
    setSubcategory("");
  }

  function onPick(e) {
    const picked = Array.from(e.target.files);
    e.target.value = "";
    let msg = "";
    const ok = [];
    for (const file of picked) {
      if (!TYPES.includes(file.type)) msg = "Only JPG, PNG or WebP photos are allowed.";
      else if (file.size > MAX_MB * 1024 * 1024) msg = `Each photo must be under ${MAX_MB}MB.`;
      else ok.push({ file, url: URL.createObjectURL(file) });
    }
    const room = MAX_PHOTOS - photos.length;
    if (ok.length > room) msg = `You can add up to ${MAX_PHOTOS} photos.`;
    setPhotos((cur) => [...cur, ...ok.slice(0, room)]);
    setError(msg);
  }

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const description = String(f.get("description") || "").trim();
    if (photos.length < 1) {
      setError("Add at least 1 photo.");
      return;
    }
    if (description.length < 20) {
      setError("Description must be at least 20 characters.");
      return;
    }
    if (description.length > 1000) {
      setError("Description must be 1000 characters or fewer.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const urls = [];
      for (const p of photos) urls.push(p.file ? await uploadImage(p.file) : p.url);
      const body = {
        title: String(f.get("title") || "").trim(),
        price: Number(f.get("price")),
        category,
        subcategory: subOptions.length > 0 ? subcategory : "",
        brand: String(f.get("brand") || "").trim(),
        condition: String(f.get("condition") || ""),
        priceType: String(f.get("priceType") || "fixed"),
        delivery: String(f.get("delivery") || "pickup"),
        description,
        images: urls,
        soldOut: !available,
      };
      if (editing) await api(`/products/${editing.id}`, { method: "PUT", body });
      else await api("/products", { method: "POST", body });
      await reload();
      navigate("/dashboard/products");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const openSlots = Math.max(0, Math.min(MAX_PHOTOS - photos.length, photos.length === 0 ? 3 : 2));

  return (
    <>
      <div className="dash-head">
        <div className="inline-page-head">
          <BackButton />
          <h1>{editing ? "Edit product" : "Add a product"}</h1>
        </div>
        <p className="meta dash-sub">Clear photos and a good description help you sell faster.</p>
      </div>

      <form className="form form-grid-2" onSubmit={onSubmit}>
        <div className="form-col-side">
          <div className="field-block">
            <span className="label-text">Photos</span>
            <input
              ref={fileRef}
              className="sr-only"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={onPick}
              disabled={photos.length >= MAX_PHOTOS || busy}
            />
            <div className="photo-slots">
              {photos.map((p, i) => (
                <div key={p.url} className="preview">
                  <img src={p.url} alt={`Photo ${i + 1}`} />
                  <button
                    type="button"
                    onClick={() => setPhotos((cur) => cur.filter((x) => x.url !== p.url))}
                    aria-label={`Remove photo ${i + 1}`}
                  >
                    <Icon name="close" size={14} />
                  </button>
                </div>
              ))}
              {Array.from({ length: openSlots }, (_, i) => (
                <button
                  key={`add-${i}`}
                  type="button"
                  className="photo-add-slot"
                  disabled={busy}
                  onClick={() => fileRef.current?.click()}
                >
                  <span className="slot-plus" aria-hidden="true">
                    <Icon name="plus" size={16} />
                  </span>
                  <span>Add</span>
                </button>
              ))}
            </div>
            <span className="field-hint">Add 1 to {MAX_PHOTOS} photos. The first one is the cover.</span>
          </div>
        </div>

        <div className="form-col-main">
          <label>
            Product title
            <input
              name="title"
              required
              minLength={2}
              maxLength={80}
              placeholder="e.g. Ankara shirt (men)"
              defaultValue={editing?.title || ""}
            />
          </label>

          <div className="form-pair">
            <label>
              Price (₦)
              <input
                name="price"
                type="number"
                min="1"
                step="1"
                required
                inputMode="numeric"
                placeholder="0.00"
                defaultValue={editing?.price ?? ""}
              />
            </label>

            <label>
              Price type
              <select name="priceType" defaultValue={editing?.priceType || "fixed"}>
                {PRICE_TYPES.map((pt) => (
                  <option key={pt} value={pt}>{PRICE_TYPE_LABELS[pt]}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-pair">
            <label>
              Category
              <select name="category" required value={category} onChange={onCategoryChange}>
                <option value="" disabled>Choose one</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>

            {subOptions.length > 0 && (
              <label>
                Subcategory (optional)
                <select name="subcategory" value={subcategory} onChange={(e) => setSubcategory(e.target.value)}>
                  <option value="">None</option>
                  {subOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
            )}
          </div>

          <div className="form-pair">
            <label>
              Brand (optional)
              <input
                name="brand"
                maxLength={40}
                placeholder="e.g. Samsung, Nike"
                defaultValue={editing?.brand || ""}
              />
            </label>

            <label>
              Condition
              <select name="condition" required defaultValue={editing?.condition || ""}>
                <option value="" disabled>Choose one</option>
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>{CONDITION_LABELS[c]}</option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Delivery
            <select name="delivery" defaultValue={editing?.delivery || "pickup"}>
              {DELIVERY.map((d) => (
                <option key={d} value={d}>{DELIVERY_LABELS[d]}</option>
              ))}
            </select>
          </label>

          <label>
            Description
            <textarea
              name="description"
              rows={5}
              required
              minLength={20}
              maxLength={1000}
              placeholder="Size, material, colours, delivery..."
              defaultValue={editing?.description || ""}
              onChange={(e) => setDescLen(e.target.value.trim().length)}
            />
            <span className="field-hint">{descLen}/1000 characters (minimum 20)</span>
          </label>

          <div className="toggle-row">
            <div>
              <strong>Available to order</strong>
              <span className="field-hint">Turn off if it is sold out.</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={available}
              aria-label="Available to order"
              className={"switch" + (available ? " on" : "")}
              onClick={() => setAvailable((v) => !v)}
            >
              <span className="switch-thumb" />
            </button>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="form-actions-row">
            <button className="btn full" type="submit" disabled={busy}>
              {busy ? "Saving…" : editing ? "Save changes" : "Publish product"}
            </button>
            <Link className="btn ghost full" to="/dashboard/products">Cancel</Link>
          </div>
        </div>
      </form>
    </>
  );
}
