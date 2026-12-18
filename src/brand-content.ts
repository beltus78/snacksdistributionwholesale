// Optional per-brand page copy for /brand/<slug>. Brands without an entry keep the standard template.
// body: guide-style markdown (see the format notes in src/guides.ts). Internal links must be real URLs.
// Never write prices here: they are shown only after free ABN signup.

export type BrandContent = {
  title: string; // ≤ 65 chars, used as-is
  description: string; // 140–160 chars
  intro: string; // short line under the H1
  body: string; // markdown, rendered below the product list
  faq: [string, string][];
  updated: string; // sitemap lastmod for this brand page (YYYY-MM-DD)
  /** Collection page (not a single brand): served at /brand/<slug>, lists every product whose name matches `match` (case-insensitive regex). */
  collection?: { name: string; match: string };
};

export const BRAND_CONTENT: Record<string, BrandContent> = {
  "turkish-delight": {
    collection: { name: "Turkish delight", match: "turkish delight" },
    title: "Turkish Delight Wholesale Australia — Bulk Trays, Chests & Boxes",
    description: "Turkish delight wholesale for Australian businesses: rose, pistachio and mixed trays, chests and gift boxes, plus Koska, Hazer Baba and Sultan's to order.",
    intro: "Rose, pistachio, pomegranate and mixed Turkish delight by the carton — trays, chests and counter packs from stock, plus Koska, Hazer Baba and Sultan's boxes sourced to order.",
    updated: "2026-12-15",
    body: `## Turkish delight wholesale for Australian shops

Turkish delight (lokum) is one of the few sweets that sells to almost every kind of customer: grandparents who grew up with it, families from Turkish, Greek, Lebanese, Persian and Balkan backgrounds, and shoppers looking for a gift that is not chocolate. It peaks at Christmas, Ramadan and Eid, Mother's Day and Easter, and sells steadily all year in delis and continental grocers.

This page brings every Turkish delight line on our order sheet together. Registered Australian businesses can mix them into a five-pallet (250-carton) order with the rest of the range — [sign up free with your ABN](/signup) to see trade prices.

## Trays, chests and counter packs

- **250 g trays** in [rose](/p/authentic-turkish-delight-rose-flavour-tray-250g), [mixed flavours](/p/authentic-turkish-delight-mix-flavours-tray-250g), [pomegranate](/p/authentic-turkish-delight-pomegranate-flavour-tray-250g) and [rose & pistachio](/p/authentic-turkish-delight-rose-and-pistachio-tray-250g), plus a [chocolate-coated rose tray 200 g](/p/authentic-turkish-delight-rose-chocolate-tray-200g) — cartons of 12, the everyday shelf format.
- **250 g gift chests** in [assorted](/p/authentic-turkish-delight-assorted-flavour-chest-250g), [rose](/p/authentic-turkish-delight-rose-flavour-chest-250g) and [vanilla](/p/authentic-turkish-delight-vanilla-flavour-chest-250g) — for gift shops and Christmas displays.
- **55 g counter bars** — [rose & almond](/p/authentic-turkish-delight-rose-and-almond-flavour-55g) and [chocolate-coated rose](/p/authentic-turkish-delight-choc-coated-rose-flavour-55g), cartons of 24 — an impulse line at the register.

## Branded boxes, sourced to order

Buyers often search for a maker by name. We source these Turkish brands to order — price on request, with availability and carton size confirmed in your quote:

- [Koska mixed flavoured Turkish delight 500 g](/p/koska-mixed-flavoured-turkish-delight-500g) and [Koska Turkish delight with pistachio 500 g](/p/koska-turkish-delight-with-pistachio-500g)
- [Hazer Baba assorted Turkish delight 125 g](/p/hazer-baba-assorted-turkish-delight-125g) — rose, lemon and mint
- [Sultan's rose & lemon Turkish delight 325 g](/p/sultans-rose-and-lemon-turkish-delight-325g)

Need another maker, a bigger box or a bulk catering pack? [Tell us what you need](/contact) and we will try to source it.

## Selling tips

Face trays and chests together so customers can trade up from a snack to a gift. Keep stock dry and out of direct sun: Turkish delight is dusted with sugar or starch and can sweat in humid storerooms, which matters in Queensland, the NT and northern WA. Rotate by best-before date and order Christmas stock early — see our [Christmas stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers). For a Mediterranean sweets shelf, add nougat such as [Fiasconaro pistachio torrone](/p/fiasconaro-sicilian-pistachio-torrone-150g). Browse more in [chocolate & Turkish delight](/c/chocolate); freight is quoted to your door — see [delivery](/delivery).

*Brand names belong to their owners. Snacks Distribution Wholesale is an independent supplier and is not affiliated with any of these makers.*`,
    faq: [
      ["Can I buy Turkish delight in bulk without an ABN?", "No. We sell to Australian businesses only. Sign up free with a valid ABN to see trade prices on the trays, chests and counter packs."],
      ["Which Turkish delight flavours do you carry?", "Rose, mixed flavours, pomegranate, rose and pistachio, vanilla, rose and almond, and chocolate-coated rose, in 250 g trays and chests, a 200 g chocolate tray and 55 g counter packs."],
      ["Do you stock Koska, Hazer Baba or Sultan's?", "We source them to order. Those boxes are price on request: send us a quote request with the quantity and your postcode and we confirm availability, carton size and price."],
      ["What is the minimum order?", "Five pallets, or 250 mixed cartons, across the whole range. Turkish delight can be mixed with any other snacks and drinks to reach it."],
    ],
  },
  "lotus-biscoff": {
    title: "Biscoff Wholesale Australia — Lotus Biscuits, Spread & Bulk",
    description: "Lotus Biscoff wholesale for Australian businesses: the bulk carton of 300 biscuits, crunchy, smooth and 1.6 kg spread, and topping. Trade prices with an ABN.",
    intro: "Lotus Biscoff biscuits, spreads and catering packs by the carton — from the bulk carton of 300 for coffee service to 1.6 kg spread for café kitchens.",
    updated: "2026-12-15",
    body: `## Biscoff wholesale for Australian cafés and shops

Biscoff is the caramelised, lightly spiced biscuit that started life on the side of a coffee cup and became a flavour of its own. Australian customers now ask for it by name — as a biscuit with their flat white, as a spread on toast, swirled through a cheesecake or blended into a shake. If you run a café, hotel, coffee cart, dessert bar, convenience store or lolly shop, stocking the genuine product is the easy part of the menu: people already know what it is. One brand can cover three jobs in the same business: a biscuit for the saucer, a spread for the dessert cabinet and jars or packs for the retail shelf.

We carry the Lotus Biscoff range by the carton for registered Australian businesses. That covers the [bulk carton of 300 biscuits](/p/lotus-biscoff-bulk) for coffee service, retail biscuit packs for the shelf, [crunchy spread 380 g](/p/lotus-biscoff-spread-crunchy-380g) and [smooth spread 400 g](/p/lotus-biscoff-spread-smooth-400g) jars, the [1.6 kg Biscoff spread](/p/lotus-biscoff-spread-1-6kg) for kitchens and the [1 L Biscoff topping](/p/lotus-biscoff-topping-eu-1l) for drinks and desserts. Every line ships from our Australian warehouse, so there is no customs paperwork or import fee on your side, and Biscoff can sit in the same mixed order as the rest of your imported snacks and drinks.

Trade prices are visible as soon as you [sign up free with your ABN](/signup). You can then add Biscoff lines to a mixed order of five pallets (250 cartons) across the whole [order sheet](/shop). We are an independent wholesaler: we buy and resell the branded product and are not the brand owner's official distributor.

## Biscuits

- **[Lotus Biscoff Bulk — carton of 300](/p/lotus-biscoff-bulk)**: the catering format, made for serving one biscuit at a time with coffee rather than opening retail packets behind the counter.
- **[Lotus Biscoff Classic 250 g](/p/lotus-biscoff-classic-250g)** (carton of 10) and **[Classic Biscuits 124 g](/p/lotus-biscoff-classic-biscuits-124g)** (carton of 12): retail packs for the biscuit aisle, an imports shelf or a gift hamper.
- **Biscoff sandwich biscuits 110 g** in three fillings — [Biscoff Cream](/p/lotus-biscoff-cream-110g), [Vanilla](/p/lotus-biscoff-vanilla-110g) and [Milk Chocolate](/p/lotus-biscoff-milk-chocolate-110g) — each in cartons of 12, a good second facing next to the classic packs.

## Spreads and topping

- **[Biscoff Spread (crunchy) 380 g](/p/lotus-biscoff-spread-crunchy-380g)** and **[Biscoff Spread (smooth) 400 g](/p/lotus-biscoff-spread-smooth-400g)**: retail jars in cartons of 6. Stock both textures side by side; customers usually have a favourite.
- **[Biscoff Spread 1.6 kg](/p/lotus-biscoff-spread-1-6kg)**: the kitchen size for cheesecakes, slices, pancake and waffle toppings, milkshakes and doughnut fillings.
- **[Biscoff Topping 1 L](/p/lotus-biscoff-topping-eu-1l)**: a pourable topping for drinks, sundaes and plated desserts.
- **Sourced to order (price on request):** the [Biscoff spread 8 kg catering pail](/p/lotus-biscoff-spread-8kg) for high-volume kitchens and [Biscoff cookie crumbs 750 g](/p/lotus-biscoff-cookie-crumbs-750g) for toppings and cheesecake bases — ask us for a quote.

## Bulk Biscoff for cafés and hospitality

The [carton of 300](/p/lotus-biscoff-bulk) is the line most hospitality buyers are looking for when they search for bulk Biscoff. A biscuit on the saucer is a small, familiar touch for cafés, hotel rooms and conference breaks, coffee carts and mobile vans and office kitchens. Pair it with the 1.6 kg spread and a "Biscoff" item on the menu board — a Biscoff latte, cheesecake or shake — and one supplier covers both the coffee service and the dessert. Keep cartons sealed, dry and out of direct heat between uses, rotate by best-before date and allow for summer temperatures in your storeroom. Our [Biscoff buying guide](/guides/biscoff-wholesale-australia-buying-guide) covers menu ideas, labels and storage in more detail.

Looking for more biscuits? Browse all [imported biscuits and cookies](/c/biscuits), or Biscoff-flavoured bars in [chocolate](/c/chocolate). Delivery is quoted to your door in every state and territory — see [delivery](/delivery).

*Lotus and Biscoff are trademarks of their owner. Snacks Distribution Wholesale is an independent supplier and is not affiliated with or endorsed by the brand owner.*`,
    faq: [
      ["Can I buy Biscoff wholesale in Australia without an ABN?", "No. We sell to Australian businesses only. Sign up free with a valid ABN and trade prices for every Biscoff line unlock straight away."],
      ["Do you sell the Biscoff bulk carton of 300 biscuits?", "Yes. Lotus Biscoff Bulk is sold as a carton of 300 biscuits, the format cafés, hotels and coffee carts use to serve one biscuit with each coffee."],
      ["Which Biscoff spreads do you stock?", "Crunchy Biscoff spread 380 g and smooth 400 g jars in cartons of 6, the 1.6 kg spread for kitchens and a 1 L Biscoff topping for drinks and desserts. The 8 kg catering pail and 750 g cookie crumbs are sourced to order — price on request."],
      ["Is there a minimum order for Biscoff?", "Our minimum order is five pallets, or 250 mixed cartons, across the whole range. Biscoff lines can be mixed with any other snacks and drinks to reach it."],
      ["Are you the official Lotus Biscoff distributor?", "No. We are an independent Australian wholesaler that buys and resells the branded product. We are not affiliated with the Lotus brand owner."],
    ],
  },
};

