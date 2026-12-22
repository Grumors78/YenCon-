import { useRef, useState } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { api, uploadImage } from "../api.js";
import { Icon } from "../icons.jsx";
import { categories } from "../lib.js";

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
    setError("");
    setBusy(true);
    try {
      const urls = [];
      for (const p of photos) urls.push(p.file ? await uploadImage(p.file) : p.url);
      const body = {
        title: f.get("title"),
        price: Number(f.get("price")),
        category: f.get("category"),
        description: f.get("description"),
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
        <h1>{editing ? "Edit product" : "Add a product"}</h1>
        <p className="meta">Clear photos and a good description help you sell faster.</p>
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
            <span className="field-hint">Up to {MAX_PHOTOS} photos. The first one is the cover.</span>
          </div>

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
              defaultValue={editing?.title}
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
                defaultValue={editing?.price}
              />
            </label>

            <label>
              Category
              <select name="category" required defaultValue={editing?.category || ""}>
                <option value="" disabled>Choose one</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          </div>

          <label>
            Description
            <textarea
              name="description"
              rows={5}
              maxLength={500}
              placeholder="Size, material, colours, delivery..."
              defaultValue={editing?.description}
            />
          </label>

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
