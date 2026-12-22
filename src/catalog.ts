import DATA from "./data-products.json";
import { GAP_PRODUCTS } from "./data-gap";

// ⚠️ Placeholders — replace with the real company details before launch (used on every page and in emails).
export const SITE = {
  name: "Snacks Distribution Wholesale",
  short: "Snacks Distribution",
  domain: "snacksdistributionwholesale.com",
  url: "https://snacksdistributionwholesale.com",
  company: "[Company name] Pty Ltd",
  abn: "[ABN 00 000 000 000]",
  address1: "Auburn Street",
  address2: "Wollongong NSW 2500, Australia",
  street: "Auburn Street", locality: "Wollongong", region: "NSW", postcode: "2500",
  email: "sales@snacksdistributionwholesale.com",
  phone: "", // e.g. "+61 2 1234 5678" — phone links appear once filled in
  whatsapp: "+64 20 4090 6454", // WhatsApp only (Beltus, 22 Dec 2026), not a call number; "" hides the links
  warehouse: "our Australian warehouse", // e.g. "our Western Sydney warehouse" once the location is final
};

export type Product = {
  slug: string; name: string; cat: CategorySlug; size: string; perCase: number;
  /** null = price on request (gap lines sourced to order, src/data-gap.ts): no price shown, no cart stepper, quote request only. */
  price: number | null;
  brand: string; bulk: boolean; energy: boolean; i: number;
  /** Photo: "" none (label card). Otherwise "c" (cut-out) or "p" (square photo) + source: "o" own catalogue, "f:<barcode>" Open Food Facts (CC BY-SA, credited). */
  img: string;
};

export const CATEGORIES = [
  { slug: "lollies", name: "Lollies & Confectionery", short: "Lollies", hue: "ochre", line: "Gummies, sours, taffy, bulk bags and theatre boxes." },
  { slug: "drinks", name: "Drinks", short: "Drinks", hue: "sky", line: "Sodas, iced teas, energy drinks and juices by the carton." },
  { slug: "chips", name: "Chips & Savoury Snacks", short: "Chips", hue: "sun", line: "Hot chips, crisps, popcorn, jerky and ramen snacks." },
  { slug: "chocolate", name: "Chocolate", short: "Chocolate", hue: "cocoa", line: "US bars, king sizes, Dubai chocolate and Turkish delight." },
  { slug: "novelty", name: "Novelty Candy", short: "Novelty", hue: "pink", line: "Pez, toy candy and kids' counter lines." },
  { slug: "gum-mints", name: "Gum & Mints", short: "Gum & Mints", hue: "mint", line: "Bubble gum, mints and lozenges in counter boxes." },
  { slug: "pantry", name: "Breakfast & Pantry", short: "Pantry", hue: "wheat", line: "US cereals, Pop-Tarts, Hostess cakes and spreads." },
  { slug: "biscuits", name: "Biscuits & Cookies", short: "Biscuits", hue: "cream", line: "Oreo, Chips Ahoy, Lotus and Griffin's." },
  { slug: "pickles", name: "Pickles", short: "Pickles", hue: "gum", line: "Van Holten's and Alamo pickles in a pouch." },
] as const;
export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
export const CAT = new Map(CATEGORIES.map((c) => [c.slug, c]));

type Row = [string, string, CategorySlug, string, number, number, string, number, number, string?];
export const PRODUCTS: Product[] = (DATA as unknown as Row[]).map((r, i) => ({
  slug: r[0], name: r[1], cat: r[2], size: r[3], perCase: r[4], price: r[5] as number | null, brand: r[6], bulk: !!r[7], energy: !!r[8], i, img: r[9] ?? "",
}))
  .concat(GAP_PRODUCTS.map((g) => ({ slug: g.slug, name: g.name, cat: g.cat, size: g.size, perCase: 0, price: null, brand: g.brand, bulk: !!g.bulk, energy: false, i: 0, img: "" })))
  .sort((a, b) => CATEGORIES.findIndex((c) => c.slug === a.cat) - CATEGORIES.findIndex((c) => c.slug === b.cat) || a.name.localeCompare(b.name))
  .map((p, i) => ({ ...p, i }));
