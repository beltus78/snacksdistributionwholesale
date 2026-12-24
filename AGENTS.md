# Snacks Distribution Wholesale — snacksdistributionwholesale.com

Australia-only wholesale site for imported snacks & drinks (lollies, chips, chocolate, drinks…), 3,876 launch lines.
Runs on Cloudflare: one Worker (server-rendered pages, en-AU) + D1 database (trade accounts, sessions, orders, contact messages) + Cloudflare Email Service (emails).
Scroll-story hero + reveal animations: `public/motion.js` (shared with tropicalsnackswholesale.eu), scene in `story()` in `src/pages.ts`.

## Automatic deploys (Cloudflare Workers Builds)
Connect the Worker to `beltus78/snacksdistributionwholesale` in the Cloudflare dashboard (Workers & Pages → Create → Import a repository).
Deploy command: `npx wrangler d1 migrations apply snacksdistributionwholesale --remote && npx wrangler deploy`
D1 database `snacksdistributionwholesale` already exists (`5ee133a8-…`, Oceania region).
Secrets (Worker → Settings → Variables and Secrets): all optional: `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET` (spam check on signup/contact/order), `CF_BEACON_TOKEN` (Cloudflare Web Analytics), `GOOGLE_SITE_VERIFICATION` (Search Console meta tag).

## Domain (already on Cloudflare)
Worker → Settings → Domains & Routes → Add → Custom domain → `snacksdistributionwholesale.com`, then `www.snacksdistributionwholesale.com` (www redirects to the apex).
Emails: Cloudflare Email Service (`send_email` binding `EMAIL`), no API key. Needs, in the Cloudflare dashboard: the domain onboarded under Compute → Email Service → **Email Sending**, and `sales@snacksdistributionwholesale.com` verified under Email Routing → Destination addresses. Workers Free only delivers to verified destination addresses; emails to buyers (order confirmations) need Workers Paid. Do NOT onboard the domain to Email Routing: the sales@ mailbox is at Zoho and its MX records must stay.

## Before launch — replace placeholders
`src/catalog.ts` → `SITE`: company name, ABN, warehouse address, phone (phone links appear once filled; `whatsapp` is a separate, confirmed WhatsApp-only number), `warehouse` wording once the location is final. Terms: governing state in `src/pages.ts` → `terms`.

## How it works
- Prices hidden until a free trade signup with a valid ABN (checksum-validated); prices unlock instantly. Accounts: D1 `buyers` (PBKDF2 passwords), `sessions` (90-day cookie `sdw_s`).
- URLs: `/`, `/shop` (+ `?q=` search, `?page=`), `/c/{category}`, `/p/{product}`, `/brands`, `/brand/{brand}`, `/wholesale/{state|city}` (8 states/territories + 97 cities/towns for local SEO; long-form article per page in `src/locations*.ts`, rendered by `statePage()`. A new town = add it to `STATES[].cities` in src/catalog.ts AND add its article, otherwise it shows the short template), `/delivery`, `/compliance`, `/how-to-order`, `/about`, `/contact`, `/signup`, `/login`, `/cart`. `sitemap.xml`, `robots.txt`.
- Order rules (`src/catalog.ts`): min 5 pallets = 250 mixed cartons; PayPal ≤ A$3,000, PayID ≤ A$10,000, bank transfer any amount; pay-by today + max 3 days. Prices AUD ex GST; GST and freight added on confirmation. All states incl. WA, NT, TAS.
- Orders are saved to D1 first, then emailed (`email_sent` = 1 when both emails went out). View: Cloudflare → D1 → snacksdistributionwholesale → Console, e.g. `SELECT * FROM orders ORDER BY created_at DESC`.
- Products: `src/data-products.json` built by `python3 tools/build_data.py tools/catalogue-review.json` from the review sheet (Include = Yes rows). Prices are estimates already cut by 25% — replace with real buy prices. No product photos yet: each product shows a designed label card (`label()` in `src/html.ts`).

Change code, push to `main` (auto-deploy) or run `bash deploy.sh`. Live logs: `npx wrangler tail`.

## SEO (automated tasks run on this repo)
- Deploys from `main` (Cloudflare Workers Builds). There is no `cloudflare` branch here.
- Buyer guides: `src/guides.ts` (format notes at the top), at `/guides/<slug>`. New guides: append to `GUIDES` with `published: "YYYY-MM-DD"`. Australian English, Australian buyers only (every state and territory).
- Real internal URLs: `/`, `/shop`, `/c/<category>` (slugs in `src/catalog.ts` CATEGORIES), `/p/<product>` (slugs in `src/data-products.json`), `/brands`, `/brand/<slug>`, `/wholesale/<state or city slug>` (STATES / CITIES in `src/catalog.ts`), `/delivery`, `/compliance`, `/how-to-order`, `/about`, `/contact`, `/signup`, `/guides`.
- Prices are only visible after free signup — never write prices in guides or meta text. `/cart` and `/login` are noindex/disallowed on purpose.
- Sitemap lastmod: bump `CONTENT_UPDATED` in `src/index.ts` when site-wide content changes.
- Log every SEO change in `seo/log.md`. IndexNow key: `2fdb2b6ee3092ca351f4f729bdbb6936` (file in `public/`).
- Never: change order rules, payment limits, contact/company details or URLs; never invent statistics, reviews or regulatory claims.

## Product photos
603 of the 3,876 lines have photos in `public/products/<slug>.webp` (listed in `tools/images.json`); the rest show the designed label card.
Code per product: `c…` = cut-out (background removed), `p…` = square photo; source `o` = own catalogue (exoticsnackswholesales.com), `f:<barcode>` = Open Food Facts (CC BY-SA 3.0 — credited on the product page and in the footer).
Pipeline in `tools/photos/`: `harvest.py` (Open Food Facts by brand) → `harvest2.py` (per product) → `match.py` (strict brand + flavour + size match) → `fetch_images.py` (rembg cut-out, quality checks). Then `python3 tools/build_data.py tools/catalogue-review.json`.
To add your own photos: save a square image as `public/products/<slug>.webp`, add `"<slug>": "po"` to `tools/images.json`, rebuild the data and push.

## Google Ads
Account Food & Snow Paradise (837-914-9276), tag `AW-18298465750` (shared with the other snacks sites). Code: `src/ads.ts`.
Conversions fire in `public/app.js`: "Snacks - Sign-up" after a successful `/api/signup`, "Snacks - Quote request" after `/api/order` (transaction_id = order number). Privacy page mentions Google Ads.
