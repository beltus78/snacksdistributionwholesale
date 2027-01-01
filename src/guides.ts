// Buyer guides (SEO articles). English only — served at /guides and /guides/<slug> (en-AU).
// The automated SEO task appends new guides to GUIDES.
//
// Body format (simple markdown): "## " / "### " headings, blank line between paragraphs,
// "- " bullet lists, "1. " numbered lists, **bold**, *italic*, [text](/path). Internal paths are
// written as site paths (e.g. /shop, /c/lollies, /wholesale/nsw).
// Every internal link must point to a page that exists (see src/index.ts route()).
// Never invent prices, statistics, reviews or legal guarantees. Regulatory content must cite the
// regulation and stay general ("check with your authority").

export type Guide = {
  slug: string;
  title: string; // H1
  seoTitle?: string; // full <title> used as-is, ≤ 65 chars (otherwise the H1 + " | Snacks Distribution Wholesale")
  description: string; // meta description, 140–160 chars
  excerpt: string; // 1–2 sentences for the guides index
  published: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD
  body: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "how-to-buy-imported-snacks-wholesale-australia",
    title: "How to Buy Imported Snacks Wholesale in Australia: ABN, Pallets, GST and Freight",
    seoTitle: "How to Buy Imported Snacks Wholesale in Australia",
    description: "A step-by-step guide for Australian retailers buying imported snacks and drinks wholesale: trade signup with an ABN, mixed pallets, GST, payment and freight.",
    excerpt: "Imported lollies, chips and drinks are some of the best-selling lines in Australian convenience and variety stores. Here is how buying them wholesale works, step by step.",
    published: "2026-11-20",
    body: `Walk into almost any servo, milk bar, variety store or lolly shop in Australia and you will find a wall of imported snacks: American candy, Korean ramen, Japanese chocolate, limited-edition sodas. For many stores they are now a core category, with strong margins and customers who come back for new flavours.

Buying them wholesale is straightforward once you know how it works. This guide covers the process from sign-up to delivered pallets.

## Who can buy wholesale?

Wholesale suppliers sell to registered businesses, not to the public. Typical buyers include:

- Convenience stores, servos and milk bars
- Discount and variety stores, and lolly or "candy" shops
- Cafés, takeaways and gift shops
- Vending and office-snack operators
- Online shops and market stallholders

You will need an active **ABN**. On our site the ABN is checked when you sign up, and prices unlock straight away — there is no waiting for approval. [Sign up free](/signup) to see trade prices.

## Step 1: Understand cartons and pallets

Imported snacks are sold by the **carton** (for example a carton of 12 bars or 24 cans), and orders ship by the **pallet**. Our minimum order is 5 pallets, which is 250 cartons, and you can mix any lines across every category. A mixed order lets one delivery cover your lollies, chocolate, chips, drinks and pantry lines at once.

Tips for building a first order:

- Start with proven sellers in each category, then add a few new or limited lines.
- Balance bulky, light lines like chips with dense ones like drinks.
- Think about turnover: check best-before dates and order quantities you can sell through.

## Step 2: Check prices and GST

Trade prices are shown in Australian dollars **excluding GST**. GST is added on the tax invoice where it applies, and if your business is registered for GST you may be able to claim it back as an input tax credit — your accountant can confirm. Freight is quoted separately once your order is in.

## Step 3: Send your order and choose how to pay

You add cartons to a quote cart and send the order without paying online. Payment options for trade orders typically include:

- **PayID / Osko** — fast bank-to-bank payment, which we accept for orders up to A$10,000.
- **PayPal** — convenient for smaller orders, up to A$3,000.
- **Bank transfer** — for any amount.

You choose a pay-by date within three days. We then email the final price and the freight cost to your door, and nothing is charged before you see it.

## Step 4: Freight to your door

Pallet freight is priced on your postcode, the number of pallets and access at your site. A loading dock or forklift keeps costs down; a tailgate truck can lower pallets to the ground where there is no dock. Delivery covers every state and territory — capital cities, regional towns, [Tasmania](/wholesale/tasmania), the [Northern Territory](/wholesale/northern-territory) and [Western Australia](/wholesale/western-australia) — with longer transit times for remote areas. See [delivery and freight](/delivery) for details.

Because our stock is already held in Australia, there is **no customs clearance or import paperwork** on your side.

## Step 5: Check compliance before you stock

Imported food sold in Australia must meet the Australia New Zealand Food Standards Code — English labelling, allergen declarations, country of origin and, for energy drinks, a legal caffeine range. Products bought from an established Australian wholesaler should already meet these rules, but it is worth understanding them. Read our [imported food compliance](/compliance) page and our guide to [stocking an imported snack range](/guides/imported-snack-range-australian-convenience-store).

## Ready to order?

[Sign up free](/signup) with your ABN, browse the full [order sheet](/shop) or start with [lollies](/c/lollies), [chocolate](/c/chocolate) and [drinks](/c/drinks), and fill five pallets. Read [how to order](/how-to-order) for the full process, or [contact us](/contact) with any question.

*General information only — not tax or legal advice.*`,
  },
  {
    slug: "imported-snack-range-australian-convenience-store",
    title: "How to Build an Imported Snack Range for an Australian Convenience Store",
    seoTitle: "Building an Imported Snack Range for Your Store (Australia)",
    description: "How Australian convenience, variety and lolly stores can plan an imported snack range: best categories, shelf placement, energy drink rules and reordering.",
    excerpt: "Imported snacks can lift basket size and bring customers back — if the range is planned. A practical guide to choosing categories, placing stock and reordering.",
    published: "2026-11-20",
    body: `Imported snacks have become a destination category for many Australian stores. Customers — often teenagers and young adults who discovered the products online — will travel for a flavour they saw on social media. But an imported range only works if it is planned: the wrong mix ties up cash and shelf space, while the right one turns over quickly at good margins.

This guide walks through how to plan a range for a convenience store, servo, milk bar, variety store or lolly shop.

## Start with the categories that move

Most successful imported ranges are built around a handful of core categories:

- **[Lollies and confectionery](/c/lollies)** — gummies, sours, taffy and theatre boxes. Small, colourful and ideal near the counter.
- **[Chocolate](/c/chocolate)** — American bars, king sizes and trend lines such as Dubai-style chocolate.
- **[Chips and savoury snacks](/c/chips)** — hot chips, unusual crisp flavours, popcorn and jerky.
- **[Drinks](/c/drinks)** — sodas, iced teas and energy drinks, the category customers most often buy on impulse.
- **[Novelty candy](/c/novelty)** — toy candy and dispensers that appeal to kids and gift buyers.

Add [gum and mints](/c/gum-mints), [biscuits](/c/biscuits) and [breakfast and pantry](/c/pantry) lines such as US cereals once the core is working.

## Give the range a home

Imported snacks sell best when customers can see them as a range rather than scattered through the store:

- **A dedicated bay or wall** signals "this shop has the imported stuff" and becomes a reason to visit.
- **Counter units** for small lollies and novelty lines drive impulse sales.
- **A fridge door for imported drinks** — chilled stock sells far faster than warm shelf stock.
- **Clear price tickets** — many imported lines are premium-priced, and customers are more comfortable when the price is visible.

## Mix proven sellers with new lines

A good rule of thumb is to keep most of the range in steady sellers and rotate a smaller share of new or limited-edition flavours. The new lines create interest and social-media buzz; the steady lines pay the rent. When a new line sells through quickly, move it into the core.

## Know the energy drink rule

Energy drinks are one of the biggest imported categories, but they are also where most compliance problems happen. In Australia, formulated caffeinated beverages must contain between **145 and 320 mg of caffeine per litre** under Standard 2.6.4 of the Food Standards Code, and their labels carry specific advisory statements. Many US energy drinks are stronger than the Australian limit and cannot legally be sold here.

Buy energy drinks only from suppliers who list lines within the limit. Our [compliance page](/compliance) explains what we check before a product goes on our order sheet.

## Watch labels, allergens and dates

Imported food sold in Australia must carry an English label with an Australian importer or supplier, allergen information and country-of-origin details. When stock arrives, check that labels are intact and best-before dates suit your sales pace. If a product is ever recalled, a good wholesaler will contact you with instructions.

## Plan your reorders

Imported stock is not always replaced instantly, so reorder before you run out of your best sellers:

1. Track what sells each week, even with a simple tally.
2. Reorder your top sellers when you reach about half of your last order.
3. Use each new order to test a few new lines in small quantities.
4. Drop lines that have not moved after a reasonable period.

Because a wholesale order is mixed by the carton, a single 5-pallet order can restock your best sellers and test new lines at the same time.

## Freight and timing

Stores in capital cities usually receive pallets fastest, while regional areas, WA, the NT and Tasmania take longer. Factor that into your reorder timing — see [delivery and freight](/delivery), or the page for your state such as [New South Wales](/wholesale/nsw), [Victoria](/wholesale/victoria) or [Queensland](/wholesale/queensland).

## Get started

[Sign up free](/signup) with your ABN to see trade prices, then build your range from the full [order sheet](/shop). New to wholesale buying? Read [how to buy imported snacks wholesale in Australia](/guides/how-to-buy-imported-snacks-wholesale-australia) or [contact us](/contact).`,
  },
  {
    slug: "christmas-summer-stock-imported-snacks-australian-retailers",
    title: "Christmas and Summer Holiday Stock: An Imported Snacks Buying Guide for Australian Retailers",
    seoTitle: "Christmas Snack Stock for Australian Retailers: Buying Guide",
    description: "Plan Christmas and summer holiday stock of imported lollies, chocolate, chips and drinks: heat-safe ranging, timing, freight over the break and display ideas.",
    excerpt: "An Australian Christmas is a summer Christmas. Here is how servos, milk bars, lolly shops and convenience stores can plan imported snack stock for the busiest — and hottest — stretch of the year.",
    published: "2026-11-24",
    updated: "2026-12-15",
    body: `In much of the world, Christmas snacks mean chocolate by the fire. In Australia it means a hot shop, a long run of public holidays and the summer school holidays all landing at once. For servos, milk bars, lolly shops, convenience stores and gift shops, late November to the end of January is one long trading season — and imported snacks are one of the easiest ways to give it a lift.

This guide covers how to plan your range, when to order, how to look after stock in the heat and how to keep shelves full while freight slows down over the break.

## Three peaks, not one

It helps to think of the season as three overlapping peaks:

1. **Gifting (late November to Christmas Eve).** Shoppers want stocking fillers, Secret Santa gifts and treats for teachers, colleagues and visitors. Novelty, colourful and "you can't get this at the supermarket" products do best.
2. **Entertaining (Christmas to New Year).** Bigger packs, chips, lollies to share and drinks for barbecues, cricket and the beach.
3. **Summer holidays (January).** Families on the road and kids at home: cold drinks, chips and grab-and-go lollies through servos, holiday towns and tourist strips.

Plan stock for all three rather than one Christmas order, and your shelves won't empty in the week before Christmas only to sit full of the wrong things in January.

## Ranging for a summer Christmas

### Lollies and novelty

[Lollies](/c/lollies) are the safest bet for summer: most travel well in warm weather and work for both gifting and holiday grazing. Sour, chewy and gummy lines from overseas give stocking fillers and pick-and-mix displays something different. [Novelty](/c/novelty) products — candy toys, dispensers, bright packaging — are made for gifting and sit well at the counter.

### Chocolate: buy it, but plan for heat

Imported [chocolate](/c/chocolate) sells strongly before Christmas, but it is the category most affected by an Australian summer. A few practical rules:

- Order chocolate early in the season and plan to sell most of it before Christmas, rather than holding large amounts into January.
- Store it somewhere cool, away from shopfront windows, fridge exhaust air and hot back rooms.
- Keep chocolate away from the front of the shop on hot days; put lollies and chips in the sunniest spots instead.
- Check every carton on arrival and before it goes on the shelf for bloom or soft packs.

If your shop has no air conditioning, lean your range towards lollies, chips, biscuits and drinks.

### Chips and biscuits

Imported [chips](/c/chips) in flavours not found in Australian supermarkets sell for parties and road trips, and they cope with warm weather better than chocolate. [Biscuits](/c/biscuits) and pantry treats fill gift baskets and hampers.

### Gift sweets and seasonal lines

Turkish delight and nougat are classic Christmas gifts that many supermarkets range only thinly. Our [Turkish delight wholesale page](/brand/turkish-delight) lists trays, chests and counter packs, and we can source Italian nougat such as [Fiasconaro pistachio torrone](/p/fiasconaro-sicilian-pistachio-torrone-150g) and seasonal shapes like [Reese's Peanut Butter Trees](/p/reeses-peanut-butter-tree-34g) to order — those are price on request, so ask early. For Easter, lines such as [UK Cadbury Mini Eggs](/p/uk-cadbury-mini-eggs-bag-80g) are best confirmed by February.

### Drinks

[Drinks](/c/drinks) carry the summer: imported soft drinks and novelty flavours sell in fridges all through January. Energy drinks are popular too, but caffeine limits and labelling rules apply in Australia — our [compliance page](/compliance) explains how we handle the Food Standards Code, and our guide to the [imported snack range for a convenience store](/guides/imported-snack-range-australian-convenience-store) goes further into ranging drinks.

## Timing your orders

Christmas is not the time to discover that a pallet is still on the road. Work backwards from your peak:

- **Gifting stock** should be on the shelf by early December at the latest.
- **Entertaining and holiday stock** should arrive before Christmas, because many carriers run reduced services between Christmas Day and New Year, and regional and remote deliveries can take longer.
- **January top-ups** are best ordered before the break if you can hold the stock, rather than relying on a delivery in the first week of January.

Delivery times differ between capital cities, regional towns and remote areas such as the Northern Territory, northern Western Australia and Tasmania. Check our [delivery page](/delivery) and plan extra time if you are outside a capital city. State pages such as [Queensland](/wholesale/queensland), [Western Australia](/wholesale/western-australia) and [Northern Territory](/wholesale/northern-territory) have more on delivery to each area.

## Using a full order well

Our minimum order is five pallets of mixed cartons, so it pays to plan one well-balanced order instead of several small ones. A seasonal order might mix:

- lollies and novelty for gifting and the counter;
- chocolate sized to what you can sell before Christmas;
- chips and biscuits for entertaining;
- drinks for the fridge through January.

Smaller shops sometimes split an order with another local business — a servo and a milk bar, or two lolly shops in different towns — so each gets a varied range. Just agree in advance who receives the delivery and how the stock is split.

## Display ideas that sell imported snacks

- **A "from overseas" end cap or table** near the entrance, refreshed weekly.
- **Price-pointed stocking filler bins** near the counter. Set your own prices by margin; shoppers like quick choices.
- **Hamper and gift basket builds** using biscuits, lollies, chocolate and drinks, ready-made for last-minute buyers.
- **Cold-drink fridge facings** for imported drinks at eye level, especially from Boxing Day onwards.
- **Holiday-town range shifts** in January: more drinks and chips, smaller chocolate facings.

## Labels and compliance

Food sold in Australia must meet the Australia New Zealand Food Standards Code, including English labelling and an Australian importer or supplier's details. Lines on our order sheet are lines already traded in Australia, and before they go into a quote we check for an English label with Australian importer details, an allergen declaration and country-of-origin information — the [compliance page](/compliance) has the details. As the retailer, you're still responsible for how products are stored, displayed and priced in your shop. As always, follow storage directions and best-before dates on each product.

## Get your seasonal order in

[Sign up free with your ABN](/signup) to see trade prices, then build your Christmas and summer order from the full [order sheet](/shop). New to ordering with us? Our guide on [how to buy imported snacks wholesale in Australia](/guides/how-to-buy-imported-snacks-wholesale-australia) walks through cartons, pallets, GST and payment.

*General information only — not legal or food-safety advice.*`,
  },
  {
    slug: "imported-drinks-wholesale-australia-summer-fridge-guide",
    title: "Imported Drinks Wholesale in Australia: Stocking Your Fridge for Summer",
    seoTitle: "Imported Drinks Wholesale Australia: Summer Fridge Guide",
    description: "How Australian servos, milk bars and convenience stores can stock imported drinks for summer: range, fridge layout, caffeine rules and container refunds.",
    excerpt: "From Boxing Day to the end of the school holidays, the drinks fridge does the heavy lifting. Here is how to plan an imported drinks range that keeps it full and selling.",
    published: "2026-12-04",
    body: `When the temperature climbs, the drinks fridge becomes the busiest part of most Australian convenience stores. Servos on holiday routes, milk bars near the beach, lolly shops in tourist strips and corner stores in the suburbs all see the same pattern over summer: customers come in hot and thirsty, head straight for the fridge and decide in seconds.

Imported drinks give that fridge something the supermarket down the road doesn't have. American sodas, Mexican fruit sodas, Asian iced teas and limited flavours customers have seen online are often what brings a younger crowd through the door. This guide covers how to choose an imported drinks range for an Australian summer, how to lay out the fridge, the rules that apply to energy drinks and containers, and how to time your wholesale orders around the Christmas break and the summer school holidays.

## Why imported drinks work in summer

A cold drink is an impulse buy. Customers rarely compare prices on a single can when it's hot; they pick whatever looks interesting and is cold right now. That makes summer the best time of year to give imported lines a real place in the fridge:

- **Novelty sells.** Unusual flavours and bright cans stand out against familiar local brands, and customers share them on social media.
- **Drinks build the basket.** A customer who comes in for a cold can often adds a bag of chips or a pack of lollies at the counter.
- **The season is long.** In Australia, summer trade runs from the lead-up to Christmas, through New Year and the January school holidays, into Australia Day and beyond in northern states.

## What to range

Our [drinks category](/c/drinks) covers sodas, iced teas, juice drinks, drink mixes and energy drinks by the carton. A balanced summer range usually mixes a few types.

### Sodas customers already know

American-style sodas are the anchor of most imported fridges. Brands such as Dr Pepper and Faygo have strong recognition with younger shoppers, and flavour variants within a familiar brand are an easy way to add interest without much risk.

### Fruit sodas and iced teas

Mexican fruit sodas like Jarritos and large-can iced teas and juice drinks like Arizona suit hot days, appeal to customers who don't want cola and look striking in a fridge door. Sparkling and still lines from Asia add variety for stores near universities and multicultural shopping strips.

### Energy drinks — within the rules

Energy drinks are one of the strongest sellers in servos and convenience stores, but they're also the category with the most compliance risk. Under Standard 2.6.4 of the Australia New Zealand Food Standards Code, formulated caffeinated beverages must contain between 145 and 320 mg of caffeine per litre, and their labels carry required advisory statements. Many energy drinks made for the US market exceed that limit and can't legally be sold in Australia. Only buy energy drinks from a supplier who lists lines within the limit — our [compliance page](/compliance) explains what we check.

### Drink mixes

Powdered and liquid drink mixes are light, don't need fridge space and sell well to families stocking up for road trips and holiday houses. They're a useful way to add drinks sales in shops where fridge space is already full.

## Lay out the fridge to sell

Fridge space is your most valuable real estate in summer, so plan it rather than filling gaps as stock arrives:

- **Give imports their own door.** A dedicated imported drinks door tells customers "this shop has the different stuff" and becomes a reason to come back.
- **Put the best sellers at eye level** and new flavours right beside them, so customers see the familiar line and notice the new one.
- **Face up often.** On busy days, gaps appear fast. A full, neatly faced fridge sells more than a half-empty one.
- **Keep back-up stock cool.** Don't leave cartons in a hot back room or near the fridge exhaust. Cans and bottles stored cool chill faster when they go into the fridge.
- **Price clearly.** Imported drinks are often premium lines. A clear shelf ticket makes customers more comfortable picking one up.
- **Pair with the counter.** Place imported lollies and chips near the register so a drink purchase turns into a snack purchase.

## Container deposit schemes

Every Australian state and territory now runs a container deposit (refund) scheme, with Tasmania's Recycle Rewards the most recent to start in May 2025. Drink containers covered by these schemes generally need the approved refund marking, and the product needs to be registered with the scheme by the business that first supplies it in that state. Rules on which containers are included and how marking works differ slightly between schemes.

As a retailer, it's worth checking that the drinks you buy carry the right marking for your state, and asking your supplier if you're unsure. Your state scheme's website is the best place to confirm the current rules.

## Timing your orders over the break

Summer drinks demand overlaps with the slowest freight period of the year. Many carriers run reduced services between Christmas and New Year, and deliveries to regional and remote areas take longer at the best of times.

1. **Order your summer drinks before Christmas.** Plan to have stock on hand to cover the holiday weeks rather than relying on a delivery in early January.
2. **Allow extra time outside capital cities.** Stores in Queensland, Western Australia and the Northern Territory, as well as Tasmania and regional areas, should build in more lead time. See [delivery and freight](/delivery) for how delivery works to each area.
3. **Watch best-before dates.** Drinks generally have long dates, but rotate stock first in, first out, especially in shops that hold extra over the break.
4. **Track sell-through weekly.** Note which flavours empty first and reorder those, rather than repeating the same order every time.

## Building a mixed order

Our minimum order is five pallets of mixed cartons, and drinks are heavy, so balance matters. A summer order that works well usually combines drinks with lighter categories:

- drinks for the fridge — sodas, iced teas and energy drinks within the caffeine limit;
- chips and savoury snacks, which are light and pair naturally with drinks;
- lollies for the counter and holiday grazing;
- a smaller share of chocolate, sized to what you can sell and store cool in the heat.

If a full order is more than your shop can hold, some businesses split one with a neighbouring store. Agree in advance who receives the delivery and how the stock is shared. For more on seasonal ranging beyond drinks, see our [Christmas and summer holiday stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers).

## Stock your fridge for summer

[Sign up free with your ABN](/signup) to see trade prices, then browse the full [order sheet](/shop) and start with drinks. Read how to order for the step-by-step process, or contact us if you have a question about a line.

*General information only — not legal or food-safety advice. Check current rules with FSANZ and your state's container deposit scheme.*`,
  },
  {
    slug: "biscoff-wholesale-australia-buying-guide",
    title: "Biscoff Wholesale in Australia: A Buying Guide for Cafés and Retailers",
    seoTitle: "Biscoff Wholesale Australia: Buying Guide for Cafés & Shops",
    description: "How Australian cafés, convenience stores and lolly shops can buy Lotus Biscoff wholesale: spread, biscuits and bulk packs, labels, storage and ordering.",
    excerpt: "Biscoff spread, biscuits and Biscoff-flavoured chocolate have a loyal following. Here is how Australian cafés and shops can stock them by the carton and make them sell.",
    published: "2026-12-11",
    body: `Few flavours have travelled as far, as fast, as Biscoff. The caramelised Belgian biscuit that used to come on the side of a coffee is now a spread, a cheesecake base, a milkshake flavour and a chocolate bar filling. Australian customers ask for it by name, and cafés, dessert bars, convenience stores and lolly shops are all looking for a reliable way to buy it in bulk.

This guide is for Australian businesses searching for **Biscoff wholesale** stock. It covers the formats available, which ones suit a café and which suit a retail shelf, what to check on the label, how to store it through an Australian summer and how to fit Biscoff lines into a mixed wholesale order.

## What "Biscoff" actually covers

Biscoff is the Lotus brand name for a speculoos-style biscuit: a crisp, spiced, caramelised biscuit with cinnamon notes. When buyers search for Biscoff wholesale they usually mean one of four things:

- **The biscuits** — packs for retail shelves and bulk cartons for cafés that serve a biscuit with every coffee.
- **The spread** — smooth and crunchy jars for retail, and large catering tubs for kitchens.
- **Toppings and sauces** — pourable formats for shakes, sundaes and desserts.
- **Biscoff-flavoured confectionery** — chocolate bars and blocks from other makers that use Biscoff as a filling or flavour.

Our [Lotus Biscoff brand page](/brand/lotus-biscoff) lists the Lotus lines on the order sheet, and our [biscuits and cookies category](/c/biscuits) sits alongside them with the other imported biscuit brands.

## Café and food-service formats

Cafés and dessert businesses get the most value from the larger formats, because they turn one product into several menu items.

### Bulk biscuits for the coffee saucer

A single biscuit served with a flat white or latte is a small touch that customers notice. A bulk carton (our bulk Biscoff line is packed 300 to the carton) means you're not breaking open retail packs behind the counter. Keep the carton sealed and dry between uses, and rotate stock by best-before date.

### Catering spread

The [1.6 kg Biscoff spread](/p/lotus-biscoff-spread-1-6kg) is the workhorse for kitchens. Typical uses include:

- spreading on toast, crumpets, waffles and pancakes;
- swirling through cheesecake, brownie and blondie batter;
- filling doughnuts, croissants and crepes;
- blending into milkshakes and frappés.

### Toppings

A pourable topping is faster than spread for shakes, sundaes and soft serve. Note that our topping line is an EU-market product, so read its label carefully against the checks below before it goes on your menu board, and ask us if you have questions about a line.

### Menu tip

Biscoff works best as a named item rather than a hidden ingredient. "Biscoff cheesecake" or a "Biscoff shake" on the board is what customers search for and photograph. If you list it by name, make sure the product you serve is the genuine branded one.

## Retail formats for the shelf

For convenience stores, servos, milk bars, lolly shops and gift shops, the retail packs are the easier sell:

- **Spread jars** (smooth and crunchy) sit well next to other imported spreads and breakfast lines in the [pantry category](/c/pantry).
- **Biscuit packs** and **sandwich-style lines** (cream, vanilla and milk chocolate variants) suit the biscuit shelf and the counter.
- **Biscoff chocolate** — bars and blocks from other brands with a Biscoff filling — belong in the [chocolate category](/c/chocolate), next to Dubai-style chocolate and other trend lines.

A few merchandising ideas that work for flavour-led ranges:

- **Group the flavour, not just the brand.** A small "Biscoff corner" with spread, biscuits and Biscoff chocolate together turns one purchase into two or three.
- **Pair with coffee and milk.** In a servo or convenience store, a pack of biscuits near the coffee machine is a natural add-on.
- **Use it for gifting.** Over Christmas, a jar of spread and a pack of biscuits make an easy gift bundle. See our [Christmas and summer holiday stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers) for timing.

## What to check on the label

Imported food sold in Australia must meet the Australia New Zealand Food Standards Code. For Biscoff and Biscoff-flavoured lines, the points that matter most for a retailer or café are:

- **English labelling with Australian importer or supplier details.** Products made for the UK, EU or Swedish market are common in this category, so check every line before it goes on sale.
- **Allergen declarations.** Biscuit-based products typically contain wheat (gluten), and spreads and chocolate may contain soy, milk and other allergens. Read the label of each line rather than assuming one product's allergens match another's, and pass the information to customers who ask.
- **Country of origin.** Required information for food sold in Australia.

If you're a café serving Biscoff in desserts, the allergen information also feeds into what your staff tell customers about menu items. Our [imported food compliance page](/compliance) explains what we check before a line goes on the order sheet. This is general information only — your local council or state food authority can confirm what applies to your business.

## Storage in Australian conditions

Biscoff products are shelf-stable, but heat still matters:

- **Spread** can separate or soften in a hot storeroom. Keep it below room temperature where you can and stir before use.
- **Biscuits** go soft if exposed to humidity. Keep cartons sealed, especially in tropical areas of Queensland, the Northern Territory and northern WA during the wet season.
- **Chocolate lines** need the most care. Keep them out of direct sun and away from fridge exhausts, and order quantities you can sell before the hottest weeks.

## Ordering Biscoff as part of a mixed order

Our minimum order is five pallets, or 250 mixed cartons, and you can combine any lines across the whole range. Biscoff rarely fills an order on its own, and it doesn't need to:

1. **Start small on new formats.** Take a few cartons of the lines you're confident in, such as spread jars and biscuit packs, then add confectionery once you see how it sells.
2. **Balance weight and bulk.** Jars and catering tubs are heavy for their size; biscuits and chips are light. Mixing them makes better use of each pallet.
3. **Share an order if needed.** A café and a nearby convenience store can split one order between them. Agree beforehand who receives the delivery.
4. **Plan around the Christmas break.** Freight slows between Christmas and New Year, and regional areas take longer. See [delivery and freight](/delivery) for how delivery works to your area.

## Who this suits

Biscoff lines suit almost any business with a coffee machine or a snack shelf: cafés, bakeries, dessert bars, servos, milk bars, lolly shops, gift shops and online stores. Because the flavour is already well known, there is little customer education involved — the job is simply having it in stock when people ask.

## Get started

[Sign up free with your ABN](/signup) to see trade prices, then browse the full [order sheet](/shop) and add Biscoff lines to your next mixed order.

*Lotus and Biscoff are trademarks of their owner. We are an independent wholesaler, not affiliated with the brand owner. General information only — not legal or food-safety advice.*`,
  },
  {
    slug: "wholesale-chips-australia-buying-guide",
    title: "Wholesale Chips in Australia: How Retailers Buy Imported Chips and Savoury Snacks",
    seoTitle: "Wholesale Chips Australia: Buying Guide for Retailers",
    description: "How Australian servos, milk bars, lolly shops and vending operators buy imported chips wholesale: bag sizes, cartons, pallet space, heat and shelf life.",
    excerpt: "Hot corn chips, US crisps, tubes, curls and jerky are some of the most-asked-for imported lines. Here is how Australian retailers buy chips wholesale without wasting pallet space or shelf life.",
    published: "2026-12-22",
    body: `Imported chips pull customers into a store in a way the local brands on the supermarket shelf rarely do. Rolled hot corn chips, American kettle crisps, limited-edition tubes and cheese curls are the lines people see on social media and then go looking for at the servo, milk bar or lolly shop.

Buying chips wholesale is a little different from buying lollies or drinks. Chips are light but bulky, they crush, and their shelf life is shorter than most confectionery. This guide explains how Australian retailers can buy imported chips and savoury snacks by the carton and get the most from every pallet.

## Who buys chips wholesale?

A wholesale supplier sells to registered businesses with an ABN. The buyers we see most often for chips and savoury snacks are:

- Servos and convenience stores, where hot chips sit next to the drinks fridge
- Milk bars, corner stores and takeaways
- Lolly shops and imported-snack stores
- Vending and office-snack operators
- Gaming venues, cinemas and party-supply shops

Most of them are not buying chips on their own. Chips usually go into a mixed order with [lollies](/c/lollies), [chocolate](/c/chocolate) and [drinks](/c/drinks), which is why a supplier that carries every category in one place saves freight.

## The main types of imported chips

Our [chips and savoury snacks range](/c/chips) covers several distinct formats, and each one does a different job on the shelf.

### Rolled and hot corn chips

**Takis** are the line most stores ask for first. They come in small single-serve bags for the counter and larger share bags for the shelf, in heat levels from mild to extreme. See every flavour and bag size on the [Takis wholesale page](/brand/takis). Cheese puffs and curls from [Cheetos](/brand/cheetos) and [Herr's](/brand/herrs) sit in the same "hot snacks" set, including very hot reaper-style lines.

### Crisps and kettle chips

American potato chips such as [Lay's](/brand/lays) and [Ruffles](/p/ruffles-chips-original-184g) bring flavours that are not sold in Australian supermarkets. They are best stocked as a small block of three or four flavours rather than one of each, so the facing looks deliberate.

### Tubes

[Pringles](/brand/pringles) tubes are easy to stack, travel well and are less likely to crush than bags. Imported and limited-edition flavours rotate often, which gives regular customers a reason to check the shelf.

### Shoestring fries and cheese balls

[Pik-Nik](/brand/pik-nik) shoestring potato sticks and cheese balls come in resealable canisters and bags. They suit lunchbox and road-trip buyers, and they do well in regional servos.

### Jerky, popcorn seasonings and Asian snacks

[Jack Link's](/brand/jack-links) jerky and biltong are high-value counter lines. [Kernel popcorn seasonings](/brand/kernel-popcorn) are an add-on sale for cinemas and gift shops. Korean and Japanese snacks, such as ramen crackers and shrimp chips, complete an Asian snack set.

## Understand cartons, bag sizes and pallet space

Chips are sold by the carton, and the number of bags per carton depends on the bag size. A carton of small single-serve bags holds many more units than a carton of large share bags, so check the "per carton" figure on each product page before you build an order.

Three things matter when chips go on a pallet:

- **Cube, not weight.** A pallet of chips is full long before it is heavy. If your order is mostly chips you will use more pallet space than you expect. Mixing chips with dense lines such as cans and bottles from the [drinks range](/c/drinks) balances the load.
- **Stacking.** Bags crush under weight. Cartons of drinks and confectionery go on the bottom, and chips on top.
- **Single-serve versus share.** Small bags turn over faster at the counter; larger bags sell to families and party buyers. Most stores need both.

Our minimum order is five pallets, which is 250 mixed cartons across the whole range, so chips can fill part of an order without you committing a whole pallet to them. Read [how to order](/how-to-order) for the step-by-step process.

## Shelf life and stock rotation

Chips usually carry a shorter best-before date than lollies or chocolate. To keep waste down:

- Order quantities you can sell through comfortably before the best-before date, especially for new flavours you are trialling.
- Rotate stock first in, first out — move older cartons to the front when you restock.
- Keep a short list of proven sellers you reorder every time, and add one or two new flavours per order.

## Heat, sunlight and storage

Australian summers are hard on chips. Heat and direct sun can make oil-based snacks taste stale faster, and hot delivery vans and stockrooms add to it. Store cartons in the coolest, darkest part of the back room, keep display shelves out of direct afternoon sun, and avoid placing chips above fridge exhausts or near hot windows. Our [Christmas and summer stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers) covers summer ranging in more detail.

## Labels and compliance

Imported chips sold in Australia must meet the Australia New Zealand Food Standards Code, including English labelling, allergen declarations and country-of-origin information. Products bought from an established Australian wholesaler should already be labelled for sale here, but it is worth knowing what to check. Some very hot snacks also carry warning or age guidance on the pack — read the label and shelve those lines where children are not the main audience. See our [imported food compliance page](/compliance) for more. This is general information only; check with your state or territory food authority if you are unsure.

## How to set up a chips bay that sells

- **Group by heat.** A clear "hot" block (rolled corn chips, hot curls, extreme-heat lines) makes it easy for customers to find what they came for.
- **Put single-serve bags at the counter.** Impulse buys happen at the till and next to the drinks fridge.
- **Pair chips with drinks.** A chips bay near imported sodas and energy drinks lifts both. Our [imported drinks summer fridge guide](/guides/imported-drinks-wholesale-australia-summer-fridge-guide) has layout ideas.
- **Refresh one facing per order.** A new tube flavour or a limited edition gives regulars a reason to look again.

For a wider plan across every category, read [building an imported snack range for your store](/guides/imported-snack-range-australian-convenience-store).

## Delivery to every state and territory

We deliver pallets to every state and territory — capital cities, regional towns, [Western Australia](/wholesale/western-australia), [Tasmania](/wholesale/tasmania) and the [Northern Territory](/wholesale/northern-territory). Freight is quoted to your door before you pay. Stock is already held in Australia, so there is no import paperwork on your side. See [delivery and freight](/delivery) for details.

## Ready to stock up?

[Sign up free with your ABN](/signup) to see trade prices instantly, then browse the full [wholesale chips range](/c/chips) or the complete [order sheet](/shop) and mix chips with lollies, chocolate and drinks to fill five pallets.

*Brand names are trademarks of their owners. We are an independent wholesaler, not affiliated with the brand owners. General information only — not legal or food-safety advice.*`,
  },
  {
    slug: "pickle-in-a-pouch-wholesale-australia",
    title: "Pickle in a Pouch Wholesale: A Stocking Guide for Australian Stores",
    seoTitle: "Pickle in a Pouch Wholesale Australia: Stocking Guide",
    description: "How Australian servos, milk bars and lolly shops buy pickle-in-a-pouch wholesale: jumbo, dill, sour and chamoy flavours, cartons, storage and counter display.",
    excerpt: "Jumbo pickles sealed in a pouch of brine have gone from novelty to steady counter seller. Here is how Australian stores choose flavours, buy by the carton and display them.",
    published: "2027-01-01",
    body: `A whole pickle sealed in its own pouch of brine sounds like an odd thing to sell next to the lollies. Yet pickle pouches have become one of the most talked-about counter snacks in Australian servos, milk bars and imported-snack shops. Customers film themselves trying the hot and sour flavours, then come looking for them in person, and the people who like them tend to buy again.

This guide explains what pouch pickles are, which flavours to start with, how buying them wholesale works, and how to store and display them so they sell rather than sit in a carton out the back.

## What is a pickle in a pouch?

A pouch pickle is a single large cucumber pickle packed in a sealed, brine-filled pouch. You tear the top, hold the pouch and eat the pickle straight from the pack — no jar, no fork and no fridge needed before it is opened. That makes it a true grab-and-go snack, which is why it fits the counter of a convenience store rather than the condiment aisle of a supermarket.

The best-known maker is the American brand **Van Holten's**. Most of the pouches Australian customers recognise come from its range, alongside a few novelty lines such as chamoy-coated pickles from Texan candy makers.

## Who buys pouch pickles wholesale?

Pouch pickles suit any business that already sells imported snacks by the unit:

- Servos and convenience stores, where they sit near the drinks fridge and the till
- Milk bars, corner stores and takeaways
- Lolly shops and American or imported-snack stores
- Gaming venues, cinemas and kiosks
- Vending and micro-market operators with space for taller items

Because a pickle is a savoury snack, it also attracts customers who walk past the lolly wall. It is a low-sugar option in a part of the store that is usually all sweets.

## Which flavours to stock first

Our [wholesale pickles range](/c/pickles) covers the main Van Holten's flavours plus a few specialty lines. A sensible first order covers three groups.

### Classic dill and garlic

**Big Papa** (dill), the **Jumbo Dill** and **Jumbo Kosher** pickles and **Garlic Joe** are the everyday sellers. They appeal to people who simply like pickles and to first-time buyers who want the "normal" one. If you are only trialling the category, start here.

### Sour and hot

**Sour Sis**, the **Jumbo Sour**, **Hot Mama** and the **Jumbo Hot** pickle are the lines that get filmed. Sour fans and chilli fans are often the same customers who buy extreme-sour lollies and rolled hot corn chips, so these flavours sell well next to those sets.

### Chamoy and flavour collaborations

Chamoy is a Mexican-style sweet, sour and spicy sauce, and chamoy pickles are the most talked-about format online. We carry the **Van Holten's Jumbo Chamoy Pickle** and the **Alamo Candy Big Tex Dill Chamoy Pickle**. The **Jumbo Tapatío** pickle pairs the pickle with the well-known hot sauce brand, and the **Dill Pickle Rick & Morty** pouch carries licensed packaging that appeals to fans of the show. These lines cost more shelf attention to explain, so give them a small sign or shelf talker.

See every pouch, pack size and the number of units per carton on the [Van Holten's wholesale page](/brand/van-holten).

## Add pickle-flavoured snacks to the set

Pickle flavour has spread well beyond the pouch. Pairing pouches with pickle-flavoured snacks turns a single facing into a small, memorable "pickle corner":

- Van Holten's pickle puffed snacks in Big Papa, Garlic Joe and Hot Mama flavours
- Dill pickle sunflower seeds from Bigs and David in peg bags
- Sweet pickle gummies for the lolly wall
- Dill pickle popcorn seasoning for cinemas and gift shops
- Van Holten's Pickle-Ice freeze pops — a pickle-brine ice block designed to be frozen before eating, so plan freezer space if you want to sell them frozen

You can find these across the chips, lollies and pickles categories by searching "pickle" on the order sheet.

## How buying pouch pickles wholesale works

Pouch pickles are sold by the carton, and each product page shows how many pouches are in a carton. Cartons are compact, so pickles are an easy way to add variety to a larger mixed order.

Our minimum order is five pallets, which is 250 mixed cartons across the whole range. Very few stores need that many pickles, and they do not have to: pickles go into the same order as lollies, chips, chocolate and drinks. A typical approach is two or three cartons each of your chosen flavours, topped up with faster-moving lines from other categories.

Trade prices are shown only after a free signup with a valid ABN. Once you are signed in, you can see prices, build the order online and receive a freight quote to your door in any state or territory before you pay.

## Storage, brine and shelf life

Pouch pickles are packed as shelf-stable products, so unopened pouches are stored at room temperature rather than in the fridge. Even so, a few habits protect the stock:

- **Keep cartons cool and dry.** Australian summer heat in a stockroom or delivery van is hard on any food. Store pickles in the coolest part of the back room and away from direct sun.
- **Handle with care.** Each pouch holds liquid. Stack pickle cartons on top of heavier cartons, not underneath, and check for damaged pouches when the delivery arrives.
- **Rotate first in, first out.** Check the best-before date on each carton and put older stock at the front.
- **Follow the pack for opened pouches.** Storage advice after opening is on the label; customers usually eat the pickle in one go.

## Labels and compliance

Imported foods sold in Australia must meet the Australia New Zealand Food Standards Code, including English labelling, an ingredient list, allergen declarations and country-of-origin information. Pickle brine often contains preservatives and, in chamoy or hot lines, chilli and colours, so the label matters for customers with dietary needs. Lines bought from an Australian wholesaler should already be labelled for sale here, but read more on our [imported food compliance page](/compliance). This is general information only; check with your state or territory food authority if you are unsure.

## Display ideas that move pickles

- **Stand them up.** Pouches look best standing upright in a shallow counter box or a clip strip, with the flavour names facing forward.
- **Put them at eye level near the till.** Pickles are an impulse buy. Hidden on a bottom shelf, they rarely sell.
- **Group by taste.** A dill row, a sour row and a hot and chamoy row make it easy for customers to choose.
- **Pair with drinks.** A pickle and a cold drink is a natural combination at a servo or takeaway counter.
- **Refresh with one new flavour per order.** A collaboration or limited flavour gives regulars a reason to check the display again.

For a wider plan covering every category, see our guide to [building an imported snack range for your store](/guides/imported-snack-range-australian-convenience-store).

## Ready to stock pouch pickles?

[Sign up free with your ABN](/signup) to see trade prices instantly, then add pickles to a mixed order from the full [wholesale order sheet](/shop). We deliver pallets to every state and territory, with freight quoted to your door before you pay.

*Brand names are trademarks of their owners. We are an independent wholesaler, not affiliated with the brand owners. General information only — not legal or food-safety advice.*`,
  },
];