export const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));
export const GAP_BY_SLUG = new Map(GAP_PRODUCTS.map((g) => [g.slug, g]));
/** Price on request: sourced-to-order line without a confirmed price. */
export const onRequest = (p: Product) => p.price == null;
/**
 * Lines that share a name and unit size with another line (supplier sheet lists some twice, e.g. "…-2").
 * Same carton too → true duplicate: canonical to the first line and left out of the sitemap (slug kept, so carts still work).
 * Different carton → both pages stay, with the carton size in the title and H1 so each page is distinct.
 */
export const DUPLICATE_OF = new Map<string, string>();
export const PACK_VARIANT = new Set<string>();
{
  const groups = new Map<string, Product[]>();
  for (const p of PRODUCTS) { const k = `${p.name.trim().toLowerCase()}|${p.size.trim().toLowerCase()}`; groups.set(k, [...(groups.get(k) ?? []), p]); }
  for (const g of groups.values()) {
    if (g.length < 2) continue;
    g.sort((a, b) => a.slug.length - b.slug.length || a.slug.localeCompare(b.slug));
    for (const p of g.slice(1)) { const same = g.find((x) => x !== p && !DUPLICATE_OF.has(x.slug) && x.perCase === p.perCase && x.bulk === p.bulk); if (same) DUPLICATE_OF.set(p.slug, same.slug); }
    const left = g.filter((p) => !DUPLICATE_OF.has(p.slug));
    if (new Set(left.map((p) => `${p.perCase}|${p.bulk}`)).size > 1) for (const p of left) PACK_VARIANT.add(p.slug);
  }
}
/** Catalogue rows with no real product name (e.g. "Z", "C" from the supplier sheet): page stays up but is noindex and left out of the sitemap. */
export const isThinProduct = (p: Product) => p.name.trim().length < 3;
/** Stocked (priced) lines only — sourced-to-order gap lines are listed but not counted. */
export const countByCat = (slug: string) => PRODUCTS.filter((p) => p.cat === slug && p.price != null).length;

/** Brands with enough lines for their own page. */
export const brandSlug = (b: string) => b.toLowerCase().replace(/&/g, " and ").replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const BRANDS = (() => {
  const m = new Map<string, { name: string; slug: string; n: number }>();
  for (const p of PRODUCTS) if (p.brand && p.price != null) { const s = brandSlug(p.brand); const e = m.get(s); if (e) e.n++; else m.set(s, { name: p.brand, slug: s, n: 1 }); }
  return [...m.values()].filter((b) => b.n >= 6).sort((a, b) => b.n - a.n);
})();
export const BRAND = new Map(BRANDS.map((b) => [b.slug, b]));

/** Old brand pages removed by the 2026-11-25 brand clean-up (tools/brand-fixes.json): 301 to the right brand or category. */
export const BRAND_REDIRECTS: Record<string, string> = {
  "amos-4d": "/brand/amos",
  "baby": "/c/chips",
  "bang": "/c/lollies",
  "barnetts-mega": "/brand/barnetts",
  "bigs-sunflower": "/brand/bigs",
  "boylan-soda": "/brand/boylan",
  "bubble": "/c/gum-mints",
  "c-show": "/c/lollies",
  "candy": "/c/lollies",
  "cinnamon-toast": "/brand/cinnamon-toast-crunch",
  "david-sunflower": "/brand/david",
  "fish": "/brand/swedish-fish",
  "fizzy": "/c/lollies",
  "fresha-bulk": "/brand/fresha",
  "fruit": "/c/lollies",
  "goetez-cow": "/brand/goetzes",
  "gold-fish": "/brand/goldfish",
  "gummy": "/c/lollies",
  "jelly": "/c/lollies",
  "juicy": "/brand/juicy-drop",
  "league": "/brand/big-league-chew",
  "licorice": "/c/lollies",
  "lifesavers": "/brand/life-savers",
  "lolly": "/brand/big-lolly",
  "marshmallow": "/c/lollies",
  "meiji-hello": "/brand/meiji",
  "nippys-iced": "/brand/nippys",
  "okf-sparkling": "/brand/okf",
  "patch-kids": "/brand/sour-patch-kids",
  "puchao-gummy": "/brand/puchao",
  "punch": "/brand/sour-punch",
  "red": "/c/lollies",
  "s-marke": "/c/lollies",
  "smuckerss": "/brand/smuckers",
  "stringy-gummy": "/c/lollies",
  "super-gummy": "/c/lollies",
  "sweet-and-sour-sour": "/c/lollies",
  "tnt-sour": "/brand/tnt",
  "turkish-delight": "/c/chocolate",
  "warhead": "/brand/warheads",
};

