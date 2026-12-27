Update the Yen Con shop form and product form. The backend is already done. Keep the current design, colours, fonts, routes and file names. Do not change anything else.

**Shop form** (src/components/ShopForm.jsx, PUT /vendors/me). Add:
- `town`: label it "LGA" and use the TOWNS list below
- `area`: "Area or landmark", required, max 100
- `address`: "Full address (only Yen Con admins see this)", required, max 200
- `callNumber`: optional phone number
- `showCall`: checkbox "Show my call number to buyers", off by default (send true/false)

Prefill from GET /vendors/me.

**Product form** (src/pages/DashAddProduct.jsx). Add:
- `subcategory`: optional dropdown that follows the category (hide for "Other"; reset when category changes)
- `brand`: optional, max 40
- `condition`: required; values new, used, na (labels New, Used, Not applicable)
- `priceType`: fixed (default) or negotiable
- `delivery`: pickup (default), delivery, both
- `description`: required, 20 to 1000 characters
- `images`: at least 1, max 5

Also include the new fields in the sold-out toggle in DashProducts.jsx only if it already sends the whole product; keep their saved values.

**Display**
- Product page: show condition, brand, subcategory, delivery, and "Negotiable" beside the price. Hide empty values.
- Shop page and product shop card: show `area` with the LGA, and a Call button only when `callNumber` is not empty.

**Lists** (copy into src/lib.js, spelled exactly; export TOWNS as `towns`):
```js
// The 8 local government areas of Bayelsa.
export const TOWNS = ["Brass", "Ekeremor", "Kolokuma/Opokuma", "Nembe", "Ogbia", "Sagbama", "Southern Ijaw", "Yenagoa"];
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
```
