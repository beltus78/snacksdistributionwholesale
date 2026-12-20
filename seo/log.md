# SEO log — snacksdistributionwholesale.com

Automated SEO tasks (daily health check, Tue/Fri guide, monthly report) append dated entries here.
Guides already published (don't repeat these topics):
- how-to-buy-imported-snacks-wholesale-australia — ABN signup, cartons/pallets, GST, PayID/PayPal, freight
- imported-snack-range-australian-convenience-store — categories, merchandising, energy drink caffeine rule, reordering
- christmas-summer-stock-imported-snacks-australian-retailers — Christmas + summer holidays: three peaks, heat-safe ranging (chocolate), order timing over the break, displays

## 2026-11-20 — SEO onboarding
- Added buyer guides: /guides and /guides/<slug> (source src/guides.ts), Article + BreadcrumbList JSON-LD, in the sitemap with real lastmod, "Guides" in the header nav and "Buyer guides" in the footer.
- Fixed: sitemap lastmod was always today's date (Google ignores untrustworthy lastmod) — now CONTENT_UPDATED in src/index.ts (bump it when site-wide content changes) and each guide's own date.
- Fixed: the " | Snacks Distribution Wholesale" suffix (32 chars) pushed most titles past 65 chars — it is now dropped when the title is already long; meta descriptions clipped to 160 chars; how-to-order description written.
- Placeholder company details ("[Company name] Pty Ltd", ABN, address) hidden from the public footer/contact until real ones are set in src/catalog.ts SITE.
- Optional env var BING_SITE_VERIFICATION (GOOGLE_SITE_VERIFICATION already existed).
- IndexNow key file: /2fdb2b6ee3092ca351f4f729bdbb6936.txt.
- Open (needs Beltus): real company name, ABN, warehouse address and phone; terms governing state.

## 2026-11-21 — on-page audit
- Titles: suffix dropped when the full title would pass 65 chars; titles still over 65 are cut at a word boundary.
- Meta descriptions: under 110 chars are padded with the site tagline; over 160 clipped at a word boundary.
- Search Console: property verified (Cloudflare DNS) and sitemap submitted.

## 2026-11-21 — daily health check
- Local crawl clean (200s, one h1, titles ≤65, descriptions 110–160, canonical/hreflang/og/JSON-LD, internal links and images, robots, sitemaps). No fixes needed.
- IndexNow: full sitemap submitted 2026-11-21 (4099 URLs, HTTP 200).

## 2026-11-24 — Tue guide: Christmas and summer holiday stock
- New guide: /guides/christmas-summer-stock-imported-snacks-australian-retailers — "Christmas and Summer Holiday Stock: An Imported Snacks Buying Guide for Australian Retailers" (seoTitle 60 chars, description 158). Target keyword: "Christmas stock wholesale Australia" / "wholesale Christmas lollies Australia". ~1,000 words, Australian English, no prices.
- Angle: summer Christmas (heat and chocolate, three peaks: gifting / entertaining / January holidays, freight slowdown between Christmas and New Year, regional/remote timing). Compliance wording matches the /compliance page.
- Internal links (all 200 locally): 6 categories, /compliance, /delivery, /wholesale/queensland, /wholesale/western-australia, /wholesale/northern-territory, /signup, /shop + 2 guides. Listed on /guides and in sitemap.xml.
- Search Console: sc-domain:snacksdistributionwholesale.com is not yet available in Windsor.ai — topic chosen from keyword research.
- Next ideas: vending machine snacks guide, lolly shop / pick-and-mix range, school holidays & Easter (order by Feb), FSANZ labelling explainer for imported lollies, Perth/WA freight guide, strengthen /wholesale/nsw copy once Search Console shows demand.


## 2026-11-25 — Product brand clean-up (owner approved)
**Why:** brands are guessed from the first word(s) of each product name by tools/build_data.py, so many products had wrong brands in the Product schema, on product pages and on brand pages (e.g. "3D Pineapple Gummy" → "Pineapple", "Sour Patch Kids" → "Patch Kids", "Swedish Fish" → "Fish", "Super Shark Gummy" → "Super Shark", whole /brand/ pages for "Candy", "Jelly", "Gummy", "Red", "Fruit").
**Done:**
- New tools/brand-fixes.json, applied by build_data.py after the guess: name patterns that set the real brand (Sour Patch Kids, Swedish Fish, Big League Chew, Baby Star, Fruit by the Foot, Cookie Dough Bites, Kool-Aid, Reese's, Smucker's, Life Savers, Warheads, M&M's, Meiji, Cadbury, Goldfish, Lay's…), merges of misspelt duplicates, and generic words cleared to no brand (never guessed). 878 of 3,876 products changed brand only; names, slugs, prices and categories are unchanged. 558 products now have no brand (was 200).
- Brand pages (6+ lines): 170 → 152. The 40 old brand URLs that disappeared 301 to the corrected brand page (e.g. /brand/patch-kids → /brand/sour-patch-kids, /brand/meiji-hello → /brand/meiji) or, for junk ones, to their main category (e.g. /brand/candy → /c/lollies). Map: `BRAND_REDIRECTS` in src/catalog.ts, applied in src/index.ts. 22 new brand pages (e.g. /brand/sour-patch-kids, /brand/swedish-fish, /brand/big-league-chew).
- CONTENT_UPDATED bumped to 2026-11-25.
**Checked:** `npm run check` OK; local crawl of 406 sitemap URLs incl. all 152 brand pages (all 200, no broken links, titles/descriptions/canonicals OK); old brand URLs return 301.

## 2026-12-04 — Fri guide: imported drinks wholesale for summer
- New guide: /guides/imported-drinks-wholesale-australia-summer-fridge-guide — "Imported Drinks Wholesale in Australia: Stocking Your Fridge for Summer" (seoTitle 56 chars, description 152). Target keyword: "imported drinks wholesale Australia" (secondary: "wholesale American soft drinks Australia", "summer drinks stock convenience store"). ~1,150 words, Australian English, no prices.
- Angle: summer fridge trade (Boxing Day → school holidays → Australia Day): what to range (sodas, fruit sodas/iced teas, energy drinks within FSANZ Std 2.6.4, drink mixes), fridge layout, container deposit schemes (all states/territories; Tasmania's Recycle Rewards since May 2025 — kept general, "check your scheme"), ordering before the Christmas freight slowdown, balancing heavy drinks with light categories in a 5-pallet order. Distinct from the 2026-11-24 Christmas guide (which is all-category gifting/heat).
- Internal links (6, all 200 locally): /c/drinks, /compliance, /delivery, /guides/christmas-summer-stock-imported-snacks-australian-retailers, /signup, /shop. Listed on /guides and in sitemap.xml.
- Fixed: sitemap lastmod for /guides used CONTENT_UPDATED (2026-11-25) even after new guides were added; it now uses the newest guide date (or CONTENT_UPDATED if later). CONTENT_UPDATED itself not bumped (no site-wide change).
- Search Console: SC not available via connector this run — topic from keyword research.
- Competitors: Australian drinks wholesalers ranking for "wholesale imported soft drinks Australia" are catalogue/category pages with little or no buyer guidance (nothing on fridge layout, caffeine limits or container deposit marking) — content gap this guide targets. 455 drink lines on our sheet (Monster, Kool-Aid, Arizona, Dr Pepper, Fanta, Faygo, Jarritos…).
- Next ideas: vending machine snacks guide (operators asking "what sells in vending machines"), Australia Day / back-to-school (late Jan) lunchbox-friendly imports, lolly shop pick-and-mix range, Easter order timing (order by Feb), FSANZ labelling explainer for imported lollies, Perth/WA freight guide; brand-page links (/brand/arizona, /brand/jarritos, /brand/dr-pepper, /brand/faygo exist) could be added to a drinks hub later.

## 2026-12-05 — daily health check
- Checked: `npm run check` OK; local crawl of all 207 non-product sitemap URLs + 150 random /p/ pages and every internal link/image target they reference (3,441) — all 200, one h1, titles ≤65 and unique, descriptions 110–160, canonical/hreflang/og, JSON-LD parses, no broken links or images, robots.txt + sitemap valid. Live: home/robots/sitemap 200 in <0.6 s, 80 random sitemap URLs OK, www → https apex one 301, TLS valid to 2027-01-03, no mixed content.
- Fixed: every product page had Product JSON-LD with no offers/review/rating (Google reports these as invalid items; offers can't be added because prices are trade-only). Product markup removed; BreadcrumbList kept. Sitemap lastmod for /p/ pages now comes from PRODUCTS_UPDATED (2026-12-05) in src/index.ts; other pages still use CONTENT_UPDATED.
- Fixed: two junk catalogue rows with no real name (/p/z "Z", /p/c "C") were indexable thin pages — now noindex and left out of the sitemap (`isThinProduct` in src/catalog.ts). Pages still resolve; URLs unchanged.
- Fixed: http:// was served as 200 (no https redirect) and http://www took two hops; the Worker now sends one 301 to https://snacksdistributionwholesale.com. Added Strict-Transport-Security, X-Frame-Options SAMEORIGIN and CSP frame-ancestors to pages, and public/_headers for static files.
- Not changed: "$10,000"/"$3,000" on /delivery (FAQ) and the how-to-buy guide are payment-method limits (order rules), not product prices.
- Open (needs Beltus): turn on Cloudflare SSL/TLS → Edge Certificates → "Always Use HTTPS" so static files on http:// also redirect.

## 2026-12-09 — Fix Queue SC-026 / SC-027 (Search Console crawl waste + duplicate products)
- SC-026: every /signup?next= and /login?next= link now has rel="nofollow"; robots.txt adds `Disallow: /signup?` (plain /signup stays crawlable; /login was already disallowed). Return-to-product after signup unchanged.
- SC-026: new footer row on every page linking 12 main city pages (/wholesale/<city>) and the top 14 brand pages + /brands; home page state section now links all 23 city pages. CONTENT_UPDATED bumped.
- SC-027: 12 lines share name + size with another line. 2 are true duplicates (lolliland-mixed-jelly-beans-1kg-2, warheads-extreme-sour-hard-candy-56g-2): canonical to the page without "-2" and left out of the sitemap (slugs kept). The other 10 differ by carton size: title and H1 now show "(Carton of N)". Logic: DUPLICATE_OF / PACK_VARIANT in src/catalog.ts.
- 2026-12-09: Business address set to Auburn Street, Wollongong NSW 2500 (footer, contact/about, email footer, WholesaleStore PostalAddress schema). No street number, per Beltus.

## 2026-12-10 — Local SEO articles, batch 1: all 8 state/territory pages
**Why:** Beltus asked for in-depth location articles for every state, territory and town F targets. Competitor check (Google AU results for "wholesale lollies <city>", "imported snacks wholesale Perth", "wholesale snacks Brisbane" etc.): results are mostly directories (D&B, whereis, localbusinessguide), business-for-sale listings, Faire/Ordermentum marketplaces and national pages with ~250 words and no local content (e.g. candybarsydney.com.au bulk lollies page, kellysdistributors.com.au, Costco Business Delivery). Nobody has real per-state/per-city wholesale content — that is the gap.
**Done:**
- New `src/locations.ts` (+ `locations-states.ts`, `locations-cities.ts`, `locations-towns.ts`): optional long-form content per `/wholesale/<slug>` page (title, description, H1, hero intro, markdown article, FAQ). `statePage()` in src/pages.ts renders it (article section + FAQ + FAQPage JSON-LD; city breadcrumbs now include the state). Pages without content keep the old template.
- All 8 state/territory pages rewritten (~700–900 words each): local retail mix, regions and freight lanes, what sells, climate/heat and seasons, the state's container deposit scheme (Return and Earn, CDS Vic, Containers for Change QLD/WA, SA CDL since 1977, Recycle Rewards TAS, ACT CDS, NT CDS since 2012 — kept general), local events, ordering steps, 3–4 FAQs. New titles/descriptions target "wholesale snacks/lollies <state>".
- No URLs changed. No prices. Min order stated as 5 pallets / 250 cartons.
**Checked:** `npm run check` OK; wrangler dev crawl of all 32 /wholesale/ pages + every internal link on them: all 200, 1 h1, titles ≤65 and unique, descriptions 110–160, no "exotic", no prices.

## 2026-12-10 — Local SEO articles, batch 2: all 24 city pages
- Every existing city page (/wholesale/sydney … /wholesale/alice-springs) now has its own ~500–700-word article (src/locations-cities.ts + locations-cities2.ts): who buys there (CBD, students, Asian grocers, tourists, defence, FIFO, holiday towns), suburbs/towns covered, freight lane and access, climate (wet season, heat, Bass Strait), local events (Ekka, Royal Adelaide Show, Schoolies, Bendigo Easter Festival, Dark Mofo, Finke…), the state's container deposit scheme, 2 FAQs, new title/description/H1 targeting "wholesale snacks & lollies <city>".
- Wollongong page says the business is based in Wollongong (matches the confirmed address); stock wording stays "our Australian warehouse".
**Checked:** `npm run check` OK; crawl of all 32 /wholesale/ pages + all internal links: 200, unique titles ≤65, descriptions 110–160, no prices, no "exotic".

## 2026-12-10 — Local SEO articles, batch 3: 36 new regional town pages
- New `/wholesale/<town>` pages (added to `STATES[].cities` in src/catalog.ts, articles in src/locations-towns.ts + locations-towns2.ts), ~400–550 words each + 2 FAQs:
  - NSW: wagga-wagga, albury, coffs-harbour, port-macquarie, tamworth, orange, dubbo, bathurst, lismore, nowra, armidale, broken-hill
  - VIC: shepparton, mildura, warrnambool, traralgon, wodonga, horsham
  - QLD: toowoomba, mackay, rockhampton, bundaberg, hervey-bay, gladstone, mount-isa
  - WA: mandurah, kalgoorlie, albany, broome, karratha, port-hedland
  - SA: whyalla, port-augusta, port-lincoln, murray-bridge · NT: katherine
- Angles are local (defence bases, mining/FIFO, harvest workers, festivals such as Tamworth CMF / Bathurst 1000 / Carnival of Flowers / Mount Isa Rodeo, wet/cyclone season, cross-border deposit schemes at Albury–Wodonga, Mildura–Wentworth, Broken Hill on SA time but under Return and Earn). No transit times, prices or statistics invented.
- City pages now link their sibling towns ("More in <state>: …"); state pages list all their towns; home page links all 60 city/town pages. Sitemap picks them up automatically (68 /wholesale/ URLs). CONTENT_UPDATED → 2026-12-10.
**Checked:** `npm run check` OK; crawl of all 68 /wholesale/ pages + all internal links: 200, unique titles ≤65, descriptions 110–160, one h1, no prices, no "exotic". Uniqueness: highest 5-word-shingle overlap between any two articles is 13%.
**Next ideas:** Logan, Ipswich, Penrith/Western Sydney, Gosford-style suburb hubs only if Search Console shows local demand; link town names inside the state articles; submit new URLs to IndexNow.

## 2026-12-10 — Local SEO articles, batch 4: 37 more hub and town pages (Beltus: "go on")
- Metro hubs: western-sydney, parramatta, penrith, liverpool, campbelltown, dandenong, frankston, werribee, logan, ipswich, moreton-bay, joondalup, rockingham, fremantle, palmerston — each on its own local angle (Harris Park/Cabramatta grocers, Kwinana industry + HMAS Stirling, Mornington Peninsula foreshore, Amberley, etc.) and linked to the parent city page to avoid overlap.
- Regional: goulburn, griffith, grafton, taree, bowral (Southern Highlands), echuca, wangaratta, sale, swan-hill, bairnsdale, gympie, emerald, airlie-beach, warwick, busselton, esperance, carnarvon, port-pirie, victor-harbor, gawler, burnie, tennant-creek.
- Files: src/locations-towns3.ts, locations-towns4.ts; names added to STATES[].cities. Now 105 /wholesale/ pages (8 states + 97 cities/towns).
**Checked:** `npm run check` OK; crawl of all 105 pages + internal links: 200, unique titles ≤65, descriptions 110–160, one h1, no prices, no "exotic". Max 5-word-shingle overlap between any two articles 19% (Whyalla/Port Pirie, shared closing lines only).

## 2026-12-11 — Fri guide: Biscoff wholesale (Search Console topic)
- New guide: /guides/biscoff-wholesale-australia-buying-guide — "Biscoff Wholesale in Australia: A Buying Guide for Cafés and Retailers" (seoTitle 59 chars, description 152). Target keyword: "biscoff wholesale australia" (secondary: "biscoff spread wholesale", "bulk biscoff", "biscoff spread bulk australia"). ~1,150 words, Australian English, no prices.
- Source: Search Console (no sheet row waiting). 28 days to 2026-12-08: 472 impressions / 4 clicks site-wide; previous 28 days had no data. The Biscoff cluster was the biggest: ~83 impressions, 0 clicks, avg position ~48 (product pages for spread 380g/400g/1.6kg, /p/lotus-biscoff-bulk and /brand/lotus-biscoff; "bulk lotus" pos ~19–25, "biscoff wholesale" pos ~19–27). Next clusters: Turkish delight wholesale/bulk (~47 impr, pos ~57), Chupa Chups supplier/wholesale (pos 11–21), "wholesale granola" on /guides (13 impr, pos 70).
- Angle: formats (bulk biscuits 300/carton, 1.6 kg catering spread, EU topping, retail jars, Biscoff-flavoured chocolate), café menu uses vs retail merchandising, label checks (English label/importer details, allergens, origin — general, cites the Food Standards Code), heat/humidity storage, fitting Biscoff into a 5-pallet mixed order, Christmas freight timing. Trademark/not-affiliated note at the end.
- Internal links (10, all 200 locally): /brand/lotus-biscoff, /c/biscuits, /p/lotus-biscoff-spread-1-6kg, /c/pantry, /c/chocolate, /guides/christmas-summer-stock-imported-snacks-australian-retailers, /compliance, /delivery, /signup, /shop. Listed on /guides and in sitemap.xml (lastmod 2026-12-11). CONTENT_UPDATED not bumped (no site-wide change).
- Competitors (Google for "Biscoff spread wholesale Australia"): the brand's Australian distributor page, food-service product pages for 720 g / 1.6 kg jars, a warehouse club business-delivery listing and an office-supplies 300-piece pack — all plain product listings with no guidance on formats, menu use, labels or storage. Gap: no buyer guide; ours targets it. Product gap: no larger catering spread tubs (3 kg / 8 kg exist overseas) on our sheet.
- Next ideas: Turkish delight wholesale guide (Christmas gifting, trays/chests — 10 lines on the sheet), Chupa Chups / lollipop counter-display guide for servos, Australia Day + back-to-school stock (late Jan), Easter order timing (order by Feb), vending machine snacks guide, FSANZ labelling explainer for imported lollies.

- 2026-12-11: GA4 lead events added — successful quote/order/contact/wholesale forms send generate_lead, account sign-ups send sign_up. GA tag and consent setup unchanged.

## 2026-12-13 — Site check (daily)
- Product and content-page meta descriptions were hard-cut at 160 characters mid-word (e.g. "…dispatched to every ", "…Kartong med 24 s"). src/pages.ts no longer pre-cuts them; src/html.ts now ends a long description on the last whole sentence (≥110 chars) or a word boundary with "…". Copy unchanged.
- Checks: npm run check pass; local crawl (sitemap pages + 150 random /p/): all 200, one H1, no mid-word descriptions.

## 2026-12-15 — Biscoff Wholesale Australia — Lotus Biscuits, Spread & Bulk (brand page improvement)
- Page: /brand/lotus-biscoff (URL unchanged). Keywords: "biscoff wholesale", "biscoff spread wholesale", "biscoff wholesale australia", "bulk lotus", "bulk biscoff". Source: sheet "Search Demand" row 50 (quick win) + Competitor Watch rows 48/49.
- New optional per-brand content override (`src/brand-content.ts` → `BRAND_CONTENT`, rendered by `brand()` in src/pages.ts; only lotus-biscoff has an entry, every other brand keeps the template). Lotus Biscoff now has: title "Biscoff Wholesale Australia — Lotus Biscuits, Spread & Bulk" (59 chars), description 157 chars, ~260-word intro, sections Biscuits / Spreads and topping / Bulk Biscoff for cafés and hospitality (cafés, hotels, coffee carts, office kitchens), 5-question FAQ + FAQPage JSON-LD, independent-supplier/trademark note. Links all 10 Lotus Biscoff product pages + /c/biscuits, /c/chocolate, /delivery, the Biscoff guide, /signup, /shop. No prices.
- `PRODUCT_EXTRA` adds a cross-link paragraph to /p/lotus-biscoff-bulk (→ 1.6 kg, crunchy 380 g, smooth 400 g spreads + brand page) and to the three spread pages (→ bulk carton of 300 + brand page).
- Sitemap: per-page lastmod 2026-12-15 for these 5 URLs only (CONTENT_UPDATED / PRODUCTS_UPDATED unchanged — no site-wide change).
- Search Console (28 days to 2026-12-12): Biscoff cluster still 0 clicks; "bulk lotus" brand page pos ~19, /p/lotus-biscoff-bulk pos ~25; "bulk biscoff" pos ~21; "biscoff biscuits bulk" pos 10 and "biscoff bulk buy" pos 13 on the bulk page; "biscoff spread wholesale" split across 6 URLs (pos 29–68) — the hub + cross-links should consolidate it.
- Competitors (Google AU "biscoff wholesale australia bulk carton 300"): the box of 300 is sold mainly by office-supply and general retailers as plain listings, plus the brand's Australian distributor page; none explain café/hospitality use or pair biscuits with spreads. Product gap: no larger catering spread tubs, no Biscoff-flavoured drinks syrup on our sheet.
**Checked:** `npm run check` OK; local wrangler dev: /brand/lotus-biscoff 200, one H1, title/description/canonical correct, FAQPage present; all 16 internal links 200; the 4 product pages 200 with one H1; /brand/oreo unchanged.
**Next ideas:** same hub treatment for other brands with Search Console demand (Chupa Chups, Turkish delight brands); consider an "updated" note on the Biscoff guide linking back to the hub.

## 2026-12-15 — Gap products added
**Why:** Beltus: add real gap products that the client will source, to grow search traffic and leads. Search Console (28 days to 2026-12-12): Turkish delight cluster ("wholesale turkish delight", "turkish delight bulk buy", "bulk turkish delight", "turkish chocolate wholesale") spread over 6 product pages, pos 13–92, no hub; "bulk milk chocolate" / "wholesale milk chocolate" landing on a 42 g Hershey's bar (pos 53–58); Biscoff cluster still 0 clicks; "chupa chups supplier/wholesale" pos 12–21; "nougat wholesale suppliers" pos 28. Competitors: UK/AU foodservice and club stores list the Biscoff 8 kg pail and 750 g crumbs, the Chupa Chups 150 drum, Koska/Hazer Baba boxes and Fiasconaro torrone — we had none.
**New "price on request" path:** gap lines live in `src/data-gap.ts` (own title/description/≈120–180-word copy, `added` date). They join PRODUCTS with `price: null`: no price, no carton stepper, no "in stock" wording, "Sourced to order — ask for availability", button "Request a quote" → `/contact?product=<slug>` (message prefilled; existing contact form + GA4 generate_lead). `/api/order` refuses them; the cart price map skips them. Home/shop/category/brand counts ("N lines in stock") count priced lines only. No Product JSON-LD (breadcrumbs only). Images: the designed label card. When a line gets a real buy price, move it to the review sheet and delete it from data-gap.ts (keep the slug).
**Added (15, all verified on retailer/brand pages):** Koska Mixed Flavoured Turkish Delight 500g · Koska Turkish Delight with Pistachio 500g · Hazer Baba Assorted Turkish Delight 125g (rose, lemon, mint) · Sultan's Rose & Lemon Turkish Delight 325g · Lotus Biscoff Spread 8kg catering pail (Lotus food-professionals AU page) · Lotus Biscoff Cookie Crumbs 750g (Lotus AU food professionals) · UK Cadbury Dairy Milk Block 850g · UK Cadbury Dairy Milk 360g · Milka Alpine Milk 270g · Chupa Chups Drum 150 x 12g (Costco AU listing) · AriZona Green Tea with Honey 500ml PET (sold NZ/UK) · Fiasconaro Sicilian Pistachio Torrone 150g · Fiasconaro Sicilian Style Torroncini 250g · UK Cadbury Mini Eggs 80g (Easter) · Reese's Peanut Butter Tree 34g (Christmas).
**Hub:** `/brand/turkish-delight` is now a collection page (new optional `collection` on BRAND_CONTENT: lists every product whose name matches "turkish delight" — the 10 existing trays/chests/counter packs + 4 new boxes), ~500 words, 4 FAQs + FAQPage JSON-LD, title "Turkish Delight Wholesale Australia — Bulk Trays, Chests & Boxes". This URL used to 301 to /c/chocolate (old junk-brand clean-up); the redirect is skipped for collection slugs. Linked from /brands, /c/chocolate (new "Collections" + "Sourced to order" block on every category with gap lines), all 10 Turkish delight product pages (PRODUCT_EXTRA) and the Christmas guide.
**Other links:** Lotus Biscoff hub (bullet + FAQ answer), 1.6 kg spread page, Christmas stock guide (new "Gift sweets and seasonal lines" paragraph, `updated: 2026-12-15`). Brand pages pick the new lines up automatically (Cadbury, Milka, Chupa Chups, Arizona, Reese's, Lotus Biscoff).
**Sitemap lastmod:** new /p/ pages 2026-12-15 (`added`); /shop, the 4 categories and 6 brand pages that now list a gap line get 2026-12-15 via GAP_LISTED; CONTENT_UPDATED unchanged (no site-wide change).
**Left out:** Lotus Biscoff ice cream (sold in AU via foodservice, but frozen — this is an ambient warehouse); Biscoff topping 1 kg (overlaps our 1 L topping); more Hershey's lines (29 already, no clear gap); Hazer Baba 250 g rose & lemon (kept one Hazer Baba line to avoid thin near-duplicates); Kinder/Cadbury advent calendars and Creme Eggs (seasonal window this year has passed / AU-made versions widely available).
**Checked:** `npm run check` OK; wrangler dev: 15 new pages + hub + 4 categories + 7 brand pages + guide + home 200, one H1, titles ≤65, descriptions 145–159, canonicals correct, all in sitemap; 777 internal links on those pages all 200; no prices/"in stock" on new pages; logged-in buyer sees "Price on request", no stepper; /api/order with a gap slug returns a clear error; /contact?product= prefill works.

- 2026-12-17: GA4 WhatsApp tracking — every click on a WhatsApp link (wa.me / api.whatsapp.com) or WhatsApp button now sends the event whatsapp_click (link_url, link_text, page_path). GA tag and consent setup unchanged.

## 2026-12-18 — Bulk milk chocolate wholesale (/c/chocolate page improvement)
- Page: /c/chocolate (URL unchanged). Keywords: "bulk milk chocolate", "wholesale milk chocolate", "bulk buy american chocolate". Source: sheet "Search Demand" row 53 (no page — searches landed on the 42 g Hershey's bar, pos 52–64, AUS + GBR, 18 impressions, 0 clicks).
- New optional per-category content (`src/category-content.ts` → `CATEGORY_CONTENT`, rendered by `category()` in src/pages.ts on page 1 only; other categories keep the template). Chocolate now has title "Wholesale Chocolate Australia — Bulk Milk Chocolate by the Carton" (65 chars), description 157 chars, new intro, ~675-word article (American milk chocolate bars, UK and European milk chocolate, bulk 6.5 kg packs for pick-and-mix/catering, ranging tips for an Australian summer, labelling → /compliance) and a 5-question FAQ + FAQPage JSON-LD. Links brand pages Hershey's, Reese's, Cadbury, Galaxy, Milka, Tony's, Fyna plus 25 product pages, /delivery, /compliance, /signup, 2 guides. No prices.
- `PRODUCT_EXTRA` paragraph on /p/hersheys-bar-milk-chocolate-42g (the page Google was showing) → king size, giant bar, Hershey's/Cadbury/Reese's brand pages and /c/chocolate as "bulk milk chocolate wholesale range".
- Sitemap: /c/chocolate lastmod via CATEGORY_CONTENT.updated (2026-12-18); Hershey's 42 g via PRODUCT_EXTRA. CONTENT_UPDATED unchanged.
- Already done: SD row 51 (Turkish delight hub /brand/turkish-delight live since 2026-12-15).
- Competitors (Google for "bulk milk chocolate wholesale Australia"): marketplaces (Faire, Ordermentum, Fieldfolio) for small local makers, B2B directories, foodservice hot-chocolate pages, a Sydney lolly shop's Cadbury wholesale page and a warehouse club Cadbury jumbo pack. Nobody offers an imported (US/UK/EU) milk chocolate range by the carton with guidance — that is our angle.
- Product gaps seen: Cadbury variety/fun-size jumbo packs (club stores list them), Hershey's milk chocolate miniatures bulk bags, Galaxy/Milka sharing blocks 300 g+.
**Checked:** `npm run check` OK; wrangler dev: /c/chocolate and the Hershey's page 200, one H1, title/description/canonical correct, FAQPage present on the category; all internal links on both pages 200; /c/chocolate?page=2 keeps the old title (no duplicate FAQ/title).
**Next ideas:** SD 52 Chupa Chups supplier (brand intro + links from lolly-shop/milk-bar content), SD 54 nougat/AriZona tonic product sentences, SD 55 Canberra in /wholesale/act title/H1, CW 50 unique intros for top brand pages.

## 2026-12-21 — Site check (deep)
- Build: `npm install` + `npm run check` (tsc) OK; D1 migrations applied locally.
- Local crawl (wrangler dev): all 282 non-/p/ sitemap URLs + 150 random /p/ pages and all 4,104 internal link/image targets they reference — all 200, no 301 hops, one H1, unique titles ≤65, descriptions 110–160, canonicals correct, og tags, JSON-LD parses (no Product markup), alt on every img, no placeholders, no "exotic", GA4 ID on every page. No product prices in HTML/JSON-LD for visitors; the only dollar amounts are the payment-method limits on /delivery (order rules). noindex only on /cart, /login, junk /p/z-style rows and 404s. GA4 `__leadEvents` + `__waTrack` blocks still at the top of public/app.js.
- Live: home/robots/sitemap 200 in < 0.7 s; 80 random sitemap URLs + home pass the same checks; http://, www. and http://www → one 301 to https apex; HSTS, nosniff, X-Frame-Options, CSP frame-ancestors present; TLS cert valid to 2027-01-17; GA4 G-DVKX4WGFQJ in live HTML; signup/contact/cart/login/shop 200.
- Fixed: sitemap lastmod for /brands stayed 2026-12-10 although the page gained the Turkish delight collection link on 2026-12-15 — /brands now takes the newest collection hub date (src/index.ts).
- Still open (needs Beltus): Cloudflare SSL/TLS → Edge Certificates → "Always Use HTTPS" (static files such as /styles.css still answer 200 on http://).
