// Talks to the Yen Con server. Set VITE_API_URL in a .env file to override (set VITE_API_URL= empty to use the local stub).
const DEFAULT_API_URL = "https://yencon-server.onrender.com";
const BASE = (import.meta.env.VITE_API_URL ?? DEFAULT_API_URL).replace(/\/+$/, "");
const KEY = "yencon-token";
const NO_AUTO_LOGOUT = new Set(["/auth/login", "/auth/signup", "/auth/change-password"]);

export const API_BASE = BASE;

// Share links sit outside /api on the server:
//   Product: ${VITE_API_URL}/s/p/:id
//   Shop:    ${VITE_API_URL}/s/v/:id
export function getShareUrl(type, id) {
  const safeId = encodeURIComponent(id);
  const isShop = type === "shop" || type === "vendor";
  if (BASE) return `${BASE}/s/${isShop ? "v" : "p"}/${safeId}`;
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}/${isShop ? "vendor" : "product"}/${safeId}`;
}

export const getToken = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};
export const setToken = (t) => {
  try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
};

// In-memory stub store (used only when VITE_API_URL is unset; resets on page reload).
const mock = (() => {
  let seq = 1;
  const nextId = (prefix) => `${prefix}_${seq++}`;
  const users = new Map(); // id -> user
  const tokens = new Map(); // token -> userId
  const vendors = new Map(); // vendorId -> vendor
  const vendorByUser = new Map(); // userId -> vendorId
  const products = new Map(); // productId -> product
  const savedByUser = new Map(); // userId -> string[]
  const notesByUser = new Map(); // userId -> note[]

  const makeErr = (msg, status = 400) => {
    const err = new Error(msg);
    err.status = status;
    return err;
  };

  const getCurrentUser = () => {
    const t = getToken();
    if (!t) return null;
    const uid = tokens.get(t);
    return uid ? users.get(uid) || null : null;
  };

  const requireUser = () => {
    const u = getCurrentUser();
    if (!u) throw makeErr("Please log in to continue.", 401);
    return u;
  };

  const serializeProduct = (p) => {
    const v = vendors.get(p.vendorId);
    return {
      ...p,
      vendor: v
        ? { id: v.id, shop: v.shop, town: v.town, verified: v.verified, whatsapp: v.whatsapp, logo: v.logo }
        : null,
    };
  };

  const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

  return async function handle(rawPath, { method = "GET", body } = {}) {
    const url = new URL(rawPath, "http://stub.local");
    const path = url.pathname;
    const sp = url.searchParams;

    // Auth
    if (path === "/auth/me" && method === "GET") {
      return { user: requireUser() };
    }
    if (path === "/auth/signup" && method === "POST") {
      const login = String(body?.login || "").trim();
      const name = String(body?.name || "").trim();
      const password = String(body?.password || "");
      if (!name || !login || password.length < 8) throw makeErr("Please fill in all fields.");
      const user = {
        id: nextId("usr"),
        name,
        email: isEmail(login) ? login : "",
        phone: isEmail(login) ? "" : login,
        role: "customer",
      };
      users.set(user.id, user);
      const token = nextId("tok");
      tokens.set(token, user.id);
      savedByUser.set(user.id, []);
      notesByUser.set(user.id, [{
        id: nextId("ntf"),
        type: "system",
        title: "Welcome to Yen Con",
        body: "Save products you like and chat with sellers on WhatsApp to order.",
        link: "/sell",
        read: false,
        createdAt: new Date().toISOString(),
      }]);
      return { token, user };
    }
    if (path === "/auth/login" && method === "POST") {
      const login = String(body?.login || "").trim().toLowerCase();
      const found = [...users.values()].find(
        (u) => u.email.toLowerCase() === login || u.phone.toLowerCase() === login
      );
      if (!found) throw makeErr("No account found with that email or phone number. Please sign up first.", 401);
      const token = nextId("tok");
      tokens.set(token, found.id);
      return { token, user: found };
    }
    if (path === "/auth/change-password" && method === "POST") {
      const user = requireUser();
      const token = nextId("tok");
      tokens.set(token, user.id);
      return { token, user };
    }
    if ((path === "/auth/forgot-password" || path === "/auth/reset-password") && method === "POST") {
      return { ok: true };
    }

    // Vendors
    if (path === "/vendors/me" && method === "GET") {
      const user = requireUser();
      const vid = vendorByUser.get(user.id);
      const v = vid ? vendors.get(vid) || null : null;
      return { vendor: v };
    }
    if (path === "/vendors/me" && method === "PUT") {
      const user = requireUser();
      const existingId = vendorByUser.get(user.id);
      const id = existingId || nextId("vnd");
      const prev = existingId ? vendors.get(existingId) : null;
      const vendor = {
        id,
        shop: String(body?.shop || "").trim(),
        description: String(body?.description || "").trim(),
        town: String(body?.town || "").trim(),
        whatsapp: String(body?.whatsapp || "").replace(/\D/g, ""),
        logo: String(body?.logo || ""),
        verified: prev?.verified || false,
      };
      vendors.set(id, vendor);
      vendorByUser.set(user.id, id);
      const updatedUser = { ...user, role: "vendor" };
      users.set(user.id, updatedUser);
      return { vendor, user: updatedUser };
    }
    const vendorMatch = path.match(/^\/vendors\/([^/]+)$/);
    if (vendorMatch && method === "GET") {
      const v = vendors.get(vendorMatch[1]);
      if (!v) throw makeErr("Shop not found.", 404);
      return { vendor: v };
    }

    // Products
    if (path === "/products/counts" && method === "GET") {
      const counts = {};
      for (const p of products.values()) {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
      return { counts };
    }
    if (path === "/products/mine" && method === "GET") {
      const user = requireUser();
      const vid = vendorByUser.get(user.id);
      if (!vid) return { items: [] };
      return {
        items: [...products.values()]
          .filter((p) => p.vendorId === vid)
          .reverse()
          .map(serializeProduct),
      };
    }
    if (path === "/products" && method === "GET") {
      const q = (sp.get("q") || "").trim().toLowerCase();
      const town = sp.get("town") || "";
      const category = sp.get("category") || "";
      const vendorId = sp.get("vendor") || "";
      const promoted = sp.get("promoted") === "1";
      const page = Math.max(1, Number(sp.get("page") || 1));
      const limit = Math.max(1, Math.min(40, Number(sp.get("limit") || 12)));

      let list = [...products.values()].reverse().map(serializeProduct);
      if (q) {
        list = list.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            (p.description || "").toLowerCase().includes(q) ||
            (p.vendor?.shop || "").toLowerCase().includes(q)
        );
      }
      if (town) list = list.filter((p) => p.vendor?.town === town);
      if (category) list = list.filter((p) => p.category === category);
      if (vendorId) list = list.filter((p) => p.vendor?.id === vendorId);
      if (promoted) list = list.filter((p) => p.promoted === true);

      const total = list.length;
      const pages = Math.max(1, Math.ceil(total / limit));
      const start = (page - 1) * limit;
      return { items: list.slice(start, start + limit), total, page, pages };
    }
    if (path === "/products" && method === "POST") {
      const user = requireUser();
      const vid = vendorByUser.get(user.id);
      if (!vid) throw makeErr("Set up your shop first.", 400);
      const id = nextId("prd");
      const product = {
        id,
        vendorId: vid,
        title: String(body?.title || "").trim(),
        price: Math.round(Number(body?.price || 0)),
        category: String(body?.category || ""),
        description: String(body?.description || "").trim(),
        images: Array.isArray(body?.images) ? body.images : [],
        soldOut: Boolean(body?.soldOut),
        promoted: false,
        hidden: false,
        createdAt: new Date().toISOString(),
      };
      products.set(id, product);
      return { product: serializeProduct(product) };
    }
    const productMatch = path.match(/^\/products\/([^/]+)$/);
    if (productMatch) {
      const id = productMatch[1];
      if (method === "GET") {
        const p = products.get(id);
        if (!p) throw makeErr("Product not found.", 404);
        return { product: serializeProduct(p) };
      }
      if (method === "PUT") {
        const user = requireUser();
        const vid = vendorByUser.get(user.id);
        const existing = products.get(id);
        if (!existing || existing.vendorId !== vid) throw makeErr("Product not found.", 404);
        const updated = {
          ...existing,
          title: body?.title ?? existing.title,
          price: body?.price !== undefined ? Number(body.price) : existing.price,
          category: body?.category ?? existing.category,
          description: body?.description ?? existing.description,
          images: Array.isArray(body?.images) ? body.images : existing.images,
          soldOut: body?.soldOut ?? existing.soldOut,
        };
        products.set(id, updated);
        return { product: serializeProduct(updated) };
      }
      if (method === "DELETE") {
        const user = requireUser();
        const vid = vendorByUser.get(user.id);
        const existing = products.get(id);
        if (!existing || existing.vendorId !== vid) throw makeErr("Product not found.", 404);
        products.delete(id);
        return { ok: true };
      }
    }

    // Saved
    if (path === "/saved" && method === "GET") {
      const user = requireUser();
      return { ids: savedByUser.get(user.id) || [] };
    }
    if (path === "/saved/merge" && method === "POST") {
      const user = requireUser();
      const cur = savedByUser.get(user.id) || [];
      const incoming = Array.isArray(body?.ids) ? body.ids : [];
      const merged = [...new Set([...incoming, ...cur])];
      savedByUser.set(user.id, merged);
      return { ids: merged };
    }
    const savedMatch = path.match(/^\/saved\/([^/]+)$/);
    if (savedMatch) {
      const user = requireUser();
      const cur = savedByUser.get(user.id) || [];
      const id = savedMatch[1];
      if (method === "PUT") {
        const next = [id, ...cur.filter((x) => x !== id)];
        savedByUser.set(user.id, next);
        return { ok: true };
      }
      if (method === "DELETE") {
        const next = cur.filter((x) => x !== id);
        savedByUser.set(user.id, next);
        return { ok: true };
      }
    }

    // Notifications
    if (path === "/notifications/unread-count" && method === "GET") {
      const user = requireUser();
      const list = notesByUser.get(user.id) || [];
      return { unread: list.filter((n) => !n.read).length };
    }
    if (path === "/notifications" && method === "GET") {
      const user = requireUser();
      const list = notesByUser.get(user.id) || [];
      return { items: list, unread: list.filter((n) => !n.read).length };
    }
    if (path === "/notifications/read-all" && method === "POST") {
      const user = requireUser();
      const list = (notesByUser.get(user.id) || []).map((n) => ({ ...n, read: true }));
      notesByUser.set(user.id, list);
      return { ok: true };
    }
    if (path === "/notifications" && method === "DELETE") {
      const user = requireUser();
      notesByUser.set(user.id, []);
      return { ok: true };
    }
    const noteReadMatch = path.match(/^\/notifications\/([^/]+)\/read$/);
    if (noteReadMatch && method === "PATCH") {
      const user = requireUser();
      const list = (notesByUser.get(user.id) || []).map((n) =>
        n.id === noteReadMatch[1] ? { ...n, read: true } : n
      );
      notesByUser.set(user.id, list);
      return { ok: true };
    }
    const noteDelMatch = path.match(/^\/notifications\/([^/]+)$/);
    if (noteDelMatch && method === "DELETE") {
      const user = requireUser();
      const list = (notesByUser.get(user.id) || []).filter((n) => n.id !== noteDelMatch[1]);
      notesByUser.set(user.id, list);
      return { ok: true };
    }

    // Support
    if (path === "/support" && method === "POST") {
      return { ok: true, id: nextId("sup") };
    }

    throw makeErr("Not implemented in local stub.", 501);
  };
})();

export async function api(path, { method = "GET", body } = {}) {
  if (!BASE) {
    return mock(path, { method, body });
  }

  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error("Can't reach the server. Check your connection and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token && !NO_AUTO_LOGOUT.has(path)) {
      setToken(null);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("yencon:unauthorized"));
      }
    }
    const err = new Error(data.error || "Something went wrong.");
    err.status = res.status;
    throw err;
  }
  return data;
}

// Uploads a photo straight to Cloudinary using a one-time signature from our server.
export async function uploadImage(file) {
  if (!BASE) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Photo upload failed."));
      reader.readAsDataURL(file);
    });
  }

  const s = await api("/uploads/sign", { method: "POST" });
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", s.apiKey);
  form.append("timestamp", s.timestamp);
  form.append("signature", s.signature);
  form.append("folder", s.folder);
  form.append("allowed_formats", s.allowed_formats);
  let res;
  try {
    res = await fetch(`https://api.cloudinary.com/v1_1/${s.cloudName}/image/upload`, { method: "POST", body: form });
  } catch {
    throw new Error("Photo upload failed. Check your connection and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.secure_url) throw new Error(data.error?.message || "Photo upload failed.");
  return data.secure_url;
}
