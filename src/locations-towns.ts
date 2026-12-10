import type { LocationContent } from "./locations";
import { TOWN_CONTENT_2 } from "./locations-towns2";
import { TOWN_CONTENT_3 } from "./locations-towns3";
import { TOWN_CONTENT_4 } from "./locations-towns4";

// Regional town articles, part 1: NSW and VIC. Part 2 (QLD, WA, SA, NT) is in locations-towns2.ts.
// Each town must also be listed in STATES[].cities in src/catalog.ts (that creates the /wholesale/<slug> route).
const TOWN_CONTENT_1: Record<string, LocationContent> = {
  "wagga-wagga": {
    title: "Wholesale Snacks & Lollies Wagga Wagga | Riverina Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Wagga Wagga and the Riverina: servos, base-area shops, campus outlets and variety stores. Free trade signup.",
    h1: "Wholesale imported snacks and lollies in Wagga Wagga",
    intro: "Wagga Wagga is the largest inland city in NSW and the hub of the Riverina. We deliver mixed pallets of imported lollies, chips, chocolate and drinks to its convenience stores, servos and variety shops.",
    updated: "2026-12-10",
    body: `## The Wagga Wagga market

Wagga sits on the Murrumbidgee between the Hume and Sturt highways, and its shops serve a wide farming region as well as the city itself. Two things make it different from most regional towns: defence training bases at Kapooka and RAAF Base Wagga, which bring a steady stream of young recruits and trainees, and Charles Sturt University's main campus.

## What sells in Wagga

- **Young recruits and students** — energy drinks, hot chips such as [Takis](/brand/takis), instant noodles and viral lollies. See [drinks](/c/drinks) and [chips](/c/chips).
- **Highway servos and truck stops** on the Sturt and Olympic highways — cold drinks, jerky and counter lines from [gum and mints](/c/gum-mints).
- **Family variety and discount stores** — American candy and share packs from [lollies](/c/lollies) and [novelty candy](/c/novelty).

## Climate and timing

Riverina summers are hot, often well into the high thirties, so cold drinks lead from November to March and chocolate needs cool storage. Winters are cold and frosty, which is the time to build up the [chocolate range](/c/chocolate). Harvest season also brings extra seasonal workers into the region.

## Delivery

We deliver to every Wagga Wagga postcode and Riverina towns such as Junee, Coolamon, Tumut, Gundagai, Cootamundra and Narrandera. Freight is quoted to your postcode before you pay. Drinks sold in Wagga fall under NSW's **Return and Earn** scheme, so check refund marking on each line ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN to see trade prices, or read more about [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Do you deliver to Riverina towns around Wagga?", "Yes, including Junee, Tumut, Gundagai, Cootamundra, Narrandera and Coolamon."],
      ["What is the minimum order?", "5 pallets, or 250 mixed cartons. Smaller Riverina shops often share one order."],
    ],
  },

  albury: {
    title: "Wholesale Snacks & Lollies Albury | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Albury, Lavington and the Border region. Mixed pallets of 250 cartons on the Hume, free trade signup with ABN.",
    h1: "Wholesale imported snacks and lollies in Albury",
    intro: "Albury sits on the Murray and the Hume, halfway between Sydney and Melbourne. We supply its convenience stores, servos, lolly shops and variety stores with imported snacks and drinks by the pallet.",
    updated: "2026-12-10",
    body: `## Albury and the Border

Albury and Wodonga together form one of the biggest regional centres in south-eastern Australia, split by the Murray River and the NSW–Victoria border. Albury is on the NSW side. The Hume Freeway brings constant through-traffic, and in winter the city is a stop-off for people heading to the Victorian Alps.

## What sells in Albury

- **Hume Freeway trade** — servos and convenience stores sell cold drinks, energy drinks and hot chips to drivers and truckies. See [drinks](/c/drinks) and [chips](/c/chips).
- **Shopping-centre and CBD stores** on Dean Street and in Lavington — American lollies, novelty candy and chocolate. See [lollies](/c/lollies) and [novelty candy](/c/novelty).
- **Summer river trade** — Lake Hume and the Murray beaches bring summer crowds.
- **Snow-season travellers** — snacks and drinks for the drive up to the alpine resorts.

## A cross-border note on drinks

Albury is in NSW, so drinks sold there fall under **Return and Earn**; across the river in [Wodonga](/wholesale/wodonga), drinks fall under Victoria's **CDS Vic**. If you run stores on both sides of the border, check the refund marking is right for each state. See [compliance](/compliance).

## Delivery

We deliver to every Albury postcode, plus Lavington, Thurgoona, Jindera, Corowa and Holbrook. Albury is on the main Sydney–Melbourne freight route, and freight is quoted to your postcode before you pay.

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Can one order cover stores in Albury and Wodonga?", "One order ships to one delivery address. Many Border businesses order to one store and move stock between their shops."],
      ["Which container deposit scheme applies in Albury?", "Albury is in NSW, so Return and Earn applies. Wodonga, across the river, is under CDS Vic."],
    ],
  },

  "coffs-harbour": {
    title: "Wholesale Snacks & Lollies Coffs Harbour | Imported Snacks",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Coffs Harbour, Sawtell, Woolgoolga and the Coffs Coast. Holiday-ready ranges, mixed pallets, free signup.",
    h1: "Wholesale imported snacks and lollies in Coffs Harbour",
    intro: "Coffs Harbour is the Mid North Coast's holiday and service hub. We supply its convenience stores, servos, tourist shops and holiday-park kiosks with imported lollies, chips, chocolate and drinks.",
    updated: "2026-12-10",
    body: `## The Coffs Coast market

Coffs Harbour sits halfway between Sydney and Brisbane on the Pacific Highway, between the Great Dividing Range and the sea. It is one of the classic NSW holiday towns, with beaches, the jetty, the Big Banana and a string of caravan parks. It also has a growing local population, a university campus and a big horticulture industry growing blueberries and bananas, which brings seasonal workers.

## What sells in Coffs Harbour

- **Holiday and caravan-park trade** — families stocking up on drinks, share packs and novelty candy. See [drinks](/c/drinks) and [novelty candy](/c/novelty).
- **Tourist attractions and gift shops** — American lollies, chocolate and viral candy. See [lollies](/c/lollies).
- **Highway servos** on the Pacific Highway — energy drinks, jerky and chips. See [chips](/c/chips).
- **Seasonal workers and backpackers** — affordable snacks, noodles and drinks.

## Seasons

Summer school holidays and Easter are peak times, with the coast at its busiest from Boxing Day to the end of January. The subtropical climate is warm and humid in summer, so keep chocolate in air-conditioning and lean on heat-tolerant lollies.

## Delivery

We deliver to every Coffs Harbour postcode and the surrounding coast and hinterland, including Sawtell, Woolgoolga, Bellingen, Urunga, Nambucca Heads and Dorrigo. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Do you deliver to Woolgoolga, Sawtell and Bellingen?", "Yes, along with Nambucca Heads, Urunga, Dorrigo and every Coffs Harbour postcode."],
      ["When should Coffs Coast stores order summer stock?", "Order by early December, before the Christmas freight slowdown."],
    ],
  },

  "port-macquarie": {
    title: "Wholesale Snacks & Lollies Port Macquarie | Imported Snacks",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Port Macquarie, Wauchope, Laurieton and the Hastings. Mixed pallets of 250 cartons, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Port Macquarie",
    intro: "Port Macquarie is a fast-growing coastal city on the Mid North Coast. We supply its convenience stores, servos, gift shops and holiday-park kiosks with imported snacks and drinks by the pallet.",
    updated: "2026-12-10",
    body: `## Port Macquarie's market

Port Macquarie, at the mouth of the Hastings River, is one of the fastest-growing regional cities in NSW. It draws retirees, young families and a big holiday crowd, and its attractions, beaches and the famous Koala Hospital keep visitors coming year-round. Major events such as Ironman Australia also bring big crowds into town.

## What sells in Port Macquarie

- **Holiday trade** — cold drinks, ice-cream-weather treats and family share packs for visitors and holiday parks. See [drinks](/c/drinks) and [novelty candy](/c/novelty).
- **Gift and souvenir shops** — American candy and chocolate as treats. See [lollies](/c/lollies) and [chocolate](/c/chocolate).
- **Local convenience and servos** — counter lines, energy drinks and hot chips. See [chips](/c/chips) and [gum and mints](/c/gum-mints).
- **Students** at the university campus — snacks and noodles.

## Seasons

The busiest times are the Christmas–January holidays, Easter and the spring and winter school holidays. Summers are warm and humid, so store chocolate somewhere cool.

## Delivery

We deliver to every Port Macquarie postcode and the Hastings and Camden Haven area, including Wauchope, Lake Cathie, Laurieton and Kempsey. Port Macquarie is just off the Pacific Highway, and freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Do you deliver to Wauchope and Laurieton?", "Yes, along with Kempsey, Lake Cathie and every Port Macquarie postcode."],
      ["What is the minimum order?", "5 pallets, or 250 mixed cartons across any lines."],
    ],
  },

  tamworth: {
    title: "Wholesale Snacks & Lollies Tamworth | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Tamworth and New England North West stores. Stock up for the Country Music Festival. Free trade signup.",
    h1: "Wholesale imported snacks and lollies in Tamworth",
    intro: "Tamworth is the regional capital of New England North West and home of the Country Music Festival. We supply its servos, convenience stores and variety shops with imported snacks and drinks by the pallet.",
    updated: "2026-12-10",
    body: `## The Tamworth market

Tamworth sits on the Peel River where the New England and Oxley highways meet. It is a service centre for a big farming district and a major equine and events hub. Every January the Tamworth Country Music Festival brings huge crowds into town, and for local retailers that is the biggest selling period of the year.

## Planning for the Country Music Festival

The festival runs over the second half of January, right when freight across Australia is still catching up after the Christmas shutdown. Stores that do well:

- **Order in November** so stock arrives before Christmas.
- **Load up on cold drinks** — Tamworth in January is hot. See [drinks](/c/drinks).
- **Stock grab-and-go snacks** — hot chips, jerky and share packs for buskers and visitors. See [chips](/c/chips).
- **Add novelty and American candy** for families and festival-goers. See [lollies](/c/lollies) and [novelty candy](/c/novelty).

## The rest of the year

Outside festival time, Tamworth's trade is driven by locals, farm and transport workers, and travellers on the highways. Servos sell energy drinks and counter lines, and variety stores sell American candy and share packs. Winters are cold, which makes it a good time to stock [chocolate](/c/chocolate).

## Delivery

We deliver to every Tamworth postcode and the surrounding region, including Gunnedah, Quirindi, Manilla, Werris Creek and Narrabri. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["When should Tamworth stores order for the Country Music Festival?", "In November, so stock arrives before the Christmas freight shutdown and is on the shelf for January."],
      ["Do you deliver to Gunnedah and Narrabri?", "Yes, along with Quirindi, Manilla, Werris Creek and every Tamworth postcode."],
    ],
  },

  orange: {
    title: "Wholesale Snacks & Lollies Orange NSW | Imported Snacks",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Orange, Blayney, Molong and Cadia-area stores in Central West NSW. Mixed pallets, free trade signup with ABN.",
    h1: "Wholesale imported snacks and lollies in Orange",
    intro: "Orange is a Central West food-and-wine city with a big mining workforce nearby. We deliver mixed pallets of imported lollies, chips, chocolate and drinks to its convenience stores, servos and specialty shops.",
    updated: "2026-12-10",
    body: `## The Orange market

Orange sits high on the slopes of Mount Canobolas, which makes it one of the coolest cities in NSW, with frosty winters and the odd snowfall. It is known for food, wine and orchards, and it has a large hospital, a university campus and a mining workforce at nearby Cadia. Visitors come for the food festivals and cellar doors.

## What sells in Orange

- **Chocolate** — the cool climate makes Orange one of the easiest places in NSW to stock a wide [chocolate range](/c/chocolate) for most of the year.
- **Mine and shift workers** — energy drinks, jerky and hot chips at servos and convenience stores. See [drinks](/c/drinks) and [chips](/c/chips).
- **Gourmet and gift shops** — imported chocolate, Japanese and European treats for visitors. See [lollies](/c/lollies).
- **Students and hospital staff** — snacks and noodles for late shifts.

## Seasons

Orange's food and wine events, including FOOD Week in autumn, bring visitors into town. Winter is chocolate season. Summers are mild compared with the western plains, but drinks still lead from December.

## Delivery

We deliver to every Orange postcode and nearby towns including Blayney, Millthorpe, Molong, Cowra, Canowindra and Parkes. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [Bathurst](/wholesale/bathurst) and [Dubbo](/wholesale/dubbo) for nearby Central West pages.`,
    faq: [
      ["Do you deliver to Blayney, Molong and Parkes?", "Yes, along with Millthorpe, Cowra, Canowindra and every Orange postcode."],
      ["Is Orange a good place to stock chocolate?", "Yes. Its cool climate makes chocolate easier to store than in most NSW towns."],
    ],
  },

  dubbo: {
    title: "Wholesale Snacks & Lollies Dubbo | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Dubbo and the Orana region, from servos on the Newell to zoo-area shops. Mixed pallets, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Dubbo",
    intro: "Dubbo is where the Newell and Mitchell highways cross, and the service centre for western NSW. We supply its servos, convenience stores, tourist shops and variety stores with imported snacks and drinks.",
    updated: "2026-12-10",
    body: `## The Dubbo market

Dubbo is the regional capital of the Orana region and the gateway to the far west of NSW. Its shops serve locals, farming families who drive in from a huge catchment, truck drivers on the Newell Highway between Melbourne and Brisbane, and tourists visiting Taronga Western Plains Zoo.

## What sells in Dubbo

- **Highway and transport trade** — the Newell is one of Australia's busiest freight routes, and servos sell energy drinks, jerky, hot chips and counter lines. See [drinks](/c/drinks) and [chips](/c/chips).
- **Tourist families** — zoo visitors and road-trippers buy share packs, novelty candy and drinks. See [novelty candy](/c/novelty).
- **Regional shoppers** — American lollies and imported chocolate are a point of difference for variety and discount stores. See [lollies](/c/lollies).

## Climate

Dubbo summers are hot, often over 35°C, so cold drinks dominate from November to March and chocolate needs cool storage. Winters are mild by day and cold at night, the best time to build the [chocolate range](/c/chocolate).

## Delivery

We deliver to every Dubbo postcode and the Orana and far-west towns, including Wellington, Narromine, Gilgandra, Mudgee, Coonabarabran, Nyngan and Bourke. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. Regional stores often share one order. [Sign up free](/signup) with your ABN, or see [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Do you deliver to far-west NSW towns like Bourke and Nyngan?", "Yes. Freight to far-west towns is quoted to your postcode, with longer transit times than Dubbo itself."],
      ["Can two Dubbo stores share a 5-pallet order?", "Yes. Many regional stores split one order and share the freight to one delivery address."],
    ],
  },

  bathurst: {
    title: "Wholesale Snacks & Lollies Bathurst | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Bathurst stores. Stock up for the Bathurst 1000 at Mount Panorama. Mixed pallets, free trade signup with ABN.",
    h1: "Wholesale imported snacks and lollies in Bathurst",
    intro: "Bathurst is Australia's oldest inland city and home of Mount Panorama. We supply its convenience stores, servos, campus outlets and variety shops with imported lollies, chips, chocolate and drinks.",
    updated: "2026-12-10",
    body: `## The Bathurst market

Bathurst sits on the Great Western Highway over the Blue Mountains from Sydney. It is a university city with a Charles Sturt campus, a service centre for the Central Tablelands, and the home of motor racing at Mount Panorama. Its retail trade has three strands: locals and students, travellers heading west, and event crowds.

## Race weekends

The Bathurst 1000 in October fills the town and the campgrounds around Mount Panorama, and other events run through the year. For local stores that means:

- **Cold drinks and energy drinks** in bulk. See [drinks](/c/drinks).
- **Hot chips, jerky and savoury snacks** for campers. See [chips](/c/chips).
- **American candy and novelty lines** that sell as treats. See [lollies](/c/lollies).

Order in August so stock is in well before race week.

## The rest of the year

Students buy noodles, Asian snacks and viral lollies; servos on the highway sell counter lines and drinks. Bathurst winters are cold and frosty, so chocolate is easy to store and sells well. See [chocolate](/c/chocolate).

## Delivery

We deliver to every Bathurst postcode and nearby towns including Kelso, Oberon, Blayney, Lithgow and Rylstone. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [Orange](/wholesale/orange) and [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["When should Bathurst stores order for the Bathurst 1000?", "In August, so stock is on hand well before race week in October."],
      ["Do you deliver to Lithgow and Oberon?", "Yes, along with Kelso, Blayney, Rylstone and every Bathurst postcode."],
    ],
  },

  lismore: {
    title: "Wholesale Snacks & Lollies Lismore & Northern Rivers | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Lismore, Ballina, Byron Bay, Casino and the Northern Rivers. Mixed pallets of 250 cartons, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Lismore and the Northern Rivers",
    intro: "Lismore is the commercial hub of the Northern Rivers. We supply convenience stores, servos, surf-town shops and variety stores from Lismore to Ballina, Byron Bay and Casino with imported snacks and drinks.",
    updated: "2026-12-10",
    body: `## The Northern Rivers market

The Northern Rivers in the far north-east of NSW combine an inland regional city, Lismore, with some of the country's best-known coastal towns, including Byron Bay, Ballina and Lennox Head. Lismore has a Southern Cross University campus and serves a farming hinterland, while the coast runs on tourism almost all year.

## What sells in the Northern Rivers

- **Coastal tourist trade** in Byron Bay, Ballina and Lennox Head — cold drinks, iced teas and viral candy. See [drinks](/c/drinks) and [lollies](/c/lollies).
- **Students and young locals** in Lismore — Asian snacks, noodles, hot chips. See [chips](/c/chips).
- **Highway servos** on the Pacific and Bruxner highways — energy drinks and counter lines.
- **Variety and discount stores** in Lismore, Casino and Kyogle — share packs and American candy. See [novelty candy](/c/novelty).

## Climate and planning

The Northern Rivers are subtropical: warm, humid summers with heavy rain. Keep chocolate in air-conditioning in summer, and allow for flood-season disruption by ordering a little early before Christmas.

## Delivery

We deliver to every postcode in Lismore and the Northern Rivers, including Ballina, Byron Bay, Lennox Head, Casino, Kyogle, Alstonville, Mullumbimby and Evans Head. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Do you deliver to Byron Bay and Ballina?", "Yes, along with Lismore, Casino, Lennox Head, Mullumbimby and the rest of the Northern Rivers."],
      ["Does wet weather affect deliveries in the Northern Rivers?", "Heavy rain can disrupt roads in summer. Order a little early before Christmas and keep some buffer stock."],
    ],
  },

  nowra: {
    title: "Wholesale Snacks & Lollies Nowra & Shoalhaven | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Nowra, Jervis Bay, Ulladulla and the Shoalhaven. Holiday-ready ranges, mixed pallets, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Nowra and the Shoalhaven",
    intro: "Nowra is the hub of the Shoalhaven, a coastline of holiday towns from Shoalhaven Heads to Ulladulla. We supply its convenience stores, servos, holiday parks and variety stores with imported snacks and drinks.",
    updated: "2026-12-10",
    body: `## The Shoalhaven market

The Shoalhaven population swells every summer, when visitors fill the beaches and caravan parks around Jervis Bay, Huskisson, Sussex Inlet and Ulladulla. Nowra itself is the commercial centre, with a naval air station at HMAS Albatross and a regional hospital, and it sits on the Princes Highway south of [Wollongong](/wholesale/wollongong).

## What sells in the Shoalhaven

- **Holiday parks and beach stores** — cold drinks, share packs and novelty candy for families. See [drinks](/c/drinks) and [novelty candy](/c/novelty).
- **Highway servos** — energy drinks, jerky and hot chips for Princes Highway traffic. See [chips](/c/chips).
- **Local convenience and variety stores** in Nowra and Bomaderry — American lollies and chocolate. See [lollies](/c/lollies).
- **Defence personnel** — a younger workforce that buys energy drinks and snacks.

## Seasons

The Christmas–January holidays and Easter are the peaks, and the long weekends through the year bring Sydney and Canberra visitors. Order summer stock by early December.

## Delivery

We deliver to every Shoalhaven postcode, including Nowra, Bomaderry, Culburra Beach, Huskisson, Vincentia, Sussex Inlet, Milton and Ulladulla. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Do you deliver to Jervis Bay and Ulladulla?", "Yes, every Shoalhaven postcode including Huskisson, Vincentia, Sussex Inlet, Milton and Ulladulla."],
      ["When should Shoalhaven stores order for summer?", "By early December, before the Christmas freight slowdown."],
    ],
  },

  armidale: {
    title: "Wholesale Snacks & Lollies Armidale | New England Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Armidale, Uralla, Guyra and the New England tablelands. Campus and school trade, mixed pallets, free signup.",
    h1: "Wholesale imported snacks and lollies in Armidale",
    intro: "Armidale is a university and school city on the New England tablelands. We supply its convenience stores, campus outlets, servos and variety shops with imported lollies, chips, chocolate and drinks.",
    updated: "2026-12-10",
    body: `## The Armidale market

Armidale sits about a kilometre above sea level on the New England Highway, which makes it one of the coldest cities in mainland Australia in winter. It is home to the University of New England and several boarding schools, so a large share of its shoppers are students. The city also serves a wide farming district across the tablelands.

## What sells in Armidale

- **Students** — energy drinks, instant noodles, Asian snacks, hot chips and viral lollies. See [drinks](/c/drinks), [chips](/c/chips) and [lollies](/c/lollies).
- **Chocolate** — the cold climate makes a full [chocolate range](/c/chocolate) easy to store for most of the year.
- **Highway servos** — counter lines, drinks and jerky for New England Highway traffic.

## Term times

Trade follows the academic year: busy during university and school terms, quieter over the summer break. Order before semester starts in February and again before the winter term.

## Delivery

We deliver to every Armidale postcode and nearby towns, including Uralla, Guyra, Walcha, Glen Innes and Inverell. Freight is quoted to your postcode before you pay. Drinks fall under NSW's **Return and Earn** scheme ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [Tamworth](/wholesale/tamworth) and [NSW deliveries](/wholesale/nsw).`,
    faq: [
      ["Do you deliver to Glen Innes and Inverell?", "Yes, along with Uralla, Guyra, Walcha and every Armidale postcode."],
      ["When should campus stores order?", "Before semester starts in late February, and again before the second semester mid-year."],
    ],
  },

  "broken-hill": {
    title: "Wholesale Snacks & Lollies Broken Hill | Far West NSW",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Broken Hill and far-west NSW, including outback roadhouses. Mixed pallets, freight via Adelaide, free signup.",
    h1: "Wholesale imported snacks and lollies in Broken Hill",
    intro: "Broken Hill is the Silver City of far-west NSW. We deliver mixed pallets of imported lollies, chips, chocolate and drinks to its stores, servos and outback roadhouses.",
    updated: "2026-12-10",
    body: `## The Broken Hill market

Broken Hill is a mining city in the outback, closer to Adelaide than to Sydney, and it even runs on South Australian time. It serves a huge area of stations, opal towns and roadhouses, and it draws tourists for its heritage streetscapes, art galleries and film locations. The Barrier Highway and the Indian Pacific railway pass through town.

## What sells in Broken Hill

- **Drinks** — outback summers are very hot and dry, so cold drinks lead. See [drinks](/c/drinks).
- **Mining and trade workers** — energy drinks, jerky and hot chips. See [chips](/c/chips).
- **Road-trip and tourist trade** — snacks and treats for travellers heading to Silverton, Menindee or the opal fields. See [lollies](/c/lollies).
- **Heat-tolerant lines** — sours, gummies and hard candy rather than large chocolate displays in summer.

## Freight to the far west

Because of its location, freight to Broken Hill often runs via Adelaide rather than Sydney. We quote freight to your postcode and confirm timing before you pay. A single, full order of 5 pallets (250 cartons) is the most efficient way to buy for an outback store. Remote roadhouses and stations are quoted case by case.

## Drinks in Broken Hill

Broken Hill is in NSW, so drinks sold there fall under **Return and Earn**, even though the town runs on South Australian time and is supplied largely from SA. Check the refund marking on each drinks line. See [compliance](/compliance).

[Sign up free](/signup) with your ABN to see trade prices, or see [NSW deliveries](/wholesale/nsw) and [South Australia](/wholesale/south-australia).`,
    faq: [
      ["Does freight to Broken Hill come from Adelaide?", "Often, yes. Broken Hill is closer to Adelaide than Sydney, and we book the most efficient route for your order."],
      ["Which container deposit scheme applies in Broken Hill?", "Broken Hill is in NSW, so NSW's Return and Earn applies."],
    ],
  },

  shepparton: {
    title: "Wholesale Snacks & Lollies Shepparton | Goulburn Valley",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Shepparton, Mooroopna and the Goulburn Valley: multicultural grocers, servos and variety stores. Free signup.",
    h1: "Wholesale imported snacks and lollies in Shepparton",
    intro: "Shepparton is the heart of the Goulburn Valley's food bowl. We supply its convenience stores, multicultural grocers, servos and variety stores with imported lollies, chips, chocolate and drinks.",
    updated: "2026-12-10",
    body: `## The Shepparton market

Shepparton is a regional city in northern Victoria built on irrigated farming, orchards and food processing. It is one of the most multicultural regional cities in Australia, with long-established communities from Southern Europe, the Middle East, Africa and Asia, and seasonal workers arrive every harvest. That diversity makes it a strong market for imported snacks from around the world.

## What sells in Shepparton

- **Multicultural grocers** — Asian, Middle Eastern and European snacks, chocolate and drinks. See [chocolate](/c/chocolate) and [pantry](/c/pantry).
- **Seasonal workers** — affordable snacks, noodles and drinks during harvest.
- **Servos on the Goulburn Valley Highway** — energy drinks, jerky and hot chips. See [chips](/c/chips).
- **Family variety stores** — American candy and share packs. See [lollies](/c/lollies).

## Climate

Northern Victorian summers are hot and dry, so cold drinks are the main category from November to March. See [drinks](/c/drinks). Store chocolate somewhere cool in summer.

## Delivery

We deliver to every Shepparton postcode and nearby towns including Mooroopna, Tatura, Kyabram, Numurkah, Cobram and Benalla. Freight is quoted to your postcode before you pay. Drinks fall under **CDS Vic**, so check refund marking on each line ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [Victoria deliveries](/wholesale/victoria).`,
    faq: [
      ["Do you deliver to Cobram, Kyabram and Benalla?", "Yes, along with Mooroopna, Tatura, Numurkah and every Shepparton postcode."],
      ["Do you supply snacks for multicultural grocers?", "Yes. The range covers American, Asian, Middle Eastern and European lines, all mixable in one order."],
    ],
  },

  mildura: {
    title: "Wholesale Snacks & Lollies Mildura & Sunraysia | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Mildura, Red Cliffs, Merbein and the Sunraysia. Harvest-season and river trade, mixed pallets, free signup.",
    h1: "Wholesale imported snacks and lollies in Mildura",
    intro: "Mildura sits on the Murray near the Victoria, NSW and SA borders. We supply its convenience stores, servos, variety shops and river-town retailers with imported snacks and drinks by the pallet.",
    updated: "2026-12-10",
    body: `## The Mildura market

Mildura is the centre of the Sunraysia, an irrigated district of vineyards, citrus, almonds and dried fruit in Victoria's far north-west. Harvest brings large numbers of seasonal workers and backpackers, and the Murray River draws houseboat holidays and summer visitors. The city serves towns on all three sides of the border.

## What sells in Mildura

- **Drinks** — Mildura is one of the hottest and sunniest places in Victoria, so cold drinks lead most of the year. See [drinks](/c/drinks).
- **Harvest workers and backpackers** — noodles, chips, energy drinks and affordable snacks. See [chips](/c/chips).
- **River and holiday trade** — share packs and treats for houseboat and caravan-park visitors. See [novelty candy](/c/novelty).
- **Heat-tolerant lollies** — sours, gummies and hard candy. See [lollies](/c/lollies).

## Freight to Mildura

Mildura is a long way from Melbourne, and freight can run via Melbourne or Adelaide. We quote freight to your postcode before you pay and book the most efficient route. A single full order of 5 pallets (250 cartons) works best at this distance.

## Delivery and drinks

We deliver to every Mildura postcode and nearby towns including Red Cliffs, Merbein, Irymple, Robinvale and Wentworth and Buronga across the river in NSW. Drinks sold in Mildura fall under **CDS Vic**; Wentworth and Buronga are in NSW and fall under Return and Earn. Check the refund marking for each state ([compliance](/compliance)).

[Sign up free](/signup) with your ABN, or see [Victoria deliveries](/wholesale/victoria).`,
    faq: [
      ["Do you deliver to Wentworth and Buronga across the border?", "Yes. Note that those towns are in NSW, so Return and Earn applies to drinks there instead of CDS Vic."],
      ["Is Mildura too far for pallet freight?", "No. We book freight via Melbourne or Adelaide and quote it to your postcode before you pay."],
    ],
  },

  warrnambool: {
    title: "Wholesale Snacks & Lollies Warrnambool | Imported Snacks",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Warrnambool, Port Fairy and the Great Ocean Road's west end. Mixed pallets of 250 cartons, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Warrnambool",
    intro: "Warrnambool is the regional centre of Victoria's south-west coast, at the western end of the Great Ocean Road. We supply its convenience stores, servos, tourist shops and variety stores with imported snacks and drinks.",
    updated: "2026-12-10",
    body: `## The Warrnambool market

Warrnambool is a coastal city in a rich dairy region, with a Deakin University campus and a strong tourist trade. Visitors drive the Great Ocean Road past the Twelve Apostles to finish here, and in winter southern right whales calve just off Logans Beach. The May Racing Carnival is one of the region's biggest events.

## What sells in Warrnambool

- **Great Ocean Road visitors** — cold drinks, snacks and treats for the road. See [drinks](/c/drinks) and [chips](/c/chips).
- **Gift and souvenir shops** — American candy, novelty lines and chocolate. See [novelty candy](/c/novelty) and [chocolate](/c/chocolate).
- **Students** — noodles, Asian snacks and energy drinks.
- **Local convenience and servos** — counter lines and share packs. See [lollies](/c/lollies).

## Seasons

Summer holidays and Easter bring the most visitors; winter brings whale-watching tourists. The mild, cool climate is good for chocolate most of the year.

## Delivery

We deliver to every Warrnambool postcode and the south-west, including Port Fairy, Koroit, Terang, Camperdown, Hamilton and Portland. Freight comes down the Princes Highway and is quoted to your postcode before you pay. Drinks fall under **CDS Vic** ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [Victoria deliveries](/wholesale/victoria).`,
    faq: [
      ["Do you deliver to Port Fairy, Hamilton and Portland?", "Yes, along with Koroit, Terang, Camperdown and every Warrnambool postcode."],
      ["What is the minimum order?", "5 pallets, or 250 mixed cartons across any lines."],
    ],
  },

  traralgon: {
    title: "Wholesale Snacks & Lollies Traralgon & Latrobe Valley",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Traralgon, Morwell, Moe and Gippsland. Shift-worker, student and family ranges, mixed pallets, free signup.",
    h1: "Wholesale imported snacks and lollies in Traralgon and the Latrobe Valley",
    intro: "Traralgon is the largest town in the Latrobe Valley and a hub for Gippsland. We supply convenience stores, servos and variety stores in Traralgon, Morwell, Moe and beyond with imported snacks and drinks.",
    updated: "2026-12-10",
    body: `## The Latrobe Valley market

The Latrobe Valley, east of Melbourne on the Princes Freeway, has long been an energy and industrial region. Traralgon, Morwell and Moe together make up one of Victoria's largest regional populations, with a university campus at Churchill and a big health and services workforce. Gippsland's lakes, mountains and beaches draw visitors throughout the year.

## What sells in the Latrobe Valley

- **Shift workers and trades** — energy drinks, jerky, hot chips and counter lines at servos and convenience stores. See [drinks](/c/drinks) and [chips](/c/chips).
- **Students** at the Gippsland campus — noodles, Asian snacks and viral lollies. See [lollies](/c/lollies).
- **Family discount and variety stores** — American candy and share packs. See [novelty candy](/c/novelty).
- **Chocolate** — Gippsland's cool climate makes chocolate easy to stock. See [chocolate](/c/chocolate).

## Delivery

We deliver to every postcode in Traralgon, Morwell, Moe, Churchill and the wider Gippsland region, including Sale, Warragul, Bairnsdale and Lakes Entrance. Freight is quoted to your postcode before you pay. Drinks fall under **CDS Vic** ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [Victoria deliveries](/wholesale/victoria).`,
    faq: [
      ["Do you deliver to Sale, Bairnsdale and Lakes Entrance?", "Yes, along with Traralgon, Morwell, Moe, Warragul and the rest of Gippsland."],
      ["What sells best for shift workers?", "Energy drinks, jerky, hot chips and counter lines that are quick to grab before or after a shift."],
    ],
  },

  wodonga: {
    title: "Wholesale Snacks & Lollies Wodonga | Imported Snack Supplier",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Wodonga and north-east Victoria, from Bandiana to the alpine towns. Mixed pallets, free trade signup with ABN.",
    h1: "Wholesale imported snacks and lollies in Wodonga",
    intro: "Wodonga is the Victorian half of Albury-Wodonga on the Hume. We supply its servos, convenience stores and variety stores, and north-east Victoria's alpine towns, with imported snacks and drinks.",
    updated: "2026-12-10",
    body: `## The Wodonga market

Wodonga sits on the Victorian side of the Murray, facing [Albury](/wholesale/albury) across the river. It is a defence town, with the Army Logistic Training Centre at Bandiana, and a fast-growing regional city on the Hume Freeway. It is also the gateway to north-east Victoria's high country, including Beechworth, Bright and the alpine resorts.

## What sells in Wodonga

- **Defence trainees and young workers** — energy drinks, hot chips and viral lollies. See [drinks](/c/drinks) and [chips](/c/chips).
- **Hume Freeway trade** — counter lines, drinks and jerky for drivers and truckies.
- **Alpine and high-country tourism** — snacks and chocolate for snow-season and summer visitors heading to the mountains. See [chocolate](/c/chocolate).
- **Family variety stores** — American candy and share packs. See [lollies](/c/lollies).

## Drinks on the Victorian side

Wodonga is in Victoria, so drinks sold there fall under **CDS Vic**. Across the river in Albury, NSW's Return and Earn applies. If you trade on both sides, check each drinks line has the right refund marking for each state ([compliance](/compliance)).

## Delivery

We deliver to every Wodonga postcode and north-east Victoria, including Beechworth, Wangaratta, Myrtleford, Bright, Mount Beauty, Yackandandah and Tallangatta. Freight is quoted to your postcode before you pay.

Mix at least 5 pallets (250 cartons) across any lines. [Sign up free](/signup) with your ABN, or see [Victoria deliveries](/wholesale/victoria).`,
    faq: [
      ["Do you deliver to Bright and the alpine towns?", "Yes, along with Wangaratta, Beechworth, Myrtleford, Mount Beauty and every Wodonga postcode."],
      ["Which container deposit scheme applies in Wodonga?", "Wodonga is in Victoria, so CDS Vic applies. Albury, across the river, is under NSW's Return and Earn."],
    ],
  },

  horsham: {
    title: "Wholesale Snacks & Lollies Horsham & the Wimmera | Imported",
    description: "Imported lollies, chips, chocolate and drinks wholesale for Horsham, Stawell, Nhill and the Wimmera, plus Grampians tourist towns. Mixed pallets, free trade signup.",
    h1: "Wholesale imported snacks and lollies in Horsham",
    intro: "Horsham is the regional centre of the Wimmera on the Western Highway between Melbourne and Adelaide. We supply its servos, convenience stores and variety stores, and Grampians tourist towns, with imported snacks and drinks.",
    updated: "2026-12-10",
    body: `## The Wimmera market

Horsham serves a wide grain-growing district in western Victoria and sits on the main road between Melbourne and Adelaide. To the south are the Grampians (Gariwerd), one of Victoria's most popular national parks, with Halls Gap as its tourist base. Retailers here serve farming families, transport workers and visitors.

## What sells in Horsham and the Wimmera

- **Western Highway trade** — energy drinks, jerky, hot chips and counter lines. See [drinks](/c/drinks) and [chips](/c/chips).
- **Grampians visitors** — snacks and treats for hikers and campers in Halls Gap and Stawell. See [lollies](/c/lollies).
- **Harvest season** — extra workers and long days in late spring and summer.
- **Family variety stores** — American candy, novelty lines and share packs. See [novelty candy](/c/novelty).

## Climate

Wimmera summers are hot and dry, so drinks lead and chocolate needs cool storage; winters are cold, which is when to stock up on [chocolate](/c/chocolate).

## Delivery

We deliver to every Horsham postcode and the Wimmera, including Stawell, Halls Gap, Ararat, Nhill, Dimboola, Warracknabeal and St Arnaud. Freight is quoted to your postcode before you pay. Drinks fall under **CDS Vic** ([compliance](/compliance)).

Mix at least 5 pallets (250 cartons) across any lines; small Wimmera stores often share one order. [Sign up free](/signup) with your ABN, or see [Victoria deliveries](/wholesale/victoria).`,
    faq: [
      ["Do you deliver to Halls Gap and Stawell?", "Yes, along with Ararat, Nhill, Dimboola, Warracknabeal and every Horsham postcode."],
      ["Can small Wimmera stores meet the 5-pallet minimum?", "Many share one order between a few businesses and split the freight to one delivery address."],
    ],
  },
};

export const TOWN_CONTENT: Record<string, LocationContent> = { ...TOWN_CONTENT_1, ...TOWN_CONTENT_2, ...TOWN_CONTENT_3, ...TOWN_CONTENT_4 };