// Extra paragraph (markdown) for specific product pages, linking related lines and the brand hub.
const TD_EXTRA = "See every Turkish delight tray, chest and counter pack on our [Turkish delight wholesale page](/brand/turkish-delight), plus [Koska pistachio 500 g](/p/koska-turkish-delight-with-pistachio-500g), [Hazer Baba](/p/hazer-baba-assorted-turkish-delight-125g) and [Sultan's](/p/sultans-rose-and-lemon-turkish-delight-325g) boxes sourced to order.";
export const PRODUCT_EXTRA: Record<string, { md: string; updated: string }> = {
  "hersheys-bar-milk-chocolate-42g": { updated: "2026-12-18", md: "Buying milk chocolate in bulk? See the [Hershey's king size 73 g](/p/hersheys-king-size-milk-chocolate-73g) and [giant bar 214 g](/p/hersheys-milk-chocolate-giant-bar-214g), every line on the [Hershey's wholesale page](/brand/hersheys), or our full [bulk milk chocolate wholesale range](/c/chocolate) — American, UK [Cadbury](/brand/cadbury) and [Reese's](/brand/reeses) by the carton." },
  "authentic-turkish-delight-assorted-flavour-chest-250g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-choc-coated-rose-flavour-55g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-mix-flavours-tray-250g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-pomegranate-flavour-tray-250g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-rose-and-almond-flavour-55g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-rose-and-pistachio-tray-250g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-rose-chocolate-tray-200g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-rose-flavour-chest-250g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-rose-flavour-tray-250g": { updated: "2026-12-15", md: TD_EXTRA },
  "authentic-turkish-delight-vanilla-flavour-chest-250g": { updated: "2026-12-15", md: TD_EXTRA },
  "lotus-biscoff-bulk": { updated: "2026-12-15", md: "The carton of 300 suits cafés, hotels, coffee carts and office kitchens that serve a Biscoff biscuit with each coffee. Pair it with the [1.6 kg Biscoff spread](/p/lotus-biscoff-spread-1-6kg) for desserts and shakes, or the retail jars — [crunchy 380 g](/p/lotus-biscoff-spread-crunchy-380g) and [smooth 400 g](/p/lotus-biscoff-spread-smooth-400g). See every line on our [Lotus Biscoff wholesale page](/brand/lotus-biscoff)." },
  "lotus-biscoff-spread-1-6kg": { updated: "2026-12-15", md: "Need more? The [8 kg catering pail](/p/lotus-biscoff-spread-8kg) and [Biscoff cookie crumbs 750 g](/p/lotus-biscoff-cookie-crumbs-750g) are sourced to order. Serving coffee as well? The [Biscoff bulk carton of 300 biscuits](/p/lotus-biscoff-bulk) pairs with this spread, and the [Lotus Biscoff wholesale page](/brand/lotus-biscoff) lists every Biscoff biscuit, spread and topping we stock." },
  "lotus-biscoff-spread-crunchy-380g": { updated: "2026-12-15", md: "Stock it beside the [smooth 400 g jar](/p/lotus-biscoff-spread-smooth-400g). For cafés, see the [1.6 kg spread](/p/lotus-biscoff-spread-1-6kg) and the [bulk carton of 300 biscuits](/p/lotus-biscoff-bulk), or every line on the [Lotus Biscoff wholesale page](/brand/lotus-biscoff)." },
  "lotus-biscoff-spread-smooth-400g": { updated: "2026-12-15", md: "Stock it beside the [crunchy 380 g jar](/p/lotus-biscoff-spread-crunchy-380g). For cafés, see the [1.6 kg spread](/p/lotus-biscoff-spread-1-6kg) and the [bulk carton of 300 biscuits](/p/lotus-biscoff-bulk), or every line on the [Lotus Biscoff wholesale page](/brand/lotus-biscoff)." },
};
