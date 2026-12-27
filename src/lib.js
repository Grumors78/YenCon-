// Keep these two lists the same as src/constants.js on the server.
export const categories = [
  "Fashion",
  "Food",
  "Electronics",
  "Beauty",
  "Home & living",
  "Phones",
  "Services",
  "Other",
];
// The 8 local government areas of Bayelsa.
export const TOWNS = ["Brass", "Ekeremor", "Kolokuma/Opokuma", "Nembe", "Ogbia", "Sagbama", "Southern Ijaw", "Yenagoa"];
export const towns = TOWNS;
export const CONDITIONS = ["new", "used", "na"]; // "na" is for food and services
export const PRICE_TYPES = ["fixed", "negotiable"];
export const DELIVERY = ["pickup", "delivery", "both"];
export const SUBCATEGORIES = {
  Fashion: ["Men's wear", "Women's wear", "Children's wear", "Shoes", "Bags", "Jewellery & watches", "Other fashion"],
  Food: ["Cooked food", "Raw foodstuff", "Fish & meat", "Snacks & pastries", "Drinks", "Other food"],
  Electronics: ["TVs & audio", "Laptops & computers", "Accessories", "Generators & solar", "Other electronics"],
  Beauty: ["Hair", "Skincare", "Make-up", "Fragrances", "Other beauty"],
  "Home & living": ["Furniture", "Kitchen", "Appliances", "Bedding & decor", "Other home"],
  Phones: ["Mobile phones", "Tablets", "Smart watches", "Phone accessories"],
  Services: ["Repairs", "Tailoring", "Catering & events", "Cleaning", "Tech & printing", "Other services"],
  Other: [],
};

export const CONDITION_LABELS = { new: "New", used: "Used", na: "Not applicable" };
export const PRICE_TYPE_LABELS = { fixed: "Fixed", negotiable: "Negotiable" };
export const DELIVERY_LABELS = { pickup: "Pickup", delivery: "Delivery", both: "Pickup & delivery" };

export const naira = (n) => "₦" + Number(n).toLocaleString("en-NG");

const PALETTE = ["#c2410c", "#0f766e", "#4338ca", "#a16207", "#be185d", "#15803d"];
export const colorFor = (s) => PALETTE[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];

// Asks Cloudinary for a smaller, optimised copy so pages load fast on phones.
export const thumb = (url, w = 600) => url.replace("/upload/", `/upload/w_${w},c_limit,q_auto,f_auto/`);

// "just now", "5 min ago", "2 hours ago", "3 days ago", then a plain date.
export function timeAgo(date) {
  const secs = Math.max(0, (Date.now() - new Date(date).getTime()) / 1000);
  if (secs < 60) return "just now";
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
  return new Date(date).toLocaleDateString("en-NG", { day: "numeric", month: "short" });
}
