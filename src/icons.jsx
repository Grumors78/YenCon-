// Every icon in the navigation bars, actions, notifications, and category tiles lives here.
// To use your own artwork: put the file in public/icons and list it in CUSTOM below,
// e.g.  home: "/icons/home.png"  or  "cat-Fashion": "/icons/fashion.png".
const CUSTOM = {};

const PATHS = {
  home: (<><path d="M3 10.5 12 3.5l9 7" /><path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.5" /><path d="M9.5 20.5v-5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5.5" /></>),
  categories: (<><rect x="3.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" /></>),
  ads: (<><path d="M3 10v4a1 1 0 0 0 1 1h3l5.5 4V5L7 9H4a1 1 0 0 0-1 1z" /><path d="M16 9a4 4 0 0 1 0 6" /><path d="M18.8 6.5a7.5 7.5 0 0 1 0 11" /></>),
  sell: (<><circle cx="12" cy="12" r="9" /><path d="M12 8v8" /><path d="M8 12h8" /></>),
  back: (<><path d="M19 12H5" /><path d="M11 6 5 12l6 6" /></>),
  search: (<><circle cx="11" cy="11" r="7.5" /><path d="m20.5 20.5-4.2-4.2" /></>),
  pin: (<><path d="M20 10c0 5.5-8 11.5-8 11.5S4 15.5 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="2.8" /></>),
  chevron: (<path d="m6 9 6 6 6-6" />),
  chat: (<path d="M20.5 11.5a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 20.5 11.5Z" />),
  right: (<path d="m9 18 6-6-6-6" />),
  check: (<path d="m20 6-11 11-5-5" />),
  heart: (<path d="M20.6 4.8a5.3 5.3 0 0 0-7.5 0L12 5.9l-1.1-1.1a5.3 5.3 0 0 0-7.5 7.5l1.1 1.1L12 20.8l7.5-7.4 1.1-1.1a5.3 5.3 0 0 0 0-7.5Z" />),
  chart: (<><path d="M4 19V5" /><path d="M4 19h16" /><path d="m7.5 14.5 3.5-4 3 2.5 5-6" /></>),
  box: (<><path d="M20.5 8 12 3.2 3.5 8l8.5 4.8L20.5 8Z" /><path d="M3.5 8v8L12 20.8 20.5 16V8" /><path d="M12 12.8v8" /></>),
  store: (<><path d="M4 10V6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V10" /><path d="M4 10v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9" /><path d="M3 10h18" /><path d="M9.5 20v-5.5h5V20" /></>),
  profile: (<><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  trash: (<><path d="M4 7h16" /><path d="M9.5 7V4.8a.8.8 0 0 1 .8-.8h3.4a.8.8 0 0 1 .8.8V7" /><path d="M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7" /><path d="M10 11v5.5" /><path d="M14 11v5.5" /></>),
  plus: (<><path d="M12 5v14" /><path d="M5 12h14" /></>),
  close: (<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>),
  tag: (<><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3.5 13.5V3.5h10l7.1 7.1a2 2 0 0 1 0 2.8Z" /><circle cx="8" cy="8" r="1.2" /></>),
  shield: (<><path d="M12 3 5 6v6c0 4.8 3 8.2 7 9.5 4-1.3 7-4.7 7-9.5V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>),
  bell: (<><path d="M18 10a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10Z" /><path d="M10 19.5a2.2 2.2 0 0 0 4 0" /></>),
  eye: (<><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></>),
  eyeOff: (<><path d="M10.6 5.7A9.4 9.4 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.2 17.2 0 0 1-3.2 4.1" /><path d="M6.4 6.9A16.8 16.8 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.4 9.4 0 0 0 3.7-.7" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /><path d="m3.5 3.5 17 17" /></>),
  sidebarCollapse: (<><rect x="3.5" y="4" width="17" height="16" rx="2.5" /><path d="M9.5 4v16" /><path d="m16 9.5-2.5 2.5L16 14.5" /></>),
  sidebarExpand: (<><rect x="3.5" y="4" width="17" height="16" rx="2.5" /><path d="M9.5 4v16" /><path d="m13.5 9.5 2.5 2.5-2.5 2.5" /></>),
  help: (<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.6 2.6 0 0 1 5 .8c0 1.8-2.5 2.2-2.5 3.7" /><circle cx="12" cy="17" r=".6" fill="currentColor" stroke="none" /></>),
  arrowRight: (<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>),
  external: (<><path d="M14 4h6v6" /><path d="M20 4 10.5 13.5" /><path d="M18 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4.5" /></>),
  share: (<><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="m8.2 10.7 7.6-4" /><path d="m8.2 13.3 7.6 4" /></>),
  link: (<><path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11.2 4.7" /><path d="M14 11a5 5 0 0 0-7.1 0l-2.8 2.8a5 5 0 0 0 7.1 7.1l1.6-1.6" /></>),
  phone: (<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />),
  filter: (<><path d="M4 6h16" /><path d="M7 12h10" /><path d="M10 18h4" /></>),
};

export function Icon({ name, size = 24, filled = false, className = "" }) {
  if (CUSTOM[name]) return <img src={CUSTOM[name]} alt="" width={size} height={size} className={className} />;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

// Clean custom vector illustrations matching the 8 Yen Con categories in the mobile UI sheets.
const CATEGORY_ART = {
  Fashion: (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <path d="M15 8h10l-1.5 7 6.5 16.5c.3.8-.3 1.5-1.1 1.5H11.1c-.8 0-1.4-.7-1.1-1.5L16.5 15 15 8Z" fill="#14b8a6" />
      <path d="M16.5 15h7" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M17 8c0 2 1.3 3.2 3 3.2S23 10 23 8" fill="none" stroke="#0d9488" strokeWidth="1.5" />
      <path d="M16.5 21 14 31M20 20v12M23.5 21 26 31" stroke="#5eead4" strokeWidth="1.2" strokeLinecap="round" opacity=".75" />
    </svg>
  ),
  Food: (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <path d="M15 10c0-1.5 1.2-2.5 1.2-4M20 10c0-1.5 1.2-2.5 1.2-4M25 10c0-1.5 1.2-2.5 1.2-4" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <ellipse cx="20" cy="18.5" rx="11.5" ry="4.5" fill="#e2e8f0" />
      <ellipse cx="20" cy="18.5" rx="9.5" ry="3.2" fill="#f59e0b" opacity=".85" />
      <circle cx="16.5" cy="18" r="2.2" fill="#16a34a" />
      <circle cx="22.5" cy="18.2" r="2" fill="#ef4444" />
      <circle cx="19.8" cy="17.2" r="1.5" fill="#fde047" />
      <path d="M8.5 18.5C8.5 26 13.5 30.5 20 30.5s11.5-4.5 11.5-12" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.2" />
      <rect x="15.5" y="30" width="9" height="2.4" rx="1.2" fill="#94a3b8" />
    </svg>
  ),
  Electronics: (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <path d="M10.5 13.5l4.2 4.2M14.5 9.5l4.2 4.2" stroke="#eab308" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M12.5 16.5l4-4 8.5 8.5-4 4a5.6 5.6 0 0 1-8-8Z" fill="#334155" />
      <path d="M23.5 23.5l4 4" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M27.5 27.5c2 2 3.5 3 5 3" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <path d="M18.5 19.5l2.5 2.5" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Beauty: (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <path d="M16 12.5c0-2.5 4-4.8 6.5-3.2 1.2.8 1.5 2.2 1.5 4.2v7.5h-8v-8.5Z" fill="#ef4444" />
      <path d="M16 12.5c1.8 1 4.2.5 6.5-1.5" fill="none" stroke="#fca5a5" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="14.5" y="20.5" width="11" height="5" rx="1.4" fill="#d4af37" />
      <rect x="13.5" y="25.5" width="13" height="7" rx="1.8" fill="#1e293b" />
      <rect x="15.5" y="27.2" width="2" height="3.6" rx="1" fill="#475569" />
    </svg>
  ),
  "Home & living": (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <path d="M26 11h5l1.2 4.5h-7.4L26 11Z" fill="#fde68a" stroke="#eab308" strokeWidth="1" />
      <path d="M28.5 15.5V29" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="9" y="18" width="19" height="8" rx="3" fill="#60a5fa" />
      <rect x="7.5" y="21.5" width="4" height="6.5" rx="2" fill="#3b82f6" />
      <rect x="25.5" y="21.5" width="4" height="6.5" rx="2" fill="#3b82f6" />
      <rect x="10.5" y="24" width="16" height="4" rx="1.5" fill="#2563eb" />
      <path d="M11 28v2.5M26 28v2.5" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
  Phones: (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <rect x="12.5" y="6.5" width="15" height="27" rx="3.2" fill="#1e293b" />
      <rect x="14.2" y="9.2" width="11.6" height="20.6" rx="1.4" fill="#0f172a" />
      <rect x="15.5" y="11" width="2.4" height="2.4" rx=".6" fill="#38bdf8" />
      <rect x="18.8" y="11" width="2.4" height="2.4" rx=".6" fill="#fb7185" />
      <rect x="22.1" y="11" width="2.4" height="2.4" rx=".6" fill="#4ade80" />
      <rect x="15.5" y="14.5" width="2.4" height="2.4" rx=".6" fill="#facc15" />
      <rect x="18.8" y="14.5" width="2.4" height="2.4" rx=".6" fill="#a78bfa" />
      <rect x="22.1" y="14.5" width="2.4" height="2.4" rx=".6" fill="#f97316" />
      <rect x="15.5" y="18" width="2.4" height="2.4" rx=".6" fill="#2dd4bf" />
      <rect x="18.8" y="18" width="2.4" height="2.4" rx=".6" fill="#60a5fa" />
      <rect x="22.1" y="18" width="2.4" height="2.4" rx=".6" fill="#f472b6" />
      <rect x="15.5" y="25.2" width="9" height="3" rx="1.2" fill="#334155" />
      <circle cx="20" cy="31.5" r="1" fill="#94a3b8" />
    </svg>
  ),
  Services: (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <path d="M12.5 29.5 24 18" stroke="#475569" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M22 14.5a4.8 4.8 0 0 1 6.2-3.4l-2.6 2.6 1.7 1.7 2.6-2.6a4.8 4.8 0 0 1-5.6 5.9L22 14.5Z" fill="#64748b" />
      <path d="M27.5 29.5 14 16" stroke="#334155" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M10.5 15.5l4-4 3.2 3.2-4 4-3.2-3.2Z" fill="#94a3b8" />
      <path d="M14.5 11.5l1.8-1.8 2.4 2.4-1.8 1.8" fill="#64748b" />
    </svg>
  ),
  Other: (
    <svg viewBox="0 0 40 40" className="cat-svg" aria-hidden="true">
      <path d="M20.5 14.5a3 3 0 0 1 6 0" fill="none" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M19 14.5h9.5l1.2 14.5a1.5 1.5 0 0 1-1.5 1.6h-8.5a1.5 1.5 0 0 1-1.5-1.6l.8-14.5Z" fill="#facc15" />
      <path d="M13 17a3.2 3.2 0 0 1 6.4 0" fill="none" stroke="#be185d" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10.8 17h10.8l1.2 13a1.5 1.5 0 0 1-1.5 1.6H11.1a1.5 1.5 0 0 1-1.5-1.6l1.2-13Z" fill="#ec4899" />
      <path d="M13.5 21.5v5.5M18.8 21.5v5.5" stroke="#fbcfe8" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
    </svg>
  ),
};

export function CategoryIcon({ name }) {
  const custom = CUSTOM["cat-" + name];
  if (custom) return <img className="cat-img" src={custom} alt="" />;
  return CATEGORY_ART[name] || CATEGORY_ART.Other;
}

export function NotificationIcon({ type }) {
  const map = {
    product: { name: "tag", cls: "is-product" },
    shop: { name: "store", cls: "is-shop" },
    support: { name: "chat", cls: "is-support" },
    system: { name: "ads", cls: "is-system" },
  };
  const cfg = map[type] || map.system;
  return (
    <span className={`note-ic-box ${cfg.cls}`} aria-hidden="true">
      <Icon name={cfg.name} size={18} />
    </span>
  );
}