// ---------- order rules (shared with public/app.js) ----------
export const CASES_PER_PALLET = 50;
export const MIN_PALLETS = 5;
export const MIN_CASES = MIN_PALLETS * CASES_PER_PALLET; // 250 mixed cases
export const PAYPAL_MAX = 3000; // AUD ex GST
export const PAYID_MAX = 10000; // AUD ex GST — above this, bank transfer only
export const MAX_PAY_DAYS = 3;
export const PAYMENT_METHODS = ["payid", "paypal", "bank"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
export const PAY_NAMES: Record<PaymentMethod, string> = { payid: "PayID / Osko", paypal: "PayPal", bank: "Bank transfer (BSB & account)" };
export const allowedPayments = (subtotal: number): PaymentMethod[] =>
  PAYMENT_METHODS.filter((m) => (m === "paypal" ? subtotal <= PAYPAL_MAX : m === "payid" ? subtotal <= PAYID_MAX : true));

export const STATES = [
  { code: "NSW", slug: "nsw", name: "New South Wales", cities: ["Sydney", "Newcastle", "Wollongong", "Central Coast", "Wagga Wagga", "Albury", "Coffs Harbour", "Port Macquarie", "Tamworth", "Orange", "Dubbo", "Bathurst", "Lismore", "Nowra", "Armidale", "Broken Hill", "Western Sydney", "Parramatta", "Penrith", "Liverpool", "Campbelltown", "Goulburn", "Griffith", "Grafton", "Taree", "Bowral"], note: "Sydney metro, the Hunter, the Illawarra and regional NSW" },
  { code: "VIC", slug: "victoria", name: "Victoria", cities: ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Shepparton", "Mildura", "Warrnambool", "Traralgon", "Wodonga", "Horsham", "Dandenong", "Frankston", "Werribee", "Echuca", "Wangaratta", "Sale", "Swan Hill", "Bairnsdale"], note: "Melbourne metro, Geelong and regional Victoria" },
  { code: "QLD", slug: "queensland", name: "Queensland", cities: ["Brisbane", "Gold Coast", "Sunshine Coast", "Townsville", "Cairns", "Toowoomba", "Mackay", "Rockhampton", "Bundaberg", "Hervey Bay", "Gladstone", "Mount Isa", "Logan", "Ipswich", "Moreton Bay", "Gympie", "Emerald", "Airlie Beach", "Warwick"], note: "South East Queensland and the coastal run to Far North Queensland" },
  { code: "WA", slug: "western-australia", name: "Western Australia", cities: ["Perth", "Bunbury", "Geraldton", "Mandurah", "Kalgoorlie", "Albany", "Broome", "Karratha", "Port Hedland", "Joondalup", "Rockingham", "Fremantle", "Busselton", "Esperance", "Carnarvon"], note: "Perth metro and regional WA" },
  { code: "SA", slug: "south-australia", name: "South Australia", cities: ["Adelaide", "Mount Gambier", "Whyalla", "Port Augusta", "Port Lincoln", "Murray Bridge", "Port Pirie", "Victor Harbor", "Gawler"], note: "Adelaide metro and regional SA" },
  { code: "TAS", slug: "tasmania", name: "Tasmania", cities: ["Hobart", "Launceston", "Devonport", "Burnie"], note: "Hobart, Launceston and the north-west coast via Bass Strait freight" },
  { code: "ACT", slug: "act", name: "Australian Capital Territory", cities: ["Canberra"], note: "Canberra and Queanbeyan" },
  { code: "NT", slug: "northern-territory", name: "Northern Territory", cities: ["Darwin", "Alice Springs", "Katherine", "Palmerston", "Tennant Creek"], note: "Darwin, Katherine and Alice Springs" },
] as const;
export const STATE_CODES: string[] = STATES.map((s) => s.code);
export const citySlug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-");
export const CITIES = STATES.flatMap((s) => s.cities.map((c) => ({ name: c, slug: citySlug(c), state: s })));

export const aud = (n: number) => new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(n);
export const unitText = (p: Product) => (p.price == null ? "sourced to order" : p.bulk ? "bulk bag / tub" : p.perCase > 1 ? `carton of ${p.perCase}` : "per unit");
