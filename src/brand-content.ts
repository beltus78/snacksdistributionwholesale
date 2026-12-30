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
  "chupa-chups": {
    title: "Chupa Chups Wholesale Australia — Lollipops & Gum by the Carton",
    description: "Chupa Chups supplier for Australian shops: lollipops, Big Babol gum, Melody Pops, sour belts and tongue painters by the carton. Free ABN signup for prices.",
    intro: "Chupa Chups supplier for Australian retailers — lollipops, Melody Pops, Big Babol bubble gum, sour belts and Tongue Painters by the carton, stocked in Australia.",
    updated: "2026-12-30",
    body: `## Chupa Chups supplier for Australian shops

Chupa Chups is one of the few lolly brands that every age group recognises. Kids pick the lollipops and Melody Pops at the counter, teenagers go for sour belts and Tongue Painters, and adults buy Big Babol bubble gum for the nostalgia. That makes it an easy brand for convenience stores, servos, milk bars, lolly shops, newsagents and party-supply stores.

We stock Chupa Chups by the carton in our Australian warehouse, so there is no import wait. Registered Australian businesses see trade prices as soon as they [sign up free with an ABN](/signup), then mix Chupa Chups cartons with the rest of the [order sheet](/shop) to reach the five-pallet (250-carton) minimum.

## What we carry

- **Lollipops and Melody Pops** for the counter and checkout, including [Melody Pops 15 g](/p/chupa-chups-melody-pops-15g).
- **Big Babol bubble gum** in sticks and peg bags, such as [Big Babol Tutti Frutti](/p/chupa-chups-big-babol-tutti-frutti-stick-20g).
- **Sour belts and novelty lines** like the [1 Meter Sour Belt](/p/chupa-chups-1-meter-sour-belt-55g) and [Tongue Painter](/p/chupa-chup-bubble-gum-tongue-painter-27g).

The full list is above. For more counter lines see [lollies](/c/lollies) and [gum and mints](/c/gum-mints).

## Selling tips

Keep lollipops in a counter display at kids' eye level near the register, and put peg bags on hooks in the lolly aisle. Sour and novelty lines sell best next to other trending American and Asian lollies. School holidays, Halloween and Easter are the busiest weeks, so order a little earlier before them.`,
    faq: [
      ["Do you supply Chupa Chups to businesses in Australia?", "Yes. We sell Chupa Chups by the carton to registered Australian businesses with an ABN, delivered to every state and territory."],
      ["What is the minimum order?", "The minimum is five pallets (250 cartons) for the whole order, and you can mix Chupa Chups with any other line on the order sheet."],
      ["Are you the official Chupa Chups distributor?", "No. We are an independent Australian wholesaler that buys and resells the branded product. We are not affiliated with the brand owner."],
    ],
  },
  takis: {
    title: "Takis Wholesale Australia — Rolled Tortilla Chips by the Carton",
    description: "Takis wholesale for Australian businesses: Fuego, Blue Heat, Chile Limon, Crunchy Fajitas, Kettlez and Takis Crisps by the carton. Free ABN signup for prices.",
    intro: "Takis rolled tortilla chips by the carton for Australian stores — Fuego, Blue Heat, Chile Limon, Crunchy Fajitas, Cobra and more, plus Takis Kettlez and Crisps.",
    updated: "2026-12-30",
    body: `## Takis wholesale in Australia

Takis are the rolled, extra-crunchy tortilla chips with strong chilli and lime flavours. They have a big following with teenagers and young adults, who often come in asking for a specific flavour they saw online. Convenience stores, servos, lolly shops and discount stores use them as a reason for that customer to visit.

We hold Takis by the carton in Australia, in the 92 g snack bags for the counter and larger bags for families and share packs. Trade prices appear after you [sign up free with your ABN](/signup), and you can mix Takis with any other line toward the five-pallet (250-carton) minimum.

## Flavours and formats

- **Classic rolled Takis** such as [Blue Heat 92 g](/p/takis-blue-heat-92g), [Chile Limon](/p/takis-chile-limon-92g), [Crunchy Fajitas](/p/takis-crunchy-fajitas-92g) and [Cobra](/p/takis-cobra-92g).
- **Larger bags** like [Blue Heat 280 g](/p/takis-blue-heat-280g) for family and party shoppers.
- **Takis Kettlez and Crisps**, for example [Takis Crisps Fuego](/p/takis-crisps-fuego-156g).

See all of them in the list above, and the wider [chips range](/c/chips) and our [wholesale chips buying guide](/guides/wholesale-chips-australia-buying-guide).

## Merchandising

Give Takis their own block of facings so the flavours sit together, with the hottest ones clearly marked. Put them near the energy drinks and sodas, because the same shoppers buy both.`,
    faq: [
      ["Can I buy Takis wholesale in Australia?", "Yes. Registered Australian businesses can order Takis by the carton from our Australian warehouse, delivered to every state and territory."],
      ["Can I mix Takis flavours?", "Yes. Each carton is one flavour, but the five-pallet (250-carton) minimum covers your whole order, so you can mix as many flavours and other lines as you like."],
      ["Are you an official Takis distributor?", "No. We are an independent Australian wholesaler of branded snacks and are not affiliated with the brand owner."],
    ],
  },
  "halal-lollies": {
    collection: { name: "Halal lollies", match: "halal" },
    title: "Halal Lollies Wholesale Australia — Halal Gummies by the Carton",
    description: "Halal lollies and gummies wholesale for Australian shops: Haribo Halal Gold Bears, Starmix, sour mixes and bulk gummi bears by the carton. Free ABN signup.",
    intro: "Lollies labelled halal by their makers — Haribo Halal Gold Bears, Starmix, Tropifrutti, sour mixes and bulk gummi bears — by the carton for Australian stores.",
    updated: "2026-12-30",
    body: `## Halal gummies and lollies wholesale

Many gummy lollies are made with pork gelatine, so shoppers who eat halal look for products that say halal on the pack. Halal-labelled lollies sell to Muslim families, to schools and community events, and in Middle Eastern, Turkish, South Asian and Malaysian grocers, as well as in mainstream lolly shops and convenience stores.

This page lists every line on our order sheet whose product name says halal, for example [Haribo Halal Gold Bears](/p/haribo-halal-gold-bears-80g), [Haribo Halal Starmix](/p/haribo-halal-starmix-80g) and [Haribo Halal Sour Mix](/p/haribo-halal-sour-mix-70g), plus bulk [Halal Gummi Bears 1 kg](/p/gummi-bears-halal-1kg) for pick-and-mix.

## Before you sell

The halal status is the manufacturer's claim on the pack. We resell the product as supplied, so check the label and the certification mark on the cartons you receive if your customers need a specific certifier.

## Ordering

Trade prices are visible after you [sign up free with your ABN](/signup). Mix halal lines with any other [lollies](/c/lollies) and products to make up the five-pallet (250-carton) minimum. Ramadan and Eid are busy periods, so order a few weeks ahead.`,
    faq: [
      ["Do you sell halal gummies wholesale in Australia?", "Yes. This page lists the halal-labelled lollies on our order sheet, sold by the carton to registered Australian businesses."],
      ["Who certifies these lollies as halal?", "The halal claim is the manufacturer's, shown on the pack. Check the certification mark on the cartons if your customers need a particular certifier."],
      ["Can I mix halal lines with other products?", "Yes. The five-pallet (250-carton) minimum applies to the whole order, so you can combine halal lollies with anything else we stock."],
    ],
  },
  "american-lollies": {
    collection: { name: "American lollies", match: "reese|hershey|jolly rancher|warheads|airheads|nerds|sour patch|laffy taffy|twizzlers|peeps|tootsie|ring pop|sour punch|swedish fish|toxic waste|cry baby|mike and ike|pop rocks|nik-l-nip|dubble bubble" },
    title: "American Lollies Wholesale Australia — US Candy by the Carton",
    description: "American lollies wholesale for Australian shops: Reese's, Warheads, Nerds, Jolly Rancher, Airheads, Sour Patch Kids and more by the carton. Free ABN signup.",
    intro: "American candy for Australian stores, stocked locally: Reese's, Hershey's, Warheads, Nerds, Jolly Rancher, Airheads, Sour Patch Kids, Peeps, Twizzlers and more.",
    updated: "2026-12-30",
    body: `## American lollies wholesale in Australia

American lollies are some of the most requested lines in Australian lolly shops, servos and convenience stores. Customers see them on social media and in films and want to try them, and many are hard to find in supermarkets. This page brings together the American candy brands on our order sheet: [Reese's](/brand/reeses), [Hershey's](/brand/hersheys), [Warheads](/brand/warheads), [Nerds](/brand/nerds), [Jolly Rancher](/brand/jolly-rancher), [Airheads](/brand/airheads), Sour Patch Kids, Laffy Taffy, Twizzlers, Peeps, Pop Rocks, Swedish Fish and Mike and Ike.

Everything is already in our Australian warehouse, so you do not need import permits or wait for a container. Registered businesses see trade prices after a [free ABN signup](/signup) and mix any of these lines into a five-pallet (250-carton) order.

## How shops sell them

- **Counter and checkout:** small sour candies and lollipops.
- **A dedicated American aisle or shelf:** chocolate bars, peanut butter cups and share bags together.
- **Seasonal:** Peeps and themed Reese's shapes for Easter, Halloween and Christmas.

For the rest of the range see [lollies](/c/lollies), [chocolate](/c/chocolate) and [chips](/c/chips), and our guide to [building an imported snack range for a convenience store](/guides/imported-snack-range-australian-convenience-store).`,
    faq: [
      ["Do you sell American lollies wholesale in Australia?", "Yes. We stock American candy brands in Australia and sell them by the carton to registered businesses with an ABN."],
      ["Do I have to import them myself?", "No. The stock is already in our Australian warehouse, so there is no import paperwork for you."],
      ["What is the minimum order?", "Five pallets (250 cartons) for the whole order, mixed across any lines on the order sheet."],
    ],
  },
  reeses: {
    title: "Reese's Wholesale Australia — Peanut Butter Cups by the Carton",
    description: "Reese's wholesale for Australian shops: Peanut Butter Cups, Reese's Pieces, big cups, baking mixes and spreads by the carton. Free ABN signup.",
    intro: "Reese's by the carton for Australian stores: Peanut Butter Cups, Reese's Pieces, king-size and seasonal cups, plus Reese's baking mixes, cereal and peanut butter.",
    updated: "2026-12-30",
    body: `## Reese's wholesale in Australia

Reese's is the peanut butter and chocolate brand Australian shoppers know from American films and social media, and it is one of the most asked-for American lines in lolly shops, servos and convenience stores. We hold the range in our Australian warehouse, so you can add it to your order without importing it yourself.

## What we carry

- **Cups and bars** such as [Reese's Peanut Butter Cups 42 g](/p/reeses-peanut-butter-cups-42g) for the counter.
- **Reese's Pieces** in [pouches](/p/reeses-pieces-pouch-bag-43g), [peg bags](/p/reeses-pieces-peg-bag-136g) and [theatre boxes](/p/reeses-pieces-theatre-box-113g).
- **Pantry lines** like [Reese's Puffs cereal](/p/reeses-puffs-cereal-326g) and [creamy peanut butter](/p/reeses-creamy-peanut-butter-jar-510g) for an American grocery shelf.

All Reese's lines are listed above. More American candy is on our [American lollies page](/brand/american-lollies) and in [chocolate](/c/chocolate).

## Ordering

Trade prices show after a [free ABN signup](/signup). Mix Reese's with anything else to make up the five-pallet (250-carton) minimum. In hot months, plan chocolate deliveries so the cartons go straight into a cool room.`,
    faq: [
      ["Can I buy Reese's wholesale in Australia?", "Yes. Registered Australian businesses can order Reese's by the carton from our Australian warehouse, delivered to every state and territory."],
      ['What is the minimum order?', 'Five pallets (250 cartons) for the whole order, mixed across any lines on the order sheet.'],
      ["Are you the official Reese's distributor?", 'No. We are an independent Australian wholesaler that buys and resells the branded product. We are not affiliated with the brand owner.'],
    ],
  },
  hersheys: {
    title: "Hershey's Wholesale Australia — Chocolate Bars by the Carton",
    description: "Hershey's wholesale for Australian businesses: milk chocolate and Cookies 'n' Creme bars, king size and giant bars by the carton. Free ABN signup.",
    intro: "Hershey's American chocolate by the carton: milk chocolate and Cookies 'n' Creme bars, king size and giant bars, stocked in our Australian warehouse.",
    updated: "2026-12-30",
    body: `## Hershey's wholesale in Australia

Hershey's is the classic American chocolate bar. Australian customers look for it as a treat from the US, and it sits well next to Reese's and other American candy on a dedicated shelf.

## What we carry

- **Everyday bars** like [Hershey's milk chocolate 42 g](/p/hersheys-bar-milk-chocolate-42g) and [Cookies 'n' Creme 43 g](/p/hersheys-cookies-and-cream-bar-43g).
- **King size and giant bars**, for example the [king size 73 g](/p/hersheys-king-size-milk-chocolate-73g) and [giant bar 214 g](/p/hersheys-milk-chocolate-giant-bar-214g), for gifts and sharing.

The full list is above. See also [Reese's](/brand/reeses), our [American lollies page](/brand/american-lollies) and all [chocolate](/c/chocolate).

## Ordering

Sign up free with your ABN to see trade prices, then mix Hershey's with any other lines toward the five-pallet (250-carton) minimum. Keep chocolate cool on arrival in summer.`,
    faq: [
      ["Do you sell Hershey's wholesale in Australia?", "Yes. We sell Hershey's by the carton to registered Australian businesses, delivered to every state and territory."],
      ['What is the minimum order?', 'Five pallets (250 cartons) for the whole order, mixed across any lines on the order sheet.'],
      ["Are you the official Hershey's distributor?", 'No. We are an independent Australian wholesaler that buys and resells the branded product. We are not affiliated with the brand owner.'],
    ],
  },
  nerds: {
    title: "Nerds Wholesale Australia — Gummy Clusters & Ropes by the Carton",
    description: "Nerds wholesale for Australian shops: Gummy Clusters, Nerds Rope, Big Chewy and classic Grape & Strawberry boxes by the carton. Free ABN signup.",
    intro: "Nerds by the carton for Australian stores: Gummy Clusters peg bags and share packs, Nerds Rope, Big Chewy and the classic two-flavour boxes.",
    updated: "2026-12-30",
    body: `## Nerds wholesale in Australia

Nerds Gummy Clusters and Nerds Rope are some of the most talked-about American lollies online, and teenagers often come into a shop asking for them by name. They work at the counter, in a lolly-shop wall and in an American candy section.

## What we carry

- **Gummy Clusters** in [peg bags](/p/nerds-gummy-cluster-peg-bag-85g) and [share packs](/p/nerds-gummy-cluster-share-pack-85g).
- **Nerds Rope**, for example [Rainbow](/p/nerds-rope-rainbow-26g) and [Tropical](/p/nerds-rope-tropical-26g).
- **Big Chewy** and the classic [Grape & Strawberry box](/p/nerds-grape-and-strawberry-46g).

See every Nerds line above, and more on our [American lollies page](/brand/american-lollies) and in [lollies](/c/lollies).

## Ordering

Trade prices appear after a [free ABN signup](/signup). Mix Nerds with any other lines toward the five-pallet (250-carton) minimum.`,
    faq: [
      ['Can I buy Nerds Gummy Clusters wholesale in Australia?', 'Yes. We stock Nerds Gummy Clusters and other Nerds lines in Australia and sell them by the carton to registered businesses.'],
      ['What is the minimum order?', 'Five pallets (250 cartons) for the whole order, mixed across any lines on the order sheet.'],
      ['Are you the official Nerds distributor?', 'No. We are an independent Australian wholesaler that buys and resells the branded product. We are not affiliated with the brand owner.'],
    ],
  },
  warheads: {
    title: "Warheads Wholesale Australia — Sour Lollies & Soda by the Carton",
    description: "Warheads wholesale for Australian businesses: Extreme Sour hard candy, sour chews and Warheads soda cans by the carton. Free ABN signup for prices.",
    intro: "Warheads by the carton for Australian stores: Extreme Sour hard candy and chews for the counter, plus Warheads soda cans in several flavours for the fridge.",
    updated: "2026-12-30",
    body: `## Warheads wholesale in Australia

Warheads are known for their extreme sour coating, and the sour challenge keeps them popular with kids and teenagers. Besides the lollies, Warheads soda cans give you a matching fridge line.

## What we carry

- **Sour lollies** such as [Warheads Extreme Sour Hard Candy 56 g](/p/warheads-extreme-sour-hard-candy-56g).
- **Soda cans (355 ml)**, for example [Blue Raspberry](/p/warheads-blue-raspberry-soda-cans-355ml), [Black Cherry](/p/warheads-black-cherry-can-355ml) and [Green Apple](/p/warheads-green-apple-355ml), 12 to a carton.

Every Warheads line is listed above. See also our [American lollies page](/brand/american-lollies), [lollies](/c/lollies) and [drinks](/c/drinks).

## Ordering

Sign up free with your ABN to see trade prices, then mix Warheads with anything else toward the five-pallet (250-carton) minimum.`,
    faq: [
      ['Do you sell Warheads wholesale in Australia?', 'Yes. We stock Warheads lollies and soda in Australia and sell them by the carton to registered businesses.'],
      ['What is the minimum order?', 'Five pallets (250 cartons) for the whole order, mixed across any lines on the order sheet.'],
      ['Are you the official Warheads distributor?', 'No. We are an independent Australian wholesaler that buys and resells the branded product. We are not affiliated with the brand owner.'],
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
  "nuga-soft-nougat-bar-almond-70g": { updated: "2026-12-30", md: "Looking for **wholesale nougat bars**? Nuga soft nougat comes in [Almond](/p/nuga-soft-nougat-bar-almond-70g), [Caramel](/p/nuga-soft-nougat-bar-caramel-70g) and [Red Fruits & Honey](/p/nuga-soft-nougat-bar-red-fruits-and-honey-70g), 15 bars to a carton, for the counter or the confectionery aisle. See more in [chocolate](/c/chocolate) and [lollies](/c/lollies)." },
  "nuga-soft-nougat-bar-caramel-70g": { updated: "2026-12-30", md: "Looking for **wholesale nougat bars**? Nuga soft nougat comes in [Almond](/p/nuga-soft-nougat-bar-almond-70g), [Caramel](/p/nuga-soft-nougat-bar-caramel-70g) and [Red Fruits & Honey](/p/nuga-soft-nougat-bar-red-fruits-and-honey-70g), 15 bars to a carton. See more in [chocolate](/c/chocolate)." },
  "nuga-soft-nougat-bar-red-fruits-and-honey-70g": { updated: "2026-12-30", md: "Looking for **wholesale nougat bars**? Nuga soft nougat comes in [Almond](/p/nuga-soft-nougat-bar-almond-70g), [Caramel](/p/nuga-soft-nougat-bar-caramel-70g) and [Red Fruits & Honey](/p/nuga-soft-nougat-bar-red-fruits-and-honey-70g), 15 bars to a carton. See more in [chocolate](/c/chocolate)." },
  "cinnamon-bun-cookie-dough-theatre-box-88g": { updated: "2026-12-30", md: "**Cinnamon bun lollies wholesale:** theatre boxes like this sell at cinemas, servos and lolly shops. Also see [Cookie Dough Cinnamon Bun Bites](/p/cookie-dough-cinnamon-bun-bites-theatre-box-88g) and the rest of our [lollies](/c/lollies)." },
  "cookie-dough-cinnamon-bun-bites-theatre-box-88g": { updated: "2026-12-30", md: "**Cinnamon bun lollies wholesale:** theatre boxes like this sell at cinemas, servos and lolly shops. Also see [Cinnamon Bun Cookie Dough](/p/cinnamon-bun-cookie-dough-theatre-box-88g) and the rest of our [lollies](/c/lollies)." },
  "arizona-rx-energy-herbal-tonic-680ml": { updated: "2026-12-30", md: "**Arizona energy tonic wholesale:** this 680 ml can sits well in the fridge beside the other [Arizona drinks](/brand/arizona) and our [drinks range](/c/drinks). Australian businesses can buy it by the carton of 24 after a free ABN signup." },
  "witors-bianco-cuore-milk-chocolate-with-cereals-125g": { updated: "2026-12-30", md: "**Witor's Bianco Cuore wholesale:** Italian Witor's chocolate by the carton of 12, alongside [Golden Pistachio](/p/witors-golden-pistachio-with-milk-chocolate-125g) and [Dark Chocolate Cherry & Liqueur](/p/witors-original-dark-chocolate-cherry-and-liqueur-125g). A good gift-shelf line for delis and continental grocers; see all [chocolate](/c/chocolate)." },
  "wrigleys-5-gum-blueberry-32g": { updated: "2026-12-30", md: "**5 Gum Blueberry wholesale** for servos and convenience stores: carton of 10, a counter line next to the other [Wrigley's 5 Gum flavours](/p/wrigleys-5-gum-watermelon-32g). See all [Wrigley's](/brand/wrigleys) lines and the full [gum and mints](/c/gum-mints) range." },
  "finetime-jersey-caramels-850g": { updated: "2026-12-30", md: "Need **bulk Jersey Caramels**? For pick-and-mix walls there are also 8 kg bulk cartons: [Sweet World Bulk Jersey Caramels](/p/sweet-world-bulk-jersey-caramels-8kg) and [Jersey Caramel Bulk](/p/jersey-caramel-bulk-8kg). See all [lollies](/c/lollies)." },
  "sweet-world-bulk-jersey-caramels-8kg": { updated: "2026-12-30", md: "**Bulk Jersey Caramels** for pick-and-mix walls and lolly shops. Also see [Jersey Caramel Bulk 8 kg](/p/jersey-caramel-bulk-8kg) and the [Finetime Jersey Caramels 850 g](/p/finetime-jersey-caramels-850g) bag for shelves; more in [lollies](/c/lollies)." },
  "jersey-caramel-bulk-8kg": { updated: "2026-12-30", md: "**Bulk Jersey Caramels** for pick-and-mix walls. Also see [Sweet World Bulk Jersey Caramels 8 kg](/p/sweet-world-bulk-jersey-caramels-8kg) and the [Finetime Jersey Caramels 850 g](/p/finetime-jersey-caramels-850g) bag; more in [lollies](/c/lollies)." },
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
