// Every icon in the footer bar and category tiles lives here.
// To use your own artwork: put the file in public/icons and list it in CUSTOM below,
// e.g.  home: "/icons/home.png"  or  "cat-Fashion": "/icons/fashion.png".
// Anything listed in CUSTOM replaces the built-in icon.
const CUSTOM = {};

const PATHS = {
  home: (<><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10" /><path d="M10 20v-6h4v6" /></>),
  categories: (<><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>),
  ads: (<><path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1z" /><path d="M16.5 9a4 4 0 0 1 0 6" /><path d="M19 6.5a7.5 7.5 0 0 1 0 11" /></>),
  sell: (<><circle cx="12" cy="12" r="9" /><path d="M12 8v8" /><path d="M8 12h8" /></>),
  back: (<><path d="M19 12H5" /><path d="M11.5 5 4.5 12l7 7" /></>),
  profile: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>),
};

export function Icon({ name, size = 24 }) {
  if (CUSTOM[name]) return <img src={CUSTOM[name]} alt="" width={size} height={size} />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

const EMOJI = { Fashion: "👗", Food: "🍲", Electronics: "📱", Beauty: "💄", Home: "🏠" };

export function CategoryIcon({ name }) {
  const custom = CUSTOM["cat-" + name];
  if (custom) return <img className="cat-img" src={custom} alt="" />;
  return <span className="cat-emoji" aria-hidden="true">{EMOJI[name] || "🛍️"}</span>;
}