export const GUIDE_BY = new Map(GUIDES.map((g) => [g.slug, g]));
export const guidesNewestFirst = () => GUIDES.slice().sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));

const esc = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function inline(s: string, href: (p: string) => string) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, u: string) => {
      const raw = u.replace(/&amp;/g, "&");
      const ext = /^https?:\/\//.test(raw);
      return `<a href="${esc(ext ? raw : href(raw))}"${ext ? ' rel="noopener" target="_blank"' : ""}>${text}</a>`;
    });
}

/** Tiny markdown renderer for guide bodies (see format notes at the top). */
export function renderMd(src: string, href: (p: string) => string) {
  const out: string[] = [];
  let para: string[] = [];
  let list: { tag: "ul" | "ol"; items: string[] } | null = null;
  const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(" "), href)}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i, href)}</li>`).join("")}</${list.tag}>`); list = null; } };
  for (const raw of src.split("\n")) {
    const l = raw.trim();
    if (!l) { flushP(); flushL(); continue; }
    const h = l.match(/^(#{2,3}) (.+)$/);
    if (h) { flushP(); flushL(); out.push(`<h${h[1]!.length}>${inline(h[2]!, href)}</h${h[1]!.length}>`); continue; }
    const ul = l.match(/^- (.+)$/);
    const ol = l.match(/^\d+\. (.+)$/);
    if (ul || ol) {
      flushP();
      const tag = ul ? "ul" : "ol";
      if (list && list.tag !== tag) flushL();
      list ??= { tag, items: [] };
      list.items.push((ul ?? ol)![1]!);
      continue;
    }
    flushL();
    para.push(l);
  }
  flushP(); flushL();
  return out.join("");
}

/** Internal links used in a guide body (for checks). */
export const linksIn = (body: string) => [...body.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]!);
