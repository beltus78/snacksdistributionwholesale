// Optional long-form copy for /c/<category> pages (rendered below the product list on page 1).
// body: guide-style markdown (see the format notes in src/guides.ts). Internal links must be real URLs.
// Never write prices here: they are shown only after free ABN signup.

export type CategoryContent = {
  title: string; // ≤ 65 chars, used as the <title>
  description: string; // 140–160 chars
  intro: string; // short line under the H1
  body: string; // markdown
  faq: [string, string][];
  updated: string; // sitemap lastmod for the category page (YYYY-MM-DD)
};

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  chocolate: {
    title: "Wholesale Chocolate Australia — Bulk Milk Chocolate by the Carton",
    description: "Bulk milk chocolate wholesale for Australian businesses: American, UK and European bars, king sizes, blocks and 6.5 kg bulk packs by the carton. ABN signup.",
    intro: "Bulk milk chocolate wholesale — American, UK and European bars by the carton, plus king sizes, giant bars, Dubai pistachio chocolate and Turkish delight.",
    updated: "2026-12-18",
    body: `## Bulk milk chocolate wholesale for Australian shops

Milk chocolate is the part of the chocolate shelf that sells to everyone. Imported milk chocolate does something extra for an Australian store: customers recognise the American and British bars from films, travel and social media, and they cannot find most of them at the supermarket. That makes them a reason to visit a servo, milk bar, lolly shop, convenience store or gift shop.

This page is our full chocolate order sheet. Registered Australian businesses can buy every line by the carton and mix chocolate with lollies, chips, drinks and biscuits to reach the minimum order of five pallets (250 mixed cartons). Trade prices appear as soon as you [sign up free with your ABN](/signup).

## American milk chocolate bars

American milk chocolate has a different taste from the chocolate most Australians grew up with — slightly tangy, less creamy — and people who know it ask for it by name.

- **Hershey's** — the [classic milk chocolate bar 42 g](/p/hersheys-bar-milk-chocolate-42g), [milk chocolate with almonds](/p/hersheys-milk-chocolate-almond-41g), the [king size 73 g](/p/hersheys-king-size-milk-chocolate-73g) and the [giant bar 214 g](/p/hersheys-milk-chocolate-giant-bar-214g). Bulk buyers often add the [Hershey's Kisses 1 kg party pack](/p/hersheys-kisses-milk-chocolate-party-pack-1kg). See every line on the [Hershey's wholesale page](/brand/hersheys).
- **Reese's** — milk chocolate and peanut butter is the best-known American combination, from [peanut butter cups 42 g](/p/reeses-peanut-butter-cups-42g) and [king size cups](/p/reeses-pnb-cup-king-size-79g) to the [miniature cups party pack 1 kg](/p/reeses-minature-cups-party-pack-1kg). Full range on the [Reese's wholesale page](/brand/reeses).
- **King-size bars** such as [Butterfinger](/p/butterfinger-king-size-104g), [100 Grand](/p/100-grand-chocolate-king-size-64g) and [Almond Joy](/p/almond-joy-coconut-and-almond-king-size-91g) give the counter box a premium tier above the standard singles.

## UK and European milk chocolate

British milk chocolate is a different product from the locally made bars, and expat and travelled customers notice. Stock the UK lines with their own shelf label so customers can find them.

- **UK Cadbury** — blocks and bars such as [Dairy Milk Caramel 120 g](/p/uk-cadbury-dairy-milk-caramel-120g), [Dairy Milk Oreo 120 g](/p/uk-cadbury-dairy-milk-oreo-120g), [Dairy Milk Biscoff block 350 g](/p/uk-cadbury-dairy-milk-biscoff-block-350g) and [Caramilk 80 g](/p/uk-cadbury-caramilk-golden-caramel-80g). The [UK Dairy Milk block 850 g](/p/uk-cadbury-dairy-milk-block-850g) is sourced to order — price on request. All lines on the [Cadbury wholesale page](/brand/cadbury).
- **Galaxy** — [smooth milk chocolate 100 g](/p/uk-galaxy-smooth-milk-chocolate-bar-100g) and [caramel 135 g](/p/uk-galaxy-caramel-milk-chocolate-bar-135g); more on the [Galaxy page](/brand/galaxy).
- **Milka** — Alpine milk chocolate from Europe, including [Alpine milk 90 g](/p/eu-milka-alpine-chocolate-90g) and [Oreo 100 g](/p/eu-milka-oreo-chocolate-100g); see the [Milka page](/brand/milka).
- **Tony's Chocolonely** — [milk chocolate 180 g](/p/tonys-milk-chocolate-180g) and [snack-size milk 50 g](/p/tonys-snack-size-milk-chocolate-50g) for delis and gift shops; see the [Tony's page](/brand/tonys).

## Bulk packs for pick-and-mix and catering

For true bulk milk chocolate — loose product by weight rather than wrapped bars — look at the 6.5 kg bulk cartons such as [Fyna milk chocolate black bullets](/p/fyna-milk-chocolate-black-bullets-6-5kg) and [Fyna milk chocolate raspberry bullets](/p/fyna-milk-chocolate-raspberry-bullets-6-5kg). They suit pick-and-mix walls, lolly shops that weigh out bags, cinemas and party suppliers. The [Fyna page](/brand/fyna) lists the other sizes.

## Ranging tips for an Australian summer

- **Split the shelf by origin.** "American", "UK" and "European" labels help customers find the bar they came in for, and stop them comparing an imported bar with a local supermarket special.
- **Use the counter box for singles, the shelf for blocks.** Singles and king sizes sell on impulse near the register; blocks and giant bars sell as gifts and sharing packs.
- **Plan for heat.** Chocolate is the category most affected by hot weather. Store it somewhere cool, keep it away from windows and fridge exhaust, check cartons for bloom on arrival and sell seasonal chocolate before the hottest weeks. Our [Christmas and summer stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers) covers this in more detail.
- **Check labels.** Imported chocolate sold in Australia needs English labelling that meets the Food Standards Code, including allergens such as milk, soy, peanuts and tree nuts. See our [compliance page](/compliance).

Freight is quoted to your door in every state and territory — see [delivery](/delivery). For a whole-store plan, read our [guide to buying imported snacks wholesale](/guides/how-to-buy-imported-snacks-wholesale-australia).

*Brand names belong to their owners. Snacks Distribution Wholesale is an independent supplier and is not affiliated with any of these brands.*`,
    faq: [
      ["Can I buy bulk milk chocolate without an ABN?", "No. We sell to Australian businesses only. Sign up free with a valid ABN and trade prices for every chocolate line unlock straight away."],
      ["Do you sell American and UK milk chocolate by the carton?", "Yes. Hershey's, Reese's and American king-size bars, UK Cadbury and Galaxy, and European Milka and Tony's are all sold by the carton. Carton sizes are shown on each product page."],
      ["Do you have loose bulk chocolate for pick-and-mix?", "Yes. Fyna milk chocolate bullets come in 6.5 kg bulk cartons, and Hershey's Kisses and Reese's miniature cups come in 1 kg party packs."],
      ["What is the minimum order?", "Five pallets, or 250 mixed cartons, across the whole range. Chocolate can be mixed with lollies, chips, drinks and biscuits to reach it."],
      ["How should I store imported chocolate in summer?", "Keep it somewhere cool and out of direct sun, away from windows and fridge exhaust air, and check each carton for bloom or soft packs on arrival before it goes on the shelf."],
    ],
  },
};
