import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getShareUrl } from "../api.js";
import { Icon } from "../icons.jsx";

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below when clipboard permissions are blocked (e.g. iframes).
    }
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.left = "-9999px";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

// Shares a product or shop using the server share link:
//   Product: ${VITE_API_URL}/s/p/:id
//   Shop:    ${VITE_API_URL}/s/v/:id
// Uses the native Web Share sheet when supported, otherwise copies the link.
export default function ShareButton({
  type = "product",
  id,
  url,
  title,
  text,
  label = "Share",
  copiedLabel = "Copied",
  iconOnly = false,
  className = "share-btn",
  size = 18,
  forceCopy = false,
  ariaLabel,
}) {
  const [status, setStatus] = useState("idle"); // "idle" | "copied" | "error"
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const shareUrl = url || getShareUrl(type, id);
  const isShop = type === "shop" || type === "vendor";
  const shareTitle = title || (isShop ? "Yen Con shop" : "Yen Con product");
  const shareText = text || (isShop ? `Check out ${shareTitle} on Yen Con` : `Check out ${shareTitle} on Yen Con`);

  const flash = (next) => {
    setStatus(next);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setStatus("idle");
      timerRef.current = null;
    }, 2200);
  };

  async function onClick(e) {
    e.preventDefault();
    e.stopPropagation();

    if (!forceCopy && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
        // If native share fails for another reason, fall through to copy.
      }
    }

    const ok = await copyText(shareUrl);
    flash(ok ? "copied" : "error");
  }

  const isCopied = status === "copied";
  const isError = status === "error";
  const computedAria = ariaLabel || (isCopied ? "Link copied" : isShop ? `Share ${shareTitle}` : `Share ${shareTitle}`);
  const displayLabel = isCopied ? copiedLabel : isError ? "Copy failed" : label;

  return (
    <button
      type="button"
      className={className + (isCopied ? " is-copied" : "")}
      aria-label={computedAria}
      title={isCopied ? "Link copied!" : `Copy or share link`}
      onClick={onClick}
    >
      <Icon name={isCopied ? "check" : forceCopy ? "link" : "share"} size={size} />
      {!iconOnly && <span>{displayLabel}</span>}
    </button>
  );
}

// Displays a vendor's copyable share link with Copy, Share, and optional preview link.
export function ShareLinkBox({ type = "shop", id, title, description, previewTo }) {
  const shareUrl = getShareUrl(type, id);
  const isShop = type === "shop" || type === "vendor";

  return (
    <section className="share-box" aria-label={isShop ? "Share your shop" : "Share link"}>
      <div className="share-box-head">
        <div>
          <h2>{isShop ? "Share your shop" : "Share this product"}</h2>
          {description && <p className="meta">{description}</p>}
        </div>
        {previewTo && (
          <Link className="act-pill share-view-link" to={previewTo}>
            <span>View {isShop ? "shop" : "product"}</span>
            <Icon name="external" size={14} />
          </Link>
        )}
      </div>
      <div className="share-box-row">
        <input
          type="text"
          className="share-box-input"
          readOnly
          value={shareUrl}
          aria-label={isShop ? "Shop share link" : "Product share link"}
          onFocus={(e) => e.target.select()}
        />
        <div className="share-box-actions">
          <ShareButton
            type={type}
            id={id}
            title={title}
            label="Copy link"
            copiedLabel="Copied"
            forceCopy
            className="act-pill share-copy-btn"
            size={15}
          />
          <ShareButton
            type={type}
            id={id}
            title={title}
            label="Share"
            copiedLabel="Copied"
            className="btn share-native-btn"
            size={16}
          />
        </div>
      </div>
    </section>
  );
}
