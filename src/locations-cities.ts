import type { LocationContent } from "./locations";

// City articles, part 1: NSW, VIC, ACT. Part 2 (QLD, WA, SA, TAS, NT) is in locations-cities2.ts.
import { CITY_CONTENT_2 } from "./locations-cities2";

const CITY_CONTENT_1: Record<string, LocationContent> = {
  sydney: {
    title: "Wholesale Snacks & Lollies Sydney | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Sydney stores, from the CBD to Western Sydney and the Shire. Mixed pallets of 250 cartons, free signup.",
    h1: "Wholesale imported snacks and lollies in Sydney",
    intro: "Sydney convenience stores, servos, Asian grocers, lolly shops and discount stores order imported lollies, chips, chocolate and drinks from us by the carton, delivered on pallets to their door anywhere in Greater Sydney.",
    updated: "2026-12-10",
    body: `## A snack market as big and varied as Sydney

Sydney is Australia's largest retail market, and imported snacks sell differently from one side of the city to the other. A late-night convenience store in the CBD, a servo on the M4 at Parramatta, an Asian grocer in Cabramatta or Eastwood, a lolly shop at a Westfield and a milk bar in the Shire all need different ranges. That is why every order with us is fully mixed: you choose the lines, we pack the pallets.

## What Sydney stores order

- **CBD and inner-city convenience** — grab-and-go drinks like [Arizona](/brand/arizona), energy drinks and hot chips such as [Takis](/brand/takis), plus counter lines from [gum and mints](/c/gum-mints).
- **Western and South-Western Sydney** — family discount stores and variety shops buy American lollies, novelty candy and share packs in volume. See [lollies](/c/lollies) and [novelty candy](/c/novelty).
- **Asian grocers** in suburbs such as Cabramatta, Hurstville, Chatswood, Eastwood, Strathfield and Burwood — Japanese, Korean and Chinese snacks and noodles from [chips and savoury snacks](/c/chips) and [pantry](/c/pantry).
- **Lolly and candy shops** in shopping centres — viral sours, freeze-dried candy and US chocolate from the [chocolate aisle](/c/chocolate).

## Delivery across Greater Sydney

We deliver to every Sydney postcode: the CBD and Eastern Suburbs, the Inner West, the North Shore and Northern Beaches, the Hills District, Parramatta and Western Sydney, Penrith and the Blue Mountains foothills, Liverpool and Campbelltown, and the Sutherland Shire. Freight is quoted to your postcode and site:

- **Loading dock or forklift** — the simplest and usually the cheapest.
- **Tailgate truck** — for shops on a street with no dock, the pallet is lowered to the kerb.
- **CBD access** — inner-city loading zones and time windows can apply, so tell us about your access when you order.

## Sydney's busiest selling seasons

- **Summer and New Year's Eve** — drinks, chilled lines and party share packs.
- **The Sydney Royal Easter Show** at Sydney Olympic Park — Easter chocolate and showbag-style lollies.
- **Vivid Sydney (May–June)** — evening crowds in the city and around the harbour.
- **Halloween** — US candy is now a big October line in Sydney's suburbs.

## Drinks and Return and Earn

Drinks sold in NSW fall under the **Return and Earn** container deposit scheme. Check each imported drinks line carries the right refund marking before you stock it. Our [compliance page](/compliance) has more on labelling, and our [NSW page](/wholesale/nsw) covers the rest of the state.

## Order for your Sydney store

[Sign up free](/signup) with your ABN and trade prices unlock instantly. Build a mixed order of at least 5 pallets (250 cartons) and send it as a quote; we confirm stock, GST and freight before you pay. Smaller Sydney shops often share one order between two or three stores.`,
    faq: [
      ["Do you deliver to Western Sydney?", "Yes, to every Sydney postcode including Parramatta, Blacktown, Penrith, Liverpool, Campbelltown and Bankstown."],
      ["Can you deliver to a CBD shop with no loading dock?", "Yes. Tell us your access when you order; a tailgate truck can lower pallets to the kerb, and we take loading-zone rules into account when we quote."],
      ["Do you stock Asian snacks as well as American candy?", "Yes. The range covers American, Japanese, Korean, Chinese and European snacks and drinks, all mixable in one order."],
    ],
  },

  newcastle: {
    title: "Wholesale Snacks & Lollies Newcastle & the Hunter | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Newcastle, Lake Macquarie, Maitland and the Hunter. Mixed pallets, freight quoted, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Newcastle and the Hunter",
    intro: "From Newcastle's beaches and CBD to Lake Macquarie, Maitland, Cessnock and Port Stephens, we supply Hunter retailers with imported lollies, chips, chocolate and drinks by the pallet.",
    updated: "2026-12-10",
    body: `## Selling imported snacks in the Hunter

Newcastle and the Hunter make up one of the largest regional markets in Australia. The area mixes a busy port city, a big university population, mining and manufacturing towns, wine country and holiday coastline. Each brings its own kind of shopper, and imported snacks work across all of them:

- **Newcastle city and beaches** — convenience stores and cafés near the beaches and the university sell imported drinks and hot chips. See [drinks](/c/drinks) and [chips](/c/chips).
- **Lake Macquarie and Maitland** — suburban servos, newsagents and discount stores sell American lollies and family share packs. See [lollies](/c/lollies).
- **The Hunter Valley** — Cessnock and the wine-country towns cater to weekend visitors, who buy gourmet and novelty treats. See [chocolate](/c/chocolate) and [novelty candy](/c/novelty).
- **Port Stephens** — Nelson Bay and the holiday parks get busy over summer and school holidays.
- **The Upper Hunter** — Muswellbrook, Singleton and Scone, where mine workers want high-energy drinks and snacks.

## Delivery to Newcastle and the Hunter

Newcastle is on the M1 Pacific Motorway north of Sydney and the New England Highway runs up through the Hunter, so pallet freight is well served. We quote freight to your postcode and site access with every order. A loading dock or forklift keeps costs down; tailgate delivery is available for shops without one.

## Seasons to plan for

- **Summer** — the beaches and Port Stephens fill up from December to the end of January, so stock drinks early.
- **University semesters** — trade around the University of Newcastle drops over summer and returns in late February.
- **Halloween and Christmas** — order US candy in September and Christmas stock before the end-of-year freight rush.

## Drinks in NSW

Newcastle stores sell drinks under NSW's **Return and Earn** scheme, so check each imported drinks line carries the correct refund marking. More on our [compliance page](/compliance) and the [NSW wholesale page](/wholesale/nsw).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons) and send it as a quote. We confirm freight to your Hunter address before you pay.`,
    faq: [
      ["Do you deliver to Maitland, Cessnock and Port Stephens?", "Yes, to every postcode in Newcastle, Lake Macquarie and the Hunter, including the Upper Hunter."],
      ["What is the minimum order?", "5 pallets, or 250 mixed cartons. Many Hunter stores split one order with another business and share the freight."],
    ],
  },

  wollongong: {
    title: "Wholesale Snacks & Lollies Wollongong & Illawarra | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Wollongong, Shellharbour, Kiama and the Illawarra, from a Wollongong-based supplier. Free trade signup.",
    h1: "Wholesale imported snacks and lollies in Wollongong",
    intro: "Our business is based in Wollongong, so the Illawarra is home turf. We supply convenience stores, servos, lolly shops and discount stores from the northern suburbs to Shellharbour, Kiama and the South Coast.",
    updated: "2026-12-10",
    body: `## Imported snacks for the Illawarra

Wollongong sits between the escarpment and the sea, with a string of suburbs from Helensburgh and the northern beaches down to Dapto, Shellharbour and Kiama. It is a university city, an industrial city around Port Kembla, and a weekend escape for Sydney. That mix gives local stores a steady base of students, workers, families and visitors.

What Illawarra stores stock from us:

- **Students and young shoppers** near the University of Wollongong — viral lollies, hot chips like [Takis](/brand/takis) and energy drinks. See [lollies](/c/lollies) and [drinks](/c/drinks).
- **Workers and tradies** around Port Kembla and the industrial areas — drinks, jerky and savoury snacks from [chips and savoury snacks](/c/chips).
- **Beachside and holiday trade** in Thirroul, Austinmer, Kiama and Gerringong — cold drinks and grab-and-go treats in summer.
- **Family discount and variety stores** in Warrawong, Dapto and Shellharbour — American candy, novelty lines and share packs. See [novelty candy](/c/novelty).

## Delivery around Wollongong

We deliver to every postcode in the Illawarra: the northern suburbs, central Wollongong, Port Kembla and Warrawong, Dapto and the west, Shellharbour, Albion Park, Kiama and on to the Shoalhaven and the South Coast. Freight is quoted to your postcode and access before you pay. The Southern Highlands towns such as Bowral and Moss Vale are covered too.

## Local seasons

- **Summer holidays** — beach traffic and visitors from Sydney lift drinks and snack sales from December.
- **University terms** — UOW trade drops over the long summer break.
- **Halloween and Christmas** — order US candy and Christmas stock early.

## Drinks and Return and Earn

Drinks sold in Wollongong fall under NSW's **Return and Earn** scheme, so check each imported drinks line carries the right refund marking. See our [compliance page](/compliance) and [NSW wholesale](/wholesale/nsw).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons) and send it as a quote. You can [contact us](/contact) with questions about lines or delivery.`,
    faq: [
      ["Are you based in Wollongong?", "Yes, our business address is in Wollongong. Stock is dispatched from our Australian warehouse and delivered by pallet freight."],
      ["Do you deliver to Kiama, the Shoalhaven and the Southern Highlands?", "Yes, along with every Wollongong and Shellharbour postcode."],
    ],
  },

  "central-coast": {
    title: "Wholesale Snacks & Lollies Central Coast NSW | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Central Coast stores: Gosford, Wyong, Tuggerah, Erina, Terrigal and The Entrance. Mixed pallets, free signup.",
    h1: "Wholesale imported snacks and lollies on the Central Coast",
    intro: "Gosford, Wyong, Tuggerah, Erina, Terrigal and The Entrance: we supply Central Coast convenience stores, servos, lolly shops and holiday-park kiosks with imported lollies, chips, chocolate and drinks by the pallet.",
    updated: "2026-12-10",
    body: `## The Central Coast market

The Central Coast sits between Sydney and Newcastle along the M1, with a population spread across lakeside and beach suburbs rather than one city centre. Many residents commute to Sydney, and the coast fills with holidaymakers every summer. Stores here need two things from a supplier: a range that keeps locals coming back, and stock that can handle the holiday rush.

## What sells on the Coast

- **Beach and holiday trade** — Terrigal, Avoca, The Entrance, Toukley and Norah Head. Cold drinks from our [drinks range](/c/drinks), ice-cream-weather snacks and grab bags sell fast from December to the end of January.
- **Commuter and highway trade** — servos and convenience stores near the M1 and the train stations sell energy drinks, hot chips like [Takis](/brand/takis) and counter lines.
- **Shopping-centre lolly shops** at Erina and Tuggerah — viral candy, US chocolate and novelty lines. See [lollies](/c/lollies) and [novelty candy](/c/novelty).
- **Holiday parks and caravan-park kiosks** around the lakes — family share packs and drinks.

## Delivery on the Central Coast

We deliver to every Central Coast postcode, from Patonga and Woy Woy on the peninsula through Gosford, Erina and Terrigal, to Wyong, Tuggerah, The Entrance, Toukley and the northern lakes. Freight is quoted to your postcode and site access, with tailgate delivery for stores without a dock.

## Planning for summer

The Central Coast is one of the busiest holiday destinations in NSW. Order drinks and summer stock by early December, before the Christmas freight slowdown, and consider holding a little extra for the January school holidays. Our [summer stock guide](/guides/christmas-summer-stock-imported-snacks-australian-retailers) has a checklist.

## Drinks and Return and Earn

Drinks sold on the Coast fall under NSW's **Return and Earn** scheme, so check the refund marking on each imported line. See our [compliance page](/compliance) and [NSW wholesale](/wholesale/nsw).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons) and send it as a quote. We confirm freight before you pay.`,
    faq: [
      ["Do you deliver to Woy Woy and the peninsula?", "Yes, along with Gosford, Erina, Terrigal, Wyong, Tuggerah, The Entrance and the northern lakes."],
      ["When should Central Coast stores order summer stock?", "By early December, before the Christmas freight slowdown, with some extra for the January school holidays."],
    ],
  },

  melbourne: {
    title: "Wholesale Snacks & Lollies Melbourne | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Melbourne stores, from the CBD to the outer suburbs. Mixed pallets of 250 cartons, free trade signup with ABN.",
    h1: "Wholesale imported snacks and lollies in Melbourne",
    intro: "Melbourne's lolly shops, convenience stores, Asian grocers, servos and discount stores order imported lollies, chips, chocolate and drinks from us by the carton, delivered on pallets anywhere in Greater Melbourne.",
    updated: "2026-12-10",
    body: `## Imported snacks in Melbourne

Melbourne has one of the strongest specialty-candy and lolly-shop scenes in the country, a huge international student population and suburbs with deep Asian food cultures. It is also a city of big events, from the Australian Open in January to the AFL Grand Final and the Melbourne Cup in spring. All of that drives demand for imported snacks.

## What Melbourne stores order

- **CBD and campus convenience** — near the universities and in the CBD, students buy Korean and Japanese snacks, instant noodles, hot chips and energy drinks. See [chips and savoury snacks](/c/chips) and [drinks](/c/drinks).
- **Asian grocers** in Box Hill, Springvale, Glen Waverley, Footscray, Richmond and Sunshine — Asian chips, lollies and drinks from across the region.
- **Lolly and candy shops** — viral sours, freeze-dried candy, Dubai-style chocolate and US king-size bars from [lollies](/c/lollies) and [chocolate](/c/chocolate).
- **Suburban servos and milk bars** — counter lines from [gum and mints](/c/gum-mints) and cold drinks like [Arizona](/brand/arizona).

## Delivery across Greater Melbourne

We deliver to every Melbourne postcode: the CBD and inner suburbs, the north and west growth corridors, the eastern suburbs to the Dandenongs, the south-east to Cranbourne and Pakenham, the bayside suburbs and the Mornington Peninsula. Freight is quoted to your postcode and site access. Inner-city shops without a dock can take tailgate delivery; tell us about loading zones or lane access when you order.

## Melbourne's event calendar

- **The Australian Open (January)** and summer festivals.
- **Moomba and the Grand Prix (March)**.
- **The Melbourne Royal Show and AFL finals (September)** — showbag season.
- **The Melbourne Cup Carnival (late October to November)**.
- **Halloween** — a big US-candy moment in Melbourne's suburbs.

Melbourne's cooler weather for much of the year also makes it one of the easier cities for holding chocolate stock.

## Drinks and CDS Vic

Drinks sold in Melbourne fall under Victoria's container deposit scheme, **CDS Vic**. Check each imported drinks line carries the correct refund marking. See our [compliance page](/compliance) and the [Victoria page](/wholesale/victoria).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons) and send it as a quote. We confirm stock, GST and freight before you pay.`,
    faq: [
      ["Do you deliver to Melbourne's outer suburbs?", "Yes, every Melbourne postcode including the growth corridors, the Mornington Peninsula and the Yarra Ranges."],
      ["Do you supply Asian snacks for Melbourne grocers?", "Yes. Japanese, Korean, Chinese and other Asian snacks and drinks can be mixed with American and European lines in one order."],
      ["Do drinks need CDS Vic marking?", "Eligible drink containers sold in Victoria need the correct container deposit refund marking. Check each line before stocking it."],
    ],
  },

  geelong: {
    title: "Wholesale Snacks & Lollies Geelong & Surf Coast | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Geelong, the Bellarine and the Surf Coast. Mixed pallets of 250 cartons, freight quoted, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Geelong",
    intro: "Geelong stores, Bellarine holiday towns and Surf Coast shops order imported lollies, chips, chocolate and drinks from us, delivered by pallet freight with the cost confirmed before you pay.",
    updated: "2026-12-10",
    body: `## Geelong's snack market

Geelong is Victoria's second-largest city and the gateway to the Surf Coast, the Great Ocean Road and the Bellarine Peninsula. It has a large university campus at Deakin, a growing commuter population and busy summer tourist towns. That gives local retailers a year-round local trade plus a big holiday peak.

## What Geelong retailers stock

- **City and suburban convenience** — Corio, Belmont, Grovedale, Waurn Ponds and the growth areas of Armstrong Creek and the northern suburbs. Drinks, hot chips like [Takis](/brand/takis) and counter lines.
- **Student trade** near the Deakin campuses — Asian snacks, energy drinks and viral lollies. See [chips](/c/chips) and [lollies](/c/lollies).
- **Surf Coast and Great Ocean Road** — Torquay, Anglesea and Lorne fill up in summer; cold drinks and grab-and-go snacks lead. See [drinks](/c/drinks).
- **Bellarine Peninsula** — Ocean Grove, Queenscliff and Portarlington holiday parks and general stores.

## Delivery to Geelong

Geelong is close to Melbourne on the Princes Freeway, so pallet freight is straightforward. We deliver to every postcode in Geelong, the Bellarine and the Surf Coast, and quote freight to your postcode and site access before you pay.

## Seasons to plan for

- **Summer** — holiday towns on the coast are at their busiest from Christmas through January.
- **Footy season** — game days bring crowds into the city.
- **Easter** — a busy long weekend along the coast.

## Drinks in Victoria

Drinks sold in Geelong fall under **CDS Vic**, so check the refund marking on each imported drinks line. See [compliance](/compliance) and the [Victoria page](/wholesale/victoria).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons), and send it as a quote.`,
    faq: [
      ["Do you deliver to Torquay and the Bellarine?", "Yes, every postcode in Geelong, the Surf Coast and the Bellarine Peninsula."],
      ["What is the minimum order?", "5 pallets, or 250 cartons, mixed across any lines."],
    ],
  },

  ballarat: {
    title: "Wholesale Snacks & Lollies Ballarat | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Ballarat and the Central Highlands. Mixed pallets of 250 cartons, freight quoted to your door, free signup.",
    h1: "Wholesale imported snacks and lollies in Ballarat",
    intro: "Ballarat's convenience stores, lolly shops, servos and tourist shops order imported lollies, chips, chocolate and drinks from us by the carton, delivered by pallet freight.",
    updated: "2026-12-10",
    body: `## Imported snacks in Ballarat

Ballarat is one of Victoria's biggest inland cities and the centre of the Central Highlands. Its gold-rush heritage draws visitors to Sovereign Hill and the historic streetscapes, and Federation University brings a student population. Add the growing outer suburbs and the towns on the Western Highway, and there is a solid market for imported snacks.

## What Ballarat stores sell

- **Tourist and heritage trade** — gift shops and sweet shops near the visitor attractions sell novelty candy, American lollies and chocolate. See [novelty candy](/c/novelty) and [chocolate](/c/chocolate).
- **Convenience and servos** on the Western Highway and around Wendouree and Delacombe — drinks, energy drinks and hot chips. See [drinks](/c/drinks) and [chips](/c/chips).
- **Students** — instant noodles, Asian snacks and viral lollies.

## Weather and stock

Ballarat is known for cold winters. That is good news for chocolate: it is one of the easier places in Australia to hold a wide chocolate range for much of the year. In winter, shoppers lean towards chocolate and sweets; in summer, cold drinks take over.

## Delivery to Ballarat

We deliver to every Ballarat postcode and the surrounding towns, including Creswick, Daylesford, Ararat and Bacchus Marsh. Ballarat is on the Western Freeway, so pallet freight runs regularly. Freight is quoted to your postcode before you pay.

## Local dates

- **The Ballarat Begonia Festival (March)**.
- **School holidays** — family visitors to Sovereign Hill.
- **Winter** — cosy-season chocolate sales.

## Drinks in Victoria

Drinks sold in Ballarat fall under **CDS Vic**, so check the refund marking on each imported drinks line. See [compliance](/compliance) and the [Victoria page](/wholesale/victoria).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons) and send it as a quote.`,
    faq: [
      ["Do you deliver to towns around Ballarat?", "Yes, including Creswick, Daylesford, Ararat, Bacchus Marsh and the rest of the Central Highlands."],
      ["Is Ballarat a good place to stock chocolate?", "Its cool climate makes chocolate easier to store than in warmer regions, so many Ballarat stores carry a wider chocolate range."],
    ],
  },

  bendigo: {
    title: "Wholesale Snacks & Lollies Bendigo | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Bendigo, Castlemaine, Echuca and north-central Victoria. Mixed pallets, freight quoted, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Bendigo",
    intro: "We supply Bendigo convenience stores, servos, lolly shops and discount stores, plus retailers across north-central Victoria, with imported lollies, chips, chocolate and drinks by the pallet.",
    updated: "2026-12-10",
    body: `## Bendigo's snack market

Bendigo is a regional centre for north-central Victoria, with a historic gold-rush city centre, a La Trobe University campus, a big hospital precinct and a catchment that runs out to Echuca on the Murray and Castlemaine in the goldfields. Its retailers serve locals, students and a steady stream of visitors.

## What sells in Bendigo

- **City convenience and servos** — drinks, energy drinks and hot chips such as [Takis](/brand/takis). See [drinks](/c/drinks) and [chips](/c/chips).
- **Lolly shops and variety stores** — American candy, sours and novelty lines from [lollies](/c/lollies) and [novelty candy](/c/novelty).
- **Students and hospital staff** — late-shift snacks, noodles and drinks.
- **Tourist towns** — Castlemaine, Maldon and Echuca's port precinct sell treats to weekend visitors.

## Seasons in Bendigo

- **The Bendigo Easter Festival** — one of Australia's longest-running community festivals, bringing big crowds over Easter. Stock chocolate and novelty lines early.
- **Hot summers** — north-central Victoria gets hotter than Melbourne, so cold drinks lead in summer and chocolate needs cool storage.
- **School holidays** — family visitors in the goldfields towns.

## Delivery to Bendigo

Bendigo is on the Calder Freeway north-west of Melbourne. We deliver to every postcode in Greater Bendigo and the surrounding region, including Castlemaine, Kyneton, Echuca, Swan Hill and Maryborough. Freight is quoted to your postcode before you pay.

## Drinks in Victoria

Drinks sold in Bendigo fall under **CDS Vic**, so check the refund marking on each imported drinks line. See [compliance](/compliance) and the [Victoria page](/wholesale/victoria).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons) and send it as a quote.`,
    faq: [
      ["Do you deliver to Echuca and Swan Hill?", "Yes, along with Castlemaine, Kyneton, Maryborough and every Greater Bendigo postcode."],
      ["When should Bendigo stores order Easter stock?", "Order chocolate and novelty lines several weeks ahead of the Bendigo Easter Festival to allow for freight."],
    ],
  },

  canberra: {
    title: "Wholesale Snacks & Lollies Canberra | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Canberra stores in every town centre, plus Queanbeyan. Mixed pallets of 250 cartons, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Canberra",
    intro: "Canberra's local shops, convenience stores, campus outlets, newsagents and attraction kiosks order imported lollies, chips, chocolate and drinks from us, delivered by pallet freight.",
    updated: "2026-12-10",
    body: `## Selling snacks in the national capital

Canberra is a city of town centres and local shops. Each district has a major shopping centre (Civic, Belconnen, Woden, Tuggeranong and Gungahlin), and many suburbs still have a small group of local shops. Add two large universities and a constant flow of school excursion groups and tourists visiting national attractions, and you get a steady market for imported snacks.

## Who buys imported snacks in Canberra

- **Local-shop convenience stores** — the corner stores in suburban shopping groups need a point of difference from the supermarkets. Imported drinks like [Arizona](/brand/arizona) and hot chips like [Takis](/brand/takis) do that.
- **Campus outlets** at ANU and the University of Canberra — Asian snacks, instant noodles, energy drinks and viral lollies. See [chips](/c/chips) and [lollies](/c/lollies).
- **Attraction and gift shops** — school groups visiting Parliament House, the Australian War Memorial and Questacon buy novelty candy and treats. See [novelty candy](/c/novelty).
- **Newsagents and servos** on the main roads — counter lines and cold drinks.

## Delivery in Canberra

We deliver to every Canberra postcode: North and South Canberra, Belconnen, Gungahlin, Woden Valley, Weston Creek, Molonglo and Tuggeranong, plus Queanbeyan and Jerrabomberra. Canberra is reached via the Federal and Hume highways, and freight is quoted to your postcode before you pay.

## The Canberra year

- **Cold winters** — the best time to stock chocolate. See [chocolate](/c/chocolate).
- **Summernats (January)** and the **Royal Canberra Show (February)**.
- **Floriade (spring)** — visitors in the city.
- **School terms** — excursion groups visit throughout the school year.

## Drinks and the ACT scheme

Drinks sold in Canberra fall under the ACT's container deposit scheme, so check each imported drinks line carries the correct refund marking. See [compliance](/compliance) and the [ACT page](/wholesale/act).

## How to order

[Sign up free](/signup) with your ABN, build a mixed order of at least 5 pallets (250 cartons) and send it as a quote. Smaller local shops often combine one order between several businesses.`,
    faq: [
      ["Do you deliver to Queanbeyan?", "Yes, Queanbeyan and Jerrabomberra as well as every Canberra district."],
      ["Do you supply campus and attraction shops?", "Yes. Any registered business with an ABN can sign up and order, including campus outlets and gift shops."],
    ],
  },
};

export const CITY_CONTENT: Record<string, LocationContent> = { ...CITY_CONTENT_1, ...CITY_CONTENT_2 };
