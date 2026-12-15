// Gap products (added 2026-12-15): real branded lines buyers search for that are not on the supplier sheet yet.
// They are SOURCED TO ORDER and have NO price: the site shows "Price on request" and a quote request (/contact?product=<slug>)
// instead of a price and carton stepper, and the order API refuses them. Never add a price, carton size or stock claim here
// unless it is confirmed. When a line gets a real buy price, move it to the review sheet (tools/catalogue-review.json) and
// delete it here (keep the slug so the URL survives).
// body: markdown (see format notes in src/guides.ts); internal links must be real URLs. Australian English. No prices.

export type GapProduct = {
  slug: string; name: string; cat: "lollies" | "drinks" | "chocolate" | "biscuits"; size: string; brand: string; bulk?: boolean;
  title: string; // ≤ 65 chars
  description: string; // 140–160 chars
  body: string; // 80–200 words, markdown
  added: string; // sitemap lastmod (YYYY-MM-DD)
};

const ASK = "When you ask for a quote, tell us the quantity you need, your delivery postcode and when you need it.";

export const GAP_PRODUCTS: GapProduct[] = [
  {
    slug: "koska-mixed-flavoured-turkish-delight-500g", name: "Koska Mixed Flavoured Turkish Delight", cat: "chocolate", size: "500g", brand: "Koska", added: "2026-12-15",
    title: "Koska Mixed Turkish Delight 500g Wholesale Australia",
    description: "Koska mixed flavoured Turkish delight 500 g, sourced to order for Australian businesses. Price on request — free ABN signup, then ask us for a quote.",
    body: `Koska is one of Turkey's best-known lokum and halva makers, and its mixed flavoured Turkish delight in the 500 g box is the size gift shops, Middle Eastern and Mediterranean grocers and delis reach for at Christmas, Ramadan and Eid. A 500 g box gives customers an assortment of fruit-flavoured cubes dusted in sugar — a step up from a snack tray and a natural fit for hampers.

We source this line to order for registered Australian businesses, so availability and the carton size are confirmed with your quote. ${ASK}

Pair it with our [Koska pistachio Turkish delight](/p/koska-turkish-delight-with-pistachio-500g), the trays and chests on our [Turkish delight wholesale page](/brand/turkish-delight), or nougat such as [Fiasconaro pistachio torrone](/p/fiasconaro-sicilian-pistachio-torrone-150g) for a Mediterranean sweets shelf.`,
  },
  {
    slug: "koska-turkish-delight-with-pistachio-500g", name: "Koska Turkish Delight with Pistachio", cat: "chocolate", size: "500g", brand: "Koska", added: "2026-12-15",
    title: "Koska Pistachio Turkish Delight 500g Wholesale Australia",
    description: "Koska Turkish delight with pistachio, 500 g box, made in Turkey and sourced to order for Australian retailers. Price on request after free ABN signup.",
    body: `Pistachio is the flavour most Turkish delight buyers ask for by name, and Koska's 500 g box of lokum with pistachio is a product of Turkey sold through Turkish, Greek and Middle Eastern grocers worldwide. The nut-studded cubes look premium on the shelf, which makes the box a steady seller for gift shops, delis, cafés with a retail counter and Christmas hamper packers.

This line is sourced to order: we confirm availability, the best-before date and the carton size with your quote. ${ASK} Tell us too if you also want the [Koska mixed flavoured box](/p/koska-mixed-flavoured-turkish-delight-500g).

See every tray, chest and box on our [Turkish delight wholesale page](/brand/turkish-delight), or add a pistachio theme with [Fiasconaro pistachio torrone](/p/fiasconaro-sicilian-pistachio-torrone-150g).`,
  },
  {
    slug: "hazer-baba-assorted-turkish-delight-125g", name: "Hazer Baba Assorted Turkish Delight", cat: "chocolate", size: "125g", brand: "Hazer Baba", added: "2026-12-15",
    title: "Hazer Baba Turkish Delight 125g Wholesale Australia",
    description: "Hazer Baba assorted Turkish delight 125 g — rose, lemon and mint — sourced to order for Australian shops. Price on request after free ABN signup.",
    body: `Hazer Baba traces its Turkish delight back to Eastern Turkey in 1888, and the brand's small assorted box is a familiar sight in import shops in the UK and New Zealand. The 125 g box holds three classic flavours — rose, lemon and mint — at a price point that works at the counter and as a stocking filler, rather than as a big gift box.

It suits lolly shops, delis, Mediterranean grocers, gift and souvenir stores and convenience stores that want an affordable Turkish delight facing beside the bigger [Koska 500 g boxes](/p/koska-mixed-flavoured-turkish-delight-500g).

We source Hazer Baba to order for registered Australian businesses; availability, best-before dates and carton size are confirmed with the quote. ${ASK} Compare the full range on our [Turkish delight wholesale page](/brand/turkish-delight).`,
  },
  {
    slug: "sultans-rose-and-lemon-turkish-delight-325g", name: "Sultan's Rose & Lemon Turkish Delight", cat: "chocolate", size: "325g", brand: "Sultan's", added: "2026-12-15",
    title: "Sultan's Rose & Lemon Turkish Delight 325g Wholesale",
    description: "Sultan's rose and lemon Turkish delight, 325 g box made in Samsun, Turkey — sourced to order for Australian businesses. Price on request after signup.",
    body: `Sultan's makes Turkish delight at its own production site in Samsun, on Turkey's Black Sea coast, and has sold to the UK market for decades. The 325 g rose and lemon box pairs the two classic flavours in a mid-size gift pack that sits neatly between a small counter box and a large chest.

It is a seasonal favourite for gift shops, delis, continental grocers and lolly shops in the run-up to Christmas, and sells year-round in Middle Eastern and Mediterranean food stores.

We source Sultan's to order: availability, the best-before date and the carton size are confirmed with your quote. ${ASK} For more boxes, trays and chests — including [Koska](/p/koska-turkish-delight-with-pistachio-500g) and [Hazer Baba](/p/hazer-baba-assorted-turkish-delight-125g) — see our [Turkish delight wholesale page](/brand/turkish-delight).`,
  },
  {
    slug: "lotus-biscoff-spread-8kg", name: "Lotus Biscoff Spread Catering Pail", cat: "biscuits", size: "8kg", brand: "Lotus Biscoff", bulk: true, added: "2026-12-15",
    title: "Biscoff Spread 8kg Catering Pail Wholesale Australia",
    description: "Lotus Biscoff spread in the 8 kg catering pail for cafés, bakeries and dessert bars, sourced to order in Australia. Price on request after free ABN signup.",
    body: `The 8 kg pail is the largest Biscoff spread Lotus makes for food professionals — the format bakeries, dessert bars, doughnut and waffle shops and catering kitchens use when the [1.6 kg jar](/p/lotus-biscoff-spread-1-6kg) runs out too often. It is the same caramelised biscuit spread, for fillings, drizzles, cheesecake bases, shakes and Biscoff lattes.

We source the 8 kg pail to order for registered Australian businesses. Availability and lead time are confirmed with the quote. ${ASK} Let us know if you also need [Biscoff cookie crumbs](/p/lotus-biscoff-cookie-crumbs-750g) or the [bulk carton of 300 biscuits](/p/lotus-biscoff-bulk) for coffee service.

Store pails sealed, cool and dry, and allow for summer storeroom temperatures. Every Biscoff line we carry is on our [Lotus Biscoff wholesale page](/brand/lotus-biscoff); menu and storage tips are in our [Biscoff buying guide](/guides/biscoff-wholesale-australia-buying-guide). *Lotus and Biscoff are trademarks of their owner; we are an independent supplier.*`,
  },
  {
    slug: "lotus-biscoff-cookie-crumbs-750g", name: "Lotus Biscoff Cookie Crumbs", cat: "biscuits", size: "750g", brand: "Lotus Biscoff", bulk: true, added: "2026-12-15",
    title: "Biscoff Cookie Crumbs 750g Wholesale Australia",
    description: "Lotus Biscoff cookie crumbs, 750 g foodservice bag for toppings, cheesecake bases and shakes. Sourced to order in Australia — price on request after signup.",
    body: `Biscoff cookie crumbs are crushed Biscoff biscuits in a 750 g bag, part of the Lotus range for food professionals. Cafés, ice-cream and dessert shops, bakeries and caterers use them as a ready-made topping for sundaes, freakshakes, coffees and yoghurt, and as a base for cheesecakes and slices — no crushing biscuits by hand behind the counter.

Pair the crumbs with [Biscoff spread 1.6 kg](/p/lotus-biscoff-spread-1-6kg) or the [8 kg catering pail](/p/lotus-biscoff-spread-8kg) and the [Biscoff topping](/p/lotus-biscoff-topping-eu-1l) to build a full Biscoff menu from one supplier.

This line is sourced to order for registered Australian businesses; availability and carton size are confirmed with the quote. ${ASK} See every line on our [Lotus Biscoff wholesale page](/brand/lotus-biscoff). *Lotus and Biscoff are trademarks of their owner; we are an independent supplier.*`,
  },
  {
    slug: "uk-cadbury-dairy-milk-block-850g", name: "UK Cadbury Dairy Milk Block", cat: "chocolate", size: "850g", brand: "Cadbury", added: "2026-12-15",
    title: "UK Cadbury Dairy Milk 850g Block Wholesale Australia",
    description: "UK Cadbury Dairy Milk 850 g block — bulk milk chocolate for import shops, gifting and hospitality. Sourced to order in Australia; price on request.",
    body: `The 850 g Cadbury Dairy Milk block is the giant UK-made bar — a talking point on an imports shelf and a practical bulk milk chocolate for businesses that break it up for hampers, dessert platters or staff rooms. British expats and fans of the UK recipe look for it by name.

It suits British and import food shops, lolly shops, gift stores and party suppliers, especially at Christmas, Easter and Father's Day. For a smaller UK block, see the [Cadbury Dairy Milk 360 g](/p/uk-cadbury-dairy-milk-chocolate-bar-360g).

We source this line to order for registered Australian businesses; availability, best-before dates and carton size are confirmed with your quote. ${ASK} Chocolate travels best in cooler months or with temperature-aware freight — ask us about timing. More lines: [Cadbury wholesale](/brand/cadbury) and [all chocolate](/c/chocolate).`,
  },
  {
    slug: "uk-cadbury-dairy-milk-chocolate-bar-360g", name: "UK Cadbury Dairy Milk Chocolate Bar", cat: "chocolate", size: "360g", brand: "Cadbury", added: "2026-12-15",
    title: "UK Cadbury Dairy Milk 360g Bar Wholesale Australia",
    description: "UK Cadbury Dairy Milk 360 g sharing bar, sourced to order for Australian import shops, lolly shops and gift stores. Price on request after free signup.",
    body: `The large 360 g Cadbury Dairy Milk bar is the UK sharing and gifting block — the plain milk chocolate version of the [UK Dairy Milk Mint 360 g](/p/uk-cadbury-dairy-milk-mint-block-360g) and [Biscoff 350 g](/p/uk-cadbury-dairy-milk-biscoff-block-350g) blocks already on our order sheet. Customers who prefer the British recipe buy it as a treat or a gift, and it anchors a UK chocolate facing next to Wispa, Twirl and Galaxy.

Good for British and import food shops, lolly shops, gift stores, newsagents and party suppliers. Bulk milk chocolate buyers can also look at the [850 g block](/p/uk-cadbury-dairy-milk-block-850g) and [Milka Alpine Milk 270 g](/p/eu-milka-alpine-milk-chocolate-270g).

Sourced to order for registered Australian businesses: we confirm availability, best-before date and carton size with the quote. ${ASK} See all [Cadbury lines](/brand/cadbury).`,
  },
  {
    slug: "eu-milka-alpine-milk-chocolate-270g", name: "EU Milka Alpine Milk Chocolate", cat: "chocolate", size: "270g", brand: "Milka", added: "2026-12-15",
    title: "Milka Alpine Milk 270g Bar Wholesale Australia",
    description: "Milka Alpine Milk chocolate in the large 270 g bar, sourced to order for Australian import and continental shops. Price on request after free ABN signup.",
    body: `Milka's Alpine Milk chocolate in the large 270 g bar is the family-size version of the classic purple 100 g tablet sold across Europe and the UK. European customers know it on sight, and the big format gives import, continental and Eastern European grocers a value-size milk chocolate that stands out from local blocks.

It works for continental delis, European and import food shops, lolly shops and gift stores, and as bulk milk chocolate for businesses that portion it for hampers. Add the [Milka flavours already on our order sheet](/brand/milka) — Oreo, caramel, hazelnut and more — for a full Milka facing.

This line is sourced to order for registered Australian businesses; availability, best-before date and carton size are confirmed with your quote. ${ASK} Heat-sensitive: ask us about freight timing in summer.`,
  },
  {
    slug: "chupa-chups-lollipop-drum-150-x-12g", name: "Chupa Chups Lollipop Drum (150 Pieces)", cat: "lollies", size: "150 x 12g", brand: "Chupa Chups", bulk: true, added: "2026-12-15",
    title: "Chupa Chups Drum 150 Lollipops Wholesale Australia",
    description: "Chupa Chups drum of 150 x 12 g lollipops in a resealable tub — a counter display for shops, cafés and events. Sourced to order; price on request.",
    body: `The Chupa Chups drum holds 150 individually wrapped 12 g lollipops in a resealable plastic tub, mixing fruit flavours such as strawberry, grape, watermelon, cola and lemonade with strawberry cream and chocolate-vanilla. The tub doubles as a counter display: open the lid at the register and it sells itself.

It suits servos, milk bars, cafés, hairdressers and barbers, party suppliers, schools' canteens and event organisers who want a mid-size bulk format between our [50-pop tubes](/p/chupa-chups-mini-the-best-of-50pcs-tubes) and the [1,000-piece mega tin](/p/chupa-chups-best-of-1000-mega-tin).

We source the drum to order for registered Australian businesses; availability and carton size are confirmed with the quote. ${ASK} Every Chupa Chups line we carry is on our [Chupa Chups wholesale page](/brand/chupa-chups).`,
  },
  {
    slug: "arizona-green-tea-with-honey-pet-500ml", name: "Arizona Green Tea with Honey PET", cat: "drinks", size: "500ml", brand: "Arizona", added: "2026-12-15",
    title: "Arizona Green Tea with Honey 500ml Wholesale Australia",
    description: "AriZona Green Tea with Honey in the 500 ml PET bottle — the resealable fridge size. Sourced to order for Australian businesses; price on request.",
    body: `AriZona's Green Tea with Honey is the brand's best-known flavour, and the 500 ml resealable PET bottle is the format sold in New Zealand and the UK alongside the big 680 ml cans. A smaller, resealable bottle suits grab-and-go fridges, school-adjacent shops, gyms, cafés and vending machines where the tall can is too much.

Stock it beside the [680 ml Green Tea with Honey can](/p/arizona-green-tea-with-honey-680ml) and the rest of our [Arizona range](/brand/arizona) — Mucho Mango, Watermelon, Arnold Palmer and more — for a full AriZona facing.

We source the 500 ml bottle to order for registered Australian businesses: availability, best-before dates, label and carton size are confirmed with your quote. ${ASK}`,
  },
  {
    slug: "fiasconaro-sicilian-pistachio-torrone-150g", name: "Fiasconaro Sicilian Pistachio Torrone", cat: "chocolate", size: "150g", brand: "Fiasconaro", added: "2026-12-15",
    title: "Fiasconaro Pistachio Torrone 150g Wholesale Australia",
    description: "Fiasconaro Sicilian pistachio torrone, 150 g soft nougat with Sicilian honey — made in Italy, sourced to order for Australian delis. Price on request.",
    body: `Fiasconaro is a Sicilian pastry maker from Castelbuono, and its pistachio torrone is a soft nougat bar packed with pistachios and sweetened with Sicilian honey, finished in wafer. Made in Italy, it is a classic Christmas line for Italian and continental delis, providores, gift-hamper packers and cafés that sell sweets with coffee.

Allergens to note on your shelf: nuts and egg white; the maker states it may contain traces of gluten and soya. Pair it with [Fiasconaro torroncini](/p/fiasconaro-sicilian-style-torroncini-250g), [Nuga soft nougat bars](/p/nuga-soft-nougat-bar-almond-70g) and [Tony's honey almond nougat](/p/tonys-chocolate-honey-almond-nougat-180g) for a nougat range.

Sourced to order for registered Australian businesses: availability, best-before date and carton size are confirmed with your quote. ${ASK} Order early for Christmas.`,
  },
  {
    slug: "fiasconaro-sicilian-style-torroncini-250g", name: "Fiasconaro Sicilian Style Torroncini", cat: "chocolate", size: "250g", brand: "Fiasconaro", added: "2026-12-15",
    title: "Fiasconaro Torroncini 250g Gift Bag Wholesale Australia",
    description: "Fiasconaro Sicilian-style torroncini, 250 g gift bag of chocolate-coated mini nougats in six flavours. Sourced to order for Australian shops; price on request.",
    body: `Torroncini are bite-size nougats, and Fiasconaro's Sicilian-style gift bag holds 250 g of them coated in six chocolates: dark, milk, white, lemon, orange and coffee. They are made in Italy, mostly with Sicilian almonds and Sicilian honey.

The clear gift bag sells on looks at Christmas and Easter in Italian delis, providores, gift shops and cafés, and the mixed flavours suit hamper packers and corporate gifting.

We source torroncini to order for registered Australian businesses; availability, best-before dates and carton size are confirmed with the quote. ${ASK} Chocolate-coated lines need cool storage — ask us about freight timing in summer. Add the [Fiasconaro pistachio torrone 150 g](/p/fiasconaro-sicilian-pistachio-torrone-150g) or the [Christmas stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers) for more seasonal ideas.`,
  },
  {
    slug: "uk-cadbury-mini-eggs-bag-80g", name: "UK Cadbury Mini Eggs Bag", cat: "chocolate", size: "80g", brand: "Cadbury", added: "2026-12-15",
    title: "UK Cadbury Mini Eggs 80g Wholesale Australia — Easter",
    description: "UK Cadbury Mini Eggs 80 g bag for Easter: the crisp-shelled milk chocolate eggs British buyers ask for. Sourced to order in Australia; price on request.",
    body: `Cadbury Mini Eggs are milk chocolate eggs in a crisp, pastel sugar shell, and the 80 g bag is the everyday UK size. British expats and import-shop regulars look for the UK version every Easter, and bakers use Mini Eggs to decorate Easter slices, cupcakes and cookies.

Good for British and import food shops, lolly shops, newsagents, convenience stores and cafés that bake for Easter. Pair with Easter novelty lines such as [Pez Easter dispensers](/p/pez-dispenser-easter-17g) and our [Cadbury range](/brand/cadbury).

Mini Eggs are seasonal, so order early: we source them to order for registered Australian businesses and confirm availability, best-before date and carton size with your quote. ${ASK} Easter stock is best confirmed by February.`,
  },
  {
    slug: "reeses-peanut-butter-tree-34g", name: "Reese's Peanut Butter Tree", cat: "chocolate", size: "34g", brand: "Reese's", added: "2026-12-15",
    title: "Reese's Peanut Butter Tree 34g Wholesale Australia",
    description: "Reese's Peanut Butter Trees, 34 g Christmas tree-shaped milk chocolate and peanut butter treats. Seasonal, sourced to order in Australia; price on request.",
    body: `Reese's Peanut Butter Tree is the Christmas version of the classic cup: milk chocolate and Reese's peanut butter filling shaped like a Christmas tree, in a 34 g single. Fans of American candy buy it as a stocking filler and Secret Santa gift, and it is a strong impulse line on a Christmas counter.

It suits American candy and import shops, lolly shops, servos and convenience stores, and party suppliers. Pair it with the year-round Reese's lines on our order sheet — [Big Cups](/p/reeses-big-cup-single-39g) and [miniature cups](/p/reeses-miniature-cups-150g) — and our [Christmas stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers).

This is a seasonal line sourced to order for registered Australian businesses: availability, best-before date and carton size are confirmed with your quote. ${ASK} Contains peanuts and milk.`,
  },
];
