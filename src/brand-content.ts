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
};

export const BRAND_CONTENT: Record<string, BrandContent> = {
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

## Bulk Biscoff for cafés and hospitality

The [carton of 300](/p/lotus-biscoff-bulk) is the line most hospitality buyers are looking for when they search for bulk Biscoff. A biscuit on the saucer is a small, familiar touch for cafés, hotel rooms and conference breaks, coffee carts and mobile vans and office kitchens. Pair it with the 1.6 kg spread and a "Biscoff" item on the menu board — a Biscoff latte, cheesecake or shake — and one supplier covers both the coffee service and the dessert. Keep cartons sealed, dry and out of direct heat between uses, rotate by best-before date and allow for summer temperatures in your storeroom. Our [Biscoff buying guide](/guides/biscoff-wholesale-australia-buying-guide) covers menu ideas, labels and storage in more detail.

Looking for more biscuits? Browse all [imported biscuits and cookies](/c/biscuits), or Biscoff-flavoured bars in [chocolate](/c/chocolate). Delivery is quoted to your door in every state and territory — see [delivery](/delivery).

*Lotus and Biscoff are trademarks of their owner. Snacks Distribution Wholesale is an independent supplier and is not affiliated with or endorsed by the brand owner.*`,
    faq: [
      ["Can I buy Biscoff wholesale in Australia without an ABN?", "No. We sell to Australian businesses only. Sign up free with a valid ABN and trade prices for every Biscoff line unlock straight away."],
      ["Do you sell the Biscoff bulk carton of 300 biscuits?", "Yes. Lotus Biscoff Bulk is sold as a carton of 300 biscuits, the format cafés, hotels and coffee carts use to serve one biscuit with each coffee."],
      ["Which Biscoff spreads do you stock?", "Crunchy Biscoff spread 380 g and smooth 400 g jars in cartons of 6, the 1.6 kg spread for kitchens and a 1 L Biscoff topping for drinks and desserts."],
      ["Is there a minimum order for Biscoff?", "Our minimum order is five pallets, or 250 mixed cartons, across the whole range. Biscoff lines can be mixed with any other snacks and drinks to reach it."],
      ["Are you the official Lotus Biscoff distributor?", "No. We are an independent Australian wholesaler that buys and resells the branded product. We are not affiliated with the Lotus brand owner."],
    ],
  },
};

// Extra paragraph (markdown) for specific product pages, linking related lines and the brand hub.
export const PRODUCT_EXTRA: Record<string, { md: string; updated: string }> = {
  "lotus-biscoff-bulk": { updated: "2026-12-15", md: "The carton of 300 suits cafés, hotels, coffee carts and office kitchens that serve a Biscoff biscuit with each coffee. Pair it with the [1.6 kg Biscoff spread](/p/lotus-biscoff-spread-1-6kg) for desserts and shakes, or the retail jars — [crunchy 380 g](/p/lotus-biscoff-spread-crunchy-380g) and [smooth 400 g](/p/lotus-biscoff-spread-smooth-400g). See every line on our [Lotus Biscoff wholesale page](/brand/lotus-biscoff)." },
  "lotus-biscoff-spread-1-6kg": { updated: "2026-12-15", md: "Serving coffee as well? The [Biscoff bulk carton of 300 biscuits](/p/lotus-biscoff-bulk) pairs with this spread, and the [Lotus Biscoff wholesale page](/brand/lotus-biscoff) lists every Biscoff biscuit, spread and topping we stock." },
  "lotus-biscoff-spread-crunchy-380g": { updated: "2026-12-15", md: "Stock it beside the [smooth 400 g jar](/p/lotus-biscoff-spread-smooth-400g). For cafés, see the [1.6 kg spread](/p/lotus-biscoff-spread-1-6kg) and the [bulk carton of 300 biscuits](/p/lotus-biscoff-bulk), or every line on the [Lotus Biscoff wholesale page](/brand/lotus-biscoff)." },
  "lotus-biscoff-spread-smooth-400g": { updated: "2026-12-15", md: "Stock it beside the [crunchy 380 g jar](/p/lotus-biscoff-spread-crunchy-380g). For cafés, see the [1.6 kg spread](/p/lotus-biscoff-spread-1-6kg) and the [bulk carton of 300 biscuits](/p/lotus-biscoff-bulk), or every line on the [Lotus Biscoff wholesale page](/brand/lotus-biscoff)." },
};
